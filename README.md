# Dyslexia Mode

**English** · [Türkçe](README.tr.md)

A Chrome extension for dyslexic readers. It renders web pages in a dyslexia-friendly typeface, size and line spacing, and rewrites a difficult paragraph into short, plain sentences with AI when you select it and right-click.

**[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/kgclcldfdddekcmcpicpkmjpnjjdfifp)**

The interface is currently in Turkish ("Disleksi Modu") and the simplification targets Turkish text.

## Features

- **Reading mode.** One switch turns page text into OpenDyslexic, Lexend, Verdana or Arial, with a cream background and wider line and letter spacing. The setting is remembered across tabs.
- **Live size and typeface.** The slider and typeface cards in the popup update the page, including simplified passages, instantly.
- **AI simplification.** The selected text is rewritten with long sentences split and hard words replaced. Who, what, when and numbers are kept, and hedged statements such as "it is alleged" or "it is planned" are never turned into facts.
- **Reversible.** Turning reading mode off restores simplified passages to the original page content.

## How it works

```
Chrome extension (MV3)                     Vercel                    Google
┌──────────────────────┐  selected text   ┌──────────────────┐      ┌────────────┐
│ background.js        │ ───────────────▶ │ api/simplify.js  │ ───▶ │ Gemini API │
│ content.js, popup.js │ ◀─────────────── │ prompt + limits  │ ◀─── │            │
└──────────────────────┘ simplified text  └──────────────────┘      └────────────┘
```

- The prompt lives on the server and the extension only sends the selected text, so the endpoint cannot be used as a general-purpose AI proxy.
- The endpoint only accepts requests from a `chrome-extension://` origin, caps input at 3,000 characters and does not leak upstream error messages.

| File | Purpose |
| --- | --- |
| `manifest.json` | Permissions, background and content scripts |
| `background.js` | Context menu and simplification request |
| `content.js` | Page styling, text replacement and undo |
| `popup.html`, `popup.js`, `style.css` | Settings popup |
| `api/simplify.js` | Vercel function that calls Gemini |
| `tests/` | API validation tests |

## Development setup

1. Clone the repository.
2. In Chrome open `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and pick the project folder.

### Server

```bash
cp .env.example .env          # fill in GEMINI_API_KEY
vercel dev                    # local server at http://localhost:3000
node --test tests/            # API tests
```

To test locally, set `API_URL` in `background.js` to `http://localhost:3000/api/simplify`. To deploy:

```bash
vercel env add GEMINI_API_KEY production
vercel deploy --prod
```

Optional environment variables: `GEMINI_MODEL` (default `gemini-2.5-flash`) and `ALLOWED_EXTENSION_IDS` (locks the endpoint to specific extension IDs).

To build the Chrome Web Store package, run `./paketle.sh`.

## Privacy

Only the text you select for simplification is sent, and it is not stored. See [PRIVACY.md](PRIVACY.md) (in Turkish).

## License and credits

- The code is released under the [MIT License](LICENSE).
- The [OpenDyslexic](https://opendyslexic.org) typeface is distributed under the SIL Open Font License.
- [Lexend](https://www.lexend.com) is loaded from Google Fonts.

Developed by [Çağrı Doğan](https://github.com/Cagridgnn)
