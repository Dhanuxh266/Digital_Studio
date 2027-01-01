const STUDIO_EMAIL = "dhanushstn266@gmail.com";
const DEFAULT_SERVICE = "Web Application / Web Page";

const STUDIO_WORK = [
  {
    id: 0,
    index: "WORK 01 / 05",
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
    presetService: DEFAULT_SERVICE
  },
  {
    id: 1,
    index: "WORK 02 / 05",
    name: "GYM AUTOMATION",
    category: "WEB",
    domainLabel: "IRONPULSE • QR CHECK-IN",
    format: "LIVE + REPO",
    visualType: "gym-automation",
    subtitle: "Automated Gym Management & QR Attendance Platform",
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
    presetService: DEFAULT_SERVICE
  },
  {
    id: 2,
    index: "WORK 03 / 05",
    name: "MEGHDRISHTI",
    category: "AI",
    domainLabel: "WEATHER ML & EARLY WARNING",
    format: "ML SYSTEM",
    visualType: "meghdrishti",
    subtitle: "Predictive Weather Intelligence & Early Warning Dashboard",
    description:
      "Predictive machine learning pipeline built with Random Forest and XGBoost across 1,000+ processed weather records, automated Pandas/NumPy/PostgreSQL preprocessing, and a sub-second Flask alert dashboard.",
    stack: [
      "Python & Flask",
      "Scikit-learn",
      "Random Forest & XGBoost",
      "Pandas & NumPy",
      "PostgreSQL"
    ],
    liveUrl: "",
    repoUrl: "",
    presetService: DEFAULT_SERVICE
  },
  {
    id: 3,
    index: "WORK 04 / 05",
    name: "BLUSH & BUFF",
    category: "WEB",
    domainLabel: "BEAUTY PLATFORM • LIVE",
    format: "LIVE",
    visualType: "web-live",
    subtitle: "Responsive Beauty Service Web Platform",
    description:
      "Live responsive web platform built with clean UI/UX, client-side validation, Content Security Policy (CSP), and direct customer booking integration.",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI/UX",
      "CSP & Web Security"
    ],
    liveUrl: "https://blush-and-buff.vercel.app/",
    repoUrl: "",
    presetService: DEFAULT_SERVICE
  },
  {
    id: 4,
    index: "WORK 05 / 05",
    name: "SMARTPROCTOR",
    category: "AI",
    domainLabel: "AI EXAM INTEGRITY",
    format: "AI + WEB",
    visualType: "smartproctor",
    subtitle: "Automated Assessment Monitoring & Proctoring System",
    description:
      "Browser-safe proctoring and assessment monitoring architecture combining real-time session integrity signals, automated event flagging, and clean reviewer dashboards.",
    stack: [
      "Python & Flask",
      "JavaScript",
      "Computer Vision Signals",
      "Session Integrity",
      "REST APIs"
    ],
    liveUrl: "",
    repoUrl: "",
    presetService: DEFAULT_SERVICE
  }
];

let activeWorkId = 0;
let activeFilter = "ALL";
let selectedService = DEFAULT_SERVICE;
let workSwapTimer = null;

const workInspector = document.getElementById("workInspector");
const workSwapBody = document.getElementById("workSwapBody");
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
    releaseInterludeAndScrollTo(contactSection);
  }
}

/* =========================================================
   WORK INSPECTOR VISUALS, SWAP TRANSITION & MOBILE SCROLL
   ========================================================= */
function renderInspectorVisual(visualType) {
  if (!inspectorVisual) return;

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
            <span class="vis-kicker">STOREFRONT &amp; POS // 100+ SKUS</span>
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

  if (visualType === "gym-automation") {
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
            <div class="vis-heading">GYM AUTOMATION</div>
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

  if (visualType === "meghdrishti") {
    inspectorVisual.innerHTML = `
      <div class="work-vis-arch">
        <div class="arch-node">
          <span class="arch-tag">ML PIPELINE</span>
          <strong>RANDOM FOREST + XGBOOST</strong>
        </div>
        <div class="arch-connector">
          <span>1,000+ RECORDS</span>
          <div class="arch-line"></div>
          <span>&lt;1S ALERTS</span>
        </div>
        <div class="arch-node arch-node-highlight">
          <span class="arch-tag">WEATHER INTEL</span>
          <strong>MEGHDRISHTI FLASK DASHBOARD</strong>
        </div>
      </div>
    `;
    return;
  }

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
            <div class="vis-heading">BLUSH &amp; BUFF</div>
            <div class="vis-bars"><span></span><span></span></div>
          </div>
          <div class="work-vis-cards">
            <div class="vis-mini-tile"><span>01</span><em>SKIN &amp; CARE</em></div>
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

  inspectorVisual.innerHTML = `
    <div class="work-vis-arch">
      <div class="arch-node">
        <span class="arch-tag">SIGNAL LAYER</span>
        <strong>SESSION + FOCUS TELEMETRY</strong>
      </div>
      <div class="arch-connector">
        <span>INTEGRITY</span>
        <div class="arch-line"></div>
        <span>AUTO-FLAG</span>
      </div>
      <div class="arch-node arch-node-highlight">
        <span class="arch-tag">REVIEW ENGINE</span>
        <strong>SMARTPROCTOR DASHBOARD</strong>
      </div>
    </div>
  `;
}

function populateInspectorContent(item) {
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

  const draftBtn = document.createElement("button");
  draftBtn.type = "button";
  draftBtn.className = "action-link";
  draftBtn.textContent = "REQUEST SIMILAR BUILD ↗";
  draftBtn.addEventListener("click", () => selectServiceAndScroll(item.presetService));
  inspectorActions.appendChild(draftBtn);
}

function renderInspector(item, animateSwap = false) {
  if (!item) return;

  if (!animateSwap || !workSwapBody) {
    populateInspectorContent(item);
    return;
  }

  clearTimeout(workSwapTimer);
  workSwapBody.classList.add("is-swapping-out");
  workSwapTimer = setTimeout(() => {
    populateInspectorContent(item);
    requestAnimationFrame(() => {
      workSwapBody.classList.remove("is-swapping-out");
    });
  }, 160);
}

function scrollToInspectorOnMobile() {
  if (!workInspector) return;
  if (window.innerWidth <= 960) {
    workInspector.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderWorkTable(animateSwap = false) {
  const filtered =
    activeFilter === "ALL"
      ? STUDIO_WORK
      : STUDIO_WORK.filter((item) => item.category === activeFilter);

  if (!filtered.some((item) => item.id === activeWorkId) && filtered.length > 0) {
    activeWorkId = filtered[0].id;
  }

  workIndexList.replaceChildren();

  filtered.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = item.id === activeWorkId ? "work-row active" : "work-row";
    li.tabIndex = 0;

    const nameSpan = document.createElement("span");
    nameSpan.className = "work-row-name";
    nameSpan.textContent = `${idx + 1}. ${item.name}`;

    const metaSpan = document.createElement("span");
    metaSpan.className = "work-row-meta";
    metaSpan.textContent = item.domainLabel;

    const statusSpan = document.createElement("span");
    statusSpan.className = "work-row-status";
    statusSpan.textContent = item.format;

    li.append(nameSpan, metaSpan, statusSpan);

    const activateRow = () => {
      const changed = activeWorkId !== item.id;
      activeWorkId = item.id;
      renderWorkTable(false);
      renderInspector(item, changed);
      scrollToInspectorOnMobile();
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
    renderInspector(current, animateSwap);
  }
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter || "ALL";
    renderWorkTable(true);
  });
});

/* =========================================================
   0.28s SERVICE FLIP CARDS
   ========================================================= */
document.querySelectorAll(".service-flip-card").forEach((card) => {
  const toggleFlip = () => {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  };

  card.addEventListener("click", (e) => {
    if (e.target.closest(".preset-trigger")) return;
    toggleFlip();
  });

  card.addEventListener("keydown", (e) => {
    if (e.target.closest(".preset-trigger")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });
});

document.querySelectorAll("[data-preset-service]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    closePreviewModal();
    selectServiceAndScroll(btn.dataset.presetService || DEFAULT_SERVICE);
  });
});

/* =========================================================
   DYNAMIC PROCESS HOVER / TAP WITH 10% BG BLUR
   ========================================================= */
const processSection = document.getElementById("process");
const processGrid = document.getElementById("processGrid");
const processSteps = document.querySelectorAll(".process-step");

function closeAllProcessSteps() {
  processSteps.forEach((s) => {
    s.classList.remove("is-active", "is-hovered-open", "is-dismissed");
    if (document.activeElement === s) {
      s.blur();
    }
  });
  syncProcessFocusState();
}

function syncProcessFocusState() {
  if (!processGrid || !processSection) return;
  const anyActive = Array.from(processSteps).some(
    (step) => step.classList.contains("is-active") || step.classList.contains("is-hovered-open")
  );
  processGrid.classList.toggle("has-active-step", anyActive);
  processSection.classList.toggle("has-step-focus", anyActive);
}

const supportsFineHover =
  window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

processSteps.forEach((step) => {
  step.addEventListener("pointerenter", (e) => {
    if (!supportsFineHover || e.pointerType !== "mouse") return;
    if (!step.classList.contains("is-dismissed")) {
      step.classList.add("is-hovered-open");
      syncProcessFocusState();
    }
  });

  step.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    step.classList.remove("is-hovered-open", "is-dismissed");
    syncProcessFocusState();
  });

  step.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      step.click();
    }
  });

  step.addEventListener("click", (e) => {
    e.stopPropagation();
    const isCurrentlyOpen =
      step.classList.contains("is-active") || step.classList.contains("is-hovered-open");

    processSteps.forEach((s) => {
      if (s !== step) {
        s.classList.remove("is-active", "is-hovered-open", "is-dismissed");
      }
    });

    if (isCurrentlyOpen) {
      step.classList.remove("is-active", "is-hovered-open");
      step.classList.add("is-dismissed");
      step.blur();
    } else {
      step.classList.remove("is-dismissed");
      step.classList.add("is-active");
    }
    syncProcessFocusState();
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".process-step")) {
    closeAllProcessSteps();
  }
});

/* =========================================================
   CARD SPEC PREVIEW MODAL
   ========================================================= */
const previewModal = document.getElementById("previewModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function closePreviewModal() {
  if (!previewModal || previewModal.hidden) return;
  previewModal.hidden = true;
  document.body.classList.remove("modal-open");
}

if (modalBackdrop) modalBackdrop.addEventListener("click", closePreviewModal);
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePreviewModal);

/* =========================================================
   MINIMAL EMAIL CONNECTION STUDIO
   ========================================================= */
const draftForm = document.getElementById("draftBuilderForm");
const clientNameInput = document.getElementById("clientNameInput");
const timelineSelect = document.getElementById("timelineSelect");
const projectNotesInput = document.getElementById("projectNotesInput");
const copyDraftBtn = document.getElementById("copyDraftBtn");
const copyEmailChipBtn = document.getElementById("copyEmailChipBtn");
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
      showDraftFeedback("BRIEF COPIED — READY TO PASTE INTO YOUR MAIL APP.");
    } catch {
      showDraftFeedback(`SEND DIRECTLY TO: ${STUDIO_EMAIL}`);
    }
  });
}

if (copyEmailChipBtn) {
  copyEmailChipBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      copyEmailChipBtn.textContent = "COPIED ✓";
      showDraftFeedback(`COPIED ${STUDIO_EMAIL}`);
    } catch {
      copyEmailChipBtn.textContent = STUDIO_EMAIL;
    }
    setTimeout(() => {
      copyEmailChipBtn.textContent = "COPY ADDRESS";
    }, 2400);
  });
}

const heroStage = document.getElementById("top");

/* =========================================================
   REVEAL NAVIGATION & UNIFORM-FONT 3-PART PILL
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

const revealLinks = document.querySelectorAll(".reveal-link[data-section]");
const trackedSections = ["top", "services", "work", "process", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const SECTION_META = {
  top: {
    label: "Overview",
    svg: '<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" />'
  },
  services: {
    label: "Services",
    svg: '<rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" />'
  },
  work: {
    label: "Work",
    svg: '<rect x="2.5" y="4.5" width="19" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 18.5V21" />'
  },
  process: {
    label: "Process",
    svg: '<path d="M4 7h11" /><path d="M12 4l3 3-3 3" /><path d="M20 17H9" /><path d="M12 14l-3 3 3 3" />'
  },
  contact: {
    label: "Contact",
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
   INTEGRATED 25% SECTION SLIDE-UP REVEAL SYSTEM
   ========================================================= */
document.documentElement.classList.add("js-reveal-ready");

const revealSections = Array.from(
  document.querySelectorAll("main > .section-block, main > .marquee-stage, #experienceInterlude")
);

revealSections.forEach((sec) => {
  sec.classList.add("scroll-reveal-section");
});

function updateSectionSlideReveals() {
  const vh = window.innerHeight || 900;

  revealSections.forEach((sec) => {
    if (sec.classList.contains("is-section-revealed")) return;
    const rect = sec.getBoundingClientRect();
    if (rect.height <= 0) return;

    const visibleTop = Math.max(0, rect.top);
    const visibleBottom = Math.min(vh, rect.bottom);
    const visiblePx = Math.max(0, visibleBottom - visibleTop);
    const requiredPx = Math.min(rect.height * 0.25, vh * 0.25);

    if (visiblePx >= requiredPx) {
      sec.classList.add("is-section-revealed");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          entry.target.classList.add("is-section-revealed");
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: [0.25, 0.5] }
  );

  revealSections.forEach((sec) => sectionObserver.observe(sec));
}

/* =========================================================
   UNIFIED TYPEWRITER PRE-ANIMATION (1s) + ONE-SCROLL-UP VANISH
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
const FOOTER_AUTO_DELAY_MS = 1000; // 1s unified pre-animation delay

let interludePhase = "IDLE"; // "IDLE" | "TYPING" | "WAITING_FOOTER" | "FOOTER_OPEN"
let typewriterTimer = null;
let footerDelayTimer = null;
let currentFooterP = 0;
let footerTweenRaf = null;
let bypassInterludeUntil = 0;
let lastTouchY = null;
let lastScrollYTrack = window.scrollY;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function applyFooterVars() {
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

function animateFooterTo(target, duration = 840) {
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
  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

  function step(now) {
    const t = clamp01((now - startTime) / duration);
    currentFooterP = startP + delta * easeOutQuint(t);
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

function clearInterludeTimers() {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  if (footerDelayTimer) {
    clearTimeout(footerDelayTimer);
    footerDelayTimer = null;
  }
}

function startExperienceTypewriter() {
  clearInterludeTimers();

  if (twWord) twWord.textContent = "";
  if (twDots) twDots.classList.remove("is-active");

  let charIndex = 0;
  function typeNext() {
    if (interludePhase !== "TYPING") return;
    charIndex += 1;
    if (twWord) {
      twWord.textContent = INTERLUDE_WORD.slice(0, charIndex);
    }
    if (charIndex < INTERLUDE_WORD.length) {
      typewriterTimer = setTimeout(typeNext, 75);
    } else {
      if (twDots) twDots.classList.add("is-active");
      interludePhase = "WAITING_FOOTER";

      // Unified 1s pre-animation delay -> footer slides up automatically
      footerDelayTimer = setTimeout(() => {
        if (interludePhase === "WAITING_FOOTER") {
          interludePhase = "FOOTER_OPEN";
          animateFooterTo(1, 860);
        }
      }, FOOTER_AUTO_DELAY_MS);
    }
  }

  typewriterTimer = setTimeout(typeNext, 100);
}

function getInterludeVisibleRatio() {
  if (!experienceInterlude) return 0;
  const rect = experienceInterlude.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const visiblePx = Math.max(0, Math.min(vh, rect.bottom) - Math.max(0, rect.top));
  const denom = Math.min(rect.height || vh, vh);
  return denom > 0 ? visiblePx / denom : 0;
}

function dismissFooterInOneScrollUp() {
  clearInterludeTimers();
  interludePhase = "IDLE";
  bypassInterludeUntil = Date.now() + 950;
  if (experienceInterlude) {
    experienceInterlude.classList.remove("is-revealed");
  }
  if (twWord) twWord.textContent = "";
  if (twDots) twDots.classList.remove("is-active");
  animateFooterTo(0, 440);

  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
  }
}

function checkInterludeOnScroll() {
  const currentY = window.scrollY;
  const scrolledUpDelta = lastScrollYTrack - currentY;
  lastScrollYTrack = currentY;

  if (!experienceInterlude) return;
  if (Date.now() < bypassInterludeUntil) return;

  if (interludePhase === "FOOTER_OPEN" && scrolledUpDelta > 8) {
    dismissFooterInOneScrollUp();
    return;
  }

  const visibleRatio = getInterludeVisibleRatio();

  if (interludePhase === "IDLE") {
    if (visibleRatio >= 0.5) {
      interludePhase = "TYPING";
      experienceInterlude.classList.add("is-revealed");
      startExperienceTypewriter();
    }
  } else if (visibleRatio < 0.35) {
    clearInterludeTimers();
    interludePhase = "IDLE";
    experienceInterlude.classList.remove("is-revealed");
    if (twWord) twWord.textContent = "";
    if (twDots) twDots.classList.remove("is-active");
    animateFooterTo(0, 440);
  }
}

function releaseInterludeAndScrollTo(targetEl) {
  clearInterludeTimers();
  interludePhase = "IDLE";
  bypassInterludeUntil = Date.now() + 1000;
  if (experienceInterlude) {
    experienceInterlude.classList.remove("is-revealed");
  }
  if (twWord) twWord.textContent = "";
  if (twDots) twDots.classList.remove("is-active");
  animateFooterTo(0, 440);

  if (targetEl) {
    targetEl.scrollIntoView({ behavior: "smooth" });
  }
}

// Single upward scroll gesture makes the footer vanish cleanly in one scroll up
window.addEventListener(
  "wheel",
  (e) => {
    if (interludePhase === "FOOTER_OPEN" && e.deltaY < -6) {
      e.preventDefault();
      dismissFooterInOneScrollUp();
    }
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
    if (interludePhase !== "FOOTER_OPEN" || lastTouchY === null || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - lastTouchY;
    if (dy > 24) {
      e.preventDefault();
      lastTouchY = null;
      dismissFooterInOneScrollUp();
    }
  },
  { passive: false }
);

window.addEventListener("keydown", (e) => {
  if (interludePhase === "FOOTER_OPEN" && (e.key === "ArrowUp" || e.key === "PageUp")) {
    e.preventDefault();
    dismissFooterInOneScrollUp();
  }
});

// Working navigation inside footer (sections, projects, back to top)
[sheetBackToTop, footerBrandTop].forEach((el) => {
  if (!el) return;
  el.addEventListener("click", (e) => {
    e.preventDefault();
    releaseInterludeAndScrollTo(document.getElementById("top"));
  });
});

document.querySelectorAll(".footer-col-link[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (link.dataset.workId !== undefined) {
      const targetId = Number(link.dataset.workId);
      const item = STUDIO_WORK.find((w) => w.id === targetId);
      if (item) {
        activeFilter = "ALL";
        document.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === "ALL");
        });
        activeWorkId = item.id;
        renderWorkTable(false);
        renderInspector(item, false);
      }
      releaseInterludeAndScrollTo(document.getElementById("work"));
      return;
    }

    const href = link.getAttribute("href");
    const targetEl = href ? document.querySelector(href) : null;
    if (targetEl) {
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
   GLOBAL EVENTS & INIT (rAF-THROTTLED FOR SILKY SCROLL)
   ========================================================= */
let scrollTickRaf = null;

function handleScrollTick() {
  scrollTickRaf = null;
  updateSectionSlideReveals();
  updateActiveSectionIndicators();
  updatePillModeOnScroll();
  checkInterludeOnScroll();
}

function scheduleScrollTick() {
  if (!scrollTickRaf) {
    scrollTickRaf = requestAnimationFrame(handleScrollTick);
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (isRevealNavOpen) {
      setRevealNavState(false);
    }
    closeAllProcessSteps();
    closePreviewModal();
  }
});

window.addEventListener("scroll", scheduleScrollTick, { passive: true });
window.addEventListener("resize", scheduleScrollTick, { passive: true });

handleScrollTick();
renderWorkTable();
