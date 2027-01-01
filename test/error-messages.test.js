// docs/customer-job.md の「できた」の確かめ方（基準A〜C）を自動で確かめる。
const { describe, it, before } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const loadLocale = (code) =>
  JSON.parse(fs.readFileSync(path.join(ROOT, "locales", code, "translation.json"), "utf8"));
const lookup = (dict, key) => key.split(".").reduce((node, part) => node?.[part], dict);

// src/errors.js が使う訳のキー（24種＋分からないエラー）
const source = fs.readFileSync(path.join(ROOT, "src/errors.js"), "utf8");
const KEYS = [...new Set([...source.matchAll(/key: "(error\.\w+)"/g)].map((m) => m[1]))];
KEYS.push("app.errorUnknown");

describe("英語のエラーを母語で読める（docs/customer-job.md）", () => {
  let LANGUAGES, translateError, i18next;
  const en = loadLocale("en");

  before(async () => {
    ({ LANGUAGES } = await import("../src/i18n.js"));
    ({ translateError } = await import("../src/errors.js"));
    i18next = (await import("i18next")).default;
  });

  it("errors.js から訳のキーを読み取れる", () => {
    assert.ok(KEYS.length >= 20, `キーが少なすぎる: ${KEYS.length}`);
  });

  it("A: 公開中の全言語に、すべてのエラー文がある", () => {
    const missing = [];
    for (const { code } of LANGUAGES) {
      const dict = loadLocale(code);
      for (const key of KEYS) {
        const text = lookup(dict, key);
        if (typeof text !== "string" || text.trim() === "") missing.push(`${code}: ${key}`);
      }
    }
    assert.deepEqual(missing, [], `足りないエラー文:\n${missing.join("\n")}`);
  });

  it("B: 英語以外の言語で、エラー文が英語のままになっていない", () => {
    const untranslated = [];
    for (const { code } of LANGUAGES) {
      if (code === "en") continue;
      const dict = loadLocale(code);
      for (const key of KEYS) {
        if (lookup(dict, key) === lookup(en, key)) untranslated.push(`${code}: ${key}`);
      }
    }
    assert.deepEqual(untranslated, [], `英語のままの文:\n${untranslated.join("\n")}`);
  });

  it("B: 英語版でも、Python のエラー文そのままではなく、やさしい英語で言い直している", () => {
    // Python のエラー文に出る専門用語。英語が母語の子どもにも分からない
    const JARGON = /\b(EOF|parsing|syntax|literal|operand|positional|argument|indent(ation|ed)?|attribute|concatenate|EOL|traceback)\b/i;
    const jargon = KEYS.filter((key) => JARGON.test(lookup(en, key)));
    assert.deepEqual(jargon, [], `英語版に専門用語が残っている:\n${jargon.map((k) => `${k}: ${lookup(en, k)}`).join("\n")}`);
  });

  describe("C: 代表的な英語のエラーが、正しい説明に振り分けられる", () => {
    const ja = loadLocale("ja");
    before(() =>
      i18next.init({ lng: "ja", resources: { ja: { translation: ja } }, interpolation: { escapeValue: false } }));

    for (const [errorText, key, params, line] of [
      ['  File "<exec>", line 3\n    print("hi"\n         ^\nSyntaxError: \'(\' was never closed', "error.parenOpen", {}, 3],
      ['  File "<exec>", line 1\nSyntaxError: invalid syntax', "error.invalidSyntax", {}, 1],
      ['  File "<exec>", line 2, in <module>\nNameError: name \'x\' is not defined', "error.nameNotDefined", { name: "x" }, 2],
      ["ZeroDivisionError: division by zero", "error.divisionByZero", {}, null],
      ["ValueError: invalid literal for int() with base 10: 'abc'", "error.invalidInt", { value: "abc" }, null],
      ["MysteryError: something odd", "app.errorUnknown", {}, null],
    ]) {
      it(`${errorText.split("\n").pop()} → ${key}`, () => {
        const result = translateError(errorText);
        assert.equal(result.japanese, i18next.t(key, params));
        assert.equal(result.lineNumber, line);
      });
    }
  });
});
