# Changelog

All notable changes to this repository are recorded here.

---

## [0.15.3] - 2026-12-15 — Ignore Local Tool Files

### Changed

- `.claude/` is now in `.gitignore`, so local Claude Code state and screenshots can't be committed by accident (one slipped into #283 and was removed before merge).

---

## [0.15.2] - 2026-12-14 — Demos Layout

### Changed

- The Recorded demos block now sits inside the Community projects section instead of being its own section. As a separate section it had shifted the alternating backgrounds of every section below it; they now match the design again. The label reads "Demo", the description no longer says "ahead of Demo Day", and a single video spans the row with the player beside the text (stacked on mobile).

---

## [0.15.1] - 2026-12-13 — Demo Guide Video

### Added

- The Recorded demos section now opens with a two-minute how-to video, posted on YouTube, that walks builders through planning, recording, the secrets check, upload settings and sending the link. Entries in `docs/data/demo-videos.json` can set an optional `guideUrl`, shown as a "Read the guide" link, with a Node test. Demo cards now keep a column width (two per row on desktop) instead of one card stretching across the section.

---

## [0.15.0] - 2026-12-12 — Recorded Demos

### Added

- Builders can record a demo of up to 15 minutes, post it on their own YouTube channel, and have it embedded in a new Recorded demos section on the homepage (`#demos`). `docs/RECORDED_DEMO_GUIDE.md` covers what to show, a secrets check before upload, YouTube settings and how to send the link.
- Volunteers add videos to `docs/data/demo-videos.json`. `docs/assets/demo-videos.js` accepts only YouTube video links and embeds them through the privacy-enhanced `youtube-nocookie.com` player, loaded lazily. Node tests cover link parsing, escaping and the data file, and CI runs them.

---

## [0.14.4] - 2026-12-12 — Cohort 1 Certified Builders

### Added

- A featured homepage update in `docs/data/updates.json` announces the Cohort 1 close with eight DEP Certified Builders (every builder who passed M6 by December 11, 11:59 PM PHT), names each builder and project, recaps Demo Day on December 12, and explains the certificates still open until December 30 (Completion for M6 plus a recorded demo, Participation for M4 or M5). The December 3 closing post stays as published and is no longer featured.

---

## [0.14.3] - 2026-12-07

### Changed

- Review reminders stop at midnight on December 12 PHT, after the Cohort 1 close. The reminder workflow exits before fetching enrollment data or calling GitHub and Discord. Milestone checks and `/recheck` stay available.

### Added

- Node regression tests exercise the reminder workflow immediately before the cutoff and at or after it. CI runs these tests.

---

## [0.14.2] - 2026-12-04 — Repair Preserves a Passed Submission

### Fixed

- `milestone-repair.yml` now treats a `passed` issue as an already-passed submission even when it also carries a stray `duplicate` label, matching the tracker and builder snapshot. The canonical-issue selection moved into `milestone_logic.js` and has a Node regression test.

---

## [0.14.1] - 2026-12-04 — Waitlist Held Until Cohort 2

### Changed

- The waitlist application form and its FAQ entry (in `docs/FAQ.md` and on the site) are removed for now. Waitlist applications open when rolling Cohort 2 starts, and the form returns then, with a cohort-neutral Cohort field. The bug report form, the blank-issue setting and the Volunteer Guide backfill steps stay.

### Fixed

- `docs/changelog.html` has the divider between the 0.14.0 and 0.13.4 entries.

---

## [0.14.0] - 2026-12-03 — Issue Intake Templates

### Added

- Bug reports now have their own issue form (labeled `bug`, kept out of the milestone pipeline), and people building along without a slot can file a waitlist application (labeled `waitlist`). Blank issues are disabled, and questions route to Discord and the FAQ through contact links.
- `VOLUNTEER_GUIDE.md` documents the slot backfill process for moderators, and the FAQ has a waitlist entry.

---

## [0.13.4] - 2026-12-04 — Cohort 1 Closing Update on the Homepage

### Added

- A featured homepage update in `docs/data/updates.json` announces the Cohort 1 close (Friday, December 11, 11:59 PM PHT) and Demo Day (Saturday, December 12, 7 PM PHT, on Discord): what stays open after the close, the 15-minute slot format, the December 9 sign-up, optional YouTube demo recordings for the cohort website, and the first three M6 finishers. Its link opens the DEP Discord, and the post points builders to the #open-builders channel.

### Changed

- The September 6 community spotlight is no longer featured, so only one update is featured at a time.

---

## [0.13.3] - 2026-11-27 — Board Sync Logic Has Regression Tests

### Added

- `.github/scripts/test_board_sync.js` runs the board sync's embedded script against a stubbed GitHub client, and CI now runs it. It covers Status mapping, idempotence, option aliases, event filtering, the `workflow_dispatch` input, and the project/field/option IDs sent to the mutation. The stub omits `id` and `optionId` unless the queries select them, so regressions like the missing project ID fail the suite.

---

## [0.13.2] - 2026-11-27 — Board Sync Selects the Project ID

### Fixed

- The project lookup now selects `id`, so `project.id` is defined when the item query and the update mutation run. Without it the first run failed with `Variable $projectId of type ID! was provided invalid value`.

---

## [0.13.1] - 2026-11-27 — Board Sync Runs Against the Live Project

### Fixed

- `project-board-sync.yml` sent GraphQL documents GitHub rejects: the project lookup selected fields directly on the `ProjectV2FieldConfiguration` union, and the item lookup used a non-existent `ProjectV2SingleSelectFieldValue` type with an `option` field. Both now use `ProjectV2FieldCommon` and `ProjectV2ItemFieldSingleSelectValue`/`optionId`, so the sync can read and compare Status values.
- Status aliases now include `Unchecked/Unassigned` and `Closed/Not passed`, the labels on project #7. Cards waiting on a first review and closed submissions were previously skipped with a warning.
- Event-triggered runs now ignore issues without `milestone-submission`, matching the reconcile filter.

### Changed

- The board item query reads `fieldValues(first: 50)` so the Status value is not truncated on a board with many populated fields.

---

## [0.13.0] - 2026-11-26 — Keep the Board and Tracker in Sync

### Added

- A `project-board-sync.yml` workflow sets the submission board's Status from issue labels on open, label, close, and reopen events, plus a weekly and manually triggered reconcile. It needs a `PROJECT_SYNC_TOKEN` repository secret (fine-grained token with `project` read/write and `issues` read) and is a no-op until that secret is added.
- The Volunteer Guide now spells out the reviewer rules for verdict labels, closing resubmissions and duplicates, `duplicate` on passed issues, and submissions opened by hand, along with the board setup steps for the Systems Lead.

### Fixed

- A real `passed` label now wins over a stray `duplicate` in both the submission tracker and the hourly builder snapshot, so a mislabeled pass is still counted.

---

## [0.12.5] - 2026-11-25 — Automated Review SLA Reminders

### Added

- `sla-nag.yml` runs daily and automates the Review Escalation Policy in the volunteer guide. It posts a day 5 moderator ping and a day 7 System Lead escalation on `ready-for-review` issues, mirrored to Discord, and a day 7 nudge on idle `needs-improvement` issues. Each stage comments once per review cycle, a failure on one issue does not stop the rest, and a `dry_run` dispatch input logs without posting.

---

## [0.12.3] - 2026-11-24 — Tracker Reads Closed Dates from the Snapshot

### Fixed

- The 0.12.2 fix checked each issue's `state`, but the published progress snapshot keeps `closed_at` and not `state`, so the live tracker still showed closed issues as pending. An issue now counts as closed when it has a `closed_at` date as well as when its `state` is closed. The live review queue drops from 42 pending issues to the 5 that are really waiting.

---

## [0.12.2] - 2026-11-20 — Submission Tracker Shows Closed Issues as Closed

### Fixed

- The submission tracker now reads each issue's open or closed state. A closed issue without `passed` (a resubmission, duplicate, or a builder who left) shows as **Closed** instead of Pending Review, Checking, or Needs Improvement, and is never marked overdue. This removes 43 closed issues from the review queues.
- Per-milestone pass rates no longer count closed, unpassed issues in the denominator.

### Changed

- The status and filtering rules moved into `docs/assets/progress-snapshot.js` (`issueStatus`, `isCountable`) so they are unit-tested, and the status filter gains a "Closed (not passed)" option.

---

## [0.12.1] - 2026-11-20 — Cohort 1 Closing Dates

### Changed

- The M6 deadline moves from December 6 to **December 11, 2026, 11:59 PM PHT**, the official end of Cohort 1, in both `.github/milestone-deadlines.json` (bot late notices) and `docs/data/milestone-deadlines.json` (homepage timeline).
- `cohorts/2026/README.md` now lists the December 11 end, Demo Day on Saturday, December 12 from 7 PM PHT online on Discord, and what happens after December 11.
- The root `README.md` and the homepage hero (`docs/index.html`) now give the cohort as June – December 2026.

---

## [0.12.0] - 2026-11-20 — Guard Main Against Fork Pull Requests

### Added

- `.github/CODEOWNERS` makes the Systems Lead and program lead code owners for `.github/`, the curriculum phase folders, `cohorts/`, and `docs/`.
- A `Fork PR Guard` workflow watches `pull_request_target`, reads only PR metadata, and flags fork PRs that delete protected content or more than 20 files with `needs-maintainer` and a friendly "this looks accidental" comment.

### Changed

- `main` now requires a code-owner review for protected paths and no longer allows admins to bypass branch protection.

---

## [0.11.0] - 2026-11-20 — Builder Secret Prevention and Audit

### Added

- The Starter Kit now includes a `.gitignore` covering credential files, env files, keys, cloud credential stores, and local Python noise.
- The M2 submission form, Starter Kit README, and milestone checklist now tell builders to enable secret scanning and push protection and never commit `kaggle.json`, `.env`, API keys, or tokens.
- A manual `Secret Audit (gitleaks)` workflow scans a public repo on demand. It pins gitleaks 8.30.1, verifies the release checksum, redacts values, and publishes paths and rule IDs only. It is advisory and does not change milestone status.

---

## [0.10.0] - 2026-11-19 — Block Passes on Committed Credentials

### Added

- Every milestone evaluation now scans the submitted snapshot for committed credential files and high-confidence credential patterns, and scans the repo's current default branch for known credential files. Filename rules cover `kaggle.json`, `.env` and `.env.*` (except `.env.example`/`.env.sample`/`.env.template`), `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.jks`, `*.ppk`, `credentials.json`, `service-account*.json`, `firebase-adminsdk*.json`, `client_secret*.json`, `application_default_credentials.json`, SSH private keys, `.netrc`, `.pgpass`, `.pypirc`, `.npmrc`, `.aws/credentials`, and `.docker/config.json`. Content rules cover private-key blocks and AWS, Google, GitHub, Slack, Stripe, OpenAI, Anthropic, Hugging Face, npm, PyPI, SendGrid, Databricks, and Azure Storage tokens. A hit marks the submission `needs-improvement` and names the path and rule only, never the value.
- The pass guard (`finalize-pass`) re-checks the current default branch before closing a `passed` issue. On a hit it removes `passed`, sets `needs-improvement`, posts revocation guidance, and does not release the next milestone.

### Changed

- The `needs-improvement` guidance now tells builders to revoke an exposed credential at the provider first, then remove the exposed value (or delete the file) and keep credentials out of the repo before resubmitting.

---

## [0.9.3] - 2026-11-12 — Create a Project Repo, Don't Fork

### Changed

- The homepage, the Starter Kit README and all seven milestone submission forms now tell builders to create their own project repo from the Starter Kit rather than fork this repo. Builders working in forks were being offered GitHub's "open pull request" prompt into the curriculum repo (#252 was opened by accident). The Starter Kit README also says milestones never need a pull request.

---

## [0.9.2] - 2026-11-11 — Record Two Dropped Builders

### Changed

- `sarmientobengjii` and `YeXiu2001` now show as `Dropped` on the public builder directory, after the program lead confirmed they left the program. Neither ever submitted a milestone. Both stay listed by username only.

---

## [0.9.1] - 2026-11-08 — Enroll a Catching-Up Builder

### Changed

- `michaelbacus-lab` (Michael Bacus) is now an enrolled participant, approved by the program team. His milestones already run through the normal queue; enrollment adds him to the public builder directory and to reviewer support.

---

## [0.9.0] - 2026-11-07 — Declare the Phase 5 Path at M4

### Added

- The M4 submission form now asks for the Phase 5 path (Path A, Path B, or Undecided), so reviewers can confirm it at M4 as the review rubric expects. The path is not scored.

---

## [0.8.3] - 2026-11-07 — Manual Dispatch and Named Commits

### Changed

- Evaluation comments now name the full commit that was checked, so a builder can confirm which snapshot produced a verdict.

### Fixed

- Manually dispatching **Milestone Submission Evaluation** no longer fails before any job starts. `workflow_dispatch` inputs arrive as strings, and passing `issue_number` straight into a `number`-typed reusable workflow input rejected the job; the caller now coerces it with `fromJSON`.

---

## [0.8.2] - 2026-11-07 — Record a Dropped Builder

### Changed

- `shivaa-bit` now shows as `Dropped` on the public builder directory, set through `status_overrides` after the program lead confirmed she left the program.

---

## [0.8.1] - 2026-10-26 — Clearer Public Builder Status

### Changed

- Public builder status now reads `Enrolled` (no submissions), `In progress` (at least one submission), `Completed` (M6 passed), or `Dropped` (manual), instead of the ambiguous `Active` label.
- `YeXiu2001` and `sarmientobengjii` are published by username only until their roster name mappings are confirmed.

### Fixed

- Builders with no submissions are no longer presented as active on the public homepage.
- Bumped the homepage script cache version so returning visitors load the new public status labels.

---

## [0.8.0] - 2026-10-26 — Automated Builder Directory

### Added

- Added `.github/scripts/builders_snapshot.py`, which derives the public builder directory from the hourly milestone issue snapshot and the enrollment allowlist.
- Added display names, name opt-outs, cohort start date, and manual status overrides to `.github/enrolled-participants.json`.
- Added tests for implied milestone passes, duplicate/late filtering, M5 path mapping, project-title extraction, active-week calculation, name opt-outs, and manual status overrides.

### Changed

- The homepage now loads the generated `builders.json` from the `progress-data` branch and falls back to the checked-in copy.
- The public directory shows Active, Dropped, and Completed builders. At Risk remains an internal support signal documented in `docs/VOLUNTEER_GUIDE.md`.
- Project titles are derived from the latest submission title, and the unmaintained squad field is no longer displayed.
- CI now runs when the homepage, builder data, or homepage assets change.

### Fixed

- The homepage now reports 37 builders, 102 milestones passed, the current phases, and Week 19 instead of the stale 32 builders, 0 passed, all-Foundations, Week 2 values.
- Builders `MCabs28`, `kathulhur`, and `ksdizon`, who had submissions but were missing from the directory, now appear.

---

## [0.7.5] - 2026-10-19 — Resilient Short-SHA Snapshot Resolution

### Added

- Added `.github/scripts/clone_snapshot.py`, which clones a builder repo, resolves the submitted revision, checks it out, and reports clone status back to the workflow.
- Added behavioral tests covering reachable and orphaned commits, missing hashes, invalid input, and unclonable repositories.

### Fixed

- Submissions by short hash for commits no longer reachable from a ref (for example after a force-push or rebase) now fail with a distinct error explaining that the full 40-character hash is required, instead of a generic "commit not found" message.
- Full 40-character hashes for unadvertised commits are now resolved by fetching the exact object before failing.

---

## [0.7.4] - 2026-10-19 — M5 Output Location Alignment

### Fixed

- The M5 structural check now accepts a real output file in either `data/processed/` or `output/`, matching the hint and the M5 self-check. Previously a builder who saved model results to `output/` failed despite following the instructions.

---

## [0.7.3] - 2026-10-19 — CI Covers Workflow Changes

### Changed

- The CI workflow now triggers on any change under `.github/`, so edits to `_milestone-evaluate.yml`, `milestone-check.yml`, `milestone-recheck.yml`, `milestone-repair.yml`, `milestone-verdict.yml`, and `notify-reviewer.yml` run the script tests instead of shipping without feedback.

---

## [0.7.2] - 2026-10-19 — Shared Milestone Policy Module

### Added

- Added `.github/scripts/milestone_logic.js` as the single source of truth for milestone field extraction, repo/commit-hash parsing, commenter authorization, deadline classification, milestone sequencing, and state decisions.
- Added Node tests for the shared policy helpers and an invariant test asserting the policy-consumer workflows reference the shared module.

### Changed

- The evaluate, recheck, verdict, and notify workflows now `require` the shared module instead of re-implementing policy logic inline.

### Fixed

- Removed the unused Python policy mirror (`milestone_policy.py` and its tests), whose tests passed independently of the JavaScript that actually ran. The tested module is now the code the workflows execute.

---

## [0.7.1] - 2026-10-19 — Enrollment Allowlist Corrections

### Added

- Added regression tests that require every GitHub username in `docs/data/builders.json` to appear in `enrolled-participants.json`, and that prevent workflows from reintroducing a bot-applied `passed` label.

### Changed

- Added `rainer-r`, `ksdizon`, `aezhile`, `credough`, and `Froncoyz` to the enrollment allowlist based on the 50-person roster and their submitted issues.
- Replaced the dead `Connette` entry with `Froncoyz`, and corrected the roster entries for Aaron Creed Celindro (`credough`) and Froncoyz Verano (`Froncoyz`).
- Removed resolved names from `_missing_github` so it reflects only participants whose usernames are still unknown.

### Fixed

- Fixed reviewer Discord alerts not firing for five official builders whose usernames were missing or wrong in the enrollment allowlist.

---

## [0.7.0] - 2026-10-19 — Submission Tracker Enhancements

### Added

- Added a CSV export button that downloads the currently filtered and sorted submissions, including cohort, milestone, status, late flag, submission and update timestamps, repo URL, and issue URL.
- Added shareable dashboard state: the active cohort view, search query, milestone filter, and status filter are written to the URL, so a reviewer can bookmark or share an exact queue.
- Added milestone pass-rate bars and a `passed / submitted` count to the milestone progress cards.
- Added a live result count and a **Clear filters** action below the filters, plus tests for escaping, URL state, and CSV generation.

### Changed

- Renamed the table's **Days** column to **Elapsed**, with a tooltip clarifying that it measures days since submission.
- Table headers now expose `aria-sort` so screen readers can announce the active sort.

### Fixed

- Escaped builder names, cohorts, and milestones before inserting them into the table, and restricted repo and issue links to `http`/`https`. Issue-form values are user-controlled and were previously rendered as raw HTML.
- Prefix spreadsheet-formula characters in exported CSV cells to prevent CSV injection from issue-controlled fields.

---

## [0.6.1] - 2026-10-19 — Progress Snapshot Publishing Fix

### Added

- Added unit coverage for the progress snapshot pipeline: `pytest` tests for snapshot generation and comparison in `progress_snapshot.py`, and Node tests for the dashboard's snapshot URL and staleness helpers. CI now runs both suites.

### Changed

- Moved `progress-snapshot.json` out of `docs/data/` and onto an unprotected `progress-data` branch. The dashboard fetches it from `raw.githubusercontent.com` and still falls back to the live GitHub API when the snapshot is unavailable, so `main` branch protection stays intact.
- The dashboard now shows the snapshot's `generated_at` timestamp instead of the browser's current time, and highlights snapshots older than 12 hours as potentially delayed.

### Fixed

- Fixed `progress-snapshot.yml` failing on every hourly run with `GH006: Protected branch update failed` because branch protection on `main` requires a pull request. The workflow now publishes to the `progress-data` branch and creates it on first run if needed.

---

## [0.6.0] - 2026-09-16 — Community Projects and Builder Tooling

### Added

- Added a **Community projects** section to the docs site, with a new `docs/data/community-projects.json` that the homepage renders into cards. Each project is labelled `community` or `individual` in the data file, so classifying a project later is a one-word change. The section states plainly that these are independent builder- and volunteer-built projects rather than official program metrics, so a project's own figures never compete with the submission tracker. First entry: the `dep-submission-pipeline` capstone by `kimodri`.
- Added `progress-snapshot.yml` — hourly workflow that commits a trimmed issue snapshot to `docs/data/progress-snapshot.json`, so the progress dashboard no longer depends on the visitor's unauthenticated GitHub API quota (60 requests/hour/IP). Commits are skipped when the data has not changed.
- Added a Milestone Self-Check workflow to the starter kit — builders see the official structural checks on every push and can run a targeted pass/fail check for one milestone before submitting. The checker script is fetched from this repo at run time, so builder copies never drift from the central validator. Ships the "builder-side prechecks" part of #2.
- Added `docs/RESOURCES.md` — Philippine open data sources, general dataset catalogs, and DEP community links, linked from the root README, the six phase READMEs, and the week 2 data-discovery resources. (#3)
- Added a LinkedIn badge/CTA to the homepage Updates section so LinkedIn-sourced posts are visually distinguished from other updates, and featured the latest DEP builder cohort spotlight from LinkedIn as the top update.

### Changed

- Changed the progress dashboard to render from the committed snapshot first, falling back to the live GitHub API when the snapshot is unavailable.
- Removed 18 builders still at milestone 0 from the public builder directory; the snapshot now shows the 32 builders who have progressed beyond onboarding.
- Unfeatured the Week 2 check-in update in `docs/data/updates.json` now that a newer post is featured.

---

## [0.5.4] - 2026-09-16 — Recheck Hash and Guidance Consistency

### Fixed

- Fixed `extract_recheck_hash()` in `milestone_policy.py` still requiring exactly 40 characters. It now accepts the same 7–40 character hashes as the recheck parsers in `milestone-recheck.yml` and `_milestone-evaluate.yml`, with a cross-reference comment so the three cannot drift silently again.
- Restored the missing `0.5.3` block in `docs/changelog.html`; the section existed in `CHANGELOG.md` but the page had skipped it.

### Changed

- Corrected the `/recheck` guidance across the seven issue templates, `docs/FAQ.md`, `docs/VOLUNTEER_GUIDE.md`, `docs/MILESTONE_CHECKLIST.md`, `docs/MILESTONE_PIPELINE_MENTOR_GUIDE.md`, and the starter kit README. They asked builders for a "full 40-character commit hash" even though short hashes have been accepted since `0.5.2`.

---

## [0.5.3] - 2026-08-03 — Nested Data Directory Support

### Fixed

- Fixed the M2, M3, and M5 data directory checks ignoring files inside subdirectories of `data/raw/` and `data/processed/`. Builders who group raw files by source or year no longer fail the auto-check with real data committed. (#170)

### Added

- Added a CI workflow that runs the milestone script tests on pull requests touching `.github/scripts/`.

---

## [0.5.2] - 2026-07-29 — Short Commit Hash Support

### Fixed

- Fixed `/recheck` command ignoring comments that use a short (7-character) commit hash — GitHub's default link format. Both 7- and 40-character hashes are now accepted in `milestone-recheck.yml` and `_milestone-evaluate.yml`.
- Updated user-facing bot messages to remove the "40-character hash" instruction so builders are not asked to manually expand GitHub's default short hash.

---

## [0.5.1] - 2026-07-21 — Navbar Consistency

### Fixed

- Added missing Changelog nav link to `progress.html` and `ai-guide.html` so all four pages share an identical navigation bar.

---

## [0.5.0] - 2026-07-21 — Workflow Architecture Improvements

### Added

- Added `notify-reviewer.yml` — dedicated workflow that fires the Discord reviewer alert on the `ready-for-review` label event, replacing the inline Discord call in the evaluation pipeline.

### Changed

- Changed Discord notification to trigger from a label event rather than from inside the evaluation step — a Discord API failure can no longer affect evaluation state.
- Changed `milestone-repair.yml` excluded-issue list from a hardcoded `Set([60])` to an auditable `exclude_issues` workflow dispatch input (default `"60"`).
- Refactored `milestone-verdict.yml` — both verdict jobs now use a local `removeLabels` helper instead of repeating the try/catch removal loop inline.
- Documented `_milestone-evaluate.yml` monolith as an intentional architectural decision in `CONTEXT.md` (splitting deferred until submission volume justifies the job-overhead cost).

### Fixed

- Added cross-reference comments between `_milestone-evaluate.yml` and `milestone_policy.py` so the shared field-extraction regex cannot drift silently between the workflow JS and the Python test suite.

---

## [0.4.1] - 2026-07-21 — Reviewer Verdict & Site Updates

### Fixed

- Fixed reviewer `passed` verdict being stripped by the bot — reviewer verdict is now always final and overrides all automation guards.

### Added

- Added standalone changelog page at `docs/changelog.html` linked from the site nav.

---

## [0.4.0] - 2026-07-16 — Submission System Hardening

### Added

- Added reusable `_milestone-evaluate.yml` shared workflow — all evaluation logic (initial check and recheck) now delegates to a single callable workflow, eliminating duplicated code.
- Added `milestone-verdict.yml` — triggers on label events; handles `passed` (closes issue, unblocks waiting next-milestone submission) and `needs-improvement` (normalizes state labels).
- Added `milestone-repair.yml` — maintainer-only dry-run/apply workflow for consolidating and re-evaluating historical gate-blocked submissions in bulk.
- Added `milestone_policy.py` — pure Python helpers for deadline classification, milestone sequencing, recheck command parsing, and state decisions; independently testable with no GitHub API calls.
- Added `test_milestone_policy.py` — regression tests for all policy helpers.
- Added `waiting-on-prerequisite` label and state — submissions waiting for a previous milestone to pass now stay open and are re-evaluated automatically when the prerequisite is marked `passed`.
- Added `ready-for-review` label — replaces `auto-check-pending` as the post-check signal for reviewers; Discord notification fires only on transition to this state.
- Added `late-submission` label — informational metadata applied when a submission is created after the milestone target deadline; does not block evaluation or review.
- Added automatic duplicate detection — if a builder opens a second issue for the same milestone, the duplicate is closed and the builder is directed back to the canonical issue.
- Added `/recheck <hash>` command format — builders can now comment `/recheck <40-char-hash>` in addition to the legacy bare-hash format.
- Added concurrency groups per issue number to prevent race conditions between simultaneous workflow runs.
- Added pull request template covering context, issue linkage, testing, rollout, screenshots, documentation, and privacy checks.
- Added plain-language milestone pipeline guide (`docs/MILESTONE_PIPELINE_MENTOR_GUIDE.md`) for cohort mentors.

### Changed

- Changed milestone deadlines from hard rejection to a visible `late-submission` informational indicator — late issues remain open and follow the normal evaluation and review path.
- Changed prerequisite gates to preserve and validate submissions instead of closing them; revisions stay on the canonical issue via `/recheck`.
- Changed milestone identity matching from repository URL substring to the submitting GitHub account login — repository renames no longer break progression.
- Changed `passed` verdict to auto-close the issue as `completed` and automatically trigger re-evaluation of any waiting next-milestone submission from the same builder.

### Fixed

- Fixed the deadline conflict that rejected replacement issues opened after an on-time submission was auto-closed for a pending prerequisite.
- Fixed structural-check failures that instructed builders to recheck without adding the `needs-improvement` label required to trigger the recheck workflow.
- Fixed duplicate milestone attempts by directing builders back to one canonical issue per milestone instead of silently closing new ones.

---

## [0.3.1] - 2026-07-13 — Accessibility & Site Shell

### Added

- Added `docs/ai-guide.html` — styled standalone page for responsible AI guidance, linked from site nav.

### Changed

- Rebuilt `docs/progress.html` submission tracker on the shared site shell (shared nav, CSS, and JS assets) to match the main site design.
- Improved accessibility across the site: contrast ratios, keyboard navigation, ARIA labels, milestone clock behavior, and form semantics.
- Improved timeline marker and shared navigation across pages.

---

## [0.3.0] - 2026-07-08 — Builder Cohort Dashboard and Timeline

### Added

- Added public builder cohort section to the GitHub Pages site with aggregate stats, status and phase distributions, milestone summary, and a searchable builder directory powered by `docs/data/builders.json`.
- Added milestone deadline timeline with a current-date marker, Philippine-time deadline labels, and a live millisecond clock.
- Added `docs/data/milestone-deadlines.json` for deadline data shared between the site and CI.
- Limited the builder directory preview to 10 cards by default with an expand/collapse control.

---

## [0.2.0] - 2026-07-06 — CI Milestone Deadlines

### Added

- Added hard deadline enforcement via `.github/milestone-deadlines.json`; submissions created after the deadline are auto-rejected with a clear message referencing the deadline in Philippine time.
- Added deadline validation to the recheck workflow — resubmissions also check the original issue's creation date against the deadline.

---

## [0.1.0] - 2026-07-06 — CI Milestone Check Fixes

### Fixed

- Fixed gate URL matching in `milestone-check.yml` — normalizes repo URLs to `owner/repo` before comparing so blob/tree/file URLs no longer break prerequisite checks.
- Fixed clone URL normalization in `milestone-recheck.yml` — same normalization applied on resubmission so `git clone` succeeds even when the original issue body contains a non-root GitHub URL.

### Added

- Added URL pattern validation on all M0–M6 issue templates — the "GitHub Repo URL" field rejects blob/tree/file URLs with a clear mismatch message.

---

## [0.0.8] - 2026-07-05 — Submission System Improvements

### Added

- Added `enrolled-participants.json` allowlist with 33 confirmed GitHub usernames for cohort 2026-A.
- Added enrollment filter to Discord webhook notifications in both `milestone-check.yml` and `milestone-recheck.yml` — only enrolled participants trigger reviewer alerts.
- Added Non-Enrolled toggle to `docs/progress.html` dashboard so operators can view submissions from outside the enrolled cohort.
- Added behavioral test suite for `milestone_check.py` covering M0–M6 pass and fail cases.

### Changed

- Changed cohort field on all M0–M6 issue templates from free-text to a dropdown with `2026-A` and `Open Track` options to prevent freeform inconsistencies.
- Rewrote starter kit `README.md` Step 1 with beginner-friendly options: GUI upload (Option A) and Git command line (Option B).

### Fixed

- Fixed `milestone-check.yml` to auto-close the issue when the builder's repo cannot be cloned instead of prompting the builder to reopen.
- Fixed misleading clone-error message that suggested a resubmit path that does not exist for clone failures.

---

## [0.0.7] - 2026-06-23 — Submission Tracker Dashboard

### Added

- Added `docs/progress.html` — internal submission tracker dashboard reading the GitHub Issues API; shows pending, needs-improvement, and all-submissions tables with stats cards and milestone progress grid.
- Added search, milestone filter, status filter, and sortable column headers to the dashboard.
- Added days-waiting column with SLA breach indicators (⚠️ 3d, 🔴 5d).
- Added enrolled/all toggle button with dynamic cohort label sourced from `enrolled-participants.json`.
- Added mobile responsive layout for the dashboard.
- Added Discord webhook alerts to `#open-builders` when all auto-checks pass on a new submission.
- Added sequential milestone gate enforcement — M(n-1) must have `passed` label before M(n) is reviewed.
- Added recheck workflow (`milestone-recheck.yml`) for builder resubmissions via comment.
- Added volunteer profile photos (24 avatars) to the Organizing Team section.

---

## [0.0.6] - 2026-06-19 — Registration Closed

### Changed

- Updated site registration CTAs to reflect that registration is closed — navbar button and hero button show a disabled/closed visual treatment.

---

## [0.0.5] - 2026-06-14 — Site General Improvements

### Changed

- Refreshed GitHub Pages site styling: stronger editorial hierarchy, subtler canvas texture, layered card shadows, branded hero panel, and DEP logo usage.
- Replaced the redundant hero fact panel with cohort-focused notes; improved output-card contrast; widened the FAQ layout.
- Updated FAQ to align with the full question list.

---

## [0.0.4] - 2026-06-04 — Submission System Design

### Added

- Added `CONTEXT.md` defining domain terms and the full participant submission flow.
- Added M0–M6 GitHub issue templates with `auto-check-pending` label applied on open.
- Added `milestone-check.yml` GitHub Actions workflow for automated structural checks on submission.
- Added `milestone_check.py` with per-milestone check definitions (M0–M6).
- Added starter kit scaffold (`cohorts/starter-kit/`) with README, scripts, dashboard template, and GitHub Pages deployment workflow.

### Changed

- Restructured phase layout: Phase 3 expanded to weeks 7–12; SQL and data modeling moved from Phase 2.
- Updated phase READMEs with revised milestone timing, pass criteria, and gate enforcement.
- Rewrote Phase 5 as a conditional dual-path: Path A (predictive/ML) and Path B (advanced EDA and stakeholder track).
- Updated `docs/MILESTONE_CHECKLIST.md` with hard gate notes and separate Path A/B criteria for M5.

---

## [0.0.3] - 2026-05-29 — Static Site

### Added

- Added dependency-free GitHub Pages onboarding site at `docs/index.html` with sections for registration, program positioning, selection and onboarding flow, expected outputs, responsible AI, organizing team, and FAQs.

---

## [0.0.2] - 2026-05-29 — AI Guide

### Added

- Added `docs/AI_GUIDE.md` as a cohort-facing reference for responsible AI use, example prompts, and assessment support.
- Added AI support notes to `01-foundations/README.md` and `docs/FAQ.md`.
- Added week-specific sample AI prompts to Foundations week READMEs (weeks 1–4).

---

## [0.0.1] - 2026-05-26 — Learner Support Templates

### Added

- Added learner support blocks to all 24 weekly curriculum files (weeks 1–24) with Starter Script, How To Adapt, Definition of Done, Common Mistakes, and If You're Stuck sections.
- Added ingestion scaffolds for API, scraping, and manual-download paths.
- Added notebook outlines for summary statistics, charting, inference, and insight writing.
- Added dashboard planning, deployment, documentation-polish, QA, and demo-script support for Phase 6.
- Restructured curriculum phases and populated all week READMEs with revised content, tech stack diagram, and DEP branding.
