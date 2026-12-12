const toggle = document.getElementById("togglePage");
const durum = document.getElementById("durum");
const fontSizeSlider = document.getElementById("fontSize");
const fontSizeText = document.getElementById("fontSizeText");
const fontRadios = document.querySelectorAll('input[name="font"]');

const DEFAULT_FONT = "OpenDyslexic";
const DEFAULT_SIZE = 20;


// ================= YARDIMCILAR =================

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// Etkin sekmedeki content script'e mesaj gönderir; sayfa desteklemiyorsa null döner.
async function sendToTab(message) {
  const tab = await getActiveTab();
  if (!tab?.id) return null;
  try {
    return await chrome.tabs.sendMessage(tab.id, message);
  } catch {
    return null;
  }
}

function selectedFont() {
  return document.querySelector('input[name="font"]:checked')?.value || DEFAULT_FONT;
}

function showState(active) {
  toggle.checked = Boolean(active);
  durum.textContent = active ? "Bu sayfada açık" : "Bu sayfada kapalı";
}

function showUnavailable() {
  toggle.disabled = true;
  durum.textContent = "Bu sayfada çalışmaz ya da sayfayı yenilemen gerekiyor";
}

// Kaydırıcının dolu kısmı ve okunan değer.
function syncSlider() {
  const size = fontSizeSlider.value;
  fontSizeSlider.style.setProperty("--attr-min", fontSizeSlider.min);
  fontSizeSlider.style.setProperty("--attr-max", fontSizeSlider.max);
  fontSizeSlider.style.setProperty("--control-value", size);
  fontSizeText.textContent = `${size} px`;
  fontSizeSlider.setAttribute("aria-valuetext", `${size} piksel`);
}


// ================= STİL =================

async function sendStyle(save) {
  const font = selectedFont();
  const size = parseInt(fontSizeSlider.value, 10);

  if (save) {
    await chrome.storage.sync.set({ fontFamily: font, fontSize: size });
  }

  await sendToTab({ action: "updateStyle", font, size });
}

let sizeTimer = null;

fontSizeSlider.addEventListener("input", () => {
  syncSlider();
  clearTimeout(sizeTimer);
  sizeTimer = setTimeout(() => sendStyle(false), 50);
});

fontSizeSlider.addEventListener("change", () => sendStyle(true));

fontRadios.forEach((radio) => radio.addEventListener("change", () => sendStyle(true)));


// ================= OKUMA MODU =================

toggle.addEventListener("change", async () => {
  const result = await sendToTab({ action: "toggleFullPageStyle" });
  if (!result) {
    showUnavailable();
    return;
  }
  showState(result.active);
});


// ================= AÇILIŞ =================

async function init() {
  const { fontSize, fontFamily } = await chrome.storage.sync.get(["fontSize", "fontFamily"]);

  fontSizeSlider.value = fontSize || DEFAULT_SIZE;
  syncSlider();

  const font = fontFamily || DEFAULT_FONT;
  const radio = [...fontRadios].find((r) => r.value === font) || fontRadios[0];
  radio.checked = true;

  const status = await sendToTab({ action: "ping" });
  if (status) {
    showState(status.active);
  } else {
    showUnavailable();
  }
}

init();
