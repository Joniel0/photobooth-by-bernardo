const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
const FEEDBACK_STORAGE_KEY = "photobooth_bernardo_feedbacks_v1";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xyewrban";

const PATTERN_CLASSES = [
  "pattern-checkered",
  "pattern-gingham",
  "pattern-polka",
  "pattern-stripes",
  "pattern-grid",
  "pattern-hearts",
  "pattern-stars",
  "pattern-film",
];

const BOOTH_MODES = {
  solo: {
    cols: 1,
    brandTitle: "SOLO BOOTH",
    footerPrefix: "SOLO BOOTH",
    filePrefix: "SoloBooth",
    heroTitle: "4 POSES<br/>1 PERSON<br/>SOLO STRIP",
    subtitle:
      "Strike 4 solo poses in a classic vertical strip, customize your frame and filters, then download your print.",
  },
  duo: {
    cols: 2,
    brandTitle: "DUO BOOTH",
    footerPrefix: "DUO BOOTH",
    filePrefix: "DuoBooth",
    heroTitle: "4 POSES<br/>2 PEOPLE<br/>24H LINK",
    subtitle:
      "Strike 4 poses on the left column, customize your strip, then take the right side together or send the 24-hour link.",
  },
  trio: {
    cols: 3,
    brandTitle: "TRIO BOOTH",
    footerPrefix: "TRIO BOOTH",
    filePrefix: "TrioBooth",
    heroTitle: "4 POSES<br/>3 PEOPLE<br/>24H LINK",
    subtitle:
      "Strike 4 poses on the left, then capture the middle and right columns together or send the 24-hour link to your trio.",
  },
};

const EMOJI_LIBRARY = [
  { char: "❤️", cat: "love" },
  { char: "🩷", cat: "love" },
  { char: "🧡", cat: "love" },
  { char: "💛", cat: "love" },
  { char: "💚", cat: "love" },
  { char: "🩵", cat: "love" },
  { char: "💙", cat: "love" },
  { char: "💜", cat: "love" },
  { char: "🖤", cat: "love" },
  { char: "🤍", cat: "love" },
  { char: "🤎", cat: "love" },
  { char: "💔", cat: "love" },
  { char: "❤️‍🔥", cat: "love" },
  { char: "❤️‍🩹", cat: "love" },
  { char: "❣️", cat: "love" },
  { char: "💕", cat: "love" },
  { char: "💞", cat: "love" },
  { char: "💓", cat: "love" },
  { char: "💗", cat: "love" },
  { char: "💖", cat: "love" },
  { char: "💘", cat: "love" },
  { char: "💝", cat: "love" },
  { char: "💟", cat: "love" },
  { char: "🫶", cat: "love" },
  { char: "🫰", cat: "love" },
  { char: "💋", cat: "love" },
  { char: "💌", cat: "love" },
  { char: "💐", cat: "love" },
  { char: "🌹", cat: "love" },
  { char: "💍", cat: "love" },
  { char: "💑", cat: "love" },
  { char: "👩‍❤️‍👨", cat: "love" },
  { char: "👩‍❤️‍👩", cat: "love" },
  { char: "👨‍❤️‍👨", cat: "love" },
  { char: "💏", cat: "love" },
  { char: "🥰", cat: "faces" },
  { char: "😍", cat: "faces" },
  { char: "🤩", cat: "faces" },
  { char: "😘", cat: "faces" },
  { char: "😗", cat: "faces" },
  { char: "😙", cat: "faces" },
  { char: "😚", cat: "faces" },
  { char: "🥹", cat: "faces" },
  { char: "🥺", cat: "faces" },
  { char: "😊", cat: "faces" },
  { char: "☺️", cat: "faces" },
  { char: "🙂", cat: "faces" },
  { char: "😄", cat: "faces" },
  { char: "😁", cat: "faces" },
  { char: "😆", cat: "faces" },
  { char: "😅", cat: "faces" },
  { char: "😂", cat: "faces" },
  { char: "🤣", cat: "faces" },
  { char: "😉", cat: "faces" },
  { char: "😌", cat: "faces" },
  { char: "😋", cat: "faces" },
  { char: "😛", cat: "faces" },
  { char: "😝", cat: "faces" },
  { char: "😜", cat: "faces" },
  { char: "🤪", cat: "faces" },
  { char: "🤨", cat: "faces" },
  { char: "🧐", cat: "faces" },
  { char: "🤓", cat: "faces" },
  { char: "😎", cat: "faces" },
  { char: "🥸", cat: "faces" },
  { char: "🥳", cat: "faces" },
  { char: "😏", cat: "faces" },
  { char: "😒", cat: "faces" },
  { char: "🙄", cat: "faces" },
  { char: "😬", cat: "faces" },
  { char: "😮‍💨", cat: "faces" },
  { char: "🤥", cat: "faces" },
  { char: "🤭", cat: "faces" },
  { char: "🫣", cat: "faces" },
  { char: "🤫", cat: "faces" },
  { char: "🤔", cat: "faces" },
  { char: "🫡", cat: "faces" },
  { char: "🤗", cat: "faces" },
  { char: "🫠", cat: "faces" },
  { char: "😴", cat: "faces" },
  { char: "🤤", cat: "faces" },
  { char: "😵‍💫", cat: "faces" },
  { char: "🤯", cat: "faces" },
  { char: "🤠", cat: "faces" },
  { char: "😇", cat: "faces" },
  { char: "😈", cat: "faces" },
  { char: "😭", cat: "faces" },
  { char: "😢", cat: "faces" },
  { char: "😱", cat: "faces" },
  { char: "😳", cat: "faces" },
  { char: "🥵", cat: "faces" },
  { char: "🥶", cat: "faces" },
  { char: "😤", cat: "faces" },
  { char: "😡", cat: "faces" },
  { char: "🤡", cat: "faces" },
  { char: "👻", cat: "faces" },
  { char: "👽", cat: "faces" },
  { char: "🤖", cat: "faces" },
  { char: "🎀", cat: "cute" },
  { char: "🧸", cat: "cute" },
  { char: "🪆", cat: "cute" },
  { char: "🌸", cat: "cute" },
  { char: "💮", cat: "cute" },
  { char: "🪷", cat: "cute" },
  { char: "🌺", cat: "cute" },
  { char: "🌻", cat: "cute" },
  { char: "🌼", cat: "cute" },
  { char: "🌷", cat: "cute" },
  { char: "🪻", cat: "cute" },
  { char: "🍀", cat: "cute" },
  { char: "🦋", cat: "cute" },
  { char: "🐝", cat: "cute" },
  { char: "🐞", cat: "cute" },
  { char: "🐌", cat: "cute" },
  { char: "🐰", cat: "cute" },
  { char: "🐇", cat: "cute" },
  { char: "🐱", cat: "cute" },
  { char: "🐈", cat: "cute" },
  { char: "🐶", cat: "cute" },
  { char: "🐩", cat: "cute" },
  { char: "🐻", cat: "cute" },
  { char: "🐻‍❄️", cat: "cute" },
  { char: "🐼", cat: "cute" },
  { char: "🐨", cat: "cute" },
  { char: "🦊", cat: "cute" },
  { char: "🐹", cat: "cute" },
  { char: "🐭", cat: "cute" },
  { char: "🐷", cat: "cute" },
  { char: "🐸", cat: "cute" },
  { char: "🐥", cat: "cute" },
  { char: "🐧", cat: "cute" },
  { char: "🦄", cat: "cute" },
  { char: "🐙", cat: "cute" },
  { char: "🪼", cat: "cute" },
  { char: "🐬", cat: "cute" },
  { char: "✨", cat: "vibes" },
  { char: "⭐", cat: "vibes" },
  { char: "🌟", cat: "vibes" },
  { char: "💫", cat: "vibes" },
  { char: "🌠", cat: "vibes" },
  { char: "🌌", cat: "vibes" },
  { char: "🌙", cat: "vibes" },
  { char: "🌛", cat: "vibes" },
  { char: "☀️", cat: "vibes" },
  { char: "🌤️", cat: "vibes" },
  { char: "🌈", cat: "vibes" },
  { char: "☁️", cat: "vibes" },
  { char: "❄️", cat: "vibes" },
  { char: "⚡", cat: "vibes" },
  { char: "🔥", cat: "vibes" },
  { char: "💥", cat: "vibes" },
  { char: "🫧", cat: "vibes" },
  { char: "🌊", cat: "vibes" },
  { char: "💎", cat: "vibes" },
  { char: "🪩", cat: "vibes" },
  { char: "📸", cat: "vibes" },
  { char: "📷", cat: "vibes" },
  { char: "🎞️", cat: "vibes" },
  { char: "🎥", cat: "vibes" },
  { char: "🎧", cat: "vibes" },
  { char: "🎵", cat: "vibes" },
  { char: "🎶", cat: "vibes" },
  { char: "🎸", cat: "vibes" },
  { char: "🎹", cat: "vibes" },
  { char: "🪐", cat: "vibes" },
  { char: "🍓", cat: "food" },
  { char: "🍒", cat: "food" },
  { char: "🍑", cat: "food" },
  { char: "🍉", cat: "food" },
  { char: "🍋", cat: "food" },
  { char: "🍇", cat: "food" },
  { char: "🥑", cat: "food" },
  { char: "🥐", cat: "food" },
  { char: "🥞", cat: "food" },
  { char: "🧇", cat: "food" },
  { char: "🍕", cat: "food" },
  { char: "🍔", cat: "food" },
  { char: "🍟", cat: "food" },
  { char: "🌮", cat: "food" },
  { char: "🍣", cat: "food" },
  { char: "🍜", cat: "food" },
  { char: "🍦", cat: "food" },
  { char: "🍨", cat: "food" },
  { char: "🍩", cat: "food" },
  { char: "🍪", cat: "food" },
  { char: "🎂", cat: "food" },
  { char: "🍰", cat: "food" },
  { char: "🧁", cat: "food" },
  { char: "🍫", cat: "food" },
  { char: "🍬", cat: "food" },
  { char: "🍭", cat: "food" },
  { char: "🧋", cat: "food" },
  { char: "☕", cat: "food" },
  { char: "🥂", cat: "food" },
  { char: "✌️", cat: "fun" },
  { char: "🤞", cat: "fun" },
  { char: "🤟", cat: "fun" },
  { char: "🤘", cat: "fun" },
  { char: "🤙", cat: "fun" },
  { char: "👌", cat: "fun" },
  { char: "🤌", cat: "fun" },
  { char: "👍", cat: "fun" },
  { char: "👏", cat: "fun" },
  { char: "🙌", cat: "fun" },
  { char: "🤝", cat: "fun" },
  { char: "💪", cat: "fun" },
  { char: "🎉", cat: "fun" },
  { char: "🎊", cat: "fun" },
  { char: "🎈", cat: "fun" },
  { char: "🎁", cat: "fun" },
  { char: "🏆", cat: "fun" },
  { char: "🥇", cat: "fun" },
  { char: "👑", cat: "fun" },
  { char: "🎩", cat: "fun" },
  { char: "🧢", cat: "fun" },
  { char: "🕶️", cat: "fun" },
  { char: "👓", cat: "fun" },
  { char: "👜", cat: "fun" },
  { char: "👟", cat: "fun" },
  { char: "🎮", cat: "fun" },
  { char: "🕹️", cat: "fun" },
  { char: "🎲", cat: "fun" },
  { char: "🎯", cat: "fun" },
  { char: "🚀", cat: "fun" },
  { char: "✈️", cat: "fun" },
  { char: "🚗", cat: "fun" },
  { char: "🛵", cat: "fun" },
  { char: "🏝️", cat: "fun" },
  { char: "🎡", cat: "fun" },
];

const COLOR_MODES = {
  true: { brightness: 100, contrast: 102, saturate: 102, extra: "" },
  vivid: { brightness: 103, contrast: 112, saturate: 132, extra: "" },
  pastel: { brightness: 108, contrast: 92, saturate: 85, extra: "" },
  bw: { brightness: 102, contrast: 118, saturate: 0, extra: "grayscale(100%)" },
};

const FILTER_PRESETS = {
  clean: { filter: "", overlayBg: "transparent", vignette: false },
  "90s": {
    filter: "contrast(1.08) saturate(1.15) sepia(0.18)",
    overlayBg: "rgba(255, 210, 150, 0.08)",
    vignette: true,
  },
  kodak: {
    filter: "contrast(1.12) saturate(1.24) sepia(0.22) brightness(1.03)",
    overlayBg: "rgba(255, 190, 90, 0.11)",
    vignette: true,
  },
  fuji: {
    filter: "contrast(1.04) saturate(1.12) hue-rotate(-6deg) brightness(1.04)",
    overlayBg: "rgba(140, 230, 200, 0.08)",
    vignette: false,
  },
  dreamy: {
    filter: "brightness(1.09) contrast(0.95) saturate(1.15)",
    overlayBg: "rgba(255, 220, 240, 0.14)",
    vignette: false,
  },
  vintage: {
    filter: "sepia(0.55) contrast(1.08) brightness(1.01)",
    overlayBg: "rgba(180, 130, 70, 0.12)",
    vignette: true,
  },
  cyber: {
    filter: "contrast(1.18) saturate(1.25) hue-rotate(14deg)",
    overlayBg: "rgba(90, 180, 255, 0.12)",
    vignette: true,
  },
  noir: {
    filter: "grayscale(100%) contrast(1.5) brightness(0.92)",
    overlayBg: "transparent",
    vignette: true,
  },
};

let boothMode = "duo";
let mode = "creator";
let activeCol = 0;
let lastCapturedCol = 0;
let isSharedGuest = false;

let stream = null;
let isCapturing = false;
let captureToken = 0;

let colorMode = "true";
let filterPreset = "clean";
let adjBrightness = 100;
let adjContrast = 100;
let adjSaturation = 100;

let stripBg = "#ffffff";
let stripPattern = null;
let stripBgImageObj = null;

let pageBg = "#f4f1ea";
let activeStickerFont = "'Inter', sans-serif";
let activeStickerColor = "#121214";
let activeTextShape = null;
let selectedSticker = null;
let formattedTodayDate = "DEC 03, 2026";
let customFooterText = "";
let footerColor = "#3f3f46";
let fixedFooterLabel = "DUO BOOTH • DEC 03, 2026";

let photosByCol = [
  [null, null, null, null],
  [null, null, null, null],
  [null, null, null, null],
];
let sessionCreatedAt = null;
let countdownInterval = null;

let cropState = {
  target: "strip",
  img: null,
  zoom: 1,
  rotation: 0,
  offsetX: 0,
  offsetY: 0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  aspectRatio: 0.58,
};

const expiredScreen = document.getElementById("expired-screen");
const btnExpiredRestart = document.getElementById("btn-expired-restart");
const aboutModal = document.getElementById("about-modal");
const feedbackModal = document.getElementById("feedback-modal");
const brandModeTitle = document.getElementById("brand-mode-title");
const mainHeading = document.getElementById("main-heading");
const subDescription = document.getElementById("sub-description");
const expiryBanner = document.getElementById("expiry-banner");
const countdownTimerEl = document.getElementById("countdown-timer");

const btnStart = document.getElementById("btn-start");
const btnTakeRight = document.getElementById("btn-take-right");
const btnCancel = document.getElementById("btn-cancel");
const btnRetake = document.getElementById("btn-retake");
const btnRetakeRight = document.getElementById("btn-retake-right");

const shareBox = document.getElementById("share-box");
const shareUrlInput = document.getElementById("share-url");
const btnCopy = document.getElementById("btn-copy");
const copyFeedback = document.getElementById("copy-feedback");
const finishBox = document.getElementById("finish-box");
const btnDownload = document.getElementById("btn-download");
const btnNewSession = document.getElementById("btn-new-session");

const printerSlot = document.getElementById("printer-slot");
const stripWrapper = document.getElementById("strip-wrapper");
const photoStrip = document.getElementById("photo-strip");
const stickerLayer = document.getElementById("sticker-layer");
const cameraContainer = document.getElementById("camera-container");
const webcamVideo = document.getElementById("webcam");
const filterFxOverlay = document.getElementById("filter-fx-overlay");
const liveBadge = document.getElementById("live-badge");
const timerOverlay = document.getElementById("timer-overlay");
const flashOverlay = document.getElementById("flash-overlay");
const stripFooter = document.getElementById("strip-footer");
const stripFixedLabel = document.getElementById("strip-fixed-label");
const footerTextInput = document.getElementById("footer-text-input");
const footerColorPicker = document.getElementById("footer-color-picker");

const textStickerInput = document.getElementById("text-sticker-input");
const btnAddTextSticker = document.getElementById("btn-add-text-sticker");
const textStepTwoBox = document.getElementById("text-step-two-box");
const textColorPicker = document.getElementById("text-color-picker");

const cropModal = document.getElementById("crop-modal");
const cropCanvas = document.getElementById("crop-canvas");
const cropZoomSlider = document.getElementById("crop-zoom");
const cropZoomVal = document.getElementById("crop-zoom-val");

function injectEnhancementStyles() {
  if (document.getElementById("photobooth-enhancement-styles")) return;
  const style = document.createElement("style");
  style.id = "photobooth-enhancement-styles";
  style.textContent = `
    .strip-shot-counter {
      position: absolute;
      top: 15px;
      right: 15px;
      z-index: 22;
      pointer-events: none;
      font-family: 'JetBrains Mono', 'Inter', monospace;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: #ffffff;
      background: rgba(18, 18, 20, 0.72);
      backdrop-filter: blur(4px);
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.24);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);
    }
    .trio-middle-warning {
      margin-top: 10px;
      padding: 9px 11px;
      border-radius: 8px;
      background: #fef2f2;
      border: 1.5px solid #f87171;
      color: #991b1b;
      font-size: 0.76rem;
      font-weight: 700;
      line-height: 1.42;
      text-align: left;
    }
  `;
  document.head.appendChild(style);
}

function updateShotCounter() {
  if (!photoStrip) return;
  let counterEl = document.getElementById("strip-shot-counter");
  if (!counterEl) {
    counterEl = document.createElement("div");
    counterEl.id = "strip-shot-counter";
    counterEl.className = "strip-shot-counter";
    photoStrip.appendChild(counterEl);
  }

  const totalCols = (BOOTH_MODES[boothMode] && BOOTH_MODES[boothMode].cols) || 2;
  const totalSlots = totalCols * 4;
  let takenCount = 0;

  for (let c = 0; c < totalCols; c++) {
    for (let r = 0; r < 4; r++) {
      if (photosByCol[c] && photosByCol[c][r]) {
        takenCount++;
      }
    }
  }

  counterEl.textContent = `${takenCount}/${totalSlots}`;
}

function updateTrioShareWarning(show) {
  if (!shareBox) return;
  let warningEl = document.getElementById("trio-middle-warning");
  if (!warningEl) {
    warningEl = document.createElement("div");
    warningEl.id = "trio-middle-warning";
    warningEl.className = "trio-middle-warning";
    warningEl.textContent =
      "⚠️ WARNING: Do not send or open this share link in the same app or PM where the first link was opened (e.g., Messenger to Messenger). Send or open it in a different app (such as IG, FB, SMS, or Chrome/Safari) so the session won't restart!";
    shareBox.appendChild(warningEl);
  }
  warningEl.classList.toggle("hidden", !show);
}

function isLightColor(hex) {
  if (!hex || typeof hex !== "string") return false;
  let clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.72;
}

function setFooterColor(color) {
  footerColor = color || "#3f3f46";
  if (stripFooter) {
    stripFooter.style.setProperty("--footer-color", footerColor);
    stripFooter.classList.toggle("dark-footer-pill", isLightColor(footerColor));
  }
  if (footerColorPicker && /^#[0-9a-fA-F]{6}$/.test(footerColor)) {
    footerColorPicker.value = footerColor;
  }
}

function syncFooterColorSwatchHighlight(color) {
  document.querySelectorAll("#footer-color-options .swatch").forEach((s) => {
    s.classList.toggle("active", Boolean(color && s.dataset.footercolor.toLowerCase() === color.toLowerCase()));
  });
}

function syncTextColorSwatchHighlight(color) {
  document.querySelectorAll("#text-color-options .swatch").forEach((s) => {
    s.classList.toggle("active", Boolean(color && s.dataset.textcolor.toLowerCase() === color.toLowerCase()));
  });
}

function applyColorToTextSticker(el, color) {
  const safeColor = color || "#121214";
  el.dataset.color = safeColor;
  el.style.setProperty("--sticker-color", safeColor);
  el.classList.toggle("light-plain-text", isLightColor(safeColor));
}

function encodePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function decodePayload(base64) {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function getDefaultFooterLabel() {
  const cfg = BOOTH_MODES[boothMode] || BOOTH_MODES.duo;
  return `${cfg.footerPrefix} • ${formattedTodayDate}`;
}

function updateStripFooterDisplay() {
  const fallback = getDefaultFooterLabel();
  fixedFooterLabel = customFooterText.trim() || fallback;
  stripFixedLabel.textContent = fixedFooterLabel;
  if (footerTextInput) {
    footerTextInput.placeholder = fallback;
  }
}

function getColumnLabel(col, totalCols) {
  if (totalCols === 1) return "Photos";
  if (totalCols === 2) return col === 0 ? "Left" : "Right";
  if (col === 0) return "Left";
  if (col === 1) return "Middle";
  return "Right";
}

function getNextIncompleteColumn() {
  const totalCols = BOOTH_MODES[boothMode].cols;
  for (let c = 0; c < totalCols; c++) {
    if (!photosByCol[c].every((p) => p !== null)) {
      return c;
    }
  }
  return -1;
}

function setModeTabsDisabled(disabled) {
  document.querySelectorAll("#booth-mode-switcher .mode-tab").forEach((tab) => {
    tab.disabled = disabled;
  });
}

function buildStripGrid(targetMode) {
  const cfg = BOOTH_MODES[targetMode] || BOOTH_MODES.duo;
  const cols = cfg.cols;

  if (cameraContainer.parentElement !== document.body) {
    cameraContainer.classList.add("hidden");
    document.body.appendChild(cameraContainer);
  }

  photoStrip.querySelectorAll(".slot, .pose1-heart-guide").forEach((el) => el.remove());

  photoStrip.classList.remove("mode-solo", "mode-duo", "mode-trio");
  photoStrip.classList.add(`mode-${targetMode}`);

  printerSlot.classList.remove("mode-solo", "mode-duo", "mode-trio");
  printerSlot.classList.add(`mode-${targetMode}`);

  const fragment = document.createDocumentFragment();
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < cols; col++) {
      const slot = document.createElement("div");
      slot.className = "slot";
      slot.dataset.col = String(col);
      slot.dataset.row = String(row);
      fragment.appendChild(slot);
    }
  }

  photoStrip.insertBefore(fragment, stickerLayer);
  setupDuoFrameLayout();
  updateShotCounter();
}

async function applyBoothMode(targetMode, skipPreview = false) {
  if (isCapturing || !BOOTH_MODES[targetMode]) return;

  boothMode = targetMode;
  mode = "creator";
  activeCol = 0;
  lastCapturedCol = 0;
  sessionCreatedAt = null;
  if (countdownInterval) clearInterval(countdownInterval);

  photosByCol = [
    [null, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
  ];

  document.querySelectorAll("#booth-mode-switcher .mode-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mode === targetMode);
  });

  const cfg = BOOTH_MODES[targetMode];
  brandModeTitle.textContent = cfg.brandTitle;
  mainHeading.innerHTML = cfg.heroTitle;
  subDescription.textContent = cfg.subtitle;
  updateStripFooterDisplay();

  expiryBanner.classList.add("hidden");
  shareBox.classList.add("hidden");
  updateTrioShareWarning(false);
  finishBox.classList.add("hidden");
  printerSlot.classList.add("hidden");
  photoStrip.classList.remove("printing-anim");

  btnTakeRight.classList.add("hidden");
  btnRetake.classList.add("hidden");
  btnCancel.classList.add("hidden");
  btnStart.classList.remove("hidden");
  btnStart.disabled = false;
  btnStart.textContent = "Start Photobooth";

  buildStripGrid(targetMode);

  if (!skipPreview) {
    await startLivePreviewInSlot(0, 0);
  }
}

window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    window.location.reload();
  }
});

window.addEventListener("hashchange", () => {
  if (!isCapturing) {
    window.location.reload();
  }
});

window.addEventListener("DOMContentLoaded", async () => {
  injectEnhancementStyles();

  const now = new Date();
  formattedTodayDate = now.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).toUpperCase();

  document.getElementById("emoji-count").textContent = EMOJI_LIBRARY.length;
  renderEmojiTray("all");
  renderFeedbackBoard();
  setFooterColor(footerColor);
  lockTextStepTwo();

  document.querySelectorAll("#booth-mode-switcher .mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (isSharedGuest || isCapturing) return;
      if (tab.dataset.mode === boothMode && !sessionCreatedAt && mode === "creator") return;
      applyBoothMode(tab.dataset.mode);
    });
  });

  const isExpired = await checkSharedSessionFromURL();
  setupCustomizationListeners();
  setupCropModalListeners();
  setupFeedbackListeners();

  if (!isExpired) {
    if (!isSharedGuest) {
      await applyBoothMode("duo", false);
    } else if (activeCol >= 0) {
      await startLivePreviewInSlot(activeCol, 0);
    }
  }
});

function scrollStripIntoMobileView() {
  if (window.innerWidth <= 1080 && stripWrapper) {
    stripWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function lockTextStepTwo() {
  activeTextShape = null;
  document.querySelectorAll("#text-shape-options .chip").forEach((c) => c.classList.remove("active"));
  textStepTwoBox.classList.add("locked-step");
  textStickerInput.disabled = true;
  textStickerInput.placeholder = "Select a design above first...";
  btnAddTextSticker.disabled = true;
  document.querySelectorAll("#font-options .font-chip").forEach((c) => (c.disabled = true));
  document.querySelectorAll("#text-color-options .swatch").forEach((s) => (s.disabled = true));
  if (textColorPicker) textColorPicker.disabled = true;
}

function unlockTextStepTwo(shape) {
  activeTextShape = shape;
  textStepTwoBox.classList.remove("locked-step");
  textStickerInput.disabled = false;
  textStickerInput.placeholder = "Type text sticker...";
  btnAddTextSticker.disabled = false;
  document.querySelectorAll("#font-options .font-chip").forEach((c) => (c.disabled = false));
  document.querySelectorAll("#text-color-options .swatch").forEach((s) => (s.disabled = false));
  if (textColorPicker) textColorPicker.disabled = false;
  textStickerInput.focus();
}

async function checkSharedSessionFromURL() {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get("s");
  const hash = window.location.hash;
  let data = null;

  try {
    if (queryId) {
      const res = await fetch(`${SHARE_API}?id=${encodeURIComponent(queryId.trim())}`, {
        cache: "no-store",
      });
      if (res.status === 404 || res.status === 410) {
        expiredScreen.classList.remove("hidden");
        return true;
      }
      if (!res.ok) throw new Error("Server error " + res.status);
      data = (await res.json()).data;
    } else if (hash.startsWith("#s=")) {
      const id = hash.slice(3).trim();
      const res = await fetch(`${SHARE_API}?id=${encodeURIComponent(id)}`, {
        cache: "no-store",
      });
      if (res.status === 404 || res.status === 410) {
        expiredScreen.classList.remove("hidden");
        return true;
      }
      if (!res.ok) throw new Error("Server error " + res.status);
      data = (await res.json()).data;
    } else if (hash.startsWith("#session=")) {
      const encoded = decodeURIComponent(hash.replace("#session=", ""));
      data = decodePayload(encoded);
    } else {
      return false;
    }

    const now = Date.now();
    if (!data || !data.createdAt || now - data.createdAt >= TWENTY_FOUR_HOURS_MS) {
      expiredScreen.classList.remove("hidden");
      return true;
    }

    isSharedGuest = true;
    const sharedMode = BOOTH_MODES[data.boothMode] ? data.boothMode : "duo";
    await applyBoothMode(sharedMode, true);
    setModeTabsDisabled(true);

    sessionCreatedAt = data.createdAt;
    if (Array.isArray(data.columns)) {
      photosByCol = [
        data.columns[0] || [null, null, null, null],
        data.columns[1] || [null, null, null, null],
        data.columns[2] || [null, null, null, null],
      ];
    } else {
      photosByCol = [
        data.photos || [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
    }

    if (data.stripPattern) {
      setStripPattern(data.stripPattern);
      syncFrameSwatchHighlight(null, data.stripPattern);
    } else if (data.isCheckered) {
      setStripPattern("checkered");
      syncFrameSwatchHighlight(null, "checkered");
    } else if (data.stripBg) {
      setStripBackground(data.stripBg);
      syncFrameSwatchHighlight(data.stripBg, null);
    }

    if (data.pageBg) {
      setPageBackground(data.pageBg);
    }

    if (typeof data.footerText === "string" && data.footerText.trim()) {
      customFooterText = data.footerText;
      if (footerTextInput) footerTextInput.value = customFooterText;
      updateStripFooterDisplay();
    }

    if (data.footerColor) {
      setFooterColor(data.footerColor);
      syncFooterColorSwatchHighlight(data.footerColor);
    }

    if (data.stickers && Array.isArray(data.stickers)) {
      data.stickers.forEach((st) => {
        if (st.type === "text") {
          addTextStickerToStrip(
            st.text,
            st.x,
            st.y,
            st.font || "'Inter', sans-serif",
            st.shape || "pill",
            st.scale || 1,
            st.rot || 0,
            st.color || "#121214"
          );
        } else if (st.type === "emoji") {
          addEmojiToStrip(st.emoji, st.x, st.y, st.scale || 1, st.rot || 0);
        }
      });
      deselectAllStickers();
    }

    const totalCols = BOOTH_MODES[boothMode].cols;
    for (let c = 0; c < totalCols; c++) {
      photosByCol[c].forEach((src, r) => {
        if (src) renderPhotoInSlot(c, r, src);
      });
    }
    updateShotCounter();

    const nextCol = getNextIncompleteColumn();
    if (nextCol === -1) {
      mode = "completed";
      activeCol = -1;
      mainHeading.innerHTML = "OUR STRIP<br/>IS READY!";
      subDescription.textContent =
        "All poses are complete! Customize the frame, text stickers, or emojis before downloading.";
      btnStart.classList.add("hidden");
      finishBox.classList.remove("hidden");
      btnRetakeRight.classList.add("hidden");
      return false;
    }

    mode = "partner";
    activeCol = nextCol;
    const colLabel = getColumnLabel(nextCol, totalCols);

    if (boothMode === "trio" && nextCol === 1) {
      mainHeading.innerHTML = "1 OF 3<br/>IS READY";
      subDescription.textContent =
        "The left column is ready! Strike your 4 poses in the middle column. Note: Afterward, do not send the next share link in the same app or PM.";
      btnStart.textContent = "Take Middle Poses";
    } else if (boothMode === "trio" && nextCol === 2) {
      mainHeading.innerHTML = "2 OF 3<br/>ARE READY";
      subDescription.textContent =
        "Two columns are done! Strike your 4 poses on the right column to complete the trio strip.";
      btnStart.textContent = "Take Right Poses";
    } else {
      mainHeading.innerHTML = "YOUR HALF<br/>IS WAITING";
      subDescription.textContent =
        "Your partner's 4 poses are ready on the left! Strike your 4 poses on the right before the link expires.";
      btnStart.textContent = `Take ${colLabel} Poses`;
    }

    startExpiryCountdown(sessionCreatedAt);
    return false;
  } catch (err) {
    console.error("Invalid session link:", err);
    return false;
  }
}

async function ensureCameraStream() {
  if (stream) return true;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
      audio: false,
    });
    webcamVideo.srcObject = stream;
    return true;
  } catch (err) {
    console.warn("Camera permission required:", err);
    return false;
  }
}

function clearActiveSlotHighlights() {
  document.querySelectorAll(".slot").forEach((s) => s.classList.remove("active-slot"));
}

async function startLivePreviewInSlot(col, row) {
  const slot = getSlot(col, row);
  if (!slot) return;

  clearActiveSlotHighlights();
  slot.classList.add("active-slot");

  const ready = await ensureCameraStream();
  if (!ready) {
    slot.innerHTML = `<button class="camera-prompt-btn" id="btn-enable-cam">Enable Camera</button>`;
    const promptBtn = document.getElementById("btn-enable-cam");
    if (promptBtn) {
      promptBtn.addEventListener("click", () => startLivePreviewInSlot(col, row));
    }
    return;
  }

  slot.innerHTML = "";
  slot.appendChild(cameraContainer);
  cameraContainer.classList.remove("hidden");
  liveBadge.classList.remove("hidden");
  timerOverlay.classList.add("hidden");
  applyLiveVideoFilter();
}

function startExpiryCountdown(createdAt) {
  expiryBanner.classList.remove("hidden");

  if (countdownInterval) clearInterval(countdownInterval);

  const updateTimer = () => {
    const remaining = createdAt + TWENTY_FOUR_HOURS_MS - Date.now();
    if (remaining <= 0) {
      clearInterval(countdownInterval);
      stopCamera();
      expiredScreen.classList.remove("hidden");
      return;
    }

    const hrs = Math.floor(remaining / (1000 * 60 * 60));
    const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((remaining % (1000 * 60)) / 1000);
    countdownTimerEl.textContent = `${hrs}h ${mins}m ${secs}s`;
  };

  updateTimer();
  countdownInterval = setInterval(updateTimer, 1000);
}

btnStart.addEventListener("click", async () => {
  if (isCapturing) return;
  await startSequence(activeCol);
});

btnTakeRight.addEventListener("click", async () => {
  if (isCapturing) return;
  const nextCol = getNextIncompleteColumn();
  if (nextCol !== -1) {
    activeCol = nextCol;
    await startSequence(activeCol);
  }
});

btnCancel.addEventListener("click", async () => {
  if (isCapturing) {
    captureToken++;
    isCapturing = false;
    timerOverlay.classList.add("hidden");
    setModeTabsDisabled(isSharedGuest);

    const colBeingShot = activeCol;
    for (let r = 0; r < 4; r++) {
      const slot = getSlot(colBeingShot, r);
      if (slot) slot.innerHTML = "";
      photosByCol[colBeingShot][r] = null;
    }
    updateShotCounter();

    const totalCols = BOOTH_MODES[boothMode].cols;
    if (colBeingShot === 0) {
      btnCancel.classList.add("hidden");
      btnStart.classList.remove("hidden");
      btnStart.disabled = false;
      btnStart.textContent = "Start Photobooth";
    } else if (isSharedGuest) {
      btnCancel.classList.add("hidden");
      btnStart.classList.remove("hidden");
      btnStart.disabled = false;
      btnStart.textContent = `Take ${getColumnLabel(colBeingShot, totalCols)} Poses`;
    } else {
      const nextLabel = getColumnLabel(colBeingShot, totalCols);
      const prevLabel = getColumnLabel(colBeingShot - 1, totalCols);
      btnTakeRight.textContent = `Take ${nextLabel} Now`;
      btnTakeRight.classList.remove("hidden");
      btnRetake.textContent = `Retake ${prevLabel}`;
      btnRetake.classList.remove("hidden");
      btnCancel.classList.remove("hidden");
    }

    await startLivePreviewInSlot(colBeingShot, 0);
    return;
  }

  const hasQuerySession = new URLSearchParams(window.location.search).has("s");
  if (
    isSharedGuest ||
    hasQuerySession ||
    window.location.hash.startsWith("#session=") ||
    window.location.hash.startsWith("#s=")
  ) {
    resetToFreshSession();
    return;
  }

  setModeTabsDisabled(false);
  await applyBoothMode(boothMode, false);
});

btnRetake.addEventListener("click", async () => {
  if (isCapturing) return;
  const colToRetake = lastCapturedCol;
  shareBox.classList.add("hidden");
  updateTrioShareWarning(false);
  finishBox.classList.add("hidden");
  printerSlot.classList.add("hidden");
  photoStrip.classList.remove("printing-anim");

  for (let r = 0; r < 4; r++) {
    const slot = getSlot(colToRetake, r);
    if (slot) slot.innerHTML = "";
    photosByCol[colToRetake][r] = null;
  }
  updateShotCounter();

  await startSequence(colToRetake);
});

btnRetakeRight.addEventListener("click", async () => {
  if (isCapturing) return;
  const totalCols = BOOTH_MODES[boothMode].cols;
  const colToRetake = totalCols - 1;
  finishBox.classList.add("hidden");
  printerSlot.classList.add("hidden");
  photoStrip.classList.remove("printing-anim");

  for (let r = 0; r < 4; r++) {
    const slot = getSlot(colToRetake, r);
    if (slot) slot.innerHTML = "";
    photosByCol[colToRetake][r] = null;
  }
  updateShotCounter();

  await startSequence(colToRetake);
});

async function startSequence(targetCol) {
  const ready = await ensureCameraStream();
  if (!ready) {
    alert("Please allow camera access in your browser to use the photobooth.");
    return;
  }

  captureToken++;
  const myToken = captureToken;
  isCapturing = true;
  activeCol = targetCol;
  setModeTabsDisabled(true);

  btnStart.classList.add("hidden");
  btnTakeRight.classList.add("hidden");
  btnRetake.classList.add("hidden");
  btnCancel.classList.remove("hidden");

  if (boothMode === "trio" && targetCol === 1) {
    subDescription.textContent =
      "Taking Middle poses! Reminder: Do not send the next share link in the same app or PM so the session won't restart.";
  }

  scrollStripIntoMobileView();

  for (let r = 0; r < 4; r++) {
    if (captureToken !== myToken) return;

    const slot = getSlot(targetCol, r);
    clearActiveSlotHighlights();
    slot.classList.add("active-slot");
    slot.innerHTML = "";
    slot.appendChild(cameraContainer);
    cameraContainer.classList.remove("hidden");
    liveBadge.classList.remove("hidden");
    timerOverlay.classList.remove("hidden");
    applyLiveVideoFilter();

    startBoxShotLoader(slot, 2700);
    const completed = await runCountdown(3, myToken);
    stopBoxShotLoader(slot);
    if (!completed || captureToken !== myToken) return;

    playShutterSound();
    triggerFlash();
    const dataUrl = captureVideoFrame();

    timerOverlay.classList.add("hidden");
    cameraContainer.classList.add("hidden");
    document.body.appendChild(cameraContainer);

    photosByCol[targetCol][r] = dataUrl;
    renderPhotoInSlot(targetCol, r, dataUrl);
    updateShotCounter();
  }

  if (captureToken !== myToken) return;

  clearActiveSlotHighlights();
  isCapturing = false;
  lastCapturedCol = targetCol;
  setModeTabsDisabled(isSharedGuest);

  const totalCols = BOOTH_MODES[boothMode].cols;
  const nextCol = getNextIncompleteColumn();

  if (nextCol !== -1) {
    activeCol = nextCol;
    if (!sessionCreatedAt) sessionCreatedAt = Date.now();

    const nextLabel = getColumnLabel(nextCol, totalCols);
    const currentLabel = getColumnLabel(targetCol, totalCols);

    if (boothMode === "trio" && nextCol === 1) {
      mainHeading.innerHTML = "1 OF 3<br/>IS READY";
      subDescription.textContent =
        "Sitting together? Click Take Middle Now. Apart? Copy and send the 24-hour link below to your trio.";
      updateTrioShareWarning(false);
    } else if (boothMode === "trio" && nextCol === 2) {
      mainHeading.innerHTML = "2 OF 3<br/>ARE READY";
      subDescription.textContent =
        "One column left! Click Take Right Now if together, or send the link below using a DIFFERENT app/PM.";
      updateTrioShareWarning(true);
    } else {
      mainHeading.innerHTML = "YOUR HALF<br/>IS READY";
      subDescription.textContent =
        "Sitting together? Click Take Right Side Now. Apart? Copy and send the 24-hour link below.";
      updateTrioShareWarning(false);
    }

    btnTakeRight.textContent = totalCols === 2 ? "Take Right Side Now" : `Take ${nextLabel} Now`;
    btnTakeRight.classList.remove("hidden");
    btnRetake.textContent = `Retake ${currentLabel}`;
    btnRetake.classList.remove("hidden");
    btnCancel.classList.remove("hidden");

    startExpiryCountdown(sessionCreatedAt);
    generateShareableLink();
    await startLivePreviewInSlot(nextCol, 0);
  } else {
    stopCamera();
    mode = "completed";
    activeCol = -1;
    updateTrioShareWarning(false);

    if (boothMode === "solo") {
      mainHeading.innerHTML = "YOUR STRIP<br/>IS READY!";
      subDescription.textContent =
        "Customize the frame, text stickers, or emojis before downloading your solo photo strip.";
      btnRetakeRight.textContent = "Retake Photos";
    } else {
      mainHeading.innerHTML = "OUR STRIP<br/>IS READY!";
      subDescription.textContent =
        "Customize the frame, text stickers, or emojis before downloading your finished photo strip.";
      btnRetakeRight.textContent = "Retake Right";
    }

    btnTakeRight.classList.add("hidden");
    btnRetake.classList.add("hidden");
    btnCancel.classList.add("hidden");
    shareBox.classList.add("hidden");
    finishBox.classList.remove("hidden");

    printerSlot.classList.remove("hidden");
    photoStrip.classList.remove("printing-anim");
    void photoStrip.offsetWidth;
    photoStrip.classList.add("printing-anim");
    scrollStripIntoMobileView();
  }
}

function runCountdown(seconds, token) {
  return new Promise((resolve) => {
    let count = seconds;
    timerOverlay.textContent = count;
    let elapsed = 0;
    const tick = 100;
    const stepDuration = 850;

    const interval = setInterval(() => {
      if (captureToken !== token) {
        clearInterval(interval);
        resolve(false);
        return;
      }
      elapsed += tick;
      if (elapsed >= stepDuration) {
        elapsed = 0;
        count--;
        if (count > 0) {
          timerOverlay.textContent = count;
        } else {
          clearInterval(interval);
          resolve(true);
        }
      }
    }, tick);
  });
}

function triggerFlash() {
  flashOverlay.classList.add("flash");
  setTimeout(() => flashOverlay.classList.remove("flash"), 160);
}

function playShutterSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const bufferSize = Math.floor(ctx.sampleRate * 0.045);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const triggerCurtain = (startTime, filterFreq, gainLevel, thudFreq) => {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(filterFreq, startTime);
      filter.Q.setValueAtTime(1.4, startTime);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(gainLevel, startTime);
      nGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.04);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(startTime);

      const osc = ctx.createOscillator();
      const oGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(thudFreq, startTime);
      osc.frequency.exponentialRampToValueAtTime(48, startTime + 0.035);
      oGain.gain.setValueAtTime(gainLevel * 0.7, startTime);
      oGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.038);

      osc.connect(oGain);
      oGain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.04);
    };

    triggerCurtain(now, 2300, 0.55, 175);
    triggerCurtain(now + 0.058, 3100, 0.45, 220);
  } catch {}
}

function getEffectiveFilterString() {
  const modeCfg = COLOR_MODES[colorMode] || COLOR_MODES.true;
  const presetCfg = FILTER_PRESETS[filterPreset] || FILTER_PRESETS.clean;

  const finalBrightness = (adjBrightness / 100) * (modeCfg.brightness / 100);
  const finalContrast = (adjContrast / 100) * (modeCfg.contrast / 100);
  const finalSaturate =
    modeCfg.saturate === 0 ? 0 : (adjSaturation / 100) * (modeCfg.saturate / 100);

  const parts = [
    `brightness(${finalBrightness.toFixed(2)})`,
    `contrast(${finalContrast.toFixed(2)})`,
    `saturate(${finalSaturate.toFixed(2)})`,
  ];

  if (modeCfg.extra) parts.push(modeCfg.extra);
  if (presetCfg.filter) parts.push(presetCfg.filter);

  return parts.join(" ");
}

function applyLiveVideoFilter() {
  webcamVideo.style.filter = getEffectiveFilterString();
  const presetCfg = FILTER_PRESETS[filterPreset] || FILTER_PRESETS.clean;
  filterFxOverlay.style.background = presetCfg.overlayBg;
  filterFxOverlay.style.boxShadow = presetCfg.vignette
    ? "inset 0 0 28px rgba(0, 0, 0, 0.45)"
    : "none";
}

function captureVideoFrame() {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 306;
  const ctx = canvas.getContext("2d");

  ctx.save();
  ctx.filter = getEffectiveFilterString();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);

  const vw = webcamVideo.videoWidth || 640;
  const vh = webcamVideo.videoHeight || 480;
  const targetRatio = canvas.width / canvas.height;
  const videoRatio = vw / vh;

  let sx = 0;
  let sy = 0;
  let sw = vw;
  let sh = vh;

  if (videoRatio > targetRatio) {
    sw = vh * targetRatio;
    sx = (vw - sw) / 2;
  } else {
    sh = vw / targetRatio;
    sy = (vh - sh) / 2;
  }

  ctx.drawImage(webcamVideo, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  ctx.restore();

  const presetCfg = FILTER_PRESETS[filterPreset] || FILTER_PRESETS.clean;
  if (presetCfg.overlayBg && presetCfg.overlayBg !== "transparent") {
    ctx.fillStyle = presetCfg.overlayBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (presetCfg.vignette) {
    const grad = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      canvas.width * 0.28,
      canvas.width / 2,
      canvas.height / 2,
      canvas.width * 0.72
    );
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  return canvas.toDataURL("image/jpeg", 0.74);
}

function getSlot(col, row) {
  return document.querySelector(`.slot[data-col="${col}"][data-row="${row}"]`);
}

function renderPhotoInSlot(col, row, src) {
  const slot = getSlot(col, row);
  if (slot) {
    slot.innerHTML = `<img src="${src}" alt="Pose ${row + 1}" />`;
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
}

const SHARE_API = "/.netlify/functions/session";
let shareSessionId = null;
let shareEditToken = null;
let shareLastPayload = null;
let shareDirtyPayload = null;
let shareUploadTimer = null;
let sharePending = Promise.resolve(true);
let shareLastError = "";

function randomId(len) {
  const chars = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

function buildSharePayload() {
  const stickers = Array.from(stickerLayer.children)
    .map((el) => {
      const scale = parseFloat(el.dataset.scale) || 1;
      const rot = parseFloat(el.dataset.rot) || 0;

      if (el.classList.contains("placed-text-sticker")) {
        return {
          type: "text",
          text: el.dataset.text || "",
          font: el.dataset.font || activeStickerFont,
          color: el.dataset.color || "#121214",
          shape: el.dataset.shape || "pill",
          x: parseFloat(el.style.left),
          y: parseFloat(el.style.top),
          scale,
          rot,
        };
      }
      if (el.classList.contains("placed-emoji")) {
        return {
          type: "emoji",
          emoji: el.dataset.emoji || "",
          x: parseFloat(el.style.left),
          y: parseFloat(el.style.top),
          scale,
          rot,
        };
      }
      return null;
    })
    .filter(Boolean);

  const totalCols = BOOTH_MODES[boothMode].cols;
  return {
    v: 10,
    boothMode,
    createdAt: sessionCreatedAt || Date.now(),
    stripBg,
    stripPattern,
    isCheckered: stripPattern === "checkered",
    pageBg,
    footerText: customFooterText,
    footerColor,
    columns: photosByCol.slice(0, totalCols),
    photos: photosByCol[0],
    stickers,
  };
}

async function uploadSharePayload(payload) {
  try {
    const res = await fetch(`${SHARE_API}?id=${encodeURIComponent(shareSessionId)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-edit-token": shareEditToken },
      body: JSON.stringify(payload),
    });
    shareLastError = res.ok ? "" : `HTTP ${res.status}`;
    return res.ok;
  } catch (err) {
    console.error("Share upload failed:", err);
    shareLastError = "network error";
    return false;
  }
}

function flushShareUpload() {
  clearTimeout(shareUploadTimer);
  if (shareDirtyPayload) {
    const payload = shareDirtyPayload;
    shareDirtyPayload = null;
    sharePending = sharePending.then(() => uploadSharePayload(payload));
  }
  return sharePending;
}

function shrinkPhoto(dataUrl, width = 200, quality = 0.5) {
  return new Promise((resolve) => {
    if (!dataUrl) return resolve(dataUrl);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = width;
      c.height = Math.round((img.height / img.width) * width);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function buildLongFallbackLink(payload) {
  const shrunkColumns = await Promise.all(
    (payload.columns || [payload.photos]).map((col) => Promise.all(col.map((p) => shrinkPhoto(p))))
  );
  const small = {
    ...payload,
    columns: shrunkColumns,
    photos: shrunkColumns[0],
  };
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}#session=${encodeURIComponent(encodePayload(small))}`;
}

function generateShareableLink() {
  const payload = buildSharePayload();
  shareLastPayload = payload;

  if (!shareSessionId) {
    shareSessionId = randomId(8);
    shareEditToken = randomId(24);
  }

  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const shareUrl = `${baseUrl}?s=${shareSessionId}`;
  shareUrlInput.value = shareUrl;
  window.history.replaceState(null, "", `?s=${shareSessionId}`);
  shareBox.classList.remove("hidden");

  const nextCol = getNextIncompleteColumn();
  updateTrioShareWarning(boothMode === "trio" && nextCol === 2);

  shareDirtyPayload = payload;
  clearTimeout(shareUploadTimer);
  shareUploadTimer = setTimeout(flushShareUpload, 600);
}

btnCopy.addEventListener("click", async () => {
  let usedFallback = false;
  if (sessionCreatedAt) {
    generateShareableLink();
    copyFeedback.textContent = "Saving your photos...";
    const ok = await flushShareUpload();
    if (!ok) {
      shareUrlInput.value = await buildLongFallbackLink(shareLastPayload);
      usedFallback = true;
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrlInput.value);
    copyFeedback.textContent = usedFallback
      ? `Copied a LONG link because the server did not save your photos (${shareLastError || "no response"}).`
      : boothMode === "trio" && getNextIncompleteColumn() === 2
      ? "Copied! Send this in a DIFFERENT app or PM (not the same app) for your 3rd friend."
      : "Copied! Send this link to your friend or partner.";
  } catch {
    shareUrlInput.select();
    document.execCommand("copy");
    copyFeedback.textContent = "Link copied to clipboard!";
  }
});

function renderEmojiTray(category) {
  const tray = document.getElementById("emoji-tray");
  tray.innerHTML = "";
  const filtered =
    category === "all"
      ? EMOJI_LIBRARY
      : EMOJI_LIBRARY.filter((item) => item.cat === category);

  filtered.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "emoji-btn";
    btn.textContent = item.char;
    btn.addEventListener("click", () => {
      const centerX = Math.max(24, photoStrip.clientWidth / 2 - 20 + (Math.random() * 40 - 20));
      addEmojiToStrip(item.char, centerX, 180 + Math.random() * 110);
      if (sessionCreatedAt) generateShareableLink();
    });
    tray.appendChild(btn);
  });
}

function syncFrameSwatchHighlight(solidBg, patternName) {
  document.querySelectorAll("#strip-bg-options .swatch, #strip-pattern-options .swatch").forEach((s) => {
    s.classList.remove("active");
    if (solidBg && s.dataset.bg === solidBg) s.classList.add("active");
    if (patternName && s.dataset.pattern === patternName) s.classList.add("active");
  });
}

function setupCustomizationListeners() {
  document.getElementById("btn-open-about").addEventListener("click", () => {
    aboutModal.classList.remove("hidden");
  });

  document.getElementById("btn-close-about").addEventListener("click", () => {
    aboutModal.classList.add("hidden");
  });

  aboutModal.addEventListener("click", (e) => {
    if (e.target === aboutModal) aboutModal.classList.add("hidden");
  });

  photoStrip.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".sticker-item")) {
      deselectAllStickers();
    }
  });

  document.querySelectorAll("#color-mode-options .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#color-mode-options .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      colorMode = chip.dataset.colormode;
      applyLiveVideoFilter();
    });
  });

  document.querySelectorAll("#filter-options .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#filter-options .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      filterPreset = chip.dataset.preset;
      applyLiveVideoFilter();
    });
  });

  const sliderConfigs = [
    { id: "adj-brightness", valId: "val-brightness", setter: (v) => (adjBrightness = v) },
    { id: "adj-contrast", valId: "val-contrast", setter: (v) => (adjContrast = v) },
    { id: "adj-saturation", valId: "val-saturation", setter: (v) => (adjSaturation = v) },
  ];

  sliderConfigs.forEach(({ id, valId, setter }) => {
    const slider = document.getElementById(id);
    const valLabel = document.getElementById(valId);
    slider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      setter(val);
      valLabel.textContent = `${val}%`;
      applyLiveVideoFilter();
    });
  });

  document.getElementById("btn-reset-color").addEventListener("click", () => {
    colorMode = "true";
    filterPreset = "clean";
    adjBrightness = 100;
    adjContrast = 100;
    adjSaturation = 100;

    document.getElementById("adj-brightness").value = 100;
    document.getElementById("val-brightness").textContent = "100%";
    document.getElementById("adj-contrast").value = 100;
    document.getElementById("val-contrast").textContent = "100%";
    document.getElementById("adj-saturation").value = 100;
    document.getElementById("val-saturation").textContent = "100%";

    document.querySelectorAll("#color-mode-options .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.colormode === "true");
    });
    document.querySelectorAll("#filter-options .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.preset === "clean");
    });

    applyLiveVideoFilter();
  });

  document.querySelectorAll("#strip-bg-options .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      syncFrameSwatchHighlight(swatch.dataset.bg, null);
      clearStripCustomImage();
      setStripBackground(swatch.dataset.bg);
      if (sessionCreatedAt) generateShareableLink();
    });
  });

  document.querySelectorAll("#strip-pattern-options .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      syncFrameSwatchHighlight(null, swatch.dataset.pattern);
      clearStripCustomImage();
      setStripPattern(swatch.dataset.pattern);
      if (sessionCreatedAt) generateShareableLink();
    });
  });

  document.getElementById("strip-color-picker").addEventListener("input", (e) => {
    syncFrameSwatchHighlight(null, null);
    clearStripCustomImage();
    setStripBackground(e.target.value);
    if (sessionCreatedAt) generateShareableLink();
  });

  document.getElementById("strip-bg-upload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    openCropModal(file, "strip");
    e.target.value = "";
  });

  document.getElementById("btn-clear-strip-img").addEventListener("click", () => {
    clearStripCustomImage();
    if (stripPattern) {
      setStripPattern(stripPattern);
      syncFrameSwatchHighlight(null, stripPattern);
    } else {
      setStripBackground(stripBg);
      syncFrameSwatchHighlight(stripBg, null);
    }
  });

  if (footerTextInput) {
    footerTextInput.addEventListener("input", (e) => {
      customFooterText = e.target.value;
      updateStripFooterDisplay();
      if (sessionCreatedAt) generateShareableLink();
    });
  }

  document.querySelectorAll("#footer-color-options .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      const chosen = swatch.dataset.footercolor;
      syncFooterColorSwatchHighlight(chosen);
      setFooterColor(chosen);
      if (sessionCreatedAt) generateShareableLink();
    });
  });

  if (footerColorPicker) {
    footerColorPicker.addEventListener("input", (e) => {
      syncFooterColorSwatchHighlight(null);
      setFooterColor(e.target.value);
      if (sessionCreatedAt) generateShareableLink();
    });
  }

  document.getElementById("btn-reset-footer").addEventListener("click", () => {
    customFooterText = "";
    if (footerTextInput) footerTextInput.value = "";
    updateStripFooterDisplay();
    setFooterColor("#3f3f46");
    syncFooterColorSwatchHighlight("#3f3f46");
    if (sessionCreatedAt) generateShareableLink();
  });

  document.querySelectorAll("#page-bg-options .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      document.querySelectorAll("#page-bg-options .swatch").forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      clearPageCustomImage();
      setPageBackground(swatch.dataset.pagebg);
      if (sessionCreatedAt) generateShareableLink();
    });
  });

  document.getElementById("page-color-picker").addEventListener("input", (e) => {
    clearPageCustomImage();
    setPageBackground(e.target.value);
    if (sessionCreatedAt) generateShareableLink();
  });

  document.getElementById("page-bg-upload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    openCropModal(file, "page");
    e.target.value = "";
  });

  document.getElementById("btn-clear-page-img").addEventListener("click", () => {
    clearPageCustomImage();
    setPageBackground(pageBg);
  });

  document.querySelectorAll("#text-shape-options .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#text-shape-options .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      deselectAllStickers();
      unlockTextStepTwo(chip.dataset.shape);
    });
  });

  document.querySelectorAll("#font-options .font-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.disabled) return;
      document.querySelectorAll("#font-options .font-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeStickerFont = chip.dataset.font;
      textStickerInput.style.fontFamily = activeStickerFont;

      if (selectedSticker && selectedSticker.classList.contains("placed-text-sticker")) {
        applyFontToTextSticker(selectedSticker, activeStickerFont);
        if (sessionCreatedAt) generateShareableLink();
      }
    });
  });

  document.querySelectorAll("#text-color-options .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      if (swatch.disabled) return;
      activeStickerColor = swatch.dataset.textcolor;
      syncTextColorSwatchHighlight(activeStickerColor);
      if (textColorPicker && /^#[0-9a-fA-F]{6}$/.test(activeStickerColor)) {
        textColorPicker.value = activeStickerColor;
      }

      if (selectedSticker && selectedSticker.classList.contains("placed-text-sticker")) {
        applyColorToTextSticker(selectedSticker, activeStickerColor);
        if (sessionCreatedAt) generateShareableLink();
      }
    });
  });

  if (textColorPicker) {
    textColorPicker.addEventListener("input", (e) => {
      if (textColorPicker.disabled) return;
      activeStickerColor = e.target.value;
      syncTextColorSwatchHighlight(null);

      if (selectedSticker && selectedSticker.classList.contains("placed-text-sticker")) {
        applyColorToTextSticker(selectedSticker, activeStickerColor);
        if (sessionCreatedAt) generateShareableLink();
      }
    });
  }

  btnAddTextSticker.addEventListener("click", () => {
    if (!activeTextShape) return;
    const text = textStickerInput.value.trim();
    if (!text) return;

    const startX = Math.max(20, Math.round(photoStrip.clientWidth / 2 - 55));
    addTextStickerToStrip(
      text,
      startX,
      220,
      activeStickerFont,
      activeTextShape,
      1,
      0,
      activeStickerColor
    );
    textStickerInput.value = "";
    lockTextStepTwo();
    if (sessionCreatedAt) generateShareableLink();
  });

  textStickerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      btnAddTextSticker.click();
    }
  });

  document.querySelectorAll("#emoji-cats .cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#emoji-cats .cat-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderEmojiTray(tab.dataset.cat);
    });
  });

  document.getElementById("btn-clear-emojis").addEventListener("click", () => {
    stickerLayer.innerHTML = "";
    selectedSticker = null;
    if (sessionCreatedAt) generateShareableLink();
  });

  btnNewSession.addEventListener("click", resetToFreshSession);
  btnExpiredRestart.addEventListener("click", resetToFreshSession);
  btnDownload.addEventListener("click", downloadFinalPhotoStrip);
}

function setupFeedbackListeners() {
  document.getElementById("btn-open-feedback").addEventListener("click", () => {
    renderFeedbackBoard();
    feedbackModal.classList.remove("hidden");
  });

  document.getElementById("btn-close-feedback").addEventListener("click", () => {
    feedbackModal.classList.add("hidden");
  });

  feedbackModal.addEventListener("click", (e) => {
    if (e.target === feedbackModal) feedbackModal.classList.add("hidden");
  });

  document.getElementById("feedback-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("fb-name");
    const catSelect = document.getElementById("fb-category");
    const msgInput = document.getElementById("fb-message");
    const statusMsg = document.getElementById("fb-status-msg");
    const submitBtn = e.target.querySelector('button[type="submit"]');

    const message = msgInput.value.trim();
    if (!message) return;

    const name = nameInput.value.trim() || "Guest";
    const category = catSelect.value;
    const date = new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusMsg.textContent = "";

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[PhotoBooth Feedback] ${category} from ${name}`,
          name,
          category,
          message,
          submittedAt: date,
        }),
      });

      if (!response.ok) throw new Error("Failed to send");

      const list = loadFeedbackItems();
      list.unshift({ id: Date.now(), name, category, message, date });
      saveFeedbackItems(list);

      msgInput.value = "";
      statusMsg.style.color = "#16a34a";
      statusMsg.textContent = "Feedback sent! Thank you!";
      renderFeedbackBoard();
    } catch {
      statusMsg.style.color = "#ef4444";
      statusMsg.textContent = "Failed to send. Check your internet connection.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Post Comment";
      setTimeout(() => (statusMsg.textContent = ""), 3500);
    }
  });

  document.getElementById("btn-copy-all-feedback").addEventListener("click", async () => {
    const list = loadFeedbackItems();
    const statusMsg = document.getElementById("fb-status-msg");
    if (list.length === 0) {
      statusMsg.textContent = "No comments to copy yet.";
      return;
    }

    const formatted = list
      .map((item) => `[${item.category}] ${item.name} (${item.date}): ${item.message}`)
      .join("\n");

    try {
      await navigator.clipboard.writeText(formatted);
      statusMsg.textContent = "All comments copied!";
    } catch {
      statusMsg.textContent = "Copied!";
    }
    setTimeout(() => (statusMsg.textContent = ""), 2500);
  });
}

function loadFeedbackItems() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFeedbackItems(items) {
  try {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

function renderFeedbackBoard() {
  const list = loadFeedbackItems();
  const container = document.getElementById("feedback-list");
  document.getElementById("feedback-badge-count").textContent = list.length;
  document.getElementById("fb-total-label").textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `<p style="font-size:0.78rem; color:#71717a; text-align:center; padding:16px 0;">No comments or requests yet. Be the first to share your thoughts!</p>`;
    return;
  }

  container.innerHTML = "";
  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "feedback-item";

    const top = document.createElement("div");
    top.className = "feedback-item-top";

    const author = document.createElement("span");
    author.className = "feedback-author";
    author.textContent = item.name;

    const cat = document.createElement("span");
    cat.className = "feedback-cat-tag";
    cat.textContent = item.category;

    top.appendChild(author);
    top.appendChild(cat);

    const body = document.createElement("div");
    body.className = "feedback-msg-body";
    body.textContent = item.message;

    const foot = document.createElement("div");
    foot.className = "feedback-item-foot";

    const dateSpan = document.createElement("span");
    dateSpan.textContent = item.date;

    const delBtn = document.createElement("button");
    delBtn.className = "feedback-del-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      const updated = loadFeedbackItems().filter((entry) => entry.id !== item.id);
      saveFeedbackItems(updated);
      renderFeedbackBoard();
    });

    foot.appendChild(dateSpan);
    foot.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(body);
    card.appendChild(foot);
    container.appendChild(card);
  });
}

function applyFontToTextSticker(el, fontFamily) {
  el.style.fontFamily = fontFamily;
  el.dataset.font = fontFamily;
  const span = el.querySelector(".sticker-text-label");
  if (span) {
    span.style.fontFamily = fontFamily;
  }
  if (fontFamily.includes("Caveat")) {
    el.style.fontSize = "1.22rem";
  } else if (fontFamily.includes("Playfair")) {
    el.style.fontSize = "1.02rem";
  } else {
    el.style.fontSize = "0.94rem";
  }
}

function openCropModal(file, target) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const stripRatio = photoStrip.offsetWidth / photoStrip.offsetHeight || 0.58;
      const pageRatio = Math.max(1.1, Math.min(2.1, window.innerWidth / window.innerHeight));

      cropState = {
        target,
        img,
        zoom: 1,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        isDragging: false,
        dragStartX: 0,
        dragStartY: 0,
        aspectRatio: target === "strip" ? stripRatio : pageRatio,
      };

      document.getElementById("crop-modal-title").textContent =
        target === "strip" ? "Crop Strip Frame Image" : "Crop Studio Backdrop Image";
      cropZoomSlider.value = 100;
      cropZoomVal.textContent = "100%";

      const maxH = 280;
      const maxW = 370;
      let cw = maxH * cropState.aspectRatio;
      let ch = maxH;
      if (cw > maxW) {
        cw = maxW;
        ch = maxW / cropState.aspectRatio;
      }

      cropCanvas.width = Math.round(cw);
      cropCanvas.height = Math.round(ch);

      cropModal.classList.remove("hidden");
      drawCropPreview();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function drawCropPreview() {
  const { img, zoom, rotation, offsetX, offsetY } = cropState;
  if (!img) return;

  const cw = cropCanvas.width;
  const ch = cropCanvas.height;
  const ctx = cropCanvas.getContext("2d");

  ctx.clearRect(0, 0, cw, ch);
  ctx.fillStyle = "#111113";
  ctx.fillRect(0, 0, cw, ch);

  const isRotated = rotation % 180 !== 0;
  const effW = isRotated ? img.height : img.width;
  const effH = isRotated ? img.width : img.height;

  const baseScale = Math.max(cw / effW, ch / effH);
  const totalScale = baseScale * zoom;

  ctx.save();
  ctx.translate(cw / 2 + offsetX, ch / 2 + offsetY);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(totalScale, totalScale);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  ctx.restore();
}

function setupCropModalListeners() {
  cropZoomSlider.addEventListener("input", (e) => {
    const pct = parseInt(e.target.value, 10) || 100;
    cropState.zoom = pct / 100;
    cropZoomVal.textContent = `${pct}%`;
    drawCropPreview();
  });

  document.getElementById("btn-crop-rotate").addEventListener("click", () => {
    cropState.rotation = (cropState.rotation + 90) % 360;
    drawCropPreview();
  });

  document.getElementById("btn-crop-reset").addEventListener("click", () => {
    cropState.zoom = 1;
    cropState.rotation = 0;
    cropState.offsetX = 0;
    cropState.offsetY = 0;
    cropZoomSlider.value = 100;
    cropZoomVal.textContent = "100%";
    drawCropPreview();
  });

  cropCanvas.addEventListener("pointerdown", (e) => {
    cropState.isDragging = true;
    cropCanvas.setPointerCapture(e.pointerId);
    cropState.dragStartX = e.clientX - cropState.offsetX;
    cropState.dragStartY = e.clientY - cropState.offsetY;
  });

  cropCanvas.addEventListener("pointermove", (e) => {
    if (!cropState.isDragging) return;
    cropState.offsetX = e.clientX - cropState.dragStartX;
    cropState.offsetY = e.clientY - cropState.dragStartY;
    drawCropPreview();
  });

  cropCanvas.addEventListener("pointerup", () => {
    cropState.isDragging = false;
  });

  document.getElementById("btn-crop-cancel").addEventListener("click", () => {
    cropModal.classList.add("hidden");
  });

  document.getElementById("btn-crop-apply").addEventListener("click", () => {
    const outW = cropState.target === "strip" ? 800 : 1600;
    const outH = Math.round(outW / cropState.aspectRatio);
    const outCanvas = document.createElement("canvas");
    outCanvas.width = outW;
    outCanvas.height = outH;
    const ctx = outCanvas.getContext("2d");

    const ratioFactor = outW / cropCanvas.width;
    const { img, zoom, rotation, offsetX, offsetY } = cropState;
    const isRotated = rotation % 180 !== 0;
    const effW = isRotated ? img.height : img.width;
    const effH = isRotated ? img.width : img.height;
    const baseScale = Math.max(outW / effW, outH / effH);
    const totalScale = baseScale * zoom;

    ctx.save();
    ctx.translate(outW / 2 + offsetX * ratioFactor, outH / 2 + offsetY * ratioFactor);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(totalScale, totalScale);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();

    const croppedDataUrl = outCanvas.toDataURL("image/jpeg", 0.9);

    if (cropState.target === "strip") {
      const finalImg = new Image();
      finalImg.onload = () => {
        stripBgImageObj = finalImg;
        stripPattern = null;
        photoStrip.classList.remove(...PATTERN_CLASSES);
        photoStrip.style.backgroundImage = `url(${croppedDataUrl})`;
        syncFrameSwatchHighlight(null, null);
        document.getElementById("btn-clear-strip-img").classList.remove("hidden");
      };
      finalImg.src = croppedDataUrl;
    } else {
      document.body.classList.remove("dark-studio");
      document.body.classList.add("custom-backdrop-active");
      document.body.style.backgroundImage = `url(${croppedDataUrl})`;
      document.getElementById("btn-clear-page-img").classList.remove("hidden");
    }

    cropModal.classList.add("hidden");
  });
}

function clearStripCustomImage() {
  stripBgImageObj = null;
  photoStrip.style.backgroundImage = "";
  document.getElementById("btn-clear-strip-img").classList.add("hidden");
}

function clearPageCustomImage() {
  document.body.classList.remove("custom-backdrop-active");
  document.body.style.backgroundImage = "";
  document.getElementById("btn-clear-page-img").classList.add("hidden");
}

function setStripBackground(bg) {
  stripPattern = null;
  stripBg = bg;
  photoStrip.classList.remove(...PATTERN_CLASSES);
  photoStrip.style.backgroundImage = "";
  photoStrip.style.backgroundColor = bg;
}

function setStripPattern(patternName) {
  stripPattern = patternName;
  photoStrip.classList.remove(...PATTERN_CLASSES);
  photoStrip.style.backgroundImage = "";
  photoStrip.style.backgroundColor = "";
  photoStrip.classList.add(`pattern-${patternName}`);
}

function setPageBackground(bg) {
  pageBg = bg;
  document.documentElement.style.setProperty("--page-bg", bg);
  if (bg === "#161618") {
    document.body.classList.add("dark-studio");
  } else {
    document.body.classList.remove("dark-studio");
  }
}

function deselectAllStickers() {
  stickerLayer.querySelectorAll(".sticker-item").forEach((s) => s.classList.remove("selected-sticker"));
  selectedSticker = null;
}

function selectSticker(el) {
  deselectAllStickers();
  el.classList.add("selected-sticker");
  selectedSticker = el;

  if (el.classList.contains("placed-text-sticker") && el.dataset.color) {
    activeStickerColor = el.dataset.color;
    syncTextColorSwatchHighlight(activeStickerColor);
    if (textColorPicker && /^#[0-9a-fA-F]{6}$/.test(activeStickerColor)) {
      textColorPicker.value = activeStickerColor;
    }
  }
}

function setStickerTransform(el, scale, rot) {
  el.dataset.scale = scale.toFixed(3);
  el.dataset.rot = rot.toFixed(1);
  el.style.setProperty("--scale", scale);
  el.style.setProperty("--rot", `${rot}deg`);
}

function attachTransformableStickerControls(el) {
  const delHandle = document.createElement("div");
  delHandle.className = "sticker-handle handle-delete";
  delHandle.title = "Delete sticker";
  delHandle.textContent = "✕";

  const rotHandle = document.createElement("div");
  rotHandle.className = "sticker-handle handle-rotate";
  rotHandle.title = "Drag to rotate";
  rotHandle.textContent = "↻";

  const resHandle = document.createElement("div");
  resHandle.className = "sticker-handle handle-resize";
  resHandle.title = "Drag to resize";
  resHandle.textContent = "⤡";

  el.appendChild(delHandle);
  el.appendChild(rotHandle);
  el.appendChild(resHandle);

  delHandle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (selectedSticker === el) selectedSticker = null;
    el.remove();
    if (sessionCreatedAt) generateShareableLink();
  });

  el.addEventListener("dblclick", () => {
    if (selectedSticker === el) selectedSticker = null;
    el.remove();
    if (sessionCreatedAt) generateShareableLink();
  });

  let actionMode = null;
  let offsetX = 0;
  let offsetY = 0;
  let centerX = 0;
  let centerY = 0;
  let startDist = 1;
  let startScale = 1;

  const computeCenter = () => {
    const rect = el.getBoundingClientRect();
    centerX = rect.left + rect.width / 2;
    centerY = rect.top + rect.height / 2;
  };

  rotHandle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    selectSticker(el);
    actionMode = "rotate";
    el.setPointerCapture(e.pointerId);
    computeCenter();
  });

  resHandle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    selectSticker(el);
    actionMode = "resize";
    el.setPointerCapture(e.pointerId);
    computeCenter();
    startDist = Math.max(12, Math.hypot(e.clientX - centerX, e.clientY - centerY));
    startScale = parseFloat(el.dataset.scale) || 1;
  });

  el.addEventListener("pointerdown", (e) => {
    if (e.target.classList.contains("sticker-handle")) return;
    selectSticker(el);
    actionMode = "drag";
    el.setPointerCapture(e.pointerId);
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;
  });

  el.addEventListener("pointermove", (e) => {
    if (!actionMode) return;

    if (actionMode === "drag") {
      const maxX = photoStrip.clientWidth - el.offsetWidth;
      const maxY = photoStrip.clientHeight - el.offsetHeight;
      const nextX = Math.max(-10, Math.min(maxX + 10, e.clientX - offsetX));
      const nextY = Math.max(-10, Math.min(maxY + 10, e.clientY - offsetY));
      el.style.left = `${nextX}px`;
      el.style.top = `${nextY}px`;
    } else if (actionMode === "rotate") {
      const angleRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const angleDeg = (angleRad * 180) / Math.PI + 45;
      const currentScale = parseFloat(el.dataset.scale) || 1;
      setStickerTransform(el, currentScale, angleDeg);
    } else if (actionMode === "resize") {
      const currentDist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      const ratio = currentDist / startDist;
      const nextScale = Math.max(0.45, Math.min(2.7, startScale * ratio));
      const currentRot = parseFloat(el.dataset.rot) || 0;
      setStickerTransform(el, nextScale, currentRot);
    }
  });

  el.addEventListener("pointerup", () => {
    if (actionMode) {
      actionMode = null;
      if (sessionCreatedAt) generateShareableLink();
    }
  });
}

function addEmojiToStrip(emojiChar, x, y, scale = 1, rot = 0) {
  const el = document.createElement("div");
  el.className = "sticker-item placed-emoji";
  el.dataset.emoji = emojiChar;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  const span = document.createElement("span");
  span.className = "emoji-char-span";
  span.textContent = emojiChar;
  el.appendChild(span);

  setStickerTransform(el, scale, rot);
  attachTransformableStickerControls(el);
  stickerLayer.appendChild(el);
  selectSticker(el);
}

function applyTextShapeToElement(el, shape) {
  el.dataset.shape = shape;
  const oldSvg = el.querySelector(".cloud-svg-bg");
  if (oldSvg) oldSvg.remove();

  if (shape === "cloud") {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "cloud-svg-bg");
    svg.setAttribute("viewBox", "0 0 160 72");
    svg.setAttribute("preserveAspectRatio", "none");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M 34 62 Q 10 62 10 44 Q 10 28 26 26 Q 30 10 52 12 Q 68 2 88 12 Q 112 6 126 22 Q 150 22 150 42 Q 150 62 124 62 Z"
    );
    path.setAttribute("fill", "#ffffff");
    path.setAttribute("stroke", "#121214");
    path.setAttribute("stroke-width", "2.2");
    svg.appendChild(path);
    el.prepend(svg);
  }
}

function addTextStickerToStrip(
  text,
  x,
  y,
  fontFamily,
  shape = "pill",
  scale = 1,
  rot = 0,
  color = "#121214"
) {
  const el = document.createElement("div");
  el.className = "sticker-item placed-text-sticker";
  el.dataset.text = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  const labelSpan = document.createElement("span");
  labelSpan.className = "sticker-text-label";
  labelSpan.textContent = text;
  el.appendChild(labelSpan);

  applyFontToTextSticker(el, fontFamily);
  applyColorToTextSticker(el, color);
  applyTextShapeToElement(el, shape);
  setStickerTransform(el, scale, rot);
  attachTransformableStickerControls(el);
  stickerLayer.appendChild(el);
  selectSticker(el);
}

function resetToFreshSession() {
  window.location.href = `${window.location.origin}${window.location.pathname}`;
}

function drawImageCover(ctx, img, x, y, w, h) {
  const imgRatio = img.width / img.height;
  const targetRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > targetRatio) {
    sw = img.height * targetRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / targetRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawPatternOnCanvas(ctx, pattern, stripW, stripH) {
  if (pattern === "checkered") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.fillStyle = "#e4e4e7";
    const tile = 10;
    for (let y = 0; y < stripH; y += tile) {
      for (let x = 0; x < stripW; x += tile) {
        if ((x / tile + y / tile) % 2 === 0) ctx.fillRect(x, y, tile, tile);
      }
    }
    return;
  }

  if (pattern === "gingham") {
    ctx.fillStyle = "#fff5f7";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.fillStyle = "rgba(244, 114, 182, 0.25)";
    for (let x = 0; x < stripW; x += 20) ctx.fillRect(x, 0, 10, stripH);
    for (let y = 0; y < stripH; y += 20) ctx.fillRect(0, y, stripW, 10);
    return;
  }

  if (pattern === "polka") {
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, stripW, stripH);
    for (let y = 0; y < stripH + 24; y += 24) {
      for (let x = 0; x < stripW + 24; x += 24) {
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fb7185";
        ctx.beginPath();
        ctx.arc(x + 12, y + 12, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return;
  }

  if (pattern === "stripes") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, stripW, stripH);
    ctx.clip();
    ctx.fillStyle = "#dbeafe";
    const diag = stripW + stripH;
    for (let i = -stripH; i < diag; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 8, 0);
      ctx.lineTo(i + 8 - stripH, stripH);
      ctx.lineTo(i - stripH, stripH);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (pattern === "grid") {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.strokeStyle = "rgba(99, 102, 241, 0.22)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= stripW; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, stripH);
      ctx.stroke();
    }
    for (let y = 0; y <= stripH; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(stripW, y);
      ctx.stroke();
    }
    return;
  }

  if (pattern === "hearts") {
    ctx.fillStyle = "#fff0f3";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.fillStyle = "rgba(244, 63, 94, 0.45)";
    const heartPath = new Path2D(
      "M12 20.5s-6.5-4.3-6.5-8.7A3.8 3.8 0 0 1 9.3 8c1.2 0 2.2.6 2.7 1.5A3.1 3.1 0 0 1 14.7 8a3.8 3.8 0 0 1 3.8 3.8c0 4.4-6.5 8.7-6.5 8.7z"
    );
    for (let y = 0; y < stripH; y += 24) {
      for (let x = 0; x < stripW; x += 24) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fill(heartPath);
        ctx.restore();
      }
    }
    return;
  }

  if (pattern === "stars") {
    ctx.fillStyle = "#1e1b4b";
    ctx.fillRect(0, 0, stripW, stripH);
    const starPath = new Path2D("M13 2l1.8 5.2L20 9l-5.2 1.8L13 16l-1.8-5.2L6 9l5.2-1.8z");
    for (let y = 0; y < stripH; y += 26) {
      for (let x = 0; x < stripW; x += 26) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = "rgba(253, 224, 71, 0.88)";
        ctx.fill(starPath);
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        ctx.beginPath();
        ctx.arc(4, 21, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    return;
  }

  if (pattern === "film") {
    ctx.fillStyle = "#18181b";
    ctx.fillRect(0, 0, stripW, stripH);
    ctx.fillStyle = "#f4f1ea";
    for (let y = 8; y < stripH - 6; y += 14) {
      ctx.beginPath();
      ctx.roundRect(5, y, 5, 6, 1.2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(stripW - 10, y, 5, 6, 1.2);
      ctx.fill();
    }
  }
}

function drawCloudPathOnCanvas(ctx, x, y, w, h) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / 160, h / 72);
  const path = new Path2D(
    "M 34 62 Q 10 62 10 44 Q 10 28 26 26 Q 30 10 52 12 Q 68 2 88 12 Q 112 6 126 22 Q 150 22 150 42 Q 150 62 124 62 Z"
  );
  ctx.fillStyle = "#ffffff";
  ctx.fill(path);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "#121214";
  ctx.stroke(path);
  ctx.restore();
}

async function downloadFinalPhotoStrip() {
  deselectAllStickers();

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const scale = 2.5;
  const stripW = photoStrip.offsetWidth;
  const stripH = photoStrip.offsetHeight;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(stripW * scale);
  canvas.height = Math.round(stripH * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  if (stripBgImageObj) {
    drawImageCover(ctx, stripBgImageObj, 0, 0, stripW, stripH);
  } else if (stripPattern) {
    drawPatternOnCanvas(ctx, stripPattern, stripW, stripH);
  } else {
    ctx.fillStyle = stripBg;
    ctx.fillRect(0, 0, stripW, stripH);
  }

  const stripRect = photoStrip.getBoundingClientRect();
  const slots = document.querySelectorAll(".slot");

  for (const slot of slots) {
    const img = slot.querySelector("img");
    if (!img) continue;
    const r = slot.getBoundingClientRect();
    const x = r.left - stripRect.left;
    const y = r.top - stripRect.top;
    ctx.drawImage(img, x, y, r.width, r.height);
  }

  Array.from(stickerLayer.children).forEach((el) => {
    const x = parseFloat(el.style.left) || 0;
    const y = parseFloat(el.style.top) || 0;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const itemScale = parseFloat(el.dataset.scale) || 1;
    const itemRot = parseFloat(el.dataset.rot) || 0;

    const cx = x + w / 2;
    const cy = y + h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((itemRot * Math.PI) / 180);
    ctx.scale(itemScale, itemScale);

    const localX = -w / 2;
    const localY = -h / 2;

    if (el.classList.contains("placed-text-sticker")) {
      const fontToUse = el.dataset.font || activeStickerFont;
      const stickerColor = el.dataset.color || "#121214";
      const shape = el.dataset.shape || "pill";
      const labelText = el.dataset.text || "";

      if (shape === "cloud") {
        drawCloudPathOnCanvas(ctx, localX, localY, w, h);
      } else if (shape === "box") {
        ctx.fillStyle = "#121214";
        ctx.fillRect(localX + 2, localY + 2, w, h);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#121214";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(localX, localY, w, h, 4);
        ctx.fill();
        ctx.stroke();
      } else if (shape === "tape") {
        ctx.fillStyle = "rgba(254, 240, 138, 0.94)";
        ctx.beginPath();
        ctx.roundRect(localX, localY, w, h, 2);
        ctx.fill();
      } else if (shape === "speech") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#121214";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(localX, localY, w, h, 12);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(localX + 12, localY + h);
        ctx.lineTo(localX + 17, localY + h + 6);
        ctx.lineTo(localX + 22, localY + h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (shape === "pill") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.beginPath();
        ctx.roundRect(localX, localY, w, h, 999);
        ctx.fill();
      }

      const fontSizePx = fontToUse.includes("Caveat")
        ? 19.5
        : fontToUse.includes("Playfair")
        ? 16.5
        : 15;
      ctx.font = `800 ${fontSizePx}px ${fontToUse}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (shape === "plain") {
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = isLightColor(stickerColor) ? "#121214" : "#ffffff";
        ctx.strokeText(labelText, 0, 1);
      }

      ctx.fillStyle = stickerColor;
      ctx.fillText(labelText, 0, 1);
    } else if (el.classList.contains("placed-emoji")) {
      const emojiChar = el.dataset.emoji || "";
      ctx.font = "32px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(emojiChar, 0, 1);
    }

    ctx.restore();
  });

  ctx.fillStyle = isLightColor(footerColor)
    ? "rgba(18, 18, 20, 0.82)"
    : "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.roundRect(12, stripH - 27, stripW - 24, 18, 4);
  ctx.fill();

  ctx.fillStyle = footerColor;
  ctx.font = "800 10.5px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(fixedFooterLabel, stripW / 2, stripH - 18, stripW - 34);

  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const filePrefix = (BOOTH_MODES[boothMode] && BOOTH_MODES[boothMode].filePrefix) || "DuoBooth";

  const link = document.createElement("a");
  link.download = `${filePrefix} - ${dd}${mm}${yyyy}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function setupDuoFrameLayout() {
  if (boothMode !== "duo") return;

  const firstLeftSlot = getSlot(0, 0);
  const firstRightSlot = getSlot(1, 0);
  if (!firstLeftSlot || !firstRightSlot) return;

  photoStrip.style.position = "relative";

  let heartGuide = photoStrip.querySelector(".pose1-heart-guide");
  if (!heartGuide) {
    heartGuide = document.createElement("div");
    heartGuide.className = "pose1-heart-guide";
    heartGuide.innerHTML = `<svg viewBox="0 0 64 58" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 53.5C32 53.5 6 37.2 6 18.5C6 10.5 12.2 4.5 19.8 4.5C24.8 4.5 29.3 7.1 32 11.1C34.7 7.1 39.2 4.5 44.2 4.5C51.8 4.5 58 10.5 58 18.5C58 37.2 32 53.5 32 53.5Z" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.5 4.5"/></svg>`;
    photoStrip.appendChild(heartGuide);
  }

  const updateHeartPositionAndVisibility = () => {
    if (boothMode !== "duo") {
      heartGuide.classList.add("hidden");
      return;
    }

    const topCenter = firstLeftSlot.offsetTop + firstLeftSlot.offsetHeight / 2;
    heartGuide.style.top = `${topCenter}px`;

    const leftFirstDone = Boolean(firstLeftSlot.querySelector("img"));
    const rightFirstDone = Boolean(firstRightSlot.querySelector("img"));
    const otherSlots = Array.from(photoStrip.querySelectorAll(".slot")).filter(
      (s) => s.dataset.row !== "0"
    );
    const isCapturingOtherRow = otherSlots.some(
      (s) => s.querySelector("video") || s.classList.contains("active-slot")
    );

    if ((leftFirstDone && rightFirstDone) || isCapturingOtherRow) {
      heartGuide.classList.add("hidden");
    } else {
      heartGuide.classList.remove("hidden");
    }
  };

  updateHeartPositionAndVisibility();
  window.addEventListener("resize", updateHeartPositionAndVisibility);

  const observer = new MutationObserver((mutations) => {
    if (mutations.every((m) => heartGuide.contains(m.target))) return;
    updateHeartPositionAndVisibility();
  });
  observer.observe(photoStrip, { childList: true, subtree: true });
}

function startBoxShotLoader(slotEl, durationMs = 2700) {
  if (!slotEl) return;
  stopBoxShotLoader(slotEl);

  const loader = document.createElement("div");
  loader.className = "slot-shot-loader";

  const fill = document.createElement("div");
  fill.className = "slot-shot-loader-fill";
  fill.style.setProperty("--shot-duration", `${durationMs}ms`);

  loader.appendChild(fill);
  slotEl.appendChild(loader);
}

function stopBoxShotLoader(slotEl) {
  if (!slotEl) return;
  const existing = slotEl.querySelector(".slot-shot-loader");
  if (existing) existing.remove();
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}