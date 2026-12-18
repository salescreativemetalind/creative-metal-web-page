import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { once } from "node:events";

// Exercise the generated Vercel entry and route manifest, not Vite SSR source.
test("built Node 24 function validates requests and blocks preview mail", async () => {
  process.env.VERCEL_ENV = "preview";
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  const dir = new URL("../.vercel/output/functions/__fallback.func/", import.meta.url);
  const config = JSON.parse(await readFile(new URL(".vc-config.json", dir), "utf8"));
  assert.equal(config.runtime, "nodejs24.x");
  const { default: handler } = await import(new URL(config.handler, dir));
  const server = createServer(handler).listen(0, "127.0.0.1");
  try {
    await once(server, "listening");
    const post = body => fetch(`http://127.0.0.1:${server.address().port}/api/enquiry`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
    });
    assert.equal((await post({})).status, 400);
    const blocked = await post({ name: "Preview QA", phone: "0000000000", metal: "Steel", product: "Plate" });
    assert.equal(blocked.status, 503);
    assert.equal((await blocked.json()).ok, false);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
