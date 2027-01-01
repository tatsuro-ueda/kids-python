// docs/customer-job.md の Job に効かないとして消した機能が、戻ってこないことを確かめる。
const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { request, startServer, stopServer } = require("./helpers");

const post = (port, path) => new Promise((resolve, reject) => {
  const req = http.request({ hostname: "127.0.0.1", port, path, method: "POST" }, (res) => {
    res.resume();
    res.on("end", () => resolve(res.statusCode));
  });
  req.on("error", reject);
  req.end("{}");
});

describe("消した機能（わからない！・ライブ共有・Send Issue）", () => {
  let server, port;
  before(async () => ({ server, port } = await startServer()));
  after(() => stopServer(server));

  it("練習画面に3つのボタンが出ない", async () => {
    const res = await request(port, "/app/");
    assert.equal(res.status, 200);
    for (const id of ["help-btn", "help-form", "issue-btn"]) {
      assert.ok(!res.body.includes(`id="${id}"`), id);
    }
  });

  it("質問とライブ共有の API が無い", async () => {
    assert.equal((await request(port, "/api/live/room1/exists")).status, 404);
    assert.equal((await request(port, "/api/live/room1/stream")).status, 404);
    assert.equal(await post(port, "/api/live/room1"), 404);
    assert.equal(await post(port, "/api/help"), 404);
  });
});
