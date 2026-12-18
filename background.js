function createMenus() {

  chrome.contextMenus.removeAll(() => {

    chrome.contextMenus.create({
      id: "root",
      title: "Disleksi Modu",
      contexts: ["all"]
    });

    chrome.contextMenus.create({
      id: "selected",
      parentId: "root",
      title: "Seçili Metni Okuma Fontuyla Göster",
      contexts: ["selection"]
    });

    chrome.contextMenus.create({
      id: "ai",
      parentId: "root",
      title: "AI ile Sadeleştir",
      contexts: ["selection"]
    });

    chrome.contextMenus.create({
      id: "fullPage",
      parentId: "root",
      title: "Tüm Sayfayı Disleksi Moduna Çevir",
      contexts: ["all"]
    });

  });

}

chrome.runtime.onInstalled.addListener(createMenus);
chrome.runtime.onStartup.addListener(createMenus);

createMenus();


// ================= AI =================

// Yerelde denemek için: "http://localhost:3000/api/simplify" (vercel dev)
const API_URL = "https://deneme-disleksi.vercel.app/api/simplify";

async function simplifyText(text) {

  const selectedText = (text || "").trim();

  if (!selectedText) {
    throw new Error("Seçili metin bulunamadı.");
  }

  try {

    // Talimat (prompt) sunucuda duruyor; buradan sadece seçili metin gider.
    const response = await fetch(
      API_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: selectedText
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Backend hatası"
      );
    }

    return data.result || "Sonuç alınamadı";

  } catch (err) {

    throw new Error(
      err.message || "Bağlantı hatası"
    );

  }

}


// ================= MENU CLICK =================

chrome.contextMenus.onClicked.addListener(
  async (info, tab) => {

    if (!tab?.id) return;

    // SEÇİLİ METİN
    if (info.menuItemId === "selected") {

      chrome.tabs.sendMessage(
        tab.id,
        {
          action: "replaceSelectedText",
          simplifiedText:
            info.selectionText,
          fontOnly: true
        },
        () => chrome.runtime.lastError
      );

    }

    // AI
    if (info.menuItemId === "ai") {

      chrome.tabs.sendMessage(
        tab.id,
        { action: "showLoading" },
        () => chrome.runtime.lastError
      );

      try {

        const result =
          await simplifyText(
            info.selectionText
          );

        await chrome.tabs.sendMessage(
          tab.id,
          {
            action:
              "replaceSelectedText",

            simplifiedText: result
          }
        );

      } catch (err) {

        chrome.tabs.sendMessage(
          tab.id,
          {
            action: "showError",
            message: err.message
          }
        );

      }

    }

    // FULL PAGE
    if (info.menuItemId === "fullPage") {

      chrome.tabs.sendMessage(
        tab.id,
        {
          action:
            "toggleFullPageStyle"
        },
        () => chrome.runtime.lastError
      );

    }

  }
);