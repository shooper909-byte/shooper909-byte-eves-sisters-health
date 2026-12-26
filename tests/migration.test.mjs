// Verifies every URL from the old sitemap either still serves (200) or
// 301/308-redirects in one hop to its mapped destination.
// Run against a running server: BASE_URL=http://localhost:3000 npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const rows = fs.readFileSync(new URL("./legacy-urls.csv", import.meta.url), "utf8").trim().split("\n").slice(1)
  .map((l) => l.split(",")).map(([path, action, dest]) => ({ path, action, dest }));
const STAYS = new Set(["/medications", "/gender-affirming-care"]);

for (const r of rows) {
  test(`legacy ${r.path}`, async () => {
    const res = await fetch(BASE + r.path, { redirect: "manual" });
    const staysHere = r.action === "KEEP" || STAYS.has(r.path) || (r.action === "DECIDE" && r.path.startsWith("/medications/"));
    if (staysHere) {
      assert.equal(res.status, 200, `${r.path} should serve 200`);
      const html = await res.text();
      const canon = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
      const want = "https://evevolutionhealth.com" + (r.path === "/" ? "" : r.path);
      assert.equal(canon, want, `${r.path} canonical`);
      assert.ok(!/evevolutionwellness\.com/.test(html), `${r.path} must not link to the wellness site`);
      assert.ok(!/\$\d{2,3}\/month/.test(html), `${r.path} must not show medication prices`);
    } else {
      assert.ok([301, 308].includes(res.status), `${r.path} should redirect, got ${res.status}`);
      const loc = res.headers.get("location");
      const want = r.dest.startsWith("/") ? r.dest : r.dest;
      assert.ok(loc === want || loc === BASE + want, `${r.path} -> ${loc}, expected ${want}`);
      if (want.startsWith("/")) {
        const next = await fetch(BASE + want, { redirect: "manual" });
        assert.equal(next.status, 200, `internal target ${want} must be 200 (no chains)`);
      }
    }
  });
}

test("sitemap and robots", async () => {
  const sm = await (await fetch(BASE + "/sitemap.xml")).text();
  assert.ok(sm.includes("https://evevolutionhealth.com/guides/online-hrt-cost"));
  assert.ok(!sm.includes("lovable.app") && !sm.includes("evevolutionwellness"));
  const rb = await (await fetch(BASE + "/robots.txt")).text();
  assert.match(rb, /Sitemap: https:\/\/evevolutionhealth\.com\/sitemap\.xml/);
});

test("subscribe validates input", async () => {
  const bad = await fetch(BASE + "/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "nope" }) });
  assert.equal(bad.status, 400);
  const bot = await fetch(BASE + "/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.co", company: "x" }) });
  assert.equal(bot.status, 200);
});

test("newsletter confirmation page", async () => {
  const res = await fetch(BASE + "/newsletter/confirmed");
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<meta name="robots" content="noindex/);
  const sm = await (await fetch(BASE + "/sitemap.xml")).text();
  assert.ok(!sm.includes("/newsletter/confirmed"), "confirmation page must stay out of the sitemap");
});

test("every guide topic has guides, and every guide link works", async () => {
  const res = await fetch(BASE + "/guides");
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.ok(!/in the works/i.test(html), "no topic on /guides should be empty");
  const slugs = [...new Set([...html.matchAll(/href="\/guides\/([a-z0-9-]+)"/g)].map((m) => m[1]))];
  assert.ok(slugs.length >= 7, `expected at least 7 guides, found ${slugs.length}`);
  const sm = await (await fetch(BASE + "/sitemap.xml")).text();
  for (const s of slugs) {
    const page = await fetch(BASE + "/guides/" + s);
    assert.equal(page.status, 200, `/guides/${s}`);
    const body = await page.text();
    assert.ok(!/evevolutionwellness\.com/.test(body), `/guides/${s} must not link to the wellness site`);
    assert.ok(!/\$\d{2,3}\/month/.test(body), `/guides/${s} must not show medication prices`);
    for (const [, href] of body.matchAll(/href="(\/(?:guides|medications)\/[a-z0-9-]+)"/g)) {
      const r = await fetch(BASE + href, { redirect: "manual" });
      assert.equal(r.status, 200, `/guides/${s} links to ${href}`);
    }
    assert.ok(sm.includes(`https://evevolutionhealth.com/guides/${s}`), `/guides/${s} in sitemap`);
  }
});

test("menopause guides point to the hormone waitlist, not to a treatment that isn't open", async () => {
  const waitlist = "https://evevolutionwellness.com/care/hormones-menopause#hrt-waitlist";
  const dir = new URL("../content/guides/", import.meta.url);
  for (const file of fs.readdirSync(dir)) {
    const slug = file.replace(/\.md$/, "");
    const metabolism = /^topic: metabolism$/m.test(fs.readFileSync(new URL(file, dir), "utf8"));
    const html = await (await fetch(`${BASE}/guides/${slug}`)).text();
    const article = html.slice(html.indexOf('class="prose"'), html.indexOf('class="aside-stack"'));
    if (!metabolism) assert.ok(article.includes(`href="${waitlist}"`), `${slug} should offer the waitlist`);
    assert.ok(!/href="https:\/\/evevolutionwellness\.com\/care\/hormones-menopause"/.test(html), `${slug} has a plain hormone link`);
    assert.ok(!/treatments\/(estradiol|estriol|progesterone|biest|dhea)/.test(html), `${slug} links to a hormone treatment`);
  }
});
