import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("exports the complete portfolio homepage", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");

  assert.match(html, /John Gulliver/);
  assert.match(html, /Creative frontend/);
  assert.match(html, /LOOT/);
  assert.match(html, /About this project/);
  assert.match(html, /<dt>Backend<\/dt><dd>Node\.js \/ Vercel<\/dd>/);
  assert.match(html, /<dt>Database<\/dt><dd>Supabase<\/dd>/);
  assert.match(html, /<dt>Payments<\/dt><dd>local demo simulator<\/dd>/);
  assert.match(html, /MIZRACH PINAZ/);
  assert.match(html, /ICE CREAM INVITATION/);
  assert.match(html, /VIDEO AUTOMATION/);
  assert.match(html, /Watch the series/);
  assert.match(html, /EMPOWER EVERYWHERE/);
  assert.match(html, /shorts-automation\.webp/);
  assert.match(html, /Princess Jane Portfolio/);
  assert.match(html, /princess-jane-preview\.webp/);
  assert.match(html, /06 \/ Supporting work/);
  assert.match(html, /johnlipata112904@gmail\.com/);
  assert.doesNotMatch(html, /Shairene tra/);
  assert.doesNotMatch(html, /project-previews\/[a-z-]+\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);

  const chunkDirectory = new URL("out/_next/static/chunks/", root);
  const cssFile = (await readdir(chunkDirectory)).find((file) => file.endsWith(".css"));
  assert.ok(cssFile, "export should contain a stylesheet");
  const css = await readFile(new URL(cssFile, chunkDirectory), "utf8");
  assert.match(css, /prefers-reduced-motion/);
});

test("includes deployable assets and social metadata", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");
  await access(new URL("out/og.png", root));
  await access(new URL("out/princess-jane-preview.webp", root));
  await access(new URL("out/project-previews/loot.webp", root));
  await access(new URL("out/project-previews/shorts-automation.webp", root));
  await access(new URL("out/project-previews/empower-everywhere.webp", root));
  await access(new URL("out/sitemap.xml", root));
  await access(new URL("out/robots.txt", root));
  await access(new URL("out/icon.svg", root));

  assert.match(html, /property="og:image"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /rel="canonical" href="https:\/\/dekuding1129\.github\.io\/?"/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /rel="icon"[^>]*icon\.svg/);
});

test("offers a downloadable résumé", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");

  assert.match(html, /href="\/john-gulliver-resume\.pdf"/);
  assert.match(html, /Download résumé/);
  await access(new URL("out/john-gulliver-resume.pdf", root));
});

test("exports mobile navigation and honest case studies", async () => {
  const home = await readFile(new URL("out/index.html", root), "utf8");

  assert.match(home, /nav-toggle/);
  assert.match(home, /aria-controls="site-nav"/);
  assert.match(home, /Read case study/);
  assert.match(home, /\/work\/loot\//);
  assert.match(home, /\/work\/empower-everywhere\//);

  const loot = await readFile(new URL("out/work/loot/index.html", root), "utf8");
  assert.match(loot, /It is live\. It is not validated\./);
  assert.match(loot, /No analytics/i);

  const empower = await readFile(
    new URL("out/work/empower-everywhere/index.html", root),
    "utf8",
  );
  assert.match(empower, /A concept campaign, not a school\./);
  assert.match(empower, /sample stories/i);

  await access(new URL("out/work/loot/index.html", root));
  await access(new URL("out/work/empower-everywhere/index.html", root));

  const sitemap = await readFile(new URL("out/sitemap.xml", root), "utf8");
  assert.match(sitemap, /\/work\/loot\//);
  assert.match(sitemap, /\/work\/empower-everywhere\//);
});
