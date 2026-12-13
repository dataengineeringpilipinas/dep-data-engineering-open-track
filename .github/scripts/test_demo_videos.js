const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  embedUrl,
  parseYouTubeId,
  renderCard,
  renderList,
  safeExternalUrl,
} = require("../../docs/assets/demo-videos.js");

const ID = "dQw4w9WgXcQ";

test("parseYouTubeId accepts the common YouTube link shapes", () => {
  for (const url of [
    `https://www.youtube.com/watch?v=${ID}`,
    `https://youtube.com/watch?v=${ID}&t=42s`,
    `https://m.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}`,
    `https://youtu.be/${ID}?si=abc123`,
    `https://www.youtube.com/embed/${ID}`,
    `https://www.youtube-nocookie.com/embed/${ID}`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/live/${ID}`,
    `  https://youtu.be/${ID}  `,
  ]) {
    assert.equal(parseYouTubeId(url), ID, url);
  }
});

test("parseYouTubeId rejects other hosts and non-video links", () => {
  for (const url of [
    "",
    null,
    "not a url",
    `https://evil.example/watch?v=${ID}`,
    `https://youtube.com.evil.example/watch?v=${ID}`,
    `javascript:alert(1)//youtu.be/${ID}`,
    "https://www.youtube.com/@DataEngineeringPilipinas",
    "https://www.youtube.com/playlist?list=PL123",
    "https://youtu.be/short",
    `https://youtu.be/${ID}"onload="x`,
    "https://www.youtube.com/watch?v=abc<script>",
    "https://drive.google.com/file/d/abc/view",
  ]) {
    assert.equal(parseYouTubeId(url), "", String(url));
  }
});

test("renderCard embeds only the privacy-enhanced YouTube player", () => {
  const html = renderCard({
    name: "Juan Dela Cruz",
    project: "Rice Prices",
    cohort: "2026-A",
    youtubeUrl: `https://youtu.be/${ID}`,
    repoUrl: "https://github.com/example/repo",
    liveUrl: "https://example.github.io/repo/",
  });
  assert.match(html, new RegExp(`src="${embedUrl(ID)}"`));
  assert.match(html, /title="Recorded demo: Rice Prices by Juan Dela Cruz"/);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /https:\/\/github\.com\/example\/repo/);
  assert.match(html, /By Juan Dela Cruz · 2026-A/);
});

test("renderCard shows an optional guide link and drops unsafe ones", () => {
  const html = renderCard({
    name: "DEP Open Track team",
    project: "How to Record and Share Your Demo",
    youtubeUrl: `https://youtu.be/${ID}`,
    guideUrl: "https://github.com/example/repo/blob/main/GUIDE.md",
  });
  assert.match(html, /href="https:\/\/github\.com\/example\/repo\/blob\/main\/GUIDE\.md"[^>]*>Read the guide/);
  assert.doesNotMatch(html, /Source repo/);
  assert.doesNotMatch(
    renderCard({ name: "A", project: "B", youtubeUrl: `https://youtu.be/${ID}`, guideUrl: "javascript:alert(1)" }),
    /Read the guide/,
  );
});

test("renderCard skips entries without a valid YouTube link", () => {
  assert.equal(renderCard({ name: "A", youtubeUrl: "https://vimeo.com/1" }), "");
  assert.equal(renderCard(null), "");
  assert.equal(renderList("nope"), "");
  assert.equal(
    renderList([{ youtubeUrl: "x" }, { youtubeUrl: `https://youtu.be/${ID}` }]).match(/<iframe/g).length,
    1,
  );
});

test("renderCard escapes text and drops unsafe links", () => {
  const html = renderCard({
    name: '<img src=x onerror="alert(1)">',
    project: "A & B",
    youtubeUrl: `https://youtu.be/${ID}`,
    liveUrl: "javascript:alert(1)",
  });
  assert.doesNotMatch(html, /<img/);
  assert.match(html, /A &amp; B/);
  assert.doesNotMatch(html, /javascript:/);
  assert.equal(safeExternalUrl("javascript:alert(1)"), "");
});

test("the checked-in data file is a list whose links all embed", () => {
  const file = path.join(__dirname, "../../docs/data/demo-videos.json");
  const videos = JSON.parse(fs.readFileSync(file, "utf8"));
  assert.ok(Array.isArray(videos));
  for (const video of videos) {
    assert.ok(video.name && video.project, "name and project are required");
    assert.notEqual(parseYouTubeId(video.youtubeUrl), "", video.youtubeUrl);
  }
});
