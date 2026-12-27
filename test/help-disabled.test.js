const assert = require("node:assert/strict");
const { test } = require("node:test");
const http = require("node:http");
const { startServer, stopServer } = require("./helpers");

test("without a webhook, help is unavailable and never sends a request", async (t) => {
  delete process.env.DISCORD_WEBHOOK;
  const outbound = t.mock.method(require("node:https"), "request", () => {
    throw new Error("Unexpected outbound request");
  });
  const { server, port } = await startServer();
  try {
    const result = await new Promise((resolve, reject) => {
      const req = http.request({
        hostname: "127.0.0.1", port, path: "/api/help", method: "POST"
      }, (res) => {
        let data = "";
        res.on("data", chunk => { data += chunk; });
        res.on("end", () => resolve([res.statusCode, data]));
      });
      req.on("error", reject);
      req.end("{}");
    });
    assert.equal(result[0], 503);
    assert.deepEqual(JSON.parse(result[1]), { error: "help_unavailable" });
    assert.equal(outbound.mock.callCount(), 0);
  } finally {
    await stopServer(server);
  }
});
