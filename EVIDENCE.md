# Evidence Behind Every Claim

**Checked:** 28 November 2026. Tests were re-run on clean copies; nothing was changed in any source repository.

**Evidence types**
- **Public**: anyone can check it on GitHub now.
- **Test run**: re-executed by us on 28 Nov 2026; exact counts shown.
- **Private record**: a dated file in a private repository. Redacted extracts are available to reviewers on request.
- **ChatGPT run**: performed in ChatGPT Business and judged by manual review.
- **Self-reported**: a team statement we will substantiate on request.

| Claim | Type | Where to check |
|---|---|---|
| Engineering Research is a public alpha (0.6.0-alpha.1, Apache-2.0) with six skills, human approval gates and the warning "Not a substitute for professional engineering judgment" | Public | [README](https://github.com/alsterling/engineering-research/blob/8f1072228931f6538f83609bebbefed79c97a004/engineering-research/README.md) (lines 8, 11, 61–78, 100–107) |
| The public plugin files are intact: checksum check 55/55 OK | Public + test run | `sha256sum -c RUNTIME_SHA256SUMS ORCHESTRATION_SHA256SUMS` inside `engineering-research/` |
| The critic is session-independent, not model-independent; a search-budget rule came from a real run | Public | `skills/engineering-research-critic/SKILL.md` (line 220); `skills/engineering-research/SKILL.md` (line 469) |
| Acceptance run M9-B: 8/9 hard requirements passed, decision NONE FOUND, stopped at the human gate | Private record | Run records dated 12–13 Oct 2026 |
| Workflow validator: 412 tests plus 824 subtests passed; seeded defects 44/44 caught; known gaps 1/7 caught | Test run | Private repository; output available on request |
| AI Execution System: intake, permission ceilings with no autonomous level, C0–C4 data classes, no agent push to main | Private record + test run | Intake tests 27/27 |
| AI Execution System: 501 passed, 5 failed, 2 skipped (508 tests) | Test run | Failures traced to a shallow copy and to files outside the repository; not yet confirmed on a full clone |
| AI Execution System: decision log D001–D040 (Oct–Nov 2026); 9 logged live runs; a subsystem closed below target and recorded as such | Private record | — |
| DC Sterling assistant: generic kit privacy test passed and 7/7 satisfactory | ChatGPT run | Manual review; Python checker not run on these outputs |
| DC Sterling assistant: tailored instructions, privacy test passed and 7/7 substantively appropriate; one urgency difference and a layout difference disclosed | ChatGPT run | Manual review; Python checker not run on these outputs |
| DC Sterling assistant: earlier drafts run 8 times on two other models; final draft 2/2; 3 defects fixed | Test run (Nov 2026) | Private record |
| DC Sterling assistant: format checker 27/27 unit tests; offline redaction page 11/11 checks, zero network requests | Test run | Private repository |
| Personal AI Control Plane: 221 tests and 18/18 evaluation scenarios pass; Telegram end-to-end check recorded 2026-07-18 with mocked execution | Test run + private record | — |
| Investment Research OS: 748 offline tests pass (8 skipped); informs no real decisions; not investment advice | Test run + private record | — |
| Capability Radar: public alpha 0.1.1 (MIT), 71/71 tests pass | Public + test run | [capability-radar](https://github.com/alsterling/capability-radar) |
| Prompt-to-CAD: three parametric OpenSCAD models (flow-field plate, snap-fit enclosure, herringbone gears) with renders and STL exports | Public | [openscad-portfolio](https://github.com/alsterling/openscad-portfolio) |
| The CAD models' code was written with GPT assistance | Self-reported | — |
| AI Execution System in active personal use since October 2026 | Private record | Decision log D001–D040, 21 Oct to 25 Nov 2026 |

## Owner-reported professional experience (from our resumes, available on request)
These describe careers, credentials and day-to-day AI use. We haven't independently verified them here; we will substantiate them on request. Employers and customers aren't named in this portfolio on purpose.

| Claim | Type |
|---|---|
| Al: Ph.D. Mechanical Engineering (University of California, Merced); M.S. and B.S. degrees | Self-reported |
| Al: senior engineer leading electrochemical hardware design and validation; mentoring; supplier and machine-shop coordination; a completed part-time contract engineering consulting engagement (Jul–Oct 2026) covering specifications, purchasing criteria, system setup, and fluidics and pump integration | Self-reported |
| Al: previously managed a cross-functional test team; former university lecturer (CFD, turbomachinery, renewable energy) | Self-reported |
| Al: NSF I-Corps Entrepreneurial Award; NASA ASTAR Graduate Fellowship; peer-reviewed 2019 publication (DOI in resume) | Self-reported (publication not yet independently checked by us) |
| Al: earlier conventional Python automation cut a data-processing workflow's time by more than 40% | Self-reported |
| Dece: how she works with business owners in B2B sales: research before visiting, in-person visits, questions about strengths, problems and ambitions, listening before proposing, reflecting needs back, one opportunity, a personal follow-up email, a voluntary commitment, ongoing relationships | Self-reported (basis of our proposed approach) |
| Dece: used ChatGPT to develop customized contractor flyers, reusable master templates and tailored follow-up drafts, which she reviews herself; distribution and effects not claimed | Self-reported (files not shown: employer products and customers) |
| Dece and Al: married; both Chicago residents; neither reports an employment conflict | Self-reported |
| Dece: regular AI use for territory and market research, visit planning, follow-up drafts, CRM organization and reporting, marketing collateral, coaching offers and website concepts | Self-reported (no customer data shown) |
| Dece: territory sales manager (indoor-air-quality products); B2B industrial and mechanical-contractor sales including six-figure contracts; 15+ new B2B accounts won and a 30+ account portfolio in earlier roles; new product-line launch | Self-reported |
| Dece: independent sales and marketing strategy consultant to small businesses since July 2025 (not AI consulting) | Self-reported |
| Dece: speaker, Women in HVACR Annual Conference, Indianapolis, 29 Sep 2026, "The Negotiation Starts Within: How Your Inner Dialogue Determines Your Outer Results" | **Public:** listed on the [official conference schedule](https://www.womeninhvacr.org/built-for-speed) (corroborated 28 Nov 2026) |
| Dece: B.S. Business Administration (California State University, Stanislaus) | Self-reported |
| The coaching business receives about one inquiry per month | Self-reported |

## Proposed, not started
| Claim | Type |
|---|---|
| How we'd work with owners; proposed monthly coverage (two weekday days led by Al, two weekend days with both, one workshop); first community day as one pre-arranged working session ([COMMUNITY_PLAN.md](COMMUNITY_PLAN.md)) | **Proposed.** No OpenWorks outreach done; no participants; how team commitments are counted is to be confirmed with OpenWorks |
| One owner, one task ([OWNER_ENGAGEMENT_EXAMPLE.md](OWNER_ENGAGEMENT_EXAMPLE.md)) | **Fictional** illustration: not a real business, conversation or result |
| Monthly 90-minute workshop "AI That Works for Your Small Business": description, agenda, facilitator guide and worksheet complete | Public ([workshop/](workshop/WORKSHOP.md)); **not yet delivered** |

**Not claimed anywhere:** OpenWorks outreach or participants, AI consulting clients, commercial deployment, outside customers, testimonials, measured time savings from AI, revenue effects, investment returns, a delivered workshop, or that every test passes.
