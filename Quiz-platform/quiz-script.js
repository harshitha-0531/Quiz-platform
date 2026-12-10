document.addEventListener("DOMContentLoaded", () => {
  const user = checkAuthentication();
  if (!user) return;

  const greetingEl = document.getElementById("user-greeting");
  const bestScoreEl = document.getElementById("best-score-badge");
  const logoutBtn = document.getElementById("logout-btn");
  const introSection = document.getElementById("quiz-intro");
  const quizSection = document.getElementById("quiz-container");
  const challengeBanner = document.getElementById("challenge-banner");
  const categorySelect = document.getElementById("category-select");
  const modeSelect = document.getElementById("mode-select");
  const startBtn = document.getElementById("start-quiz-btn");

  const currentQEl = document.getElementById("current-question");
  const totalQEl = document.getElementById("total-questions");
  const streakPill = document.getElementById("streak-pill");
  const scorePill = document.getElementById("score-pill");
  const timerPill = document.getElementById("timer-pill");
  const progressFill = document.getElementById("progress-fill");
  const qCategoryEl = document.getElementById("question-category");
  const qDiffEl = document.getElementById("question-difficulty");
  const qTextEl = document.getElementById("question-text");
  const optionsListEl = document.getElementById("options-list");

  const btn5050 = document.getElementById("lifeline-5050");
  const btnFreeze = document.getElementById("lifeline-freeze");
  const confidenceBtn = document.getElementById("confidence-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");

  const resultModal = document.getElementById("result-modal");
  const resultFeedback = document.getElementById("result-feedback");
  const finalScoreEl = document.getElementById("final-score");
  const finalAccuracyEl = document.getElementById("final-accuracy");
  const finalTimeEl = document.getElementById("final-time");
  const finalStreakEl = document.getElementById("final-streak");
  const reviewListEl = document.getElementById("review-list");
  const copyChallengeBtn = document.getElementById("copy-challenge-btn");
  const backHomeBtn = document.getElementById("back-home-btn");
  const restartBtn = document.getElementById("restart-btn");

  greetingEl.textContent = `Hi, ${user.username}`;
  bestScoreEl.textContent = `Best: ${user.bestScore || 0} pts`;

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });

  // Parse incoming challenge link if present
  const params = new URLSearchParams(window.location.search);
  const challengeParam = params.get("challenge");
  if (challengeParam) {
    try {
      const data = JSON.parse(atob(challengeParam));
      if (data.category) categorySelect.value = data.category;
      challengeBanner.textContent = `Challenge from ${data.from}: Beat ${data.score} pts in ${data.category} (${data.time})!`;
      challengeBanner.classList.remove("hidden");
    } catch (_) {}
  }

  let activeQuestions = [];
  let currentIndex = 0;
  let userAnswers = {};
  let userBets = {};
  let eliminatedMap = {};
  let lifelines = { fiftyFifty: 1, freeze: 1 };
  let secondsElapsed = 0;
  let timerInterval = null;
  let freezeSecondsLeft = 0;

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function buildQuestionSet(category, mode) {
    const pool =
      category === "All"
        ? [...quizQuestions]
        : quizQuestions.filter((q) => q.category === category);

    if (mode === "adaptive") {
      const order = { easy: 1, medium: 2, hard: 3 };
      return pool.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
    }
    return pool;
  }

  function calculateLiveStats() {
    let score = 0;
    let streak = 0;
    let bestStreak = 0;
    let correctCount = 0;

    activeQuestions.forEach((q, idx) => {
      const chosen = userAnswers[idx];
      if (!chosen) return;
      const is2x = Boolean(userBets[idx]);
      if (chosen === q.answer) {
        correctCount++;
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        const base = is2x ? 20 : 10;
        const streakBonus = streak >= 2 ? 5 : 0;
        score += base + streakBonus;
      } else {
        streak = 0;
        if (is2x) score = Math.max(0, score - 5);
      }
    });

    return { score, streak, bestStreak, correctCount };
  }

  function updateHUD() {
    const { score, streak } = calculateLiveStats();
    currentQEl.textContent = currentIndex + 1;
    totalQEl.textContent = activeQuestions.length;
    streakPill.textContent = `Streak: ${streak}`;
    scorePill.textContent = `Score: ${score} pts`;
    const pct = ((currentIndex + 1) / activeQuestions.length) * 100;
    progressFill.style.width = `${pct}%`;

    btn5050.textContent = `50/50 (${lifelines.fiftyFifty})`;
    btn5050.disabled = lifelines.fiftyFifty === 0 || Boolean(eliminatedMap[currentIndex]);
    btnFreeze.textContent = freezeSecondsLeft > 0 ? `Frozen (${freezeSecondsLeft}s)` : `Time Freeze (${lifelines.freeze})`;
    btnFreeze.disabled = lifelines.freeze === 0 || freezeSecondsLeft > 0;

    const is2x = Boolean(userBets[currentIndex]);
    confidenceBtn.textContent = is2x ? "Bet: 2x High Confidence" : "Bet: 1x Safe";
    confidenceBtn.classList.toggle("active", is2x);

    prevBtn.disabled = currentIndex === 0;
    const isLast = currentIndex === activeQuestions.length - 1;
    nextBtn.classList.toggle("hidden", isLast);
    submitBtn.classList.toggle("hidden", !isLast);
  }

  function renderQuestion() {
    const q = activeQuestions[currentIndex];
    qCategoryEl.textContent = q.category;
    qDiffEl.textContent = q.difficulty;
    qDiffEl.className = `diff-badge diff-${q.difficulty}`;
    qTextEl.textContent = q.question;

    const eliminated = eliminatedMap[currentIndex] || [];
    optionsListEl.innerHTML = "";

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (userAnswers[currentIndex] === opt) btn.classList.add("selected");
      if (eliminated.includes(opt)) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = i + 1;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = opt;

      btn.appendChild(keySpan);
      btn.appendChild(labelSpan);

      btn.addEventListener("click", () => {
        userAnswers[currentIndex] = opt;
        renderQuestion();
      });

      optionsListEl.appendChild(btn);
    });

    updateHUD();
  }

  function startTimer() {
    clearInterval(timerInterval);
    secondsElapsed = 0;
    freezeSecondsLeft = 0;
    timerPill.textContent = "00:00";
    timerPill.classList.remove("frozen");

    timerInterval = setInterval(() => {
      if (freezeSecondsLeft > 0) {
        freezeSecondsLeft--;
        timerPill.classList.add("frozen");
        updateHUD();
        if (freezeSecondsLeft === 0) {
          timerPill.classList.remove("frozen");
        }
        return;
      }
      secondsElapsed++;
      timerPill.textContent = formatTime(secondsElapsed);
    }, 1000);
  }

  function startQuiz() {
    activeQuestions = buildQuestionSet(categorySelect.value, modeSelect.value);
    currentIndex = 0;
    userAnswers = {};
    userBets = {};
    eliminatedMap = {};
    lifelines = { fiftyFifty: 1, freeze: 1 };

    introSection.classList.add("hidden");
    resultModal.classList.add("hidden");
    quizSection.classList.remove("hidden");
    startTimer();
    renderQuestion();
  }

  startBtn.addEventListener("click", startQuiz);

  btn5050.addEventListener("click", () => {
    if (lifelines.fiftyFifty <= 0 || eliminatedMap[currentIndex]) return;
    const q = activeQuestions[currentIndex];
    const wrongOpts = q.options.filter((o) => o !== q.answer);
    const toEliminate = wrongOpts.slice(0, 2);
    eliminatedMap[currentIndex] = toEliminate;
    if (toEliminate.includes(userAnswers[currentIndex])) {
      delete userAnswers[currentIndex];
    }
    lifelines.fiftyFifty--;
    renderQuestion();
  });

  btnFreeze.addEventListener("click", () => {
    if (lifelines.freeze <= 0 || freezeSecondsLeft > 0) return;
    lifelines.freeze--;
    freezeSecondsLeft = 10;
    updateHUD();
  });

  confidenceBtn.addEventListener("click", () => {
    userBets[currentIndex] = !userBets[currentIndex];
    updateHUD();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < activeQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    }
  });

  function finishQuiz() {
    clearInterval(timerInterval);
    quizSection.classList.add("hidden");
    const { score, bestStreak, correctCount } = calculateLiveStats();
    const accuracy = Math.round((correctCount / activeQuestions.length) * 100);
    const formattedTime = formatTime(secondsElapsed);

    updateUserBestScore(score);
    const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
    bestScoreEl.textContent = `Best: ${updatedUser.bestScore || 0} pts`;

    finalScoreEl.textContent = score;
    finalAccuracyEl.textContent = `${accuracy}%`;
    finalTimeEl.textContent = formattedTime;
    finalStreakEl.textContent = bestStreak;
    resultFeedback.textContent =
      accuracy >= 80
        ? "Outstanding mastery!"
        : accuracy >= 50
        ? "Solid run — review the explanations below to level up."
        : "Keep practicing — check the explanations below!";

    reviewListEl.innerHTML = "";
    activeQuestions.forEach((q, idx) => {
      const chosen = userAnswers[idx] || "No answer";
      const isCorrect = chosen === q.answer;
      const item = document.createElement("div");
      item.className = `review-item ${isCorrect ? "" : "wrong"}`;
      item.innerHTML = `
        <strong>Q${idx + 1}: ${q.question}</strong>
        <p>Your answer: ${chosen} • Correct: ${q.answer}</p>
        <p>${q.explanation}</p>
      `;
      reviewListEl.appendChild(item);
    });

    copyChallengeBtn.onclick = () => {
      const payload = btoa(
        JSON.stringify({
          from: user.username,
          category: categorySelect.value,
          score,
          time: formattedTime
        })
      );
      const url = `${window.location.origin}${window.location.pathname}?challenge=${payload}`;
      navigator.clipboard?.writeText(url);
      copyChallengeBtn.textContent = "Challenge Link Copied!";
      setTimeout(() => (copyChallengeBtn.textContent = "Copy Challenge Link"), 2000);
    };

    resultModal.classList.remove("hidden");
  }

  submitBtn.addEventListener("click", finishQuiz);
  backHomeBtn.addEventListener("click", () => {
    resultModal.classList.add("hidden");
    quizSection.classList.add("hidden");
    introSection.classList.remove("hidden");
  });

  restartBtn.addEventListener("click", () => {
    startQuiz();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (quizSection.classList.contains("hidden") || !resultModal.classList.contains("hidden")) return;
    if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const buttons = optionsListEl.querySelectorAll(".option-btn");
      if (buttons[idx] && !buttons[idx].disabled) buttons[idx].click();
    } else if (e.key.toLowerCase() === "b") {
      confidenceBtn.click();
    } else if (e.key === "Enter") {
      if (currentIndex < activeQuestions.length - 1) nextBtn.click();
      else submitBtn.click();
    }
  });
});
