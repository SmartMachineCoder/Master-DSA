let allQuestions = [];
let filteredQuestions = [];
let currentQuestionIndex = 0;
let startTime = Date.now();
let timerInterval;
let questionsAnswered = 0;
let userProgress = {
    easy: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 }
};

function startTimer() {
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

function updateStats() {
    document.getElementById('question-count').textContent = `${questionsAnswered}/${filteredQuestions.length}`;
    
    const totalCorrect = userProgress.easy.correct + userProgress.medium.correct + userProgress.hard.correct;
    const totalAttempted = userProgress.easy.total + userProgress.medium.total + userProgress.hard.total;
    const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
    
    if (document.getElementById('accuracy')) {
        document.getElementById('accuracy').textContent = `${accuracy}%`;
    }
}

function loadQuestion() {
    if (filteredQuestions.length === 0) {
        document.getElementById('question-title').textContent = 'Loading questions...';
        return;
    }
    
    const question = filteredQuestions[currentQuestionIndex];
    document.getElementById('question-title').textContent = question.title;
    document.getElementById('question-text').textContent = question.text;
    document.getElementById('question-examples').textContent = question.examples;
    
    if (document.getElementById('question-difficulty')) {
        document.getElementById('question-difficulty').textContent = question.difficulty || 'Easy';
    }
    if (document.getElementById('question-topic')) {
        document.getElementById('question-topic').textContent = question.topic || 'General';
    }
    
    document.getElementById('user-answer').value = '';
    document.getElementById('result-section').classList.add('hidden');
    updateStats();
}

async function loadQuestions() {
    try {
        const response = await fetch('http://localhost:3001/questions');
        allQuestions = await response.json();
        console.log(`Loaded ${allQuestions.length} questions from database`);
        applyFilters();
    } catch (error) {
        console.error('Error loading questions from database:', error);
        // Fallback to local file
        try {
            const fallback = await fetch('questions-working.json');
            allQuestions = await fallback.json();
            applyFilters();
        } catch (fallbackError) {
            console.error('Error loading fallback questions:', fallbackError);
        }
    }
}

function applyFilters() {
    const difficulty = document.getElementById('difficulty-filter')?.value || 'all';
    const topic = document.getElementById('topic-filter')?.value || 'all';
    
    filteredQuestions = allQuestions.filter(q => {
        return (difficulty === 'all' || (q.difficulty && q.difficulty.toLowerCase() === difficulty)) &&
               (topic === 'all' || q.topic === topic);
    });
    
    filteredQuestions.sort((a, b) => {
        const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
        const aDiff = difficultyOrder[a.difficulty] || 1;
        const bDiff = difficultyOrder[b.difficulty] || 1;
        return aDiff - bDiff;
    });
    
    currentQuestionIndex = 0;
    console.log(`Filtered to ${filteredQuestions.length} questions`);
    loadQuestion();
    updateStats();
}

function checkAnswer() {
    const userAnswer = document.getElementById('user-answer').value.toLowerCase().trim();
    const question = filteredQuestions[currentQuestionIndex];
    
    const score = calculateAnswerScore(userAnswer, question);
    const isCorrect = score >= 0.6;
    
    const difficulty = (question.difficulty || 'easy').toLowerCase();
    if (userProgress[difficulty]) {
        userProgress[difficulty].total++;
        if (isCorrect) {
            userProgress[difficulty].correct++;
        }
    }
    
    const resultSection = document.getElementById('result-section');
    const resultStatus = document.getElementById('result-status');
    const explanation = document.getElementById('explanation');
    
    resultSection.classList.remove('hidden');
    
    const feedback = getDetailedFeedback(userAnswer, question, score);
    
    if (isCorrect) {
        resultStatus.className = 'correct';
        resultStatus.innerHTML = `✅ Excellent! (Score: ${Math.round(score * 100)}%)`;
    } else {
        resultStatus.className = 'incorrect';
        resultStatus.innerHTML = `📝 Good attempt! (Score: ${Math.round(score * 100)}%)`;
    }
    
    const selectedLanguage = document.getElementById('language').value;
    
    explanation.innerHTML = `
        <div class="feedback-section">
            <strong>📊 Your Analysis:</strong><br>
            ${feedback.map(f => `<div class="feedback-item">${f}</div>`).join('')}
        </div><br>
        
        <strong>🎯 Pattern:</strong> ${question.pattern || question.correctAnswer}<br>
        <strong>🏢 Companies:</strong> ${question.companies ? question.companies.join(', ') : 'Various'}<br><br>
        
        <strong>💡 Expert Explanation:</strong><br>
        ${question.explanation}<br><br>
        
        <strong>💻 Optimal Solution (${selectedLanguage.toUpperCase()}):</strong>
        <div class="code">${question.correctCode[selectedLanguage]}</div>
    `;
    
    questionsAnswered++;
    updateStats();
    
    // Store answer for learning
    storeUserAnswer(question.id, userAnswer, score, isCorrect);
}

function calculateAnswerScore(userAnswer, question) {
    const answer = userAnswer.toLowerCase();
    let score = 0;
    let maxScore = 10;
    
    // 1. Core Algorithm Recognition (40%)
    const algorithmPatterns = {
        'hash map': ['hash', 'map', 'dictionary', 'lookup', 'store', 'complement'],
        'two pointers': ['two pointer', 'left', 'right', 'start', 'end', 'opposite'],
        'sliding window': ['window', 'slide', 'expand', 'contract', 'substring'],
        'binary search': ['binary', 'divide', 'middle', 'mid', 'sorted', 'log'],
        'dfs': ['depth', 'recursive', 'stack', 'backtrack'],
        'bfs': ['breadth', 'queue', 'level', 'shortest'],
        'dynamic programming': ['dp', 'memoization', 'subproblem', 'optimal'],
        'greedy': ['greedy', 'local optimum', 'choice'],
        'stack': ['stack', 'push', 'pop', 'lifo', 'parentheses'],
        'recursion': ['recursive', 'base case', 'recursive call']
    };
    
    const correctAlgorithm = question.correctAnswer.toLowerCase();
    if (algorithmPatterns[correctAlgorithm]) {
        const patterns = algorithmPatterns[correctAlgorithm];
        const matches = patterns.filter(pattern => answer.includes(pattern)).length;
        score += (matches / patterns.length) * 4; // 40% weight
    }
    
    // 2. Implementation Details (30%)
    const implementationKeywords = question.keywords || [];
    const foundKeywords = implementationKeywords.filter(keyword => 
        answer.includes(keyword.toLowerCase())
    ).length;
    if (implementationKeywords.length > 0) {
        score += (foundKeywords / implementationKeywords.length) * 3; // 30% weight
    }
    
    // 3. Complexity Analysis (20%)
    const timeComplexityMentioned = answer.match(/o\([^)]+\)/) || 
                                   answer.includes('time complexity') ||
                                   answer.includes('linear') ||
                                   answer.includes('logarithmic') ||
                                   answer.includes('quadratic');
    if (timeComplexityMentioned) score += 2; // 20% weight
    
    // 4. Problem Understanding (10%)
    const problemKeywords = ['array', 'string', 'tree', 'graph', 'linked list', 'target', 'indices', 'return'];
    const contextMatches = problemKeywords.filter(keyword => 
        question.text.toLowerCase().includes(keyword) && answer.includes(keyword)
    ).length;
    score += (contextMatches / 3) * 1; // 10% weight, max 3 matches
    
    // Bonus points for detailed explanations
    if (answer.length > 50) score += 0.5; // Detailed answer bonus
    if (answer.includes('because') || answer.includes('since') || answer.includes('therefore')) {
        score += 0.5; // Reasoning bonus
    }
    
    return Math.min(score / maxScore, 1);
}

function getDetailedFeedback(userAnswer, question, score) {
    const feedback = [];
    const answer = userAnswer.toLowerCase();
    
    // Algorithm feedback
    const correctAlgorithm = question.correctAnswer.toLowerCase();
    if (!answer.includes(correctAlgorithm)) {
        feedback.push(`❌ Missing core algorithm: ${question.correctAnswer}`);
    } else {
        feedback.push(`✅ Correctly identified: ${question.correctAnswer}`);
    }
    
    // Implementation feedback
    const missingKeywords = (question.keywords || []).filter(keyword => 
        !answer.includes(keyword.toLowerCase())
    );
    if (missingKeywords.length > 0) {
        feedback.push(`💡 Consider mentioning: ${missingKeywords.slice(0, 3).join(', ')}`);
    }
    
    // Complexity feedback
    if (!answer.match(/o\([^)]+\)/)) {
        feedback.push(`⏱️ Add time/space complexity analysis`);
    }
    
    // Quality feedback
    if (answer.length < 30) {
        feedback.push(`📝 Provide more detailed explanation`);
    }
    
    return feedback;
}

function nextQuestion() {
    currentQuestionIndex = (currentQuestionIndex + 1) % filteredQuestions.length;
    loadQuestion();
}

function previousQuestion() {
    currentQuestionIndex = currentQuestionIndex > 0 ? currentQuestionIndex - 1 : filteredQuestions.length - 1;
    loadQuestion();
}

function randomQuestion() {
    currentQuestionIndex = Math.floor(Math.random() * filteredQuestions.length);
    loadQuestion();
}

function storeUserAnswer(questionId, answer, score, isCorrect) {
    const userAnswers = JSON.parse(localStorage.getItem('userAnswers') || '[]');
    userAnswers.push({
        questionId,
        answer: answer.substring(0, 200), // Store first 200 chars
        score: Math.round(score * 100),
        isCorrect,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 50 answers
    if (userAnswers.length > 50) {
        userAnswers.splice(0, userAnswers.length - 50);
    }
    
    localStorage.setItem('userAnswers', JSON.stringify(userAnswers));
}

// Event listeners
document.getElementById('submit-btn').addEventListener('click', checkAnswer);
document.getElementById('next-btn').addEventListener('click', nextQuestion);

// Allow Enter key to submit
document.getElementById('user-answer').addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'Enter') {
        checkAnswer();
    }
});

// Initialize
startTimer();
loadQuestions();