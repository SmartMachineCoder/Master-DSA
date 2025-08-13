let questions = [];

async function loadQuestions() {
    try {
        const response = await fetch('questions.json');
        questions = await response.json();
        displayQuestions();
    } catch (error) {
        console.error('Error loading questions:', error);
    }
}

function displayQuestions() {
    const list = document.getElementById('questions-list');
    list.innerHTML = '<h2>Current Questions:</h2>' + 
        questions.map(q => `<div class="question-item">
            <h3>${q.title} (${q.difficulty})</h3>
            <p>${q.text.substring(0, 100)}...</p>
        </div>`).join('');
}

document.getElementById('question-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newQuestion = {
        id: questions.length + 1,
        title: document.getElementById('title').value,
        difficulty: document.getElementById('difficulty').value,
        text: document.getElementById('text').value,
        examples: document.getElementById('examples').value,
        correctAnswer: document.getElementById('correctAnswer').value,
        keywords: document.getElementById('keywords').value.split(',').map(k => k.trim()),
        explanation: document.getElementById('explanation').value,
        correctCode: {
            python: document.getElementById('python').value,
            javascript: document.getElementById('javascript').value,
            java: document.getElementById('java').value,
            cpp: document.getElementById('cpp').value
        }
    };
    
    questions.push(newQuestion);
    
    // Save to localStorage (in production, save to server)
    localStorage.setItem('questions', JSON.stringify(questions));
    
    alert('Question added successfully!');
    document.getElementById('question-form').reset();
    displayQuestions();
});

loadQuestions();