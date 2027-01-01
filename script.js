const STUDIO_EMAIL = "dhanushstn266@gmail.com";
const DEFAULT_SERVICE = "Web Application / Web Page";

const STUDIO_WORK = [
  {
    id: 0,
    index: "WORK 01 / 05",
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
      "CSP & Web Security"
    ],
    liveUrl: "https://blush-and-buff.vercel.app/",
    repoUrl: "",
    presetService: DEFAULT_SERVICE,
    hasPreviewModal: false
  },
  {
    id: 1,
    index: "WORK 02 / 05",
    name: "FRESHMART",
    category: "WEB",
    domainLabel: "GROCERY STOREFRONT & POS",
    format: "LIVE + REPO",
    visualType: "freshmart",
    subtitle: "Full-Stack E-Commerce Storefront & Point-of-Sale System",
    description:
      "Full-stack grocery storefront and POS platform with real-time inventory tracking, Razorpay checkout across 100+ simulated product SKUs, parameterized PostgreSQL/Supabase APIs, and CSP hardening.",
    stack: [
      "Python & Flask",
      "JavaScript",
      "PostgreSQL / Supabase",
      "Razorpay API",
      "REST APIs & CSP"
    ],
    liveUrl: "https://retailer-website.vercel.app/",
    repoUrl: "https://github.com/Dhanuxh266/Retailer_Website",
    presetService: DEFAULT_SERVICE,
    hasPreviewModal: false
  },
  {
    id: 2,
    index: "WORK 03 / 05",
    name: "IRONPULSE",
    category: "WEB",
    domainLabel: "GYM AUTOMATION & QR SYSTEM",
    format: "LIVE + REPO",
    visualType: "ironpulse",
    subtitle: "Automated Gym Management & QR Check-In Platform",
    description:
      "Full-stack gym automation platform featuring automated QR-code attendance check-ins, membership lifecycle tracking across 100+ member records, and role-based access control backed by PostgreSQL/Supabase.",
    stack: [
      "Python & Flask",
      "PostgreSQL / Supabase",
      "QR Attendance",
      "Role-Based Auth",
      "JavaScript & CSS"
    ],
    liveUrl: "https://ironpulse-gym-fitness.vercel.app/",
    repoUrl: "https://github.com/Dhanuxh266/gym_pulse_setup",
    presetService: DEFAULT_SERVICE,
    hasPreviewModal: false
  },
  {
    id: 3,
    index: "WORK 04 / 05",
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
    repoUrl: "",
    presetService: "Business / Promo Card Design",
    hasPreviewModal: true
  },
  {
    id: 4,
    index: "WORK 05 / 05",
    name: "SOLO WEB & DRAFT ARCHITECTURE",
    category: "WEB",
    domainLabel: "WEB APPLICATION / PAGE",
    format: "SYSTEM",
    visualType: "draft-arch",
    subtitle: "Interactive Dark-Theme Web System with Direct Email Drafts",
    description:
      "Minimal responsive web interface featuring reveal navigation, scroll-aware pill dock, and zero-backend email draft composition.",
    stack: [
      "Responsive Web UI",
      "Reveal Navigation",
      "Direct Mailto Drafts",
      "Strict CSP"
    ],
    liveUrl: "",
    repoUrl: "",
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

  if (visualType === "freshmart") {
    inspectorVisual.innerHTML = `
      <div class="work-vis-browser">
        <div class="work-vis-bar">
          <div class="safari-dots"><span></span><span></span><span></span></div>
          <div class="work-vis-url">
            <span class="live-pulse"></span>
            <span>retailer-website.vercel.app</span>
          </div>
          <span class="work-vis-badge">POS + PAY</span>
        </div>
        <div class="work-vis-body">
          <div class="work-vis-hero">
            <span class="vis-kicker">STOREFRONT & POS // 100+ SKUS</span>
            <div class="vis-heading">FRESHMART</div>
            <div class="vis-bars"><span></span><span></span></div>
          </div>
          <div class="work-vis-cards">
            <div class="vis-mini-tile"><span>STOCK SYNC</span><em>-40% RECONCILE</em></div>
            <div class="vis-mini-tile"><span>CHECKOUT</span><em>RAZORPAY API</em></div>
          </div>
        </div>
        <div class="work-vis-phone">
          <div class="phone-notch"></div>
          <div class="phone-line-lg"></div>
          <div class="phone-line-sm"></div>
          <div class="phone-btn">CART</div>
        </div>
      </div>
    `;
    return;
  }

  if (visualType === "ironpulse") {
    inspectorVisual.innerHTML = `
      <div class="work-vis-browser">
        <div class="work-vis-bar">
          <div class="safari-dots"><span></span><span></span><span></span></div>
          <div class="work-vis-url">
            <span class="live-pulse"></span>
            <span>ironpulse-gym-fitness.vercel.app</span>
          </div>
          <span class="work-vis-badge">QR AUTO</span>
        </div>
        <div class="work-vis-body">
          <div class="work-vis-hero">
            <span class="vis-kicker">GYM AUTOMATION // RBAC</span>
            <div class="vis-heading">IRONPULSE</div>
            <div class="vis-bars"><span></span><span></span></div>
          </div>
          <div class="work-vis-cards">
            <div class="vis-mini-tile"><span>ATTENDANCE</span><em>QR CHECK-IN</em></div>
            <div class="vis-mini-tile"><span>WORKFLOW</span><em>-50% DESK TIME</em></div>
          </div>
        </div>
        <div class="work-vis-phone">
          <div class="phone-notch"></div>
          <div class="phone-line-lg"></div>
          <div class="phone-line-sm"></div>
          <div class="phone-btn">SCAN</div>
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
        <strong>REVEAL NAV + GLASS SHEET</strong>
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
    liveLink.className = "action-link action-link-primary";
    liveLink.textContent = "VIEW LIVE PROJECT ↗";
    inspectorActions.appendChild(liveLink);
  }

  if (isSafeExternalUrl(item.repoUrl)) {
    const repoLink = document.createElement("a");
    repoLink.href = item.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "action-link";
    repoLink.textContent = "GITHUB REPO ↗";
    inspectorActions.appendChild(repoLink);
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
   REVEAL NAVIGATION & POST-HERO AUTO-CENTER 3-PART PILL
   ========================================================= */
const revealNavPanel = document.getElementById("revealNavPanel");
const revealMenuToggle = document.getElementById("revealMenuToggle");
const stageScrim = document.getElementById("stageScrim");
const floatingNavDock = document.getElementById("floatingNavDock");
const pillExpandedContent = document.getElementById("pillExpandedContent");
const pillSectionCircle = document.getElementById("pillSectionCircle");
const pillSectionSvg = document.getElementById("pillSectionSvg");
const pillWhiteBadge = document.getElementById("pillWhiteBadge");
const pillSectionName = document.getElementById("pillSectionName");
const heroStage = document.getElementById("top");

const revealLinks = document.querySelectorAll(".reveal-link[data-section]");
const trackedSections = ["top", "services", "work", "process", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const SECTION_META = {
  top: {
    label: "OVERVIEW",
    svg: '<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" />'
  },
  services: {
    label: "SERVICES",
    svg: '<rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" />'
  },
  work: {
    label: "WORK",
    svg: '<rect x="2.5" y="4.5" width="19" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 18.5V21" />'
  },
  process: {
    label: "PROCESS",
    svg: '<path d="M4 7h11" /><path d="M12 4l3 3-3 3" /><path d="M20 17H9" /><path d="M12 14l-3 3 3 3" />'
  },
  contact: {
    label: "CONTACT",
    svg: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" />'
  }
};

let isRevealNavOpen = false;
let currentSectionId = "top";
let noticePulseTimer = null;

function setRevealNavState(open) {
  isRevealNavOpen = open;
  document.body.classList.toggle("reveal-nav-open", open);

  if (revealNavPanel) {
    revealNavPanel.setAttribute("aria-hidden", String(!open));
  }
  if (revealMenuToggle) {
    revealMenuToggle.setAttribute("aria-expanded", String(open));
    revealMenuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    revealMenuToggle.classList.toggle("is-close", open);
  }
  if (floatingNavDock) {
    if (open) {
      floatingNavDock.dataset.mode = "hero";
      if (pillExpandedContent) {
        pillExpandedContent.setAttribute("aria-hidden", "true");
      }
    } else {
      updatePillModeOnScroll();
    }
  }
}

if (revealMenuToggle) {
  revealMenuToggle.addEventListener("click", () => {
    setRevealNavState(!isRevealNavOpen);
  });
}

if (stageScrim) {
  stageScrim.addEventListener("click", () => {
    if (isRevealNavOpen) setRevealNavState(false);
  });
}

revealLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      setRevealNavState(false);
      if (targetEl) {
        setTimeout(() => {
          releaseInterludeAndScrollTo(targetEl);
        }, 220);
      }
    }
  });
});

if (pillWhiteBadge) {
  pillWhiteBadge.addEventListener("click", (e) => {
    const targetId = pillWhiteBadge.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        releaseInterludeAndScrollTo(targetEl);
      }
    }
  });
}

function updateActiveSectionIndicators() {
  const scrollMarker = window.scrollY + window.innerHeight * 0.38;
  let detectedId = "top";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollMarker) {
      detectedId = sec.id;
    }
  });

  revealLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === detectedId);
  });

  if (detectedId !== currentSectionId) {
    currentSectionId = detectedId;
    const meta = SECTION_META[detectedId] || SECTION_META.top;

    if (pillSectionName) {
      pillSectionName.textContent = meta.label;
    }
    if (pillSectionSvg) {
      pillSectionSvg.innerHTML = meta.svg;
    }
    if (pillWhiteBadge) {
      pillWhiteBadge.setAttribute("href", `#${detectedId}`);
    }
    if (pillSectionCircle) {
      pillSectionCircle.classList.remove("is-swapping");
      void pillSectionCircle.offsetWidth;
      pillSectionCircle.classList.add("is-swapping");
      clearTimeout(noticePulseTimer);
      noticePulseTimer = setTimeout(() => {
        pillSectionCircle.classList.remove("is-swapping");
      }, 450);
    }
  }
}

function getHeroEndOffset() {
  if (!heroStage) return 540;
  return Math.max(280, heroStage.offsetTop + heroStage.offsetHeight - 100);
}

function updatePillModeOnScroll() {
  if (!floatingNavDock || isRevealNavOpen) return;

  const currentY = window.scrollY;
  const heroEnd = getHeroEndOffset();

  if (currentY <= heroEnd) {
    floatingNavDock.dataset.mode = "hero";
    if (pillExpandedContent) {
      pillExpandedContent.setAttribute("aria-hidden", "true");
    }
  } else {
    floatingNavDock.dataset.mode = "expanded";
    if (pillExpandedContent) {
      pillExpandedContent.setAttribute("aria-hidden", "false");
    }
  }
}

/* =========================================================
   BLACK "experience..." INTERLUDE, SCROLL FREEZE & AUTO FOOTER
   ========================================================= */
const experienceInterlude = document.getElementById("experienceInterlude");
const twWord = document.getElementById("twWord");
const twDots = document.getElementById("twDots");

const glassFooterSheet = document.getElementById("glassFooterSheet");
const sunlightGlare = document.getElementById("sunlightGlare");
const sheetCopyEmailBtn = document.getElementById("sheetCopyEmailBtn");
const sheetCopyStatus = document.getElementById("sheetCopyStatus");
const sheetBackToTop = document.getElementById("sheetBackToTop");
const footerBrandTop = document.getElementById("footerBrandTop");

const INTERLUDE_WORD = "experience";
let interludePhase = "IDLE"; // "IDLE" | "FROZEN_TYPING" | "FROZEN_READY" | "FOOTER_OPEN"
let typewriterTimer = null;
let currentFooterP = 0;
let footerTweenRaf = null;
let bypassInterludeUntil = 0;
let lastTouchY = null;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function applyFooterVars() {
  // Sun glare triggers once >= 75% of the footer sheet is scrolled up
  const sunGlare = clamp01((currentFooterP - 0.75) / 0.25);

  document.documentElement.style.setProperty("--footer-p", currentFooterP.toFixed(4));
  document.documentElement.style.setProperty("--sun-glare", sunGlare.toFixed(4));

  const visible = currentFooterP > 0.03;
  if (glassFooterSheet) {
    glassFooterSheet.classList.toggle("sheet-visible", visible);
    glassFooterSheet.setAttribute("aria-hidden", String(!visible));
  }
  if (sunlightGlare) {
    sunlightGlare.classList.toggle("is-glaring", sunGlare > 0.01);
  }
  document.body.classList.toggle("footer-sheet-open", currentFooterP > 0.25);
}

function animateFooterTo(target, duration = 760) {
  if (footerTweenRaf) {
    cancelAnimationFrame(footerTweenRaf);
    footerTweenRaf = null;
  }

  const startP = currentFooterP;
  const delta = target - startP;
  if (Math.abs(delta) < 0.001) {
    currentFooterP = target;
    applyFooterVars();
    return;
  }

  const startTime = performance.now();
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function step(now) {
    const t = clamp01((now - startTime) / duration);
    currentFooterP = startP + delta * easeOutCubic(t);
    applyFooterVars();

    if (t < 1) {
      footerTweenRaf = requestAnimationFrame(step);
    } else {
      currentFooterP = target;
      applyFooterVars();
      footerTweenRaf = null;
    }
  }

  footerTweenRaf = requestAnimationFrame(step);
}

function startExperienceTypewriter() {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }

  if (twWord) twWord.textContent = "";
  if (twDots) twDots.classList.remove("is-active");

  let charIndex = 0;
  function typeNext() {
    if (interludePhase !== "FROZEN_TYPING") return;
    charIndex += 1;
    if (twWord) {
      twWord.textContent = INTERLUDE_WORD.slice(0, charIndex);
    }
    if (charIndex < INTERLUDE_WORD.length) {
      typewriterTimer = setTimeout(typeNext, 85);
    } else {
      if (twDots) twDots.classList.add("is-active");
      typewriterTimer = setTimeout(() => {
        if (interludePhase === "FROZEN_TYPING") {
          interludePhase = "FROZEN_READY";
        }
      }, 280);
    }
  }

  typewriterTimer = setTimeout(typeNext, 140);
}

function enterExperienceInterlude() {
  if (!experienceInterlude || interludePhase !== "IDLE") return;

  interludePhase = "FROZEN_TYPING";
  document.body.classList.add("interlude-scroll-frozen");
  experienceInterlude.classList.add("is-revealed");

  // Snap cleanly so the blank black page fills the viewport and text sits dead-center
  window.scrollTo({ top: experienceInterlude.offsetTop, behavior: "instant" });
  startExperienceTypewriter();
}

function exitInterludeUpToContact() {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  interludePhase = "IDLE";
  bypassInterludeUntil = Date.now() + 850;
  document.body.classList.remove("interlude-scroll-frozen");
  animateFooterTo(0, 420);

  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
  }
}

function releaseInterludeAndScrollTo(targetEl) {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  interludePhase = "IDLE";
  bypassInterludeUntil = Date.now() + 1000;
  document.body.classList.remove("interlude-scroll-frozen");
  animateFooterTo(0, 450);

  if (targetEl) {
    targetEl.scrollIntoView({ behavior: "smooth" });
  }
}

function handleInterludeDirectionalInput(direction) {
  // direction: 1 = scroll down / next, -1 = scroll up / prev
  if (interludePhase === "IDLE") return false;

  if (direction > 0) {
    if (interludePhase === "FROZEN_READY") {
      interludePhase = "FOOTER_OPEN";
      // Automatically slide up the frosted glass footer & blur the centered experience page behind it
      animateFooterTo(1, 820);
    }
    return true;
  }

  if (direction < 0) {
    if (interludePhase === "FOOTER_OPEN") {
      interludePhase = "FROZEN_READY";
      animateFooterTo(0, 620);
    } else if (interludePhase === "FROZEN_READY") {
      exitInterludeUpToContact();
    }
    return true;
  }

  return false;
}

function checkInterludeOnScroll() {
  if (!experienceInterlude) return;
  if (Date.now() < bypassInterludeUntil) return;

  const rect = experienceInterlude.getBoundingClientRect();
  if (interludePhase === "IDLE") {
    if (rect.top <= window.innerHeight * 0.25) {
      enterExperienceInterlude();
    }
  } else if (window.scrollY < experienceInterlude.offsetTop - 90) {
    // External jump scrolled above interlude
    interludePhase = "IDLE";
    document.body.classList.remove("interlude-scroll-frozen");
    animateFooterTo(0, 350);
  }
}

window.addEventListener(
  "wheel",
  (e) => {
    if (interludePhase === "IDLE") return;
    e.preventDefault();
    if (Math.abs(e.deltaY) < 4) return;
    handleInterludeDirectionalInput(e.deltaY > 0 ? 1 : -1);
  },
  { passive: false }
);

window.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length === 1) {
      lastTouchY = e.touches[0].clientY;
    }
  },
  { passive: true }
);

window.addEventListener(
  "touchmove",
  (e) => {
    if (interludePhase === "IDLE" || lastTouchY === null || e.touches.length !== 1) return;
    e.preventDefault();
    const currentTouchY = e.touches[0].clientY;
    const dy = lastTouchY - currentTouchY;
    if (Math.abs(dy) > 18) {
      lastTouchY = currentTouchY;
      handleInterludeDirectionalInput(dy > 0 ? 1 : -1);
    }
  },
  { passive: false }
);

window.addEventListener("keydown", (e) => {
  if (interludePhase === "IDLE") return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) {
    e.preventDefault();
    handleInterludeDirectionalInput(1);
  } else if (["ArrowUp", "PageUp"].includes(e.key)) {
    e.preventDefault();
    handleInterludeDirectionalInput(-1);
  } else if (e.key === "Home") {
    e.preventDefault();
    releaseInterludeAndScrollTo(document.getElementById("top"));
  }
});

[sheetBackToTop, footerBrandTop].forEach((el) => {
  if (!el) return;
  el.addEventListener("click", (e) => {
    e.preventDefault();
    releaseInterludeAndScrollTo(document.getElementById("top"));
  });
});

document.querySelectorAll(".footer-col-link[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId) return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      releaseInterludeAndScrollTo(targetEl);
    }
  });
});

if (sheetCopyEmailBtn) {
  sheetCopyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      if (sheetCopyStatus) sheetCopyStatus.textContent = "Email copied";
    } catch {
      if (sheetCopyStatus) sheetCopyStatus.textContent = STUDIO_EMAIL;
    }
    setTimeout(() => {
      if (sheetCopyStatus) sheetCopyStatus.textContent = "";
    }, 3000);
  });
}

/* =========================================================
   GLOBAL EVENTS & INIT
   ========================================================= */
function handleScrollTick() {
  updateActiveSectionIndicators();
  updatePillModeOnScroll();
  checkInterludeOnScroll();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (isRevealNavOpen) {
      setRevealNavState(false);
    }
    closePreviewModal();
  }
});

window.addEventListener("scroll", handleScrollTick, { passive: true });
window.addEventListener("resize", () => {
  updatePillModeOnScroll();
  checkInterludeOnScroll();
}, { passive: true });

handleScrollTick();
renderWorkTable();
