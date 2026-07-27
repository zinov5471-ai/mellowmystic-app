// ============================================================
// Telegram WebApp init
// ============================================================
const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
  tg.ready();
  tg.expand();
}

// ============================================================
// Navigation state
// ============================================================
const views = ["home", "lessons", "lesson-detail", "gallery", "category-detail"];
let history = ["home"];
let currentLesson = null;
let currentStep = 0;
let currentCategory = null;

const pageTitles = {
  home: "MellowMystic",
  lessons: "Уроки рисования",
  "lesson-detail": "Урок",
  gallery: "Раскраски",
  "category-detail": "Раскраски"
};

function showView(name, pushHistory = true) {
  views.forEach(v => {
    document.getElementById("view-" + v).hidden = (v !== name);
  });
  document.getElementById("pageTitle").textContent = pageTitles[name];
  document.getElementById("backBtn").hidden = (name === "home");

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active",
      (btn.dataset.goto === name) ||
      (name === "lesson-detail" && btn.dataset.goto === "lessons") ||
      (name === "category-detail" && btn.dataset.goto === "gallery")
    );
  });

  if (pushHistory) history.push(name);
  window.scrollTo(0, 0);
}

document.getElementById("backBtn").addEventListener("click", () => {
  history.pop(); // remove current
  const prev = history.pop() || "home";
  showView(prev);
});

document.querySelectorAll("[data-goto]").forEach(el => {
  el.addEventListener("click", () => {
    const target = el.dataset.goto;
    if (target === "lessons") renderLessonsList();
    if (target === "gallery") renderCategoriesGrid();
    showView(target);
  });
});

// ============================================================
// HOME
// ============================================================
function renderHome() {
  document.getElementById("lessonsCount").textContent = LESSONS.length + " урока";
  document.getElementById("categoriesCount").textContent = CATEGORIES.length + " темы";

  const row = document.getElementById("homeFeatured");
  row.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const card = document.createElement("div");
    card.className = "mini-card";
    card.innerHTML = `<img src="${cat.cover}" alt="${cat.name}"><span>${cat.name}</span>`;
    card.addEventListener("click", () => openCategory(cat.id));
    row.appendChild(card);
  });
}

// ============================================================
// LESSONS
// ============================================================
function renderLessonsList() {
  const list = document.getElementById("lessonsList");
  list.innerHTML = "";
  LESSONS.forEach(lesson => {
    const card = document.createElement("button");
    card.className = "lesson-card";
    card.innerHTML = `
      <img src="${lesson.cover}" alt="">
      <div>
        <div class="lc-title">${lesson.title}</div>
        <div class="lc-sub">${lesson.sub}</div>
      </div>`;
    card.addEventListener("click", () => openLesson(lesson.id));
    list.appendChild(card);
  });
}

function openLesson(id) {
  currentLesson = LESSONS.find(l => l.id === id);
  currentStep = 0;
  renderStep();
  showView("lesson-detail");
}

function renderStep() {
  const lesson = currentLesson;
  const step = lesson.steps[currentStep];

  document.getElementById("stepImage").src = step.img;
  document.getElementById("stepText").textContent = step.text;
  document.getElementById("stepCounter").textContent = `${currentStep + 1} / ${lesson.steps.length}`;

  const progress = document.getElementById("stepProgress");
  progress.innerHTML = "";
  lesson.steps.forEach((_, i) => {
    const s = document.createElement("span");
    if (i <= currentStep) s.classList.add("done");
    progress.appendChild(s);
  });

  document.getElementById("prevStepBtn").disabled = currentStep === 0;
  const nextBtn = document.getElementById("nextStepBtn");
  nextBtn.textContent = (currentStep === lesson.steps.length - 1) ? "Готово 🎉" : "Дальше";
}

document.getElementById("prevStepBtn").addEventListener("click", () => {
  if (currentStep > 0) { currentStep--; renderStep(); }
});
document.getElementById("nextStepBtn").addEventListener("click", () => {
  if (currentStep < currentLesson.steps.length - 1) {
    currentStep++;
    renderStep();
  } else {
    if (tg) tg.HapticFeedback.notificationOccurred("success");
    history.pop();
    showView(history.pop() || "lessons");
  }
});

// ============================================================
// GALLERY / CATEGORIES
// ============================================================
function renderCategoriesGrid() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const card = document.createElement("button");
    card.className = "grid-card";
    card.innerHTML = `
      <img src="${cat.cover}" alt="">
      <span class="gc-label">${cat.name}</span>
      <span class="gc-sub">${cat.pages.length} раскраски</span>`;
    card.addEventListener("click", () => openCategory(cat.id));
    grid.appendChild(card);
  });
}

function openCategory(id) {
  currentCategory = CATEGORIES.find(c => c.id === id);
  renderCategoryPages();
  showView("category-detail");
}

function renderCategoryPages() {
  document.getElementById("pageTitle").textContent = currentCategory.name;
  const grid = document.getElementById("pagesGrid");
  grid.innerHTML = "";
  currentCategory.pages.forEach(page => {
    const wrap = document.createElement("div");
    wrap.className = "grid-card";
    wrap.innerHTML = `
      <img src="${page.img}" alt="${page.title}">
      <span class="gc-label">${page.title}</span>
      <button class="download-btn">Скачать</button>`;
    wrap.querySelector(".download-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      downloadImage(page.img, page.title + ".png");
    });
    grid.appendChild(wrap);
  });
}

function downloadImage(src, filename) {
  const a = document.createElement("a");
  a.href = src;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (tg) tg.HapticFeedback.impactOccurred("light");
}

// ============================================================
// INIT
// ============================================================
renderHome();
showView("home", false);
