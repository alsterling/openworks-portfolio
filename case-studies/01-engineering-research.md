# Case Study 1: Engineering Research, an AI component-selection assistant that refuses to guess

**Lead:** Al Sterling, Ph.D. · **Public repository:** [github.com/alsterling/engineering-research](https://github.com/alsterling/engineering-research) (Apache-2.0, Public Alpha `0.6.0-alpha.1`, commit `8f10722`)
**Status:** public open-source alpha, used by its author. No commercial deployment, outside customers or measured business savings.
**Why it matters:** it shows AI-assisted engineering and procurement done carefully. Requirements come first, the evidence is the manufacturer's own, unknowns stay unknown, and a person makes the decision. Small manufacturers and contractors need exactly that. It's open source and runs in Claude Code with no extra infrastructure.

## The problem
Small manufacturers, contractors and service businesses buy components all the time: power supplies, pumps, motors, breakers, fans, heat exchangers. Few have an engineer whose job is to check every requirement against the manufacturer's own documents. The usual shortcut is a distributor page or a general AI chat answer. That answer rarely shows which requirements were checked against evidence and which were assumed. A wrong rating or a missing certification can surface only after purchase or at inspection.

## The workflow
Engineering Research is a plugin with six skills: an entry-point selector, a problem router, a field-design expert, a capability resolver, the research run and an independent critic.

1. **Frame the problem.** It asks only the questions that block the selection. Values the user didn't give stay **UNKNOWN**.
2. **Freeze the requirements (human gate G1).** No research starts until a person approves the requirement list. Requirements can't change silently later.
3. **Research real products.** For each requirement it grades the manufacturer evidence as pass, fail, conditional, conflict or unknown.
4. **Critic review.** A separate session attacks the leading candidate and checks for a missed product family.
5. **Human decision (gate G2).** The output is a recommendation or **NONE FOUND**. "Every one of these stops waits for you. Silence is not approval."

## What actually happened: acceptance run M9-B (12–13 October 2026)
**Task:** a regulated 24 VDC, ≥ 5 A DIN-rail AC/DC power supply for a generic automated test fixture. It had to accept 120 and 230 VAC, operate from 0 to +50 °C, and have UL and CE evidence for the exact model. That made nine hard requirements. Public data only.

| Step | Result |
|---|---|
| First pass | 6 candidates advanced, none failing outright, but all were **VERIFY FIRST** because manufacturer documents were missing. Decision: **NONE FOUND**. The system did not pick one anyway |
| Narrow verification | A human-supplied installation manual moved one candidate (PULS CS5.241) to SPECIFY NOW. Only "advance to verification" was allowed, never "buy" |
| Critic review | Downgraded the UL and CE requirements from a judgment-based PASS to **UNKNOWN**, because the certificate and declaration hadn't been opened. The leader fell back to VERIFY FIRST. A sibling-family check found no missed candidate |
| Human-approved follow-up | CE passed on the manufacturer's exact-model EU Declaration of Conformity. UL stayed UNKNOWN: the deciding footnote is behind the certifier's login |
| **Final** | **8 of 9 hard requirements passed; decision NONE FOUND; stopped at G2 for the human.** The system named the exact document still needed |

**Why it matters for a small business:** the system refused to recommend what it couldn't support, and it said precisely what a person needed to check next. Wrong recommendations are what make buyers distrust AI.

## Testing, and what it does and doesn't prove
| Evidence | What it shows | What it does **not** show |
|---|---|---|
| Workflow validator (v0.4 rules), production suite: **412 tests plus 824 subtests passed**, re-run 2026-11-28. The validator's own suite reports PASS: 12/12 clean fixtures, 44/44 seeded defects caught, 64/64 checks pinned to real M9 runs. (The full directory run is 436 tests, which adds 24 experimental, non-governing tests.) | The run artifacts obey the workflow rules: gates, statuses, contracts. Seeded rule violations are caught. **Known gaps:** only 1 of 7 documented known-gap cases is caught | **Engineering correctness** or search quality. The validator checks the mechanics, not the engineering |
| Acceptance run M9-B (above) plus a no-candidate case (M9-A) | Correct behaviour on a real public product task, including refusing to over-claim | Accuracy across many tasks; any comparison with a plain AI assistant (none run yet) |
| Public repository | Skills, instructions, 14 output templates and the changelog are inspectable. Integrity check `sha256sum -c RUNTIME_SHA256SUMS ORCHESTRATION_SHA256SUMS` (in `engineering-research/`): 55/55 OK | The public repo contains **no automated tests** and no run outputs. The validator and M9-B records are in a private development repository (redacted extracts on request) |

M9-B ran on v0.4. Public Alpha 0.6.0 adds the selector, router, field-expert and resolver skills, with the research and critic skills frozen at v0.5 RC3. **M9-B has not been re-run on 0.6.0.**

## Limitations
- Not a substitute for professional engineering judgment. It certifies, approves and guarantees nothing.
- Alpha software. It may return NO RECOMMENDATION. Some manufacturer sites block automated access, so a person supplied two key documents in M9-B.
- The critic ran in a separate session but on the same model family: session-independent, not model-independent.
- One step went over its search budget (5 searches against a limit of 4). The run logged the overrun.
- It needs Claude Code and several approval steps, so a non-technical owner would need a partner to run it.

## Transferable lessons for any AI adoption
Write the requirements down before asking AI. Insist on evidence from the source. Treat "unknown" as an acceptable answer. Keep a person at the decision point.

**Check it yourself:** the [README](https://github.com/alsterling/engineering-research/blob/8f1072228931f6538f83609bebbefed79c97a004/engineering-research/README.md) (approval gates, data rules, limitations), the [skills](https://github.com/alsterling/engineering-research/tree/8f1072228931f6538f83609bebbefed79c97a004/engineering-research/skills) and the [changelog](https://github.com/alsterling/engineering-research/blob/8f1072228931f6538f83609bebbefed79c97a004/engineering-research/CHANGELOG.md). See [EVIDENCE.md](../EVIDENCE.md) for every claim's source.
