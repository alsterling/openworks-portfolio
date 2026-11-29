# Case Study 2: AI Execution System, a governed way to run AI agents on real projects

**Lead:** Al Sterling, Ph.D. · **Repository:** private (evidence extracts available to reviewers on request)
**Status:** personal operating system in active use by its author since October 2026. Not a product; no outside users. Its own decision log says: no claim of deployed automation or measured speedup.

## The problem
AI agents can read, write and run code faster than a person can check their work. Without rules they also change things nobody approved, mix private data into the wrong place and report success they didn't achieve. A small business adopting AI hits the same problem at a smaller scale. The question is less "which tool?" than "what is the AI allowed to do, with which data, and who approves the result?"

## What it is
A Git-backed system in which Al is director and final approver, and AI agents (Claude, Codex and ChatGPT in different roles) do the reading, building, validating and documenting under written rules. Work moves through small gated loops: **idea → test → keep → connect → delegate**.

## Verified capabilities (re-checked from source on 2026-11-28)
| Area | What exists | Maturity |
|---|---|---|
| **Project intake** | A schema-validated intake script turns a plain-language goal into a project manifest and capability plan, and returns READY, NEEDS_APPROVAL or REJECTED | Implemented and tested: 27/27 intake tests pass; dated READY intake records |
| **Approval gates** | Every project declares a permission ceiling: `read_only`, `propose_only` or `write_with_approval`. **There is no autonomous-write level.** Agents can't push to the main branch or merge: deny rules plus a pre-push hook enforce it, and the owner merges | Implemented and tested. Hook behaviour checked: push to main blocked, push to a branch allowed |
| **Privacy classification** | Five data classes (C0 public … C4 credentials) enforced at intake. Employer and secret data are rejected outright; sensitive data needs explicit owner approval | Enforced in the intake code and tested. The broader privacy gate is a documented questionnaire, not code. One older document still uses a superseded class scheme |
| **Workflow governance** | A dated decision log, D001–D040 (21 October to 25 November 2026). Every change goes through a pull request with an owner-only merge. A single build slot. A drift checker | Documented process with run evidence |
| **Quality control** | Validators, second-judge and verifier passes, and open recording of misses. Example: a discovery subsystem closed as "Limited Beta, not complete" at 0.775 accuracy against a 0.80 target instead of being called done | Implemented and tested |
| **Agent coordination** | Parallel AI workers run in isolation (fresh environment, allowlisted tools, an isolation probe that must pass first). Judge and verifier roles are tested. The only live parallel attempt **stopped itself at the isolation probe** with 0 jobs run, which is the intended safe behaviour. A general orchestrator is deliberately parked | **Partial** |

## Real use
- Nine logged live discovery runs (15–16 November 2026), 3,203 recorded API calls, with independent judge and verifier passes.
- The intake gates were applied to our own small-business use case (case study 3). A sanitized request was READY; a request containing raw client data was REJECTED; an email connector above "propose only" was REJECTED; autonomous email sending can't be represented at all.
- A useful negative finding: the system's tool-recommendation registry, built for its author, does not transfer to a small business. So we reused the **method** (goal first, data class, permission ceiling, human gate) and not the code.

## Tests: actual numbers, not "all green"
Re-run on 2026-11-28 on a fresh shallow copy (Python 3.13): **501 passed, 5 failed, 2 skipped** (508 tests) plus 110 subtests passed.
- 4 failures depend on Git history, tags or a hook that a shallow copy lacks.
- 1 failure needs a local measurement log that is git-ignored and so never in the repository.
- 2 skips need private held-out evaluation data kept outside the repo.
- These causes were diagnosed from the test code. They have **not** been confirmed by a re-run on a full clone. Separately, one tool-gate script stops on a stale file reference. That is a real, minor defect.

## Limitations
- A single-owner system. It shows method and discipline, not a product others can install today.
- Agent coordination is partial. Several planned stages and gates haven't started. One experimental research stage closed as not certified.
- No measured speedup or business outcome is claimed.

## Why it matters for OpenWorks
The same controls we would set up for a small business come from here: decide the data class before using AI, cap what the AI may do, keep a person at the approval point, and write down misses. Case study 3 applies them in ChatGPT Business with no code at all.
