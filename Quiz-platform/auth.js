const USERS_KEY = "quizUsers";
const CURRENT_USER_KEY = "currentUser";

function seedDefaultUsers() {
  const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "null");
  if (!existing || !Array.isArray(existing) || existing.length === 0) {
    const defaultUsers = [
      {
        username: "admin",
        email: "admin@quiz.com",
        password: "admin123",
        role: "admin",
        bestScore: 0
      }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
}

function getUsers() {
  seedDefaultUsers();
  return JSON.parse(localStorage.getItem(USERS_KEY));
}

function showAuthMessage(text, type) {
  const el = document.getElementById("auth-message");
  if (!el) return;
  el.textContent = text;
  el.className = `auth-message ${type}`;
}

function checkAuthentication() {
  const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
  if (!user) {
    window.location.href = "index.html";
    return null;
  }
  return user;
}

function updateUserBestScore(score) {
  const current = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
  if (!current) return;
  const users = getUsers();
  const idx = users.findIndex((u) => u.username === current.username);
  if (idx !== -1 && score > (users[idx].bestScore || 0)) {
    users[idx].bestScore = score;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    current.bestScore = score;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(current));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  seedDefaultUsers();

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const identifier = document.getElementById("login-username").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      const users = getUsers();

      const matched = users.find(
        (u) =>
          (u.username.toLowerCase() === identifier || u.email.toLowerCase() === identifier) &&
          u.password === password
      );

      if (!matched) {
        showAuthMessage("Invalid username/email or password.", "error");
        return;
      }

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(matched));
      showAuthMessage("Login successful! Redirecting...", "success");
      setTimeout(() => {
        window.location.href = "quiz.html";
      }, 400);
    });
  }

  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("reg-username").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const password = document.getElementById("reg-password").value;

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAuthMessage("Please enter a valid email address.", "error");
        return;
      }
      if (password.length < 6) {
        showAuthMessage("Password must be at least 6 characters long.", "error");
        return;
      }

      const users = getUsers();
      const exists = users.some(
        (u) => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase()
      );
      if (exists) {
        showAuthMessage("Username or email is already registered.", "error");
        return;
      }

      const newUser = { username, email, password, role: "player", bestScore: 0 };
      users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      showAuthMessage("Account created! Redirecting to login...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 700);
    });
  }
});
