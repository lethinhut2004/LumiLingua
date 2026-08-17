/*
  LUMILINGUA DASHBOARD
*/

const state = {
  xp: 0,
  streak: 0,
  timerSeconds: 15 * 60,
  timerRunning: false,
  timerInterval: null,
  user: null
};

const sectionData = {
  vocabulary: {
    icon: "📚", kicker: "VOCABULARY", title: "Từ vựng",
    description: "Học từ mới theo ngôn ngữ, cấp độ và chủ đề.",
    cards: [
      ["🇨🇳", "Tiếng Trung · HSK", "HSK 1 → HSK 6 · Từ vựng theo cấp độ"],
      ["🇬🇧", "English Vocabulary", "Từ vựng cơ bản → nâng cao"],
      ["🎯", "Từ vựng theo chủ đề", "Du lịch · Công việc · Đời sống · Cảm xúc"],
      ["🔁", "Ôn tập từ đã học", "Ôn lại những từ bạn dễ quên"],
      ["⭐", "Từ yêu thích", "Danh sách từ bạn đã lưu"],
      ["🧠", "Flashcard", "Học nhanh bằng thẻ ghi nhớ"]
    ]
  },
  grammar: {
    icon: "📖", kicker: "GRAMMAR", title: "Ngữ pháp",
    description: "Từng bước xây nền ngữ pháp tiếng Trung và tiếng Anh.",
    cards: [
      ["中", "HSK 1–2", "Cấu trúc câu cơ bản"],
      ["中", "HSK 3–4", "Câu phức · liên từ · bổ ngữ"],
      ["中", "HSK 5–6", "Cấu trúc nâng cao"],
      ["EN", "English Grammar", "Tenses · clauses · sentence patterns"],
      ["✓", "Bài luyện tập", "Làm bài và xem giải thích"],
      ["📌", "Ngữ pháp đã lưu", "Những điểm cần ôn lại"]
    ]
  },
  listening: {
    icon: "🎧", kicker: "LISTENING", title: "Luyện nghe",
    description: "Nghe theo cấp độ và tốc độ phù hợp.",
    cards: [
      ["🎧", "HSK Listening", "Nghe hội thoại theo HSK 1–6"],
      ["🇬🇧", "English Listening", "Nghe hội thoại và tình huống"],
      ["🎯", "TOEIC Listening", "Part 1 · Part 2 · Part 3 · Part 4"],
      ["🐢", "Slow Mode", "Nghe chậm để bắt âm"],
      ["⚡", "Normal Mode", "Tốc độ tự nhiên"],
      ["📝", "Nghe & điền", "Luyện nghe kết hợp từ vựng"]
    ]
  },
  speaking: {
    icon: "🎙️", kicker: "SPEAKING", title: "Luyện nói",
    description: "Luyện phản xạ nói qua chủ đề thực tế.",
    cards: [
      ["🗣️", "Hội thoại tiếng Trung", "Chào hỏi · mua sắm · du lịch · công việc"],
      ["🇬🇧", "English Speaking", "Everyday English"],
      ["🎭", "Role-play", "Nhập vai các tình huống"],
      ["🔊", "Shadowing", "Nghe và nói theo"],
      ["💬", "Câu mẫu", "Mẫu câu dùng trong giao tiếp"],
      ["⭐", "Chủ đề yêu thích", "Luyện những chủ đề bạn quan tâm"]
    ]
  },
  reading: {
    icon: "📘", kicker: "READING", title: "Đọc hiểu",
    description: "Đọc từ đoạn ngắn đến bài đọc theo cấp độ.",
    cards: [
      ["🇨🇳", "Chinese Reading", "Đọc hiểu theo HSK"],
      ["🇬🇧", "English Reading", "Đọc theo CEFR"],
      ["📰", "Bài đọc ngắn", "Đọc nhanh mỗi ngày"],
      ["🔎", "Từ vựng trong ngữ cảnh", "Học từ qua câu thật"],
      ["📝", "Câu hỏi đọc hiểu", "Kiểm tra sau mỗi bài"],
      ["⭐", "Bài đã lưu", "Ôn lại bài yêu thích"]
    ]
  },
  writing: {
    icon: "✏️", kicker: "WRITING", title: "Luyện viết",
    description: "Viết câu, đoạn văn và bài luận từng bước.",
    cards: [
      ["中", "Chinese Writing", "Viết câu tiếng Trung"],
      ["🇬🇧", "English Writing", "Câu · đoạn · bài luận"],
      ["🧩", "Sắp xếp câu", "Luyện cấu trúc câu"],
      ["💡", "Prompt luyện viết", "Gợi ý chủ đề mỗi ngày"],
      ["🔎", "Tự kiểm tra", "Kiểm tra lỗi cơ bản"],
      ["⭐", "Bài đã lưu", "Kho bài viết của bạn"]
    ]
  },
  tests: {
    icon: "📝", kicker: "TESTS", title: "Bài kiểm tra",
    description: "Kiểm tra nhanh và theo dõi tiến bộ.",
    cards: [
      ["🇨🇳", "HSK Mini Test", "Kiểm tra từ vựng và ngữ pháp"],
      ["🎯", "TOEIC Mini Test", "Listening + Reading"],
      ["🇬🇧", "English Test", "Kiểm tra tổng hợp"],
      ["⚡", "Quick Test", "5 phút kiểm tra nhanh"],
      ["🏆", "Challenge", "Thử thách điểm cao"],
      ["📊", "Lịch sử kết quả", "Xem các lần làm bài"]
    ]
  },
  hsk: {
    icon: "🇨🇳", kicker: "HSK 1–6", title: "HSK",
    description: "Lộ trình tiếng Trung từ HSK 1 đến HSK 6.",
    cards: [
      ["1", "HSK 1", "Nền tảng cơ bản"], ["2", "HSK 2", "Giao tiếp thường ngày"],
      ["3", "HSK 3", "Mở rộng vốn từ"], ["4", "HSK 4", "Giao tiếp độc lập"],
      ["5", "HSK 5", "Đọc hiểu nâng cao"], ["6", "HSK 6", "Trình độ nâng cao"]
    ]
  },
  toeic: {
    icon: "🎯", kicker: "TOEIC", title: "TOEIC",
    description: "Học theo Part và mục tiêu điểm.",
    cards: [
      ["1", "Part 1", "Photographs"], ["2", "Part 2", "Question – Response"],
      ["3", "Part 3", "Conversations"], ["4", "Part 4", "Talks"],
      ["5", "Part 5–6", "Incomplete Sentences · Text Completion"], ["7", "Part 7", "Reading Comprehension"]
    ]
  },
  english: {
    icon: "🇬🇧", kicker: "ENGLISH", title: "Học tiếng Anh",
    description: "Một lộ trình tiếng Anh riêng bên cạnh HSK và TOEIC.",
    cards: [
      ["📚", "Vocabulary", "Từ vựng theo chủ đề và trình độ"],
      ["📖", "Grammar", "Ngữ pháp từ cơ bản đến nâng cao"],
      ["🎧", "Listening", "Nghe theo cấp độ"],
      ["📘", "Reading", "Đọc hiểu và từ vựng trong ngữ cảnh"],
      ["🎙️", "Speaking", "Phản xạ giao tiếp"],
      ["✏️", "Writing", "Viết câu, đoạn văn và bài luận"]
    ]
  },
  achievements: {
    icon: "🏆", kicker: "ACHIEVEMENTS", title: "Thành tích",
    description: "Mỗi bước nhỏ đều đáng được ghi nhận.",
    cards: [
      ["🔥", "Streak", "Duy trì thói quen học mỗi ngày"],
      ["⭐", "XP", "Tổng điểm kinh nghiệm"],
      ["🌸", "Daily Learner", "Hoàn thành mục tiêu hằng ngày"],
      ["📚", "Vocabulary Star", "Học nhiều từ mới"],
      ["🎧", "Listening Explorer", "Hoàn thành bài nghe"],
      ["🏆", "HSK Journey", "Đang trên hành trình HSK 1–6"]
    ]
  },
  settings: {
    icon: "⚙️", kicker: "ACCOUNT", title: "Tài khoản",
    description: "Thông tin và dữ liệu học tập của tài khoản hiện tại.",
    cards: []
  }
};

function $(id) {
  return document.getElementById(id);
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2500);
}

function percent(value) {
  return Math.max(0, Math.min(100, Number(value || 0)));
}

function updateStats() {
  if (!state.user) return;

  state.xp = Number(state.user.xp || 0);
  state.streak = Number(state.user.streak || 0);

  if ($("xpTop")) $("xpTop").textContent = state.xp;
  if ($("streakTop")) $("streakTop").textContent = state.streak;
  if ($("streakSide")) $("streakSide").textContent = `${state.streak} ngày`;
  if ($("xpSide")) $("xpSide").textContent = state.xp;

  const hsk = percent(state.user.progress?.hsk);
  const english = percent(state.user.progress?.english);
  const toeic = percent(state.user.progress?.toeic);

  const pathBars = document.querySelectorAll(".path-progress span");
  const pathLabels = document.querySelectorAll(".path-title span");
  const pathNotes = document.querySelectorAll(".path-content small");

  if (pathBars[0]) pathBars[0].style.width = `${hsk}%`;
  if (pathBars[1]) pathBars[1].style.width = `${english}%`;
  if (pathBars[2]) pathBars[2].style.width = `${toeic}%`;

  if (pathLabels[0]) pathLabels[0].textContent = `${hsk}%`;
  if (pathLabels[1]) pathLabels[1].textContent = `${english}%`;
  if (pathLabels[2]) pathLabels[2].textContent = `${toeic}%`;

  if (pathNotes[0]) pathNotes[0].textContent = `Tiến độ HSK hiện tại · ${hsk}%`;
  if (pathNotes[1]) pathNotes[1].textContent = `Vocabulary · Grammar · Listening · Reading · Speaking · Writing · ${english}%`;
  if (pathNotes[2]) pathNotes[2].textContent = `Listening + Reading · Mục tiêu 800+ · ${toeic}%`;

  const welcome = $("welcomeName");
  const profile = $("profileName");
  const name = LumiAuth.getDisplayName(state.user);
  if (welcome) welcome.textContent = `${name}!`;
  if (profile) profile.textContent = name;
}

function saveAndRefresh() {
  state.user = LumiAuth.getCurrentUser();
  updateStats();
}

function setActiveNav(section) {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.section === section);
  });
}

function openSection(section) {
  const homeView = $("homeView");
  const contentView = $("contentView");

  if (!homeView || !contentView) return;

  if (section === "home") {
    contentView.classList.add("hidden");
    homeView.classList.remove("hidden");
    setActiveNav("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const data = sectionData[section];
  if (!data) {
    showToast("Phần này đang được LumiLingua phát triển 🌸");
    return;
  }

  homeView.classList.add("hidden");
  contentView.classList.remove("hidden");

  $("contentIcon").textContent = data.icon;
  $("contentKicker").textContent = data.kicker;
  $("contentTitle").textContent = data.title;
  $("contentDescription").textContent = data.description;

  const contentCards = $("contentCards");

  if (section === "settings") {
    const user = LumiAuth.getCurrentUser();
    contentCards.innerHTML = `
      <div class="content-option static-option"><div class="option-icon">👤</div><h3>${escapeHtml(LumiAuth.getDisplayName(user))}</h3><p>${escapeHtml(user?.email || "")}</p></div>
      <div class="content-option static-option"><div class="option-icon">⭐</div><h3>${state.xp} XP</h3><p>Điểm kinh nghiệm của tài khoản này.</p></div>
      <div class="content-option static-option"><div class="option-icon">🔥</div><h3>${state.streak} ngày</h3><p>Streak hiện tại.</p></div>
    `;
  } else {
    contentCards.innerHTML = data.cards.map(card => `
      <button class="content-option" data-option="${escapeHtml(card[1])}">
        <div class="option-icon">${card[0]}</div>
        <h3>${escapeHtml(card[1])}</h3>
        <p>${escapeHtml(card[2])}</p>
      </button>
    `).join("");
  }

  setActiveNav(section);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  }[char]));
}

function rewardLearning(section) {
  const user = LumiAuth.updateUser(user => {
    user.xp = Number(user.xp || 0) + 10;
    if (!user.progress) user.progress = { hsk: 0, english: 0, toeic: 0 };

    if (section === "hsk" || section === "vocabulary" || section === "grammar") {
      user.progress.hsk = Math.min(100, Number(user.progress.hsk || 0) + 2);
    } else if (section === "english" || section === "reading" || section === "speaking" || section === "writing") {
      user.progress.english = Math.min(100, Number(user.progress.english || 0) + 2);
    } else if (section === "toeic" || section === "tests") {
      user.progress.toeic = Math.min(100, Number(user.progress.toeic || 0) + 2);
    }
  });

  state.user = user;
  updateStats();
  showToast("+10 XP · Tiến độ đã được lưu cho tài khoản này ⭐");
}

function setupTimer() {
  const display = $("timerDisplay");
  const button = $("timerButton");
  if (!display || !button) return;

  function renderTimer() {
    const minutes = Math.floor(state.timerSeconds / 60).toString().padStart(2, "0");
    const seconds = (state.timerSeconds % 60).toString().padStart(2, "0");
    display.textContent = `${minutes}:${seconds}`;
  }

  button.addEventListener("click", () => {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      button.textContent = "Tiếp tục";
      showToast("Đã tạm dừng timer ⏸️");
      return;
    }

    state.timerRunning = true;
    button.textContent = "Tạm dừng";

    state.timerInterval = setInterval(() => {
      state.timerSeconds -= 1;
      renderTimer();

      if (state.timerSeconds <= 0) {
        clearInterval(state.timerInterval);
        state.timerRunning = false;
        state.timerSeconds = 15 * 60;
        button.textContent = "Bắt đầu";
        LumiAuth.recordStudy();
        saveAndRefresh();
        showToast("Hoàn thành 15 phút! +10 XP và cập nhật streak 🔥");
        renderTimer();
      }
    }, 1000);
  });

  renderTimer();
}

function setupEvents() {
  document.addEventListener("click", event => {
    const target = event.target.closest("[data-section]");
    if (target) {
      const section = target.dataset.section;
      openSection(section);
      return;
    }

    const option = event.target.closest(".content-option[data-option]");
    if (option) {
      const name = option.dataset.option;
      const section = Object.keys(sectionData).find(key => sectionData[key].cards?.some(card => card[1] === name));
      rewardLearning(section || "vocabulary");
      showToast(`${name} đã được chọn 🌸`);
    }
  });

  $("backHome")?.addEventListener("click", () => openSection("home"));

  $("bellButton")?.addEventListener("click", () => {
    showToast("Bạn không có thông báo mới 🔔");
  });

  $("profileButton")?.addEventListener("click", () => {
    const user = LumiAuth.getCurrentUser();
    showToast(`Xin chào ${LumiAuth.getDisplayName(user)}! 🌷`);
  });

  $("logoutButton")?.addEventListener("click", () => {
    showToast("Đang đăng xuất... 🌸");
    setTimeout(() => {
      LumiAuth.logout();
    }, 400);
  });

  const searchInput = $("searchInput");
  searchInput?.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    const keyword = searchInput.value.trim().toLowerCase();

    if (!keyword) {
      showToast("Hãy nhập từ khóa bạn muốn tìm nhé 🔎");
      return;
    }

    const matches = Object.entries(sectionData).filter(([, section]) =>
      `${section.title} ${section.description} ${section.cards.flat().join(" ")}`.toLowerCase().includes(keyword)
    );

    if (matches.length) {
      openSection(matches[0][0]);
      showToast(`Đã tìm thấy nội dung liên quan đến “${searchInput.value}” 🔎`);
    } else {
      showToast(`Chưa tìm thấy “${searchInput.value}”`);
    }
  });

  $("shuffleTopics")?.addEventListener("click", () => {
    const topics = [
      ["🌏", "Du lịch", "28 bài học", "travel"],
      ["☕", "Đời sống", "30 bài học", "city"],
      ["💼", "Công việc", "25 bài học", "work"],
      ["💗", "Cảm xúc", "18 bài học", "love"]
    ];

    const shuffled = [...topics].sort(() => Math.random() - 0.5);
    const grid = $("topicGrid");
    if (!grid) return;

    grid.innerHTML = shuffled.map(topic => `
      <button class="topic-card ${topic[3]}" data-topic="${escapeHtml(topic[1])}">
        <span>${topic[0]}</span><strong>${escapeHtml(topic[1])}</strong><small>${topic[2]}</small>
      </button>
    `).join("");

    showToast("Đã đổi chủ đề cho bạn 🌸");
  });

  $("topicGrid")?.addEventListener("click", event => {
    const topic = event.target.closest(".topic-card");
    if (!topic) return;
    rewardLearning("vocabulary");
    showToast(`Chủ đề “${topic.dataset.topic}” đã được chọn ✨`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const user = LumiAuth.getCurrentUser();
  if (user) {
    state.user = user;
    updateStats();
  }

  setupEvents();
  setupTimer();

  if (/dashboard\.html$/i.test(window.location.pathname) && !user) {
    window.location.replace("login.html");
  }
});