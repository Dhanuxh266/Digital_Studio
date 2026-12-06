const STUDIO_EMAIL = "dhanushstn266@gmail.com";
const DEFAULT_SERVICE = "Web Application / Web Page";

const STUDIO_WORK = [
  {
    id: 0,
    index: "WORK 01 / 03",
    name: "BLUSH & BUFF",
    category: "WEB",
    domainLabel: "WEB PAGE • LIVE",
    format: "LIVE",
    visualType: "web-live",
    subtitle: "Responsive Beauty Service Web Platform",
    description:
      "Live responsive web platform built with clean UI/UX, client-side validation, Content Security Policy (CSP), and direct customer contact integration.",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI/UX",
      "CSP & Web Security",
      "Live Deployment"
    ],
    liveUrl: "https://blush-and-buff.vercel.app/",
    presetService: DEFAULT_SERVICE,
    hasPreviewModal: false
  },
  {
    id: 1,
    index: "WORK 02 / 03",
    name: "MONOCHROME CARD & QR SERIES",
    category: "CARD",
    domainLabel: "BUSINESS & PROMO CARDS",
    format: "PRINT / QR",
    visualType: "card-series",
    subtitle: "Minimal Identity & Promotional Card Layouts",
    description:
      "High-contrast business and promotional card system engineered with balanced typography, clean print alignment, and QR code integration for direct URL access.",
    stack: [
      "Business Card Layout",
      "Promo Card Design",
      "QR Code Integration",
      "Print Alignment",
      "Minimal Typography"
    ],
    liveUrl: "",
    presetService: "Business / Promo Card Design",
    hasPreviewModal: true
  },
  {
    id: 2,
    index: "WORK 03 / 03",
    name: "SOLO WEB & DRAFT ARCHITECTURE",
    category: "WEB",
    domainLabel: "WEB APPLICATION / PAGE",
    format: "SYSTEM",
    visualType: "draft-arch",
    subtitle: "Interactive Dark-Theme Web System with Direct Email Drafts",
    description:
      "Minimal responsive web interface featuring floating glassmorphism navigation, mobile-friendly layout, and zero-backend email draft composition.",
    stack: [
      "Responsive Web UI",
      "Glassmorphism Header",
      "Mobile Browser Ready",
      "Direct Mailto Drafts",
      "Strict CSP"
    ],
    liveUrl: "",
    presetService: DEFAULT_SERVICE,
    hasPreviewModal: false
  }
];

let activeWorkId = 0;
let activeFilter = "ALL";
let selectedService = DEFAULT_SERVICE;

const workIndexList = document.getElementById("workIndexList");
const inspectorVisual = document.getElementById("inspectorVisual");
const inspectorIndex = document.getElementById("inspectorIndex");
const inspectorDomain = document.getElementById("inspectorDomain");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorSubtitle = document.getElementById("inspectorSubtitle");
const inspectorDesc = document.getElementById("inspectorDesc");
const inspectorStack = document.getElementById("inspectorStack");
const inspectorActions = document.getElementById("inspectorActions");

function isSafeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function selectServiceAndScroll(serviceName) {
  selectedService = serviceName;
  document.querySelectorAll("#serviceSelector .choice-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.value === serviceName);
  });

  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
}

/* =========================================================
   WORK INSPECTOR VISUALS & TABLE
   ========================================================= */
function renderInspectorVisual(visualType) {
  if (!inspectorVisual) return;

  if (visualType === "web-live") {
    inspectorVisual.innerHTML = `
      <div class="work-vis-browser">
        <div class="work-vis-bar">
          <div class="safari-dots"><span></span><span></span><span></span></div>
          <div class="work-vis-url">
            <span class="live-pulse"></span>
            <span>blush-and-buff.vercel.app</span>
          </div>
          <span class="work-vis-badge">CSP OK</span>
        </div>
        <div class="work-vis-body">
          <div class="work-vis-hero">
            <span class="vis-kicker">STUDIO BOOKING // LIVE</span>
            <div class="vis-heading">BLUSH & BUFF</div>
            <div class="vis-bars"><span></span><span></span></div>
          </div>
          <div class="work-vis-cards">
            <div class="vis-mini-tile"><span>01</span><em>SKIN & CARE</em></div>
            <div class="vis-mini-tile"><span>02</span><em>BOOK SLOT ↗</em></div>
          </div>
        </div>
        <div class="work-vis-phone">
          <div class="phone-notch"></div>
          <div class="phone-line-lg"></div>
          <div class="phone-line-sm"></div>
          <div class="phone-btn">BOOK</div>
        </div>
      </div>
    `;
    return;
  }

  if (visualType === "card-series") {
    inspectorVisual.innerHTML = `
      <div class="work-vis-cards-stage">
        <div class="vis-print-card vis-card-back">
          <div class="vis-card-top">
            <span>SCAN TO CONNECT</span>
            <span>300 DPI</span>
          </div>
          <div class="vis-qr-grid">
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
          </div>
          <span class="vis-card-foot">HTTPS://DOMAIN.COM</span>
        </div>

        <div class="vis-print-card vis-card-front">
          <div class="metallic-sheen"></div>
          <div class="vis-card-top">
            <span>STUDIO // PRINT</span>
            <span>▪▪</span>
          </div>
          <div class="vis-card-headline">BUILDING WEB APPS<br/>THAT SCALE</div>
          <div class="vis-card-foot">
            <span>WEB • UI • QR</span>
            <span>MUMBAI</span>
          </div>
        </div>
      </div>
    `;
    return;
  }

  inspectorVisual.innerHTML = `
    <div class="work-vis-arch">
      <div class="arch-node">
        <span class="arch-tag">UI LAYER</span>
        <strong>GLASS NAV + DARK GRID</strong>
      </div>
      <div class="arch-connector">
        <span>CSP</span>
        <div class="arch-line"></div>
        <span>0-BACKEND</span>
      </div>
      <div class="arch-node arch-node-highlight">
        <span class="arch-tag">ACTION ENGINE</span>
        <strong>MAILTO:// DRAFT COMPOSER ↗</strong>
      </div>
    </div>
  `;
}

function renderInspector(item) {
  if (!item) return;

  renderInspectorVisual(item.visualType);
  inspectorIndex.textContent = item.index;
  inspectorDomain.textContent = item.domainLabel;
  inspectorTitle.textContent = item.name;
  inspectorSubtitle.textContent = item.subtitle;
  inspectorDesc.textContent = item.description;

  inspectorStack.replaceChildren();
  item.stack.forEach((tag) => {
    const chip = document.createElement("span");
    chip.className = "stack-chip";
    chip.textContent = tag;
    inspectorStack.appendChild(chip);
  });

  inspectorActions.replaceChildren();

  if (isSafeExternalUrl(item.liveUrl)) {
    const liveLink = document.createElement("a");
    liveLink.href = item.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.className = "action-link";
    liveLink.textContent = "VIEW LIVE PROJECT ↗";
    inspectorActions.appendChild(liveLink);
  }

  if (item.hasPreviewModal) {
    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "action-link";
    previewBtn.textContent = "INSPECT CARD SPEC";
    previewBtn.addEventListener("click", () => openPreviewModal(item));
    inspectorActions.appendChild(previewBtn);
  }

  const draftBtn = document.createElement("button");
  draftBtn.type = "button";
  draftBtn.className = "action-link";
  draftBtn.textContent = "REQUEST SIMILAR BUILD ↗";
  draftBtn.addEventListener("click", () => selectServiceAndScroll(item.presetService));
  inspectorActions.appendChild(draftBtn);
}

function renderWorkTable() {
  const filtered =
    activeFilter === "ALL"
      ? STUDIO_WORK
      : STUDIO_WORK.filter((item) => item.category === activeFilter);

  if (!filtered.some((item) => item.id === activeWorkId) && filtered.length > 0) {
    activeWorkId = filtered[0].id;
  }

  workIndexList.replaceChildren();

  filtered.forEach((item) => {
    const li = document.createElement("li");
    li.className = item.id === activeWorkId ? "work-row active" : "work-row";
    li.tabIndex = 0;

    const nameSpan = document.createElement("span");
    nameSpan.className = "work-row-name";
    nameSpan.textContent = item.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "work-row-meta";
    metaSpan.textContent = item.domainLabel;

    const statusSpan = document.createElement("span");
    statusSpan.className = "work-row-status";
    statusSpan.textContent = item.format;

    li.append(nameSpan, metaSpan, statusSpan);

    const activateRow = () => {
      activeWorkId = item.id;
      renderInspector(item);
      renderWorkTable();
    };

    li.addEventListener("click", activateRow);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateRow();
      }
    });

    workIndexList.appendChild(li);
  });

  const current = STUDIO_WORK.find((item) => item.id === activeWorkId) || filtered[0];
  if (current) {
    renderInspector(current);
  }
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter || "ALL";
    renderWorkTable();
  });
});

document.querySelectorAll("[data-preset-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    closePreviewModal();
    selectServiceAndScroll(btn.dataset.presetService || DEFAULT_SERVICE);
  });
});

/* =========================================================
   CARD SPEC PREVIEW MODAL
   ========================================================= */
const previewModal = document.getElementById("previewModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

function openPreviewModal(item) {
  if (!previewModal) return;
  if (modalTitle) modalTitle.textContent = item.name;
  if (modalDesc) modalDesc.textContent = item.description;
  previewModal.hidden = false;
  document.body.classList.add("modal-open");
  if (modalCloseBtn) modalCloseBtn.focus();
}

function closePreviewModal() {
  if (!previewModal || previewModal.hidden) return;
  previewModal.hidden = true;
  document.body.classList.remove("modal-open");
}

if (modalBackdrop) modalBackdrop.addEventListener("click", closePreviewModal);
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePreviewModal);

/* =========================================================
   DIRECT EMAIL DRAFT BUILDER
   ========================================================= */
const draftForm = document.getElementById("draftBuilderForm");
const clientNameInput = document.getElementById("clientNameInput");
const timelineSelect = document.getElementById("timelineSelect");
const projectNotesInput = document.getElementById("projectNotesInput");
const copyDraftBtn = document.getElementById("copyDraftBtn");
const draftFeedback = document.getElementById("draftFeedback");

document.querySelectorAll("#serviceSelector .choice-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#serviceSelector .choice-chip").forEach((c) => {
      c.classList.remove("active");
    });
    chip.classList.add("active");
    selectedService = chip.dataset.value || DEFAULT_SERVICE;
  });
});

function sanitizeSingleLine(value, fallback) {
  const cleaned = String(value || "")
    .replace(/[\r\n]+/g, " ")
    .trim();
  return cleaned || fallback;
}

function composeDraftPayload() {
  const service = sanitizeSingleLine(selectedService, DEFAULT_SERVICE);
  const clientName = sanitizeSingleLine(clientNameInput?.value, "Independent Client");
  const timeline = sanitizeSingleLine(timelineSelect?.value, "2–3 weeks");
  const notes = String(projectNotesInput?.value || "").trim();

  const subject = `Project Inquiry: ${service} — ${clientName}`;
  const body = [
    "Hi Dhanush,",
    "",
    "I'd like to discuss a project:",
    `- Work Type: ${service}`,
    `- Name / Brand: ${clientName}`,
    `- Target Timeline: ${timeline}`,
    "",
    "Project Notes:",
    notes || "Please share next steps and details needed to get started."
  ].join("\n");

  const mailtoUrl = `mailto:${encodeURIComponent(STUDIO_EMAIL)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoUrl };
}

function showDraftFeedback(message) {
  if (!draftFeedback) return;
  draftFeedback.textContent = message;
  setTimeout(() => {
    if (draftFeedback.textContent === message) {
      draftFeedback.textContent = "";
    }
  }, 3500);
}

if (draftForm) {
  draftForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { mailtoUrl } = composeDraftPayload();
    showDraftFeedback("OPENING EMAIL DRAFT IN YOUR MAIL APP...");
    window.location.href = mailtoUrl;
  });
}

if (copyDraftBtn) {
  copyDraftBtn.addEventListener("click", async () => {
    const { subject, body } = composeDraftPayload();
    const formatted = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showDraftFeedback("DRAFT COPIED — READY TO PASTE INTO GMAIL OR ANY MAIL APP.");
    } catch {
      showDraftFeedback(`SEND DIRECTLY TO: ${STUDIO_EMAIL}`);
    }
  });
}

/* =========================================================
   HEADER SCROLL STATE & MOBILE MENU DRAWER
   ========================================================= */
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".desktop-nav .nav-link[data-section]");
const trackedSections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

function updateSiteHeader() {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 36);
  }

  const scrollMarker = window.scrollY + window.innerHeight * 0.32;
  let currentId = "";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollMarker) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });
}

function setMobileMenuState(open) {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileMenu.setAttribute("aria-hidden", String(!open));
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    setMobileMenuState(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuState(false));
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (mobileMenu && mobileMenu.classList.contains("open")) {
      setMobileMenuState(false);
    }
    closePreviewModal();
  }
});

window.addEventListener("scroll", updateSiteHeader, { passive: true });
updateSiteHeader();
renderWorkTable();