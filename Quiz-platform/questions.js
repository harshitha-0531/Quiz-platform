const quizQuestions = [
  {
    id: 1,
    category: "Web Dev",
    difficulty: "easy",
    question: "Which HTML tag is used to link an external CSS stylesheet?",
    options: ["<style>", "<link>", "<css>", "<script>"],
    answer: "<link>",
    explanation: "<link rel='stylesheet' href='...'> connects an external CSS file in the document head."
  },
  {
    id: 2,
    category: "JavaScript",
    difficulty: "easy",
    question: "Which method converts a JavaScript object into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "Object.toJSON()", "JSON.encode()"],
    answer: "JSON.stringify()",
    explanation: "JSON.stringify() serializes a JS value to a JSON string, whereas JSON.parse() parses one."
  },
  {
    id: 3,
    category: "Computer Science",
    difficulty: "easy",
    question: "What does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transmission Text Process",
      "Hyperlink Tracking Terminal Protocol",
      "Host Transfer Transport Protocol"
    ],
    answer: "HyperText Transfer Protocol",
    explanation: "HTTP is the application-layer protocol used for transmitting hypermedia documents on the web."
  },
  {
    id: 4,
    category: "Web Dev",
    difficulty: "medium",
    question: "In CSS Flexbox, which property aligns items along the main axis?",
    options: ["align-items", "justify-content", "flex-wrap", "align-content"],
    answer: "justify-content",
    explanation: "justify-content controls distribution along the main axis; align-items controls the cross axis."
  },
  {
    id: 5,
    category: "JavaScript",
    difficulty: "medium",
    question: "What is the output of typeof null in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: "'object'",
    explanation: "Due to a historical quirk from the first version of JavaScript, typeof null evaluates to 'object'."
  },
  {
    id: 6,
    category: "Computer Science",
    difficulty: "medium",
    question: "What is the average time complexity of a hash table lookup?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(1)",
    explanation: "With a good hash function and load factor, hash tables achieve constant-time O(1) average lookups."
  },
  {
    id: 7,
    category: "General Tech",
    difficulty: "easy",
    question: "Which Git command stages all modified and new files for the next commit?",
    options: ["git commit -a", "git add .", "git push origin", "git stage --init"],
    answer: "git add .",
    explanation: "git add . stages changes in the current directory and subdirectories for the next commit."
  },
  {
    id: 8,
    category: "JavaScript",
    difficulty: "hard",
    question: "Which microtask queue runs before setTimeout(..., 0) callbacks in the browser event loop?",
    options: ["requestAnimationFrame", "Promise.then() callbacks", "setInterval callbacks", "DOM click handlers"],
    answer: "Promise.then() callbacks",
    explanation: "Microtasks (like Promise.then) are drained immediately after the current call stack clears, before macrotasks like setTimeout."
  },
  {
    id: 9,
    category: "Web Dev",
    difficulty: "hard",
    question: "Which HTTP status code indicates the server understood the request but refuses to authorize it?",
    options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "429 Too Many Requests"],
    answer: "403 Forbidden",
    explanation: "401 means authentication is missing or invalid; 403 means the client is authenticated or known but lacks permission."
  },
  {
    id: 10,
    category: "Computer Science",
    difficulty: "hard",
    question: "Which data structure is typically used to implement Breadth-First Search (BFS)?",
    options: ["Stack", "Queue", "Priority Heap", "Trie"],
    answer: "Queue",
    explanation: "BFS explores nodes level by level using a First-In-First-Out (FIFO) Queue."
  },
  {
    id: 11,
    category: "General Tech",
    difficulty: "medium",
    question: "Which storage mechanism persists data in the browser even after the tab and browser are closed?",
    options: ["sessionStorage", "localStorage", "Memory cache", "window.name"],
    answer: "localStorage",
    explanation: "localStorage has no expiration time and persists across browser restarts, unlike sessionStorage."
  },
  {
    id: 12,
    category: "General Tech",
    difficulty: "hard",
    question: "In TLS/HTTPS, what is the primary role of asymmetric cryptography during the handshake?",
    options: [
      "Encrypting every bulk HTTP payload",
      "Authenticating the server and exchanging a symmetric session key",
      "Compressing HTML responses",
      "Caching DNS records"
    ],
    answer: "Authenticating the server and exchanging a symmetric session key",
    explanation: "Asymmetric crypto verifies identity and negotiates a fast symmetric session key used for the rest of the connection."
  }
];
