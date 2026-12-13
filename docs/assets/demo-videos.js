// Recorded Demo Day videos. Builders post their demo on their own YouTube
// channel and a volunteer adds the link to data/demo-videos.json; this file
// turns each entry into an embedded player. Only YouTube video IDs are ever
// placed in an iframe, so a bad or hostile link in the data cannot embed
// another site. The pure helpers are exported for the Node tests.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.DemoVideos = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const YOUTUBE_HOSTS = new Set([
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
  ]);
  const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  const PATH_PREFIXES = ["embed", "shorts", "live", "v"];

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function safeExternalUrl(value) {
    try {
      const url = new URL(String(value || "").trim());
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch (_) {
      return "";
    }
  }

  // Returns the 11-character video ID for a YouTube link, or "" for anything
  // else (other hosts, playlists, channels, malformed IDs).
  function parseYouTubeId(value) {
    let url;
    try {
      url = new URL(String(value || "").trim());
    } catch (_) {
      return "";
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    const host = url.hostname.toLowerCase();
    if (!YOUTUBE_HOSTS.has(host)) return "";

    const parts = url.pathname.split("/").filter(Boolean);
    let id = "";
    if (host === "youtu.be") {
      id = parts[0] || "";
    } else if (parts[0] === "watch") {
      id = url.searchParams.get("v") || "";
    } else if (PATH_PREFIXES.includes(parts[0])) {
      id = parts[1] || "";
    }
    return VIDEO_ID.test(id) ? id : "";
  }

  function embedUrl(id) {
    return `https://www.youtube-nocookie.com/embed/${id}`;
  }

  function watchUrl(id) {
    return `https://www.youtube.com/watch?v=${id}`;
  }

  // One card per video. Entries without a valid YouTube link render nothing.
  function renderCard(video) {
    const id = parseYouTubeId(video && video.youtubeUrl);
    if (!id) return "";

    const name = escapeHtml(video.name || "Builder");
    const project = escapeHtml(video.project || "Project demo");
    const cohort = video.cohort ? ` · ${escapeHtml(video.cohort)}` : "";
    const summary = video.summary
      ? `<p class="project-summary">${escapeHtml(video.summary)}</p>`
      : "";

    const liveUrl = safeExternalUrl(video.liveUrl);
    const repoUrl = safeExternalUrl(video.repoUrl);
    const guideUrl = safeExternalUrl(video.guideUrl);
    const links = [
      `<a class="project-link" href="${watchUrl(id)}" target="_blank" rel="noopener noreferrer">Watch on YouTube<span class="sr-only"> (opens in new tab)</span></a>`,
      liveUrl
        ? `<a class="project-link" href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Live project<span class="sr-only"> (opens in new tab)</span></a>`
        : "",
      repoUrl
        ? `<a class="project-link" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">Source repo<span class="sr-only"> (opens in new tab)</span></a>`
        : "",
      guideUrl
        ? `<a class="project-link" href="${escapeHtml(guideUrl)}" target="_blank" rel="noopener noreferrer">Read the guide<span class="sr-only"> (opens in new tab)</span></a>`
        : "",
    ]
      .filter(Boolean)
      .join("");

    return `
      <article class="project-card demo-card reveal">
        <div class="demo-frame">
          <iframe
            src="${embedUrl(id)}"
            title="Recorded demo: ${project} by ${name}"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
        <h3 class="project-title">${project}</h3>
        <p class="project-author">By ${name}${cohort}</p>
        ${summary}
        <div class="project-links">${links}</div>
      </article>
    `;
  }

  function renderList(videos) {
    if (!Array.isArray(videos)) return "";
    return videos.map(renderCard).join("");
  }

  return {
    escapeHtml,
    safeExternalUrl,
    parseYouTubeId,
    embedUrl,
    watchUrl,
    renderCard,
    renderList,
  };
});

// Browser only: fill the Demo Day section from data/demo-videos.json.
if (typeof document !== "undefined") {
  (function renderDemoVideos() {
    const container = document.querySelector("[data-demo-videos]");
    if (!container) return;

    const empty = `<p class="builder-empty">No recorded demos yet. Builders can record one ahead of Demo Day: see the guide above.</p>`;

    fetch("data/demo-videos.json")
      .then((response) => {
        if (!response.ok) throw new Error("Demo videos unavailable");
        return response.json();
      })
      .then((videos) => {
        const html = window.DemoVideos.renderList(videos);
        container.innerHTML = html || empty;
        if (html && typeof observeRevealItems === "function") {
          observeRevealItems(container.querySelectorAll(".reveal"));
        }
      })
      .catch(() => {
        container.innerHTML = `<p class="builder-empty">Recorded demos unavailable.</p>`;
      });
  })();
}
