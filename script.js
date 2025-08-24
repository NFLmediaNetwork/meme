/* ========================
   GLOBAL HELPERS
======================== */
function $(selector) {
  return document.querySelector(selector);
}
function $all(selector) {
  return document.querySelectorAll(selector);
}

/* ========================
   DARK MODE TOGGLE
======================== */
const toggleThemeBtn = $("#toggle-theme");
if (toggleThemeBtn) {
  toggleThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });

  // Load from localStorage
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
}

/* ========================
   MODAL HANDLER
======================== */
$all("[data-modal]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-modal");
    $(target).classList.add("active");
  });
});

$all(".modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target.classList.contains("modal")) {
      modal.classList.remove("active");
    }
  });
});

/* ========================
   TOOLTIP
======================== */
$all(".tooltip").forEach(el => {
  const text = el.getAttribute("data-tooltip");
  if (text) {
    const span = document.createElement("span");
    span.className = "tooltip-text";
    span.innerText = text;
    el.appendChild(span);
  }
});

/* ========================
   CAROUSEL
======================== */
$all(".carousel").forEach(carousel => {
  const track = carousel.querySelector(".carousel-track");
  const items = carousel.querySelectorAll(".carousel-item");
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  let index = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % items.length;
      updateCarousel();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + items.length) % items.length;
      updateCarousel();
    });
  }
});

/* ========================
   NOTIFICATION SYSTEM
======================== */
function showNotification(message, type = "info") {
  const notif = document.createElement("div");
  notif.className = "notification show";
  notif.innerText = message;

  if (type === "success") notif.style.background = "#0f0";
  if (type === "error") notif.style.background = "#f00";
  if (type === "info") notif.style.background = "#222";

  document.body.appendChild(notif);

  setTimeout(() => {
    notif.remove();
  }, 5000);
}

/* ========================
   LIKE & XP SYSTEM
======================== */
let userXP = parseInt(localStorage.getItem("xp") || "0");

function addXP(amount) {
  userXP += amount;
  localStorage.setItem("xp", userXP);
  showNotification(`+${amount} XP! Total: ${userXP}`, "success");
}

$all(".like-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    let count = parseInt(btn.getAttribute("data-count") || "0");
    count++;
    btn.setAttribute("data-count", count);
    btn.innerText = `👍 ${count}`;
    addXP(5);
  });
});

/* ========================
   MEME FILTERING
======================== */
const memeFilter = $("#meme-filter");
if (memeFilter) {
  memeFilter.addEventListener("input", () => {
    const val = memeFilter.value.toLowerCase();
    $all(".meme-card").forEach(card => {
      if (card.innerText.toLowerCase().includes(val)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

/* ========================
   COMMENTS SYSTEM
======================== */
$all(".comment-form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const input = form.querySelector("input");
    const commentText = input.value.trim();
    if (!commentText) return;

    const commentList = form.parentElement.querySelector(".comment-list");
    const li = document.createElement("li");
    li.innerText = commentText;
    commentList.appendChild(li);

    input.value = "";
    addXP(2);
  });
});

/* ========================
   RANDOM FEED
======================== */
const feed = $("#social-feed");
if (feed) {
  const fakePosts = [
    "🤣 Cel mai tare meme!",
    "🔥 Noul trend a început!",
    "💡 Știați că...?",
    "📸 Poze noi din vacanță",
    "🚀 Urmează ceva mare!"
  ];

  setInterval(() => {
    const post = document.createElement("div");
    post.className = "feed-post";
    post.innerText = fakePosts[Math.floor(Math.random() * fakePosts.length)];
    feed.prepend(post);

    if (feed.children.length > 10) {
      feed.removeChild(feed.lastChild);
    }
  }, 5000);
}

/* ========================
   FORM VALIDATION (CONTACT)
======================== */
$all("form.validate").forEach(form => {
  form.addEventListener("submit", e => {
    let valid = true;
    form.querySelectorAll("input[required], textarea[required]").forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = "red";
      } else {
        field.style.borderColor = "";
      }
    });
    if (!valid) {
      e.preventDefault();
      showNotification("Te rog completează toate câmpurile!", "error");
    }
  });
});

/* ========================
   SCROLL ANIMATIONS
======================== */
$all(".reveal").forEach(el => {
  const revealOnScroll = () => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});
/* ========================
   DRAG & DROP UPLOAD
======================== */
const dropZone = $("#drop-zone");
if (dropZone) {
  dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("dragging");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragging");
  });

  dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("dragging");

    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = ev => {
          const img = document.createElement("img");
          img.src = ev.target.result;
          img.className = "uploaded-img";
          $("#upload-preview").appendChild(img);
        };
        reader.readAsDataURL(file);
        addXP(10);
      } else {
        showNotification("Fișier invalid! Trebuie să fie imagine.", "error");
      }
    });
  });
}

/* ========================
   INFINITE SCROLL MEMES
======================== */
const memeContainer = $("#meme-container");
if (memeContainer) {
  let memeCount = 0;
  function loadMoreMemes() {
    for (let i = 0; i < 5; i++) {
      const card = document.createElement("div");
      card.className = "meme-card reveal";
      card.innerText = `🔥 Meme ${++memeCount}`;
      memeContainer.appendChild(card);
    }
  }

  window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
      loadMoreMemes();
    }
  });

  loadMoreMemes(); // load first batch
}

/* ========================
   FAKE CHAT SYSTEM
======================== */
const chatForm = $("#chat-form");
const chatBox = $("#chat-box");
if (chatForm && chatBox) {
  chatForm.addEventListener("submit", e => {
    e.preventDefault();
    const input = chatForm.querySelector("input");
    const msg = input.value.trim();
    if (!msg) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg user";
    userMsg.innerText = msg;
    chatBox.appendChild(userMsg);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // bot response
    setTimeout(() => {
      const botMsg = document.createElement("div");
      botMsg.className = "chat-msg bot";
      const responses = [
        "🤣 Haha, bună asta!",
        "🔥 Exact ce trebuia!",
        "💡 Nu m-am gândit la asta.",
        "😎 Respect!"
      ];
      botMsg.innerText = responses[Math.floor(Math.random() * responses.length)];
      chatBox.appendChild(botMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
  });
}

/* ========================
   LEADERBOARD SYSTEM
======================== */
const leaderboard = $("#leaderboard");
if (leaderboard) {
  const users = JSON.parse(localStorage.getItem("leaderboard") || "[]");

  function updateLeaderboard() {
    leaderboard.innerHTML = "";
    users.sort((a, b) => b.xp - a.xp).slice(0, 10).forEach((user, i) => {
      const row = document.createElement("div");
      row.className = "leader-row";
      row.innerText = `#${i + 1} ${user.name} — ${user.xp} XP`;
      leaderboard.appendChild(row);
    });
  }

  function addUserXP(name, xp) {
    let user = users.find(u => u.name === name);
    if (!user) {
      user = { name, xp: 0 };
      users.push(user);
    }
    user.xp += xp;
    localStorage.setItem("leaderboard", JSON.stringify(users));
    updateLeaderboard();
  }

  // Example: auto add points to "Guest"
  addUserXP("Guest", 50);
  updateLeaderboard();
}

/* ========================
   MINI GAME: CLICKER
======================== */
const clickerBtn = $("#clicker-btn");
const clickerScore = $("#clicker-score");
let score = parseInt(localStorage.getItem("clicker") || "0");
if (clickerBtn && clickerScore) {
  clickerScore.innerText = score;

  clickerBtn.addEventListener("click", () => {
    score++;
    clickerScore.innerText = score;
    localStorage.setItem("clicker", score);
    if (score % 10 === 0) {
      showNotification(`🔥 Ai ajuns la ${score} clickuri!`, "success");
      addXP(20);
    }
  });
}

/* ========================
   MINI GAME: REACTION TEST
======================== */
const reactionBtn = $("#reaction-btn");
const reactionBox = $("#reaction-box");
let startTime;
if (reactionBtn && reactionBox) {
  reactionBtn.addEventListener("click", () => {
    reactionBox.innerText = "Pregătește-te...";
    setTimeout(() => {
      reactionBox.innerText = "CLICK ACUM!";
      startTime = Date.now();
    }, Math.random() * 3000 + 1000);
  });

  reactionBox.addEventListener("click", () => {
    if (reactionBox.innerText === "CLICK ACUM!") {
      const reactionTime = Date.now() - startTime;
      reactionBox.innerText = `Timpul tău: ${reactionTime}ms`;
      showNotification(`⏱️ ${reactionTime}ms!`, "info");
      addXP(Math.max(1, 500 - reactionTime));
    }
  });
}
/* ========================
   USER PROFILE SYSTEM
======================== */
const profileName = $("#profile-name");
const profileAvatar = $("#profile-avatar");
const avatarInput = $("#avatar-input");

let userProfile = JSON.parse(localStorage.getItem("userProfile") || '{"name":"Guest","avatar":""}');

function renderProfile() {
  if (profileName) profileName.innerText = userProfile.name;
  if (profileAvatar && userProfile.avatar) {
    profileAvatar.src = userProfile.avatar;
  }
}

if (avatarInput) {
  avatarInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = ev => {
        userProfile.avatar = ev.target.result;
        localStorage.setItem("userProfile", JSON.stringify(userProfile));
        renderProfile();
      };
      reader.readAsDataURL(file);
    }
  });
}

renderProfile();

/* ========================
   QUIZ GAME
======================== */
const quizStart = $("#quiz-start");
const quizBox = $("#quiz-box");
const quizQuestions = [
  { q: "Cine a inventat WWW?", a: "Tim Berners-Lee", o: ["Elon Musk", "Tim Berners-Lee", "Bill Gates", "Steve Jobs"] },
  { q: "Ce limbaj rulează în browser?", a: "JavaScript", o: ["Python", "Java", "C++", "JavaScript"] },
  { q: "Cât e 2+2?", a: "4", o: ["3", "4", "5", "22"] }
];
let quizIndex = 0;
let quizScore = 0;

function loadQuiz() {
  if (quizIndex >= quizQuestions.length) {
    quizBox.innerHTML = `<h3>Ai terminat! Scor: ${quizScore}/${quizQuestions.length}</h3>`;
    addXP(quizScore * 10);
    return;
  }
  const q = quizQuestions[quizIndex];
  quizBox.innerHTML = `<h3>${q.q}</h3>`;
  q.o.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "quiz-btn";
    btn.innerText = opt;
    btn.addEventListener("click", () => {
      if (opt === q.a) {
        quizScore++;
        showNotification("✔️ Corect!", "success");
      } else {
        showNotification("❌ Greșit!", "error");
      }
      quizIndex++;
      loadQuiz();
    });
    quizBox.appendChild(btn);
  });
}

if (quizStart) {
  quizStart.addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    loadQuiz();
  });
}

/* ========================
   MEMORY GAME
======================== */
const memoryBoard = $("#memory-board");
if (memoryBoard) {
  const icons = ["🔥", "😎", "🤣", "🚀", "🎉", "💡"];
  let cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
  let firstCard = null;
  let lockBoard = false;

  cards.forEach(icon => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.innerHTML = `<span class="front">${icon}</span><span class="back">❓</span>`;
    card.addEventListener("click", () => {
      if (lockBoard || card.classList.contains("flipped")) return;
      card.classList.add("flipped");
      if (!firstCard) {
        firstCard = card;
      } else {
        if (firstCard.querySelector(".front").innerText === card.querySelector(".front").innerText) {
          showNotification("✅ Match!", "success");
          addXP(15);
          firstCard = null;
        } else {
          lockBoard = true;
          setTimeout(() => {
            card.classList.remove("flipped");
            firstCard.classList.remove("flipped");
            firstCard = null;
            lockBoard = false;
          }, 1000);
        }
      }
    });
    memoryBoard.appendChild(card);
  });
}

/* ========================
   TIC TAC TOE
======================== */
const tttBoard = $("#ttt-board");
if (tttBoard) {
  let tttCells = [];
  let tttTurn = "X";

  function checkWinner() {
    const combos = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for (let combo of combos) {
      if (tttCells[combo[0]].innerText &&
          tttCells[combo[0]].innerText === tttCells[combo[1]].innerText &&
          tttCells[combo[0]].innerText === tttCells[combo[2]].innerText) {
        showNotification(`🏆 ${tttTurn} a câștigat!`, "success");
        addXP(30);
        return true;
      }
    }
    return false;
  }

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "ttt-cell";
    cell.addEventListener("click", () => {
      if (!cell.innerText) {
        cell.innerText = tttTurn;
        if (checkWinner()) return;
        tttTurn = tttTurn === "X" ? "O" : "X";
      }
    });
    tttBoard.appendChild(cell);
    tttCells.push(cell);
  }
}

/* ========================
   SAVE EVERYTHING
======================== */
window.addEventListener("beforeunload", () => {
  localStorage.setItem("userProfile", JSON.stringify(userProfile));
});
/* ========================
   SHOP & INVENTORY SYSTEM
======================== */
const shopItems = [
  { id: 1, name: "👑 Crown", price: 100, desc: "Arată că ești rege!" },
  { id: 2, name: "🔥 Flame", price: 200, desc: "Spirit aprins!" },
  { id: 3, name: "😎 Shades", price: 150, desc: "Cool factor." },
  { id: 4, name: "🚀 Rocket", price: 300, desc: "Boost infinit." }
];
let inventory = JSON.parse(localStorage.getItem("inventory") || "[]");

const shopContainer = $("#shop-container");
const invContainer = $("#inventory-container");

function renderShop() {
  if (!shopContainer) return;
  shopContainer.innerHTML = "";
  shopItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "shop-item";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p>💰 ${item.price} XP</p>
      <button>Buy</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      if (userXP >= item.price) {
        userXP -= item.price;
        inventory.push(item);
        localStorage.setItem("inventory", JSON.stringify(inventory));
        updateXPDisplay();
        renderInventory();
        showNotification(`✅ Ai cumpărat ${item.name}`, "success");
      } else {
        showNotification("❌ Nu ai destul XP!", "error");
      }
    });
    shopContainer.appendChild(card);
  });
}

function renderInventory() {
  if (!invContainer) return;
  invContainer.innerHTML = "";
  inventory.forEach(item => {
    const card = document.createElement("div");
    card.className = "inv-item";
    card.innerText = `${item.name} (${item.desc})`;
    invContainer.appendChild(card);
  });
}

renderShop();
renderInventory();

/* ========================
   BADGES & ACHIEVEMENTS
======================== */
let achievements = JSON.parse(localStorage.getItem("achievements") || "[]");
const achContainer = $("#achievements");

function unlockAchievement(name, desc) {
  if (achievements.find(a => a.name === name)) return;
  achievements.push({ name, desc });
  localStorage.setItem("achievements", JSON.stringify(achievements));
  renderAchievements();
  showNotification(`🏆 Achievement unlocked: ${name}`, "success");
}

function renderAchievements() {
  if (!achContainer) return;
  achContainer.innerHTML = "";
  achievements.forEach(a => {
    const badge = document.createElement("div");
    badge.className = "achievement";
    badge.innerHTML = `<strong>${a.name}</strong><p>${a.desc}</p>`;
    achContainer.appendChild(badge);
  });
}

renderAchievements();

/* Example triggers */
setTimeout(() => unlockAchievement("First Visit", "Ai intrat pe site pentru prima dată!"), 2000);
if (inventory.length >= 1) unlockAchievement("Shopper", "Ai cumpărat primul obiect!");
if (localStorage.getItem("clicker") >= 50) unlockAchievement("Click Master", "Ai dat 50 clickuri!");

/* ========================
   DAILY LOGIN REWARDS
======================== */
const dailyBtn = $("#daily-reward");
const lastLogin = localStorage.getItem("lastLogin");
const today = new Date().toDateString();

if (dailyBtn) {
  if (lastLogin === today) {
    dailyBtn.innerText = "Ai luat recompensa de azi!";
    dailyBtn.disabled = true;
  } else {
    dailyBtn.addEventListener("click", () => {
      const reward = Math.floor(Math.random() * 100) + 50;
      userXP += reward;
      updateXPDisplay();
      localStorage.setItem("lastLogin", today);
      showNotification(`🎁 Daily Reward: +${reward} XP!`, "success");
      dailyBtn.innerText = "Ai luat recompensa de azi!";
      dailyBtn.disabled = true;
    });
  }
}

/* ========================
   DAILY TASKS SYSTEM
======================== */
const tasks = [
  { id: 1, text: "Votează un meme", xp: 30 },
  { id: 2, text: "Scrie un mesaj în chat", xp: 20 },
  { id: 3, text: "Joacă un mini-game", xp: 40 }
];
const tasksContainer = $("#daily-tasks");
let completedTasks = JSON.parse(localStorage.getItem("completedTasks") || "[]");

function renderTasks() {
  if (!tasksContainer) return;
  tasksContainer.innerHTML = "";
  tasks.forEach(task => {
    const taskEl = document.createElement("div");
    taskEl.className = "task";
    taskEl.innerHTML = `
      <span>${task.text}</span>
      <button ${completedTasks.includes(task.id) ? "disabled" : ""}>
        ${completedTasks.includes(task.id) ? "Done ✅" : "Complete"}
      </button>
    `;
    taskEl.querySelector("button").addEventListener("click", () => {
      if (!completedTasks.includes(task.id)) {
        addXP(task.xp);
        completedTasks.push(task.id);
        localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
        renderTasks();
        unlockAchievement("Task Master", "Ai completat o sarcină zilnică!");
      }
    });
    tasksContainer.appendChild(taskEl);
  });
}
renderTasks();

/* ========================
   EXTRA: RANDOM EVENTS
======================== */
function randomEvent() {
  const chance = Math.random();
  if (chance < 0.2) {
    addXP(50);
    showNotification("⚡ Bonus random: +50 XP!", "success");
  } else if (chance > 0.95) {
    userXP = Math.max(0, userXP - 20);
    updateXPDisplay();
    showNotification("💀 Ai pierdut 20 XP într-un bug cosmic!", "error");
  }
}
setInterval(randomEvent, 60000); // every minute random event
