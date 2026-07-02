/* =========================================================
   Chess-Intelligence — Static Homepage Script (ES6)
   ========================================================= */

/* ---------------- Inline SVG icon set (Lucide-style) ---------------- */
const ICONS = {
  "arrow-right":
    '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
  search:
    '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  sparkles:
    '<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/><path d="M5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6z"/>',
  "id-card":
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h3M15 12h3M6 16h12"/>',
  "layout-grid":
    '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  "rotate-ccw":
    '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  flip:
    '<path d="M3 7v10a2 2 0 0 0 2 2h3"/><path d="M21 7v10a2 2 0 0 1-2 2h-3"/><polyline points="8 3 5 7 8 11"/><polyline points="16 3 19 7 16 11"/>',
  undo:
    '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
  download:
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  database:
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"/>',
  book:
    '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  file:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>',
  smartphone:
    '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
  shield:
    '<path d="M12 2l9 4v6c0 5-3.5 9-9 10-5.5-1-9-5-9-10V6l9-4z"/><polyline points="9 12 11 14 15 10"/>',
  star:
    '<polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.8 5.8 21 7 14 2 9.3 9 8.5 12 2"/>',
  twitter:
    '<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>',
  github:
    '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
};

function renderIcons() {
  document.querySelectorAll(".icon[data-icon]").forEach((el) => {
    const name = el.getAttribute("data-icon");
    const svg = ICONS[name];
    if (!svg) return;
    el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>`;
  });
}

/* ---------------- Chessboard ---------------- */
const START_ROWS = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

function renderBoard(el, size = "md") {
  if (!el) return;
  el.classList.add("board");
  if (size === "sm") el.classList.add("size-sm");
  el.innerHTML = "";
  START_ROWS.forEach((row, r) => {
    row.forEach((piece, c) => {
      const cell = document.createElement("div");
      const dark = (r + c) % 2 === 1;
      const isWhite = piece && piece.charCodeAt(0) < 9818;
      cell.className = `cell ${dark ? "dark" : "light"} ${
        piece ? (isWhite ? "white-piece" : "black-piece") : ""
      }`;
      cell.textContent = piece;
      el.appendChild(cell);
    });
  });
}

/* ---------------- Results ---------------- */
const GAMES = [
  { white: "M. Carlsen", wRating: 2830, black: "F. Caruana", bRating: 2804, opening: "Ruy López, Berlin", date: "May 12, 2026", result: "1-0" },
  { white: "H. Nakamura", wRating: 2789, black: "D. Liren", bRating: 2775, opening: "Sicilian Najdorf", date: "May 04, 2026", result: "½-½" },
  { white: "A. Firouzja", wRating: 2765, black: "I. Nepomniachtchi", bRating: 2758, opening: "Queen's Gambit Decl.", date: "Apr 27, 2026", result: "0-1" },
  { white: "W. So", wRating: 2740, black: "R. Praggnanandhaa", bRating: 2731, opening: "Catalan Opening", date: "Apr 18, 2026", result: "1-0" },
];

function badgeClass(result) {
  if (result === "1-0") return "win";
  if (result === "0-1") return "loss";
  return "draw";
}

function renderResults() {
  const list = document.getElementById("resultsList");
  if (!list) return;
  list.innerHTML = "";
  GAMES.forEach((g, i) => {
    const li = document.createElement("li");
    li.className = "result-row";
    li.innerHTML = `
      <div>
        <div class="player-line">
          <span class="pdot white"></span>
          <span class="player-name">${g.white}</span>
          <span class="player-rating">(${g.wRating})</span>
        </div>
        <div class="player-line">
          <span class="pdot black"></span>
          <span class="player-name">${g.black}</span>
          <span class="player-rating">(${g.bRating})</span>
        </div>
      </div>
      <div class="opening">${g.opening}</div>
      <div class="date">${g.date}</div>
      <div><span class="badge ${badgeClass(g.result)}">${g.result}</span></div>
      <div class="col-preview"><div class="mini-board" id="mini-${i}"></div></div>
      <div class="col-pgn">
        <button class="pgn-btn" aria-label="Download PGN">
          <span class="icon" data-icon="download"></span>PGN
        </button>
      </div>
    `;
    list.appendChild(li);
    renderBoard(li.querySelector(`#mini-${i}`), "sm");
  });
}

/* ---------------- Features ---------------- */
const FEATURES = [
  { icon: "zap", title: "Fast Search", desc: "Results in under 200ms across our indexed archive." },
  { icon: "database", title: "Millions of Games", desc: "Public games from Chess.com, Lichess, TWIC and more." },
  { icon: "book", title: "Opening Explorer", desc: "See exactly which lines your opponent plays most." },
  { icon: "id-card", title: "FIDE Search", desc: "Look up any player by official FIDE ID or full name." },
  { icon: "layout-grid", title: "Position Search", desc: "Find every game that reached a given position." },
  { icon: "file", title: "PGN Download", desc: "Export any game or full dossier as a clean PGN file." },
  { icon: "smartphone", title: "Responsive", desc: "Prepare on the train, on tour or at the board." },
  { icon: "shield", title: "Privacy Friendly", desc: "No tracking pixels. No shady analytics. Ever." },
];

function renderFeatures() {
  const grid = document.getElementById("featuresGrid");
  if (!grid) return;
  grid.innerHTML = FEATURES.map(
    (f) => `
      <article class="feature-card">
        <div class="feature-icon"><span class="icon" data-icon="${f.icon}"></span></div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </article>`,
  ).join("");
}

/* ---------------- Testimonials ---------------- */
const TESTIMONIALS = [
  {
    name: "Elena Popović",
    role: "IM · Serbia",
    quote:
      "Before every open, I spend 20 minutes here instead of two hours on databases. It changed how I prepare.",
    color: "#F2A900",
  },
  {
    name: "Kenji Sato",
    role: "FM · Japan",
    quote:
      "The position search is unreal. I found a rare Sicilian sideline my opponent had played four times.",
    color: "#355E3B",
  },
  {
    name: "Amara Okafor",
    role: "Coach · Nigeria",
    quote:
      "I use the dossier report with every student. It's the cleanest opponent scouting tool I've ever seen.",
    color: "#6366F1",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(
    (t) => `
      <figure class="testimonial">
        <div class="stars">
          ${Array.from({ length: 5 })
            .map(() => '<span class="icon" data-icon="star"></span>')
            .join("")}
        </div>
        <blockquote class="quote">&ldquo;${t.quote}&rdquo;</blockquote>
        <figcaption class="author">
          <div class="avatar" style="background:${t.color}">${initials(t.name)}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-role">${t.role}</div>
          </div>
        </figcaption>
      </figure>`,
  ).join("");
}

/* ---------------- Mobile menu ---------------- */
function bindMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const iconEl = toggle.querySelector(".icon");
    if (iconEl) {
      iconEl.setAttribute("data-icon", open ? "x" : "menu");
      renderIcons();
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setOpen(false);
  });
}

/* ---------------- Scroll reveal ---------------- */
function bindScrollReveal() {
  const targets = document.querySelectorAll(
    ".step-card, .feature-card, .testimonial, .result-row, .cta",
  );
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("reveal", "is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.animationDelay = `${Math.min(i % 4, 3) * 60}ms`;
    observer.observe(el);
  });
}

/* ---------------- Chip → input filler ---------------- */
function bindChips() {
  const input = document.querySelector(".search-input");
  document.querySelectorAll("#playerChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (input) {
        input.value = chip.textContent.trim();
        input.focus();
      }
    });
  });
}

/* ---------------- Init ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderBoard(document.getElementById("chessboard"), "md");
  renderResults();
  renderFeatures();
  renderTestimonials();
  renderIcons(); // after dynamic content is inserted
  bindChips();
  bindMobileMenu();
  bindScrollReveal();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
