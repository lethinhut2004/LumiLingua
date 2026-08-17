/*
  LumiLingua - AUTH DEMO
*/

const USERS_KEY = "lumilingua_users_v2";
const SESSION_KEY = "lumilingua_current_user_v2";

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function cleanName(name) {
  return String(name || "").trim().replace(/\s+/g, " ");
}

function makeUserId(email) {
  return btoa(unescape(encodeURIComponent(email))).replace(/[^a-zA-Z0-9]/g, "").slice(0, 30) + Date.now();
}

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getCurrentUser() {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;

  const users = loadUsers();
  const user = Object.values(users).find(item => item.id === id);
  return user || null;
}

function getDisplayName(user) {
  return cleanName(user?.displayName) || user?.email?.split("@")[0] || "Bạn";
}

function register(displayName, email, password) {
  const name = cleanName(displayName);
  const normalizedEmail = normalizeEmail(email);

  if (name.length < 2) {
    return { ok: false, message: "Tên hiển thị cần ít nhất 2 ký tự." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { ok: false, message: "Email chưa đúng định dạng." };
  }

  if (String(password).length < 6) {
    return { ok: false, message: "Mật khẩu cần ít nhất 6 ký tự." };
  }

  const users = loadUsers();

  if (users[normalizedEmail]) {
    return { ok: false, message: "Email này đã được đăng ký. Hãy đăng nhập." };
  }

  const user = {
    id: makeUserId(normalizedEmail),
    displayName: name,
    email: normalizedEmail,
    password: String(password),
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    progress: {
      hsk: 0,
      english: 0,
      toeic: 0
    },
    vocabulary: 0,
    grammar: 0,
    listening: 0,
    tests: 0,
    createdAt: new Date().toISOString()
  };

  users[normalizedEmail] = user;
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, user.id);

  return { ok: true, user, message: "Tạo tài khoản thành công!" };
}

function login(email, password) {
  const normalizedEmail = normalizeEmail(email);
  const users = loadUsers();
  const user = users[normalizedEmail];

  if (!user || user.password !== String(password)) {
    return { ok: false, message: "Email hoặc mật khẩu không đúng." };
  }

  localStorage.setItem(SESSION_KEY, user.id);
  return { ok: true, user };
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "login.html";
}

function updateUser(mutator) {
  const current = getCurrentUser();
  if (!current) return null;

  const users = loadUsers();
  const updated = JSON.parse(JSON.stringify(current));
  mutator(updated);
  users[updated.email] = updated;
  saveUsers(users);
  return updated;
}

function addXP(amount, reason = "") {
  const user = updateUser(user => {
    user.xp = Math.max(0, Number(user.xp || 0) + Number(amount || 0));
  });

  if (reason && typeof showToast === "function") {
    showToast(`+${amount} XP · ${reason} ⭐`);
  }

  return user;
}

function recordStudy() {
  const today = getTodayKey();
  const yesterday = yesterdayKey();

  return updateUser(user => {
    if (user.lastStudyDate === today) return;

    if (user.lastStudyDate === yesterday) {
      user.streak = Number(user.streak || 0) + 1;
    } else {
      user.streak = 1;
    }

    user.lastStudyDate = today;
    user.xp = Number(user.xp || 0) + 10;
  });
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    window.location.replace("login.html");
    return null;
  }
  return user;
}

function requireLoggedOut() {
  if (getCurrentUser()) {
    window.location.replace("dashboard.html");
  }
}

window.LumiAuth = {
  loadUsers,
  getCurrentUser,
  getDisplayName,
  register,
  login,
  logout,
  updateUser,
  addXP,
  recordStudy,
  requireLogin,
  requireLoggedOut,
  getTodayKey
};