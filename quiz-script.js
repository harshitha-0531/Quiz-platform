// DOM Elements
const quizIntro = document.getElementById('quiz-intro');
const quizContainer = document.getElementById('quiz-container');
const startButton = document.getElementById('start-btn');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');
const timeElement = document.getElementById('time');
const resultModal = document.getElementById('result-modal');
const resultContent = document.getElementById('result-content');
const closeButton = document.querySelector('.close-btn');
const restartButton = document.getElementById('restart-btn');

// Quiz State
let currentQuestionIndex = 0;
let userAnswers = Array(quizQuestions.length).fill(null);
let score = 0;
let timerInterval;
let seconds = 0;
let quizStarted = false;

// Initialize Quiz
function initQuiz() {
    // Check authentication
    if (!checkAuthentication()) return;
    
    totalQuestionsElement.textContent = quizQuestions.length;
    
    // Event Listeners
    startButton.addEventListener('click', startQuiz);
    prevButton.addEventListener('click', showPreviousQuestion);
    nextButton.addEventListener('click', showNextQuestion);
    submitButton.addEventListener('click', showResults);
    closeButton.addEventListener('click', () => resultModal.style.display = 'none');
    restartButton.addEventListener('click', restartQuiz);
    
    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === resultModal) {
            resultModal.style.display = 'none';
        }
    });
}

// Start Quiz
function startQuiz() {
    quizStarted = true;
    quizIntro.style.display = 'none';
    quizContainer.style.display = 'block';
    startTimer();
    showQuestion();
}

// Display Question
function showQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    questionElement.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        // Add radio button visual
        const radioSpan = document.createElement('span');
        radioSpan.classList.add('option-radio');
        optionElement.appendChild(radioSpan);
        
        // Add option text
        const optionText = document.createElement('span');
        optionText.textContent = option;
        optionElement.appendChild(optionText);
        
        // Highlight selected option
        if (userAnswers[currentQuestionIndex] === option) {
            optionElement.classList.add('selected');
        }
        
        optionElement.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(optionElement);
    });
    
    // Update navigation buttons
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    prevButton.disabled = currentQuestionIndex === 0;
    nextButton.disabled = currentQuestionIndex === quizQuestions.length - 1;
    submitButton.style.display = currentQuestionIndex === quizQuestions.length - 1 ? 'block' : 'none';
}

// Select Option
function selectOption(selectedOption) {
    if (!quizStarted) return;
    userAnswers[currentQuestionIndex] = selectedOption;
    showQuestion(); // Refresh to show selection
}

// Navigation Functions
function showNextQuestion() {
    if (!quizStarted) return;
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
}

function showPreviousQuestion() {
    if (!quizStarted) return;
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

// Timer Functions
function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    timeElement.textContent = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Results Functions
function showResults() {
    if (!quizStarted) return;
    clearInterval(timerInterval);
    calculateScore();
    
    let resultHTML = `
        <div class="score">Your Score: ${score}/${quizQuestions.length}</div>
        <div class="time-taken">Time Taken: ${timeElement.textContent}</div>
        <div class="user-info">Player: ${JSON.parse(localStorage.getItem('currentUser')).username}</div>
    `;
    
    quizQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.answer;
        
        resultHTML += `
            <div class="question-result">
                <h3>Question ${index + 1}: ${question.question}</h3>
                <p>Your answer: <span class="${isCorrect ? 'correct' : 'incorrect'}">${userAnswer || 'Not answered'}</span></p>
                ${!isCorrect ? `<p>Correct answer: <span class="correct">${question.answer}</span></p>` : ''}
            </div>
        `;
    });
    
    resultContent.innerHTML = resultHTML;
    resultModal.style.display = 'block';
}

function calculateScore() {
    score = 0;
    quizQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });
}

// Restart Quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = Array(quizQuestions.length).fill(null);
    score = 0;
    seconds = 0;
    updateTimerDisplay();
    resultModal.style.display = 'none';
    quizStarted = false;
    quizIntro.style.display = 'block';
    quizContainer.style.display = 'none';
}

// Authentication Check
function checkAuthentication() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', initQuiz);