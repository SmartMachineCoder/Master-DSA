// Script to add more questions to the database
const fs = require('fs');

const newQuestions = [
  {
    id: 4,
    title: "Reverse Linked List",
    topic: "linkedLists",
    difficulty: "Easy",
    companies: ["Amazon", "Microsoft", "Apple"],
    frequency: "Very High",
    text: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    examples: "Input: head = [1,2,3,4,5]\nOutput: [5,4,3,2,1]",
    correctAnswer: "iterative",
    keywords: ["linked list", "reverse", "iterative", "pointers"],
    explanation: "Use three pointers: prev, current, and next. Iterate through the list and reverse the links.",
    correctCode: {
      python: "def reverseList(head):\n    prev = None\n    current = head\n    while current:\n        next_temp = current.next\n        current.next = prev\n        prev = current\n        current = next_temp\n    return prev",
      javascript: "function reverseList(head) {\n    let prev = null;\n    let current = head;\n    while (current) {\n        let nextTemp = current.next;\n        current.next = prev;\n        prev = current;\n        current = nextTemp;\n    }\n    return prev;\n}",
      java: "public ListNode reverseList(ListNode head) {\n    ListNode prev = null;\n    ListNode current = head;\n    while (current != null) {\n        ListNode nextTemp = current.next;\n        current.next = prev;\n        prev = current;\n        current = nextTemp;\n    }\n    return prev;\n}",
      cpp: "ListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    ListNode* current = head;\n    while (current) {\n        ListNode* nextTemp = current->next;\n        current->next = prev;\n        prev = current;\n        current = nextTemp;\n    }\n    return prev;\n}"
    }
  },
  {
    id: 5,
    title: "Maximum Depth of Binary Tree",
    topic: "trees",
    difficulty: "Easy",
    companies: ["Google", "Facebook", "Amazon"],
    frequency: "High",
    text: "Given the root of a binary tree, return its maximum depth.",
    examples: "Input: root = [3,9,20,null,null,15,7]\nOutput: 3",
    correctAnswer: "recursion",
    keywords: ["binary tree", "recursion", "dfs", "depth"],
    explanation: "Use recursion to find the maximum depth of left and right subtrees, then add 1.",
    correctCode: {
      python: "def maxDepth(root):\n    if not root:\n        return 0\n    return 1 + max(maxDepth(root.left), maxDepth(root.right))",
      javascript: "function maxDepth(root) {\n    if (!root) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
      java: "public int maxDepth(TreeNode root) {\n    if (root == null) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
      cpp: "int maxDepth(TreeNode* root) {\n    if (!root) return 0;\n    return 1 + max(maxDepth(root->left), maxDepth(root->right));\n}"
    }
  }
];

// Read current database
const db = JSON.parse(fs.readFileSync('db.json', 'utf8'));

// Add new questions
db.questions.push(...newQuestions);

// Write back to database
fs.writeFileSync('db.json', JSON.stringify(db, null, 2));

console.log(`Added ${newQuestions.length} new questions to database`);
console.log(`Total questions: ${db.questions.length}`);