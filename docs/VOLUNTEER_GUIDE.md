# Volunteer Guide

> Volunteers don't teach. They enable.

The program runs on milestones, not lectures. Your job is to create the conditions for Builders to learn — not to spoon-feed answers.

---

## Roles

### Content Curators
Find and organize learning resources (videos, articles, docs) for each week. You don't need to create content — you curate it.

**Tasks:**
- Add resource links to week folders in this repo
- Keep resources free, accessible, and practical
- Flag outdated or broken links

### Milestone Reviewers
Review Builder submissions using the checklist in [MILESTONE_CHECKLIST.md](MILESTONE_CHECKLIST.md). Give a Pass or Improve verdict.

**Tasks:**
- Check submissions within 3–5 days of the deadline
- Use the checklist — don't improvise criteria
- Leave one specific, actionable comment when marking Improve
- Review issues labeled `ready-for-review`; issues labeled `waiting-on-prerequisite` are recorded but not yet ready for a verdict
- Apply `passed` only after the full human checklist is satisfied, including M0; applying it closes the issue and releases the builder's next queued milestone. The bot re-checks the repo first and blocks the pass if credential material such as `kaggle.json`, `.env`, or a hardcoded API key is committed.
- Apply `needs-improvement` when revisions are required. Do not remove a terminal `passed` label directly; escalate an accidental verdict to the Systems Lead for an audited correction
- Always apply the verdict label when you finish a review. A review comment on its own leaves the submission looking unreviewed to the tracker, the board, and the next reviewer.
- Close a resubmission or duplicate as **Close as not planned** (or with the `duplicate` label), never as completed without `passed`. A completed issue with no verdict is neither a pass nor pending review.
- Never add `duplicate` to an issue that has `passed`. Put it on the other issue instead. A stray `duplicate` no longer hides a real pass, but the labels should still be corrected.
- Submissions come through the milestone issue form, which adds `milestone-submission`. If one is opened by hand, add that label before reviewing so the issue appears on the tracker and the board.

### Community Moderators
Keep the Discord healthy. Answer questions async. Encourage progress.

**Tasks:**
- Respond to questions within 24–48 hours (async is fine)
- Redirect to resources before giving direct answers
- Surface common questions to the program lead

**Slot backfill (when a builder is removed from `enrolled-participants.json`):**
- Sort open `waitlist` issues oldest first
- Check the applicant's claimed milestones against their linked repo (the self-check summary in their Actions tab makes this a glance)
- Add the GitHub login to `.github/enrolled-participants.json`, comment on the waitlist issue, close it

### Squad Guides *(Optional)*
Paired with stuck Builders. Limited slots. Only for Builders who are blocked, not those who are slow.

**Tasks:**
- One check-in per week (async DM is fine)
- Help unblock — don't do the work for them
- Escalate to program lead if a Builder is at risk of dropping out

---

## At Risk Definition

A Builder is **At Risk** when either condition is true:

- **Behind pace:** they are **2 or more milestones behind** the most recent deadline that has passed. For example, if M4 is the latest passed deadline, a Builder who has not passed M2 is behind pace.
- **Inactive:** there has been no new submission or `/recheck` for **14 days since the next action became the Builder's**, and the Builder is either waiting on a revision (`needs-improvement`) or has no open issue while being behind pace or having never submitted.

A Builder waiting on the program (`ready-for-review` or `waiting-on-prerequisite`) is **not** At Risk because of that wait.

At Risk is an internal support signal. It is not shown on the public homepage. `Dropped` remains a manual status, set only when the Builder or the program lead confirms it.

The v1 tracker uses the issue's `updated_at` as the `/recheck` proxy. A reviewer label change also updates that timestamp, so confirm the comment history before escalating a Builder who may have rechecked.

---

## Public Builder Directory

The homepage directory is generated hourly from the milestone issue snapshot and published to the `progress-data` branch. The checked-in `docs/data/builders.json` is only a fallback. Display names live in `display_names` in [`.github/enrolled-participants.json`](../.github/enrolled-participants.json). Add a GitHub username to `name_opt_outs` to publish the username instead. Public statuses are `Enrolled` (no submissions), `In progress` (at least one submission), `Completed` (M6 passed), and `Dropped` (manual). Use `status_overrides` only for manual `Dropped` statuses; At Risk is derived internally and never published. A `passed` label always wins over a stray `duplicate` when submissions are counted.

---

## Submission Board Setup *(Systems Lead)*

The board's Status column is derived from issue labels by `.github/workflows/project-board-sync.yml` — reviewers should move cards only when fixing a backlog from before the workflow was enabled. The workflow needs a repository secret named `PROJECT_SYNC_TOKEN`, a fine-grained token with `project` (read/write) and `issues` (read) scopes for this repo. It is a no-op until that secret exists.

Two project settings still have to be made in the GitHub UI (the API cannot change them):

1. In **Project settings → Auto-add to project**, set the filter to `is:issue label:milestone-submission` so ops and test issues stay off the board.
2. Check that the Status field has the options `Unchecked/Unassigned`, `In review`, `Needs Improvement`, `Passed`, and `Closed/Not passed` (the sync matches names case-insensitively and also accepts `Unchecked` and `Closed`).

---

## Operating Rhythm

| Cadence | Activity |
|---------|---------|
| Weekly | Moderators check community channels |
| Per milestone | Reviewers process submissions |
| Monthly | Optional team sync / retrospective |
| End of cohort | Showcase + featured projects update |

---

## Review Escalation Policy

A builder should never be blocked on a milestone for more than 7 days due to reviewer unavailability.

| Day | Who acts | Action |
|-----|----------|--------|
| Day 1–5 | Milestone Reviewer | Review the submission and apply `passed` or `needs-improvement` |
| Day 5 | Community Moderator | Ping the assigned reviewer in the volunteer channel if no verdict yet |
| Day 7 | System Lead | Step in directly — either review it or reassign to another available reviewer |

The day-5 and day-7 reminders are automated: `sla-nag.yml` runs daily, comments on overdue `ready-for-review` issues, and mirrors the ping to Discord. It also nudges builders whose `needs-improvement` issues have been idle for 7 days. The clock starts when the issue enters its current state, so a resubmission is never counted against the previous review round.

The prerequisite queue protects builders from reviewer timing. A next-milestone issue must stay open while the previous review is pending. Deadline classification uses the issue's original creation time, remains informational, and does not block its release.

**If you cannot review a submission you've been assigned:**

- Post in the volunteer channel as early as possible so someone else can pick it up
- Do not leave it silent — a delayed handoff is better than a missed deadline

**For builders:** If your submission has been waiting more than 7 days with no verdict, post in the Discord community channel and tag your moderator.

---

## What Volunteers Do NOT Do

- Run live lectures or synchronous sessions
- Write code for Builders
- Remove a valid `late-submission` indicator or bypass the normal review checklist
- Ask builders to open replacement milestone issues; revisions belong on the canonical issue as `/recheck <commit-hash>`
- Make unilateral changes to the curriculum repo

For curriculum changes, open a PR. For policy questions, raise it with the program lead.

---

*Systems Lead: Ray Cancino — for GitHub/infrastructure issues*
