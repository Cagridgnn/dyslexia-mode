// Çalıştır: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import handler, { maxWords } from "../api/simplify.js";

function call({ method = "POST", origin = "chrome-extension://abc", body = { text: "Merhaba" } } = {}) {
  const res = { code: 0, body: null, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
  return handler({ method, headers: { origin }, body }, res).then(() => res);
}

test("GET reddedilir", async () => assert.equal((await call({ method: "GET" })).code, 405));
test("web sitesinden gelen istek reddedilir", async () =>
  assert.equal((await call({ origin: "https://kotu.site" })).code, 403));
test("Origin'siz istek reddedilir", async () => assert.equal((await call({ origin: null })).code, 403));
test("boş metin reddedilir", async () => assert.equal((await call({ body: { text: "  " } })).code, 400));
test("uzun metin reddedilir", async () => assert.equal((await call({ body: { text: "a".repeat(3001) } })).code, 413));
test("izinli kimlik listesi dışındaki eklenti reddedilir", async () => {
  process.env.ALLOWED_EXTENSION_IDS = "dogru";
  try { assert.equal((await call({ origin: "chrome-extension://yanlis" })).code, 403); }
  finally { delete process.env.ALLOWED_EXTENSION_IDS; }
});
test("anahtar yoksa Gemini'ye gitmez", async () => {
  delete process.env.GEMINI_API_KEY;
  assert.equal((await call()).code, 500);
});
test("kelime sınırı girdinin %60'ı, en az 8", () => {
  assert.equal(maxWords("bir iki üç"), 8);
  assert.equal(maxWords(Array(50).fill("k").join(" ")), 30);
});
