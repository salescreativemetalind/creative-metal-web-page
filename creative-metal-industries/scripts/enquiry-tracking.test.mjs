import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { initializeAnalytics, contactMethodForHref, trackSuccessfulEnquiry } from "../src/lib/enquiry-tracking.ts";

const [app, home, tracking] = await Promise.all([
  readFile(new URL("../src/app.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/routes/index.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/lib/enquiry-tracking.ts", import.meta.url), "utf8"),
]);

test("contact links are classified without placing destination details in analytics", () => {
  assert.equal(contactMethodForHref("tel:+919998280619"), "phone");
  assert.equal(contactMethodForHref("mailto:sales@example.com"), "email");
  assert.equal(contactMethodForHref("https://wa.me/919998280619?text=quote"), "whatsapp");
  assert.equal(contactMethodForHref("https://www.creativemetalind.com/contact"), "");
  assert.doesNotMatch(tracking, /destination_href|phone_number|email_address|message_text/);
});

test("successful enquiry event contains product categories but no personal fields", () => {
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args) };
  try {
    assert.equal(trackSuccessfulEnquiry("Stainless Steel", "Seamless Pipes"), true);
    assert.deepEqual(calls, [["event", "generate_lead", {
      method: "website_form",
      enquiry_material: "Stainless Steel",
      enquiry_product: "Seamless Pipes",
    }]]);
    const payload = JSON.stringify(calls);
    assert.doesNotMatch(payload, /name|company|phone|email|message/i);
  } finally {
    delete globalThis.window;
  }
});

test("form lead tracking occurs only inside the successful API response branch", () => {
  assert.match(home, /if \(json\.ok\) \{\s*trackSuccessfulEnquiry\(data\.metal, data\.product\);\s*setSubmitted\(true\)/);
  assert.doesNotMatch(home, /const handleSubmit[\s\S]*?trackSuccessfulEnquiry[\s\S]*?fetch\("\/api\/enquiry"/);
});

test("enquiry handler blocks reentry before starting a request and unlocks on settlement", () => {
  const handler = home.split("function ContactForm()")[1].split("  return (")[0];
  assert.match(handler, /e\.preventDefault\(\);\s*if \(loading\(\)\) return;\s*setLoading\(true\);[^]*?await fetch\("\/api\/enquiry"/);
  assert.match(handler, /finally \{\s*setLoading\(false\);/);
});

test("app installs delegated contact intent tracking once with cleanup", () => {
  assert.match(app, /onMount\(\(\) => \{\s*initializeAnalytics\(GA4_ID\);\s*removeContactTracking = installContactIntentTracking\(\);\s*\}\)/);
  assert.match(app, /onCleanup\(\(\) => removeContactTracking\?\.\(\)\)/);
});


test("mock bootstrap respects privacy signals and configures one automatic initial view", () => {
  const scripts = [];
  globalThis.document = { createElement: () => ({}), head: { appendChild: s => scripts.push(s) } };
  globalThis.window = { navigator: {} };
  try {
    initializeAnalytics(undefined);
    for (const signal of [{ globalPrivacyControl: true }, { doNotTrack: "1" }]) {
      window.navigator = signal;
      window.gtag = () => assert.fail("unexpected event");
      initializeAnalytics("G-MOCK");
      assert.equal(trackSuccessfulEnquiry("", ""), false);
    }
    assert.equal(scripts.length, 0);
    assert.equal(window.dataLayer, undefined);
    window.navigator = {};
    initializeAnalytics("G-MOCK");
    assert.equal(scripts.length, 1);
    assert.deepEqual(window.dataLayer.map(args => args[0]), ["js", "config"]);
    assert.deepEqual([...window.dataLayer[1]], ["config", "G-MOCK"]);
    window.gtag = () => { throw Error("unavailable"); };
    assert.equal(trackSuccessfulEnquiry("", ""), false);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
