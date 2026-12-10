# QuizMaster — Interactive Web Quiz Platform

QuizMaster (**MAGIC QUIZ**) is a lightweight, client-side web quiz application built with vanilla HTML, CSS, and JavaScript. It provides user registration and login backed by browser `localStorage`, an interactive timed quiz interface, question navigation, and an instant score summary modal—with zero build tools or backend dependencies required.

## Features

* **User Authentication (`index.html`, `register.html`, `auth.js`):**
  * Client-side login and registration forms with email format validation and a minimum 6-character password requirement.
  * Persists registered accounts (`quizUsers`) and active session state (`currentUser`) in `localStorage`.
  * Protected quiz route (`checkAuthentication()`) that verifies a user is logged in before starting a quiz.
* **Interactive Quiz Interface (`quiz.html`, `quiz-script.js`):**
  * Welcome/intro screen (`#quiz-intro`) with a **Start Quiz** trigger.
  * Real-time question progress indicator (`current-question` of `total-questions`).
  * Live count-up timer (`00:00`) tracking total completion time.
  * **Previous** and **Next** question navigation with preserved selections.
  * **Submit Quiz** flow with a **Results Modal** (`#result-modal`) displaying final score and feedback, plus a **Restart Quiz** option.
* **Modular Question Bank (`questions.js`):**
  * Stores multiple-choice questions in a structured `quizQuestions` array (`question`, four `options`, and `answer`), making it easy to add or edit questions.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | HTML5 |
| Styling | CSS3 (`style.css`, `auth-style.css`, `quiz-style.css`), Google Fonts (`Poppins`) |
| Logic | Vanilla JavaScript (`auth.js`, `quiz-script.js`, `questions.js`) |
| Persistence | Browser `localStorage` |

## Project Structure

```text
Quiz-platform/
├── index.html        # Landing & Login page
├── register.html     # New user registration page
├── quiz.html         # Main quiz interface (MAGIC QUIZ)
├── auth.js           # Registration, login, and session validation logic
├── questions.js      # Multiple-choice question bank (quizQuestions)
├── quiz-script.js    # Active quiz engine, timer, navigation, and results modal
├── script.js         # Standalone quiz script (legacy/simplified version)
├── style.css         # Shared base styles
├── auth-style.css    # Login and registration page styles
├── quiz-style.css    # Quiz container and modal styles
└── users.json        # Placeholder file (currently unused)
```

> **Note:** The repository also contains a `quiz project/` directory with a duplicate copy of these files. Use the root files when running or editing the application.

## Getting Started

Because QuizMaster uses only static frontend files, no installation or build step is needed.

### 1. Clone the Repository

```bash
git clone [https://github.com/harshitha-0531/Quiz-platform.git](https://github.com/harshitha-0531/Quiz-platform.git)
cd Quiz-platform
```

### 2. Run Locally

* **Option A (Direct Open):** Double-click `index.html` to open it directly in your browser.
* **Option B (Local Static Server — Recommended):**

```bash
# Using Python 3
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### 3. Demo Credentials

A default admin account is pre-seeded in `auth.js` for quick testing:

| Field | Value |
| :--- | :--- |
| Username | `admin` |
| Email | `admin@quiz.com` |
| Password | `admin123` |

You can also create a new account on `register.html`.

## Security & Architecture Notes

This project is designed as a frontend learning prototype:

* Credentials and quiz answers are stored client-side in `localStorage` and `questions.js`, which means they can be inspected via browser Developer Tools.
* For production use, migrate authentication, password hashing, and answer validation to a backend service.

## Roadmap

- [ ] Remove duplicate `quiz project/` folder, unused `users.json`, and legacy `script.js`.
- [ ] Add category selection, difficulty levels, and adaptive question progression.
- [ ] Introduce lifelines (*50/50*, *Time Freeze*) and streak/confidence-weighted scoring.
- [ ] Build an Admin Dashboard to create, edit, and import/export question sets.
- [ ] Connect a backend API (e.g., Node.js/Express or Firebase) for secure auth and global leaderboards.

## License

This project is open source. Add a `LICENSE` file (such as MIT) to specify usage terms.
