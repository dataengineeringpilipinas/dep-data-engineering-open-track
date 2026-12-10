const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const workflow = fs.readFileSync(
  path.join(__dirname, "..", "workflows", "sla-nag.yml"),
  "utf8",
);
const script = workflow.split("          script: |\n")[1];
assert.ok(script, "workflow must embed its review reminder script");

async function runAt(instant) {
  const calls = [];
  const issue = {
    number: 1,
    user: { login: "builder" },
    labels: [{ name: "M6" }],
    assignees: [],
    created_at: "2026-12-01T00:00:00Z",
    html_url: "https://example.com/issues/1",
  };
  const github = {
    rest: {
      issues: {
        listForRepo: "issues",
        listEvents: "events",
        listComments: "comments",
        createComment: async (params) => calls.push(["comment", params]),
      },
    },
    paginate: async (endpoint, params) => {
      calls.push([endpoint, params]);
      return endpoint === "issues" && params.labels.includes("ready-for-review")
        ? [issue]
        : [];
    },
  };
  const fetch = async (url, options) => {
    calls.push(["fetch", url, options]);
    return { json: async () => ({ participants: ["builder"] }) };
  };
  class Clock extends Date {
    static now() {
      return Date.parse(instant);
    }
  }
  const core = {
    info() {},
    notice() {},
    warning() {},
    error(message) { throw new Error(message); },
  };
  const invoke = new Function(
    "github", "core", "context", "fetch", "process", "Date",
    `return (async () => {\n${script}\n})()`,
  );
  await invoke(
    github, core, { repo: { owner: "owner", repo: "repo" } }, fetch,
    { env: { DRY_RUN: "false", DISCORD_WEBHOOK_URL: "https://example.com/webhook" } },
    Clock,
  );
  return calls;
}

test("reminders still post immediately before December 12 PHT", async () => {
  const calls = await runAt("2026-12-11T23:59:59.999+08:00");
  const comments = calls.filter(([kind]) => kind === "comment");
  assert.equal(comments.length, 1);
  assert.match(comments[0][1].body, /dep-sla:ready-for-review:7d/);
  assert.ok(calls.some(([kind, url]) => kind === "fetch" && url.endsWith("/webhook")));
});

for (const instant of [
  "2026-12-11T16:00:00.000Z",
  "2026-12-12T10:00:00+08:00",
  "2026-12-30T23:59:59+08:00",
]) {
  test(`no fetches or GitHub API calls after the cutoff at ${instant}`, async () => {
    assert.deepEqual(await runAt(instant), []);
  });
}
