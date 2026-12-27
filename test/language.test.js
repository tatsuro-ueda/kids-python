const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { request, startServer, stopServer } = require("./helpers");

describe("Initial page language", () => {
  let server, port;
  before(async () => {
    delete process.env.DISCORD_WEBHOOK;
    ({ server, port } = await startServer());
  });
  after(() => stopServer(server));

  for (const [language, expected] of [
    ["", "en"], ["en-US,ja;q=0.7", "en"], ["ja-JP,en;q=0.9", "ja"],
    ["JA", "ja"], ["en;q=0.4,ja;q=0.9", "ja"], ["ja;q=0", "en"],
    ["fr-FR,en;q=0.7", "en"], ["*", "en"], ["ja;q=bad", "en"],
  ]) {
    it("uses " + expected + " for " + (language || "no preference"), async () => {
      for (const route of ["/", "/index.html", "/privacy.html", "/app/"]) {
        const res = await request(port, route, language ? { "Accept-Language": language } : {});
        assert.equal(res.status, 200, route);
        assert.equal(res.headers["content-language"], expected, route);
        assert.match(res.headers.vary, /Accept-Language/i);
        assert.ok(res.body.includes('<html lang="' + expected + '"'), route);
        if (route === "/") {
          assert.ok(res.body.includes('href="/app/?lang=' + expected + '"'));
          assert.ok(res.body.includes('href="/' + expected + '/privacy.html"'));
          assert.ok(res.body.includes(expected === "ja" ? "今すぐ試す" : "Python Notebook"));
        }
        if (route === "/app/") {
          assert.ok(res.body.includes(expected === "ja" ? ">じっこう<" : ">Run<"));
          assert.ok(!res.body.includes('id="help-btn"'));
        }
      }
    });
  }
  for (const [route,expected] of [
    ["/ja/","ja"], ["/en/","en"], ["/ja/privacy.html","ja"], ["/fr/","fr"],
    ["/?lang=ja","ja"], ["/?lang=en","en"], ["/app/?lang=en","en"], ["/app/?lang=ja","ja"]
  ]) {
    it("honors explicit selection at " + route, async () => {
      const res = await request(port, route, {"Accept-Language": expected === "ja" ? "en" : "ja"});
      assert.equal(res.status, 200);
      assert.ok(res.body.includes('<html lang="' + expected + '"'));
    });
  }
});
