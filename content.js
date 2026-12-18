if (!document.getElementById("dyslexic-fonts")) {

  // OpenDyslexic eklentinin içinden yüklenir; eski CDN adresi artık yok (404).
  const link1 = document.createElement("style");
  link1.id = "dyslexic-fonts";
  link1.textContent = `
    @font-face {
      font-family: 'OpenDyslexic';
      src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Regular.otf")}') format('opentype');
      font-display: swap;
    }
  `;

  document.head.appendChild(link1);
}

// Lexend Google Fonts'tan gelir; yalnızca kullanıcı Lexend'i seçince yüklenir, böylece
// her ziyaret edilen sayfa Google'a bildirilmez.
// shortcut: sıkı CSP'li sitelerde yüklenmez; gerekirse fonts/ içine ekle.
function ensureLexend() {
  if (document.getElementById("dyslexic-lexend")) return;
  const link = document.createElement("link");
  link.id = "dyslexic-lexend";
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Lexend&display=swap";
  document.head.appendChild(link);
}


// ================= VARIABLES =================

let aktif = false;

let currentFont = "OpenDyslexic";

let currentSize = 20;

let lastRange = null;


// ================= STYLE =================

if (!document.getElementById("dyslexia-style")) {

  const style = document.createElement("style");

  style.id = "dyslexia-style";

  style.innerHTML = `

    body.dyslexia-active {
      background-color: #fdf6e3 !important;
    }

    body.dyslexia-active p,
    body.dyslexia-active li,
    body.dyslexia-active h1,
    body.dyslexia-active h2,
    body.dyslexia-active h3,
    body.dyslexia-active h4,
    body.dyslexia-active h5,
    body.dyslexia-active h6,
    body.dyslexia-active span,
    body.dyslexia-active a {

      font-family:
        var(
          --d-font,
          'OpenDyslexic',
          Arial
        ) !important;

      font-size:
        var(--d-size) !important;

      line-height: 1.8 !important;

      letter-spacing: 0.5px !important;
    }

    .dyslexia-replaced-text {

      background-color:
        #fdf6e3 !important;

      /* Boyut ve font sayfadan gelir; okuma modu açıksa onun kuralları uygulanır. */

      padding: 2px 4px !important;

      border-radius: 4px !important;

      white-space: pre-wrap !important;
    }

    .dyslexia-replaced-text:not(.dyslexia-font) {
      cursor: pointer !important;
    }

    /* "Okuma fontuyla göster" menüsü: metin aynı kalır, sadece font değişir. */
    .dyslexia-replaced-text.dyslexia-font {
      font-family: var(--d-font, 'OpenDyslexic', Arial) !important;
      font-size: var(--d-size, 22px) !important;
      line-height: 2 !important;
      letter-spacing: 1px !important;
    }

    .dyslexia-replaced-text.orijinal {
      background-color: #eef2f8 !important;
    }

    #dyslexia-toast {
      position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
      max-width: 320px; padding: 10px 14px; border-radius: 8px;
      background: #182f55; color: #fff; font: 14px/1.4 system-ui, sans-serif;
      box-shadow: 0 4px 16px rgba(0,0,0,.2);
    }

  `;

  document.head.appendChild(style);
}


// ================= STORAGE =================

chrome.storage.sync.get(
  ["fontFamily", "fontSize", "isDyslexiaActive"],

  (res) => {

    if (res.fontFamily) {

      currentFont =
        res.fontFamily;

    }

    if (res.fontSize) {

      currentSize =
        parseInt(res.fontSize);

    }

    applyVars();

    if (res.isDyslexiaActive) {
      aktif = true;
      applyMode();
    }

  }
);

// Ayar başka bir sekmeden değişirse bu sayfa da hemen uysun.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  if (changes.fontFamily?.newValue) currentFont = changes.fontFamily.newValue;
  if (changes.fontSize?.newValue) currentSize = parseInt(changes.fontSize.newValue);
  applyVars();
});


// ================= MODE =================

// Font ve boyut sayfanın köküne değişken olarak yazılır; hem okuma modu hem de
// AI ile değiştirilmiş metinler bunları okur, böylece popup'tan anlık değişir.
function applyVars() {
  if (currentFont === "Lexend") ensureLexend();
  const root = document.documentElement;
  root.style.setProperty("--d-font", `'${currentFont}', Arial, sans-serif`);
  root.style.setProperty("--d-size", currentSize + "px");
}

function applyMode() {

  document.body.classList.add(
    "dyslexia-active"
  );

  applyVars();
}

function removeMode() {

  document.body.classList.remove(
    "dyslexia-active"
  );

  document.querySelectorAll(".dyslexia-replaced-text").forEach(el => {
    const originalHtml = el.dataset.originalHtml;
    if (originalHtml) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = originalHtml;
      const parent = el.parentNode;
      if (parent) {
        while (tempDiv.firstChild) {
          parent.insertBefore(tempDiv.firstChild, el);
        }
      }
    }
    el.remove();
  });

  // Legacy fallback cleanup
  document.querySelectorAll(".dyslexia-original-text").forEach(el => {
    const parent = el.parentNode;
    if (parent) {
      while (el.firstChild) {
        parent.insertBefore(el.firstChild, el);
      }
      parent.removeChild(el);
    }
  });

}


// ================= SELECTION =================

function saveSelection() {

  const selection =
    window.getSelection();

  if (
    !selection ||
    selection.rangeCount === 0 ||
    selection.isCollapsed
  ) {
    return;
  }

  lastRange =
    selection
      .getRangeAt(0)
      .cloneRange();
}

document.addEventListener(
  "mouseup",
  saveSelection
);

document.addEventListener(
  "keyup",
  saveSelection
);

document.addEventListener(
  "selectionchange",
  saveSelection
);


// ================= BİLDİRİM =================

let toastTimer = null;

// ms = 0 ise bir sonraki bildirime ya da sonuca kadar ekranda kalır.
function showToast(message, ms = 4000) {
  let toast = document.getElementById("dyslexia-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "dyslexia-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  clearTimeout(toastTimer);
  if (ms) toastTimer = setTimeout(hideToast, ms);
}

function hideToast() {
  document.getElementById("dyslexia-toast")?.remove();
}


// ================= ORİJİNALE GEÇİŞ =================

document.addEventListener("click", (e) => {
  const span = e.target.closest?.(".dyslexia-replaced-text");
  if (!span || !span.dataset.simplified || e.target.closest("a")) return;
  const showOriginal = !span.classList.contains("orijinal");
  if (showOriginal) {
    span.innerHTML = span.dataset.originalHtml;
  } else {
    span.textContent = span.dataset.simplified;
  }
  span.classList.toggle("orijinal", showOriginal);
  span.title = showOriginal ? "Sadeleşmiş metne dönmek için tıkla" : "Orijinal metni görmek için tıkla";
});


// ================= REPLACE =================

function replaceSelectedText(simplifiedText, fontOnly = false) {
  hideToast();
  if (!lastRange) {
    showToast("Metin seçimi bulunamadı. Metni tekrar seç.");
    return;
  }

  try {
    const span = document.createElement("span");
    // Font ve boyut satır içi yazılmaz; kökteki --d-font / --d-size değişkenlerinden gelir.
    span.className = "dyslexia-replaced-text";
    span.textContent = simplifiedText;
    if (fontOnly) {
      span.classList.add("dyslexia-font");
    } else {
      span.dataset.simplified = simplifiedText;
      span.title = "Orijinal metni görmek için tıkla";
    }

    // Safe HTML backup of original selection
    const container = document.createElement("div");
    container.appendChild(lastRange.cloneContents());
    const originalHtml = container.innerHTML;
    span.dataset.originalHtml = originalHtml;

    // Safe deletion and insertion
    lastRange.deleteContents();
    lastRange.insertNode(span);

  } catch (error) {
    console.error("Metin değiştirme hatası:", error);
    showToast("Metin dönüştürülemedi: " + error.message);
  } finally {
    const selection = window.getSelection();
    selection.removeAllRanges();
    lastRange = null;
  }
}


// ================= MESSAGE =================

chrome.runtime.onMessage.addListener(
  (req, sender, sendResponse) => {

    // PING
    if (req.action === "ping") {

      sendResponse({ ok: true, active: aktif });

      return true;
    }

    // TOGGLE
    if (
      req.action ===
      "toggleFullPageStyle"
    ) {

      aktif = !aktif;

      if (aktif) {
        applyMode();
      } else {
        removeMode();
      }

      chrome.storage.sync.set({ isDyslexiaActive: aktif });

      sendResponse({
        ok: true,
        active: aktif
      });

      return true;
    }

    // UPDATE STYLE
    if (
      req.action ===
      "updateStyle"
    ) {

      if (req.font) {

        currentFont =
          req.font;

      }

      if (req.size) {

        currentSize =
          parseInt(req.size);

      }

      applyVars();

      sendResponse({
        ok: true,
        active: aktif
      });

      return true;
    }

    // REPLACE
    if (
      req.action ===
      "replaceSelectedText"
    ) {

      replaceSelectedText(
        req.simplifiedText,
        req.fontOnly
      );

      sendResponse({
        ok: true
      });

      return true;
    }

    // YÜKLENİYOR
    if (req.action === "showLoading") {
      showToast("Sadeleştiriliyor…", 0);
      sendResponse({ ok: true });
      return true;
    }

    // ERROR
    if (
      req.action ===
      "showError"
    ) {

      showToast(req.message);

      sendResponse({
        ok: true
      });

      return true;
    }

  }
);