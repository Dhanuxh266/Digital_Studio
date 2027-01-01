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
   REVEAL NAVIGATION & POST-HERO SCROLL-AWARE MORPHING PILL
   ========================================================= */
const revealNavPanel = document.getElementById("revealNavPanel");
const revealMenuToggle = document.getElementById("revealMenuToggle");
const stageScrim = document.getElementById("stageScrim");
const floatingNavDock = document.getElementById("floatingNavDock");
const navPillShell = document.getElementById("navPillShell");
const pillExpandedContent = document.getElementById("pillExpandedContent");
const pillSectionNotice = document.getElementById("pillSectionNotice");
const pillNoticeText = document.getElementById("pillNoticeText");
const heroStage = document.getElementById("top");

const revealLinks = document.querySelectorAll(".reveal-link[data-section]");
const pillIconLinks = document.querySelectorAll(".pill-icon-btn[data-section]");
const trackedSections = ["top", "services", "work", "process", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const SECTION_LABELS = {
  top: "00 · OVERVIEW",
  services: "01 · SERVICES",
  work: "02 · WORK",
  process: "03 · PROCESS",
  contact: "04 · CONTACT"
};

let isRevealNavOpen = false;
let lastScrollY = window.scrollY;
let pillHoverLock = false;
let programmaticScrollUntil = 0;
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
      updatePillModeOnScroll(true);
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
        programmaticScrollUntil = Date.now() + 900;
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }, 220);
      }
    }
  });
});

pillIconLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        programmaticScrollUntil = Date.now() + 900;
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

if (navPillShell) {
  navPillShell.addEventListener("mouseenter", () => {
    pillHoverLock = true;
  });
  navPillShell.addEventListener("mouseleave", () => {
    pillHoverLock = false;
  });
  navPillShell.addEventListener("focusin", () => {
    pillHoverLock = true;
  });
  navPillShell.addEventListener("focusout", () => {
    pillHoverLock = false;
  });
}

function updateActiveSectionIndicators() {
  const scrollMarker = window.scrollY + window.innerHeight * 0.36;
  let detectedId = "top";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollMarker) {
      detectedId = sec.id;
    }
  });

  revealLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === detectedId);
  });

  pillIconLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === detectedId);
  });

  if (detectedId !== currentSectionId) {
    currentSectionId = detectedId;
    if (pillNoticeText) {
      pillNoticeText.textContent = SECTION_LABELS[detectedId] || detectedId.toUpperCase();
    }
    if (pillSectionNotice) {
      pillSectionNotice.classList.remove("is-notifying");
      void pillSectionNotice.offsetWidth;
      pillSectionNotice.classList.add("is-notifying");
      clearTimeout(noticePulseTimer);
      noticePulseTimer = setTimeout(() => {
        pillSectionNotice.classList.remove("is-notifying");
      }, 950);
    }
  }
}

function getHeroEndOffset() {
  if (!heroStage) return 540;
  return Math.max(320, heroStage.offsetTop + heroStage.offsetHeight - 110);
}

function updatePillModeOnScroll(forceSync = false) {
  if (!floatingNavDock || isRevealNavOpen) return;

  const currentY = window.scrollY;
  const heroEnd = getHeroEndOffset();
  const deltaY = currentY - lastScrollY;

  if (currentY <= heroEnd) {
    floatingNavDock.dataset.mode = "hero";
    if (pillExpandedContent) {
      pillExpandedContent.setAttribute("aria-hidden", "true");
    }
    lastScrollY = currentY;
    return;
  }

  // Past the hero section:
  // Scroll UP -> reveal from right to middle and expand moderate pill
  // Scroll DOWN -> collapse and vanish from middle back to right small menu pill
  if (floatingNavDock.dataset.mode === "hero" || forceSync) {
    if (deltaY < -4) {
      floatingNavDock.dataset.mode = "expanded";
      if (pillExpandedContent) pillExpandedContent.setAttribute("aria-hidden", "false");
    } else {
      floatingNavDock.dataset.mode = "compact";
      if (pillExpandedContent) pillExpandedContent.setAttribute("aria-hidden", "true");
    }
    lastScrollY = currentY;
    return;
  }

  if (Date.now() < programmaticScrollUntil) {
    lastScrollY = currentY;
    return;
  }

  if (deltaY < -10) {
    floatingNavDock.dataset.mode = "expanded";
    if (pillExpandedContent) pillExpandedContent.setAttribute("aria-hidden", "false");
    lastScrollY = currentY;
  } else if (deltaY > 10 && !pillHoverLock) {
    floatingNavDock.dataset.mode = "compact";
    if (pillExpandedContent) pillExpandedContent.setAttribute("aria-hidden", "true");
    lastScrollY = currentY;
  } else if (Math.abs(deltaY) > 10) {
    lastScrollY = currentY;
  }
}

/* =========================================================
   FROSTED GLASS EVENING-OCEAN FOOTER SHEET
   ========================================================= */
const glassFooterSheet = document.getElementById("glassFooterSheet");
const oceanGlassTile = document.getElementById("oceanGlassTile");
const oceanPointerGlint = document.getElementById("oceanPointerGlint");
const sheetHideBtn = document.getElementById("sheetHideBtn");
const sheetHandleBtn = document.getElementById("sheetHandleBtn");
const footerSummonPill = document.getElementById("footerSummonPill");
const sheetCopyEmailBtn = document.getElementById("sheetCopyEmailBtn");
const sheetCopyStatus = document.getElementById("sheetCopyStatus");
const sheetBackToTop = document.getElementById("sheetBackToTop");
const sheetDraftJump = document.getElementById("sheetDraftJump");
const footerAnchor = document.getElementById("footerAnchor");
const studioLiveClock = document.getElementById("studioLiveClock");

let isSheetDismissed = false;
let isInFooterZone = false;

function setFooterSheetVisible(visible) {
  if (!glassFooterSheet) return;
  glassFooterSheet.classList.toggle("sheet-visible", visible);
  glassFooterSheet.setAttribute("aria-hidden", String(!visible));
  document.body.classList.toggle("footer-sheet-open", visible);

  if (footerSummonPill) {
    footerSummonPill.hidden = !isInFooterZone || visible;
  }
}

function updateFooterSheetOnScroll() {
  if (!footerAnchor) return;
  const rect = footerAnchor.getBoundingClientRect();
  const nearBottom =
    rect.top <= window.innerHeight * 0.88 ||
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;

  if (!nearBottom) {
    isInFooterZone = false;
    isSheetDismissed = false;
    setFooterSheetVisible(false);
    return;
  }

  isInFooterZone = true;
  setFooterSheetVisible(!isSheetDismissed);
}

if (sheetHideBtn) {
  sheetHideBtn.addEventListener("click", () => {
    isSheetDismissed = true;
    setFooterSheetVisible(false);
  });
}

if (sheetHandleBtn) {
  sheetHandleBtn.addEventListener("click", () => {
    isSheetDismissed = true;
    setFooterSheetVisible(false);
  });
}

if (footerSummonPill) {
  footerSummonPill.addEventListener("click", () => {
    isSheetDismissed = false;
    setFooterSheetVisible(true);
  });
}

if (sheetBackToTop) {
  sheetBackToTop.addEventListener("click", (e) => {
    e.preventDefault();
    isSheetDismissed = false;
    setFooterSheetVisible(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (sheetDraftJump) {
  sheetDraftJump.addEventListener("click", (e) => {
    e.preventDefault();
    const contactEl = document.getElementById("contact");
    isSheetDismissed = true;
    setFooterSheetVisible(false);
    if (contactEl) {
      programmaticScrollUntil = Date.now() + 900;
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  });
}

document.querySelectorAll(".ocean-nav-pill[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId) return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      isSheetDismissed = true;
      setFooterSheetVisible(false);
      programmaticScrollUntil = Date.now() + 900;
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  });
});

if (sheetCopyEmailBtn) {
  sheetCopyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      if (sheetCopyStatus) sheetCopyStatus.textContent = "EMAIL COPIED TO CLIPBOARD";
    } catch {
      if (sheetCopyStatus) sheetCopyStatus.textContent = STUDIO_EMAIL;
    }
    setTimeout(() => {
      if (sheetCopyStatus) sheetCopyStatus.textContent = "";
    }, 3000);
  });
}

if (oceanGlassTile && oceanPointerGlint) {
  oceanGlassTile.addEventListener("pointermove", (e) => {
    const rect = oceanGlassTile.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    oceanGlassTile.style.setProperty("--ocean-mx", `${xPct.toFixed(1)}%`);
    oceanGlassTile.style.setProperty("--ocean-my", `${yPct.toFixed(1)}%`);
    oceanPointerGlint.classList.add("is-active");
  });

  oceanGlassTile.addEventListener("pointerleave", () => {
    oceanPointerGlint.classList.remove("is-active");
  });
}

function updateStudioLiveClock() {
  if (!studioLiveClock) return;
  try {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    studioLiveClock.textContent = `AVAILABLE · MUMBAI ${formatter.format(new Date())} IST`;
  } catch {
    studioLiveClock.textContent = "AVAILABLE · MUMBAI";
  }
}

/* =========================================================
   GLOBAL EVENTS & INIT
   ========================================================= */
function handleScrollTick() {
  updateActiveSectionIndicators();
  updatePillModeOnScroll(false);
  updateFooterSheetOnScroll();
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
window.addEventListener("resize", () => updatePillModeOnScroll(true), { passive: true });

updateStudioLiveClock();
setInterval(updateStudioLiveClock, 30000);
handleScrollTick();
renderWorkTable();
