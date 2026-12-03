// ============================================================
// State Store
// ============================================================
const state = {
  jobs: [],
  videos: [],
  portals: [],
  schemes: [],
  articles: [],
  newsFilter: "all"
};

// ============================================================
// 1. Tab Navigation & Keyboard Shortcuts
// ============================================================
function switchTab(tabName) {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const isMatch = panel.id === `tab-${tabName}`;
    panel.hidden = !isMatch;
    panel.classList.toggle("active", isMatch);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-tab]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(el.dataset.tab);
  });
});

document.querySelectorAll("[data-jump]").forEach((el) => {
  el.addEventListener("click", () => switchTab(el.dataset.jump));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    e.preventDefault();
    switchTab("jobs");
    document.getElementById("job-query").focus();
  }
  if (e.key === "Escape") closeModal();
});

// ============================================================
// 2. Accessibility Controls (Font, Contrast, Spacing, Dark, Speech)
// ============================================================
let fontSize = 16;
document.getElementById("font-inc").addEventListener("click", () => {
  fontSize = Math.min(22, fontSize + 2);
  document.documentElement.style.setProperty("--font-size", `${fontSize}px`);
});
document.getElementById("font-dec").addEventListener("click", () => {
  fontSize = Math.max(14, fontSize - 2);
  document.documentElement.style.setProperty("--font-size", `${fontSize}px`);
});

function setupToggle(btnId, className) {
  const btn = document.getElementById(btnId);
  btn.addEventListener("click", () => {
    const active = document.body.classList.toggle(className);
    btn.setAttribute("aria-pressed", String(active));
  });
}
setupToggle("contrast-toggle", "high-contrast");
setupToggle("dyslexia-toggle", "dyslexia-spacing");
setupToggle("theme-toggle", "dark-mode");

document.getElementById("stop-speech").addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
});

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Text-to-speech is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-IN";
  window.speechSynthesis.speak(u);
}

function attachVoiceInput(btnId, inputId, callback) {
  const btn = document.getElementById(btnId);
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    btn.style.display = "none";
    return;
  }
  btn.addEventListener("click", () => {
    const rec = new SpeechRec();
    rec.lang = "en-IN";
    btn.textContent = "Listening...";
    rec.onresult = (event) => {
      document.getElementById(inputId).value = event.results[0][0].transcript;
      btn.textContent = "🎤 Speak";
      callback();
    };
    rec.onerror = () => { btn.textContent = "🎤 Speak"; };
    rec.onend = () => { btn.textContent = "🎤 Speak"; };
    rec.start();
  });
}

// ============================================================
// 3. Modal Helpers (Video Player & Job Detail Drawer)
// ============================================================
const modal = document.getElementById("app-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

function openModal(title, contentNode) {
  modalTitle.textContent = title;
  modalBody.textContent = "";
  modalBody.appendChild(contentNode);
  modal.hidden = false;
  document.getElementById("modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  modalBody.textContent = "";
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// ============================================================
// 4. Saved Bookmarks (localStorage)
// ============================================================
const STORAGE_KEY = "sakshamsetu_saved";
function getSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function toggleSave(item) {
  const saved = getSaved();
  const exists = saved.some((x) => x.title === item.title && x.linkUrl === item.linkUrl);
  const next = exists
    ? saved.filter((x) => !(x.title === item.title && x.linkUrl === item.linkUrl))
    : [item, ...saved];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  renderSaved();
}

function renderSaved() {
  const saved = getSaved();
  document.getElementById("saved-count").textContent = String(saved.length);
  const container = document.getElementById("saved-list");
  container.textContent = "";

  if (!saved.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No saved items yet. Click '☆ Save' on any job, course, or scheme.";
    container.appendChild(empty);
    return;
  }

  saved.forEach((item) => container.appendChild(buildCard(item, { allowSave: true })));
}

document.getElementById("clear-saved").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderSaved();
});
document.getElementById("print-saved").addEventListener("click", () => window.print());

// ============================================================
// 5. XSS-Safe Card Builder
// ============================================================
function buildCard(item, options = {}) {
  const { allowSave = true, embedUrl = "", detailText = "" } = options;
  const article = document.createElement("article");
  article.className = "card";

  const top = document.createElement("div");

  if (item.imageUrl) {
    const img = document.createElement("img");
    img.src = item.imageUrl;
    img.alt = item.title;
    img.loading = "lazy";
    top.appendChild(img);
  }

  if (item.chips?.length) {
    const meta = document.createElement("div");
    meta.className = "card-meta";
    meta.style.margin = item.imageUrl ? "0.65rem 0 0.4rem" : "0 0 0.4rem";
    item.chips.filter(Boolean).forEach((c) => {
      const span = document.createElement("span");
      span.className = "chip";
      span.textContent = c;
      meta.appendChild(span);
    });
    top.appendChild(meta);
  }

  const h3 = document.createElement("h3");
  h3.textContent = item.title;
  top.appendChild(h3);

  (item.lines || []).filter(Boolean).forEach((line) => {
    const p = document.createElement("p");
    p.style.marginTop = "0.35rem";
    p.textContent = line;
    top.appendChild(p);
  });

  article.appendChild(top);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  if (embedUrl) {
    const watchBtn = document.createElement("button");
    watchBtn.type = "button";
    watchBtn.className = "btn btn-primary";
    watchBtn.textContent = "▶ Watch Here";
    watchBtn.addEventListener("click", () => {
      const wrap = document.createElement("div");
      const iframe = document.createElement("iframe");
      iframe.className = "video-frame";
      iframe.src = embedUrl;
      iframe.title = item.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
      openModal(item.title, wrap);
    });
    actions.appendChild(watchBtn);
  } else if (detailText) {
    const infoBtn = document.createElement("button");
    infoBtn.type = "button";
    infoBtn.className = "btn btn-secondary";
    infoBtn.textContent = "Details";
    infoBtn.addEventListener("click", () => {
      const wrap = document.createElement("div");
      const p = document.createElement("p");
      p.textContent = detailText;
      wrap.appendChild(p);
      if (item.linkUrl && item.linkUrl !== "#") {
        const a = document.createElement("a");
        a.className = "btn btn-primary";
        a.href = item.linkUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = item.linkText || "Apply / Open";
        wrap.appendChild(a);
      }
      openModal(item.title, wrap);
    });
    actions.appendChild(infoBtn);
  }

  if (item.linkUrl && item.linkUrl !== "#") {
    const a = document.createElement("a");
    a.className = embedUrl ? "btn btn-secondary" : "btn btn-primary";
    a.href = item.linkUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = item.linkText || "Open";
    actions.appendChild(a);
  }

  const audioBtn = document.createElement("button");
  audioBtn.type = "button";
  audioBtn.className = "btn btn-secondary";
  audioBtn.textContent = "🔊";
  audioBtn.setAttribute("aria-label", `Read aloud: ${item.title}`);
  audioBtn.addEventListener("click", () => {
    speak(`${item.title}. ${(item.lines || []).filter(Boolean).join(". ")}`);
  });
  actions.appendChild(audioBtn);

  if (allowSave) {
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-secondary";
    const isSaved = () => getSaved().some((x) => x.title === item.title && x.linkUrl === item.linkUrl);
    saveBtn.textContent = isSaved() ? "★ Saved" : "☆ Save";
    saveBtn.addEventListener("click", () => {
      toggleSave(item);
      saveBtn.textContent = isSaved() ? "★ Saved" : "☆ Save";
    });
    actions.appendChild(saveBtn);
  }

  article.appendChild(actions);
  return article;
}

// ============================================================
// 6. API Loaders
// ============================================================
document.getElementById("pincode-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const pin = document.getElementById("pin-input").value.trim();
  const statusEl = document.getElementById("pin-status");
  statusEl.textContent = "Detecting...";

  const res = await fetch(`/api/pincode/${encodeURIComponent(pin)}`);
  const data = await res.json();
  if (!res.ok) {
    statusEl.textContent = data.error || "Invalid PIN";
    return;
  }
  statusEl.textContent = `${data.district}, ${data.state}`;
  document.getElementById("job-location").value = data.district;
  loadJobs();
});

async function loadJobs() {
  const q = document.getElementById("job-query").value;
  const location = document.getElementById("job-location").value;
  const mode = document.getElementById("job-mode").value;
  const list = document.getElementById("jobs-list");
  const badge = document.getElementById("jobs-source");

  list.textContent = "Fetching live jobs...";
  const res = await fetch(
    `/api/jobs?q=${encodeURIComponent(q)}&location=${encodeURIComponent(location)}&mode=${encodeURIComponent(mode)}`
  );
  const data = await res.json();
  state.jobs = data.jobs || [];
  badge.textContent = (data.sources || []).join(" + ") || "Jobs";
  document.getElementById("kpi-jobs").textContent = String(state.jobs.length);

  list.textContent = "";
  state.jobs.forEach((job) => {
    list.appendChild(
      buildCard(
        {
          title: job.title,
          chips: [job.source, job.remote ? "Remote" : "On-site/Hybrid", job.type],
          lines: [`${job.company} • ${job.location}`, `Pay: ${job.salary}`],
          linkText: "Apply",
          linkUrl: job.applyUrl
        },
        { detailText: job.description }
      )
    );
  });

  // Overview preview
  const preview = document.getElementById("overview-jobs");
  preview.textContent = "";
  state.jobs.slice(0, 3).forEach((job) => {
    preview.appendChild(
      buildCard(
        {
          title: job.title,
          chips: [job.source, job.location],
          lines: [job.company],
          linkText: "Apply",
          linkUrl: job.applyUrl
        },
        { allowSave: false }
      )
    );
  });
}

async function loadSkills() {
  const q = document.getElementById("skill-query").value;
  const videosEl = document.getElementById("skills-videos");
  const portalsEl = document.getElementById("upskill-portals");
  const badge = document.getElementById("skills-source");

  videosEl.textContent = "Loading free courses...";
  const res = await fetch(`/api/skills?q=${encodeURIComponent(q)}`);
  const data = await res.json();

  state.videos = data.videos || [];
  state.portals = data.indiaUpskillPortals || [];
  badge.textContent = data.source || "Skills";
  document.getElementById("kpi-courses").textContent = String(state.videos.length + state.portals.length);

  videosEl.textContent = "";
  state.videos.forEach((v) => {
    videosEl.appendChild(
      buildCard(
        {
          title: v.title,
          chips: ["YouTube Free", v.channel],
          imageUrl: v.thumbnail,
          lines: [],
          linkText: "On YouTube",
          linkUrl: v.url
        },
        { embedUrl: v.embedUrl }
      )
    );
  });

  portalsEl.textContent = "";
  state.portals.forEach((p) => {
    portalsEl.appendChild(
      buildCard({
        title: p.title,
        chips: [p.tag],
        lines: [p.provider, p.description],
        linkText: "Open Portal",
        linkUrl: p.url
      })
    );
  });
}

async function loadSchemes() {
  const res = await fetch("/api/schemes");
  const data = await res.json();
  state.schemes = data.schemes || [];
  document.getElementById("schemes-source").textContent = data.source;
  document.getElementById("kpi-schemes").textContent = String(state.schemes.length);
  renderFilteredSchemes();
}

function renderFilteredSchemes() {
  const pct = Number(document.getElementById("elig-percent").value);
  const goal = document.getElementById("elig-goal").value;
  const income = document.getElementById("elig-income").value;

  const matched = state.schemes.filter((s) => {
    const okPct = pct >= s.minPercent;
    const okGoal = goal === "all" || s.targetGroups.includes(goal);
    const okIncome =
      s.incomeLimit === "all" ||
      (s.incomeLimit === "low_mid" && (income === "bpl" || income === "low_mid")) ||
      (s.incomeLimit === "bpl" && income === "bpl");
    return okPct && okGoal && okIncome;
  });

  const list = document.getElementById("schemes-list");
  list.textContent = "";
  if (!matched.length) {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "No schemes matched that exact combination—try broadening your filters above.";
    list.appendChild(p);
    return;
  }

  matched.forEach((s) => {
    list.appendChild(
      buildCard(
        {
          title: s.name,
          chips: [`Min ${s.minPercent}% Disability`, s.category.toUpperCase()],
          lines: [s.ministry, s.benefit, `Docs: ${s.docs.join(", ")}`],
          linkText: "Official Portal",
          linkUrl: s.url
        },
        { detailText: `${s.benefit} Required documents: ${s.docs.join(", ")}.` }
      )
    );
  });
}

async function loadNews() {
  const res = await fetch("/api/news");
  const data = await res.json();
  state.articles = data.articles || [];
  document.getElementById("news-source").textContent = data.source || "News";
  document.getElementById("kpi-news").textContent = String(state.articles.length);
  renderNews();

  // Overview preview
  const preview = document.getElementById("overview-news");
  preview.textContent = "";
  state.articles.slice(0, 3).forEach((a) => {
    preview.appendChild(
      buildCard(
        {
          title: a.title,
          chips: [a.source],
          lines: [a.snippet],
          linkText: "Read",
          linkUrl: a.url
        },
        { allowSave: false }
      )
    );
  });
}

function renderNews() {
  const list = document.getElementById("news-list");
  list.textContent = "";
  const items =
    state.newsFilter === "all"
      ? state.articles
      : state.articles.filter((a) => a.tag === state.newsFilter);

  items.forEach((a) => {
    list.appendChild(
      buildCard({
        title: a.title,
        chips: [a.source],
        lines: [a.snippet, a.published ? `Published: ${a.published}` : ""],
        linkText: "Read Full Story",
        linkUrl: a.url
      })
    );
  });
}

// ============================================================
// 7. Wire Up Forms & Start App
// ============================================================
document.getElementById("jobs-form").addEventListener("submit", (e) => {
  e.preventDefault();
  loadJobs();
});
document.getElementById("job-mode").addEventListener("change", loadJobs);

document.getElementById("skills-form").addEventListener("submit", (e) => {
  e.preventDefault();
  loadSkills();
});

document.getElementById("eligibility-form").addEventListener("submit", (e) => {
  e.preventDefault();
  renderFilteredSchemes();
});

document.querySelectorAll("[data-news]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-news]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.newsFilter = btn.dataset.news;
    renderNews();
  });
});

attachVoiceInput("voice-job-btn", "job-query", loadJobs);
attachVoiceInput("voice-skill-btn", "skill-query", loadSkills);

// Boot all live feeds
loadJobs();
loadSkills();
loadSchemes();
loadNews();
renderSaved();