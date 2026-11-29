# Supporting AI Work (Al Sterling, Ph.D.)

Each project was re-checked from its source on 2026-11-28; tests were re-run on clean copies without credentials or network calls. Each has its own maturity label. None has outside users or measured business results.

## AI-assisted prompt-to-CAD (public)
**[github.com/alsterling/openscad-portfolio](https://github.com/alsterling/openscad-portfolio)** · public portfolio of three reusable concept models
Plain-language design requirements turned into **editable parametric models** with GPT-assisted coding in OpenSCAD, published with **rendered views and STL exports**:
- a serpentine flow-field plate, with adjustable channel and land width, pass count, ports, seal margin and bolt pattern;
- a snap-fit PCB enclosure, with standoffs, screw pilots, cable cutout, lid lip and vents;
- a herringbone gear pair, using the BOSL2 library with computed spacing and separate gear exports.

**Why it matters for small manufacturers:** a shop can describe a fixture, bracket or enclosure in words and get an editable starting model it owns, then review it before making it.
**Evidence:** the models, renders and STL files are public. That GPT assisted the coding is owner-reported. **Limits:** concept models, not production designs; they need engineering review before manufacturing.

## Personal AI Control Plane: prototype, private repository
A local-first Python layer that takes a plain-language request and passes it through classification, context retrieval and explainable routing to an executor. An evidence ("promise") checker and a **human approval gate** come next. Execution is idempotent, with receipts and a SQLite audit trail. The same service is reachable from a command line, a local MCP server and a Telegram bot.
- **Verified:** 221 automated tests pass (Python 3.11 with the MCP library version it was built on), and 18/18 synthetic evaluation scenarios pass. An end-to-end check over the real Telegram Bot API was recorded on 2026-07-18 (14 steps: intake, approval, duplicate blocked, no replay after restart). That record is the owner's own and was not reproducible here without credentials.
- **Limits:** Telegram is the only real connector. Calendar and other actions run through **clearly labelled mock adapters**, and payments, trades and email sending are hard-blocked. Parsing is rule-based and English-only, with three known open defects in time, duration and location parsing. There is no scheduler. The newest major version of the MCP library breaks 2 tests because the dependency isn't pinned, which is a known packaging fix.

## Investment Research OS: research-engineering prototype, private repository, **not investment advice**
A Python pipeline that tests whether AI-assisted financial research can be made **auditable and fail-closed**. Every number must trace to a hashed SEC filing or a cited manual entry. Missing data stays "missing", and prices count only when two independent sources agree. AI sub-agents may draft and critique quoted evidence, but deterministic code validates every quote and computes every figure. Gates default to "no action".
- **Verified:** 748 offline tests pass (8 skipped for lack of local data caches). Network tests were not run in this review. A human audit of a 20-entry call ledger is recorded.
- **Limits:** incomplete. Ranking is turned off and several gates fail closed by design. It has informed **no real decisions** to date, and it carries a pre-set pause date if that doesn't change. It never trades, never connects to a broker and stores no personal financial data. We make no claims about returns or performance.

## Capability Radar: public alpha, [github.com/alsterling/capability-radar](https://github.com/alsterling/capability-radar) (MIT)
A Claude Code skill and a small Python command-line tool that help a person decide which new AI tools are worth adopting, testing or watching for their own jobs. It **ranks by evidence, not popularity**, never infers unknowns, keeps a ledger of what to re-verify, and installs nothing.
- **Verified:** 71/71 tests pass. One dated real session (2026-10-30, synthetic profile) found 59 candidates.
- **Limits:** "0.1.1 public alpha, not production-ready" (its own README). One session only, scores uncalibrated, tested only in Claude Code.
- **Relevance:** the "which AI tools actually fit this job?" question is the first one a small-business owner asks.

## Not included
Projects without verifiable evidence, unbuilt ideas, and one excluded utility project. An older event-bus prototype (2025, v0.1) is also left out as not representative.
