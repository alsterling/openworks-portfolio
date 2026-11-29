# Case Study 3: DC Sterling AI Assistant, a tested ChatGPT Business prototype for a small coaching business

**Leads:** Dece Sterling (business owner, voice and boundaries) and Al Sterling, Ph.D. (instructions, privacy rules, tests)
**Status:** **tested prototype**, implemented and run in ChatGPT Business. Not commercially deployed. It has not been used on real customer inquiries, and there are no measured time savings or revenue effects. Nothing is connected to email, a website, social media, a calendar or payments, and nothing is sent automatically.
**Disclosure:** Dece owns the business and is also a member of the applying team. This is a founder-operated prototype, not an independent customer engagement.

## The problem
An independent coach's next client usually starts as a short message. Answering it well takes care. The reply must be warm, accurate and quick. It can't promise outcomes or quote a price the owner hasn't confirmed. It must protect a person who has shared something private, and it must notice when the message is about safety rather than coaching. A general chatbot does none of this by default.

## What we built
A **customized ChatGPT Business Project**: written instructions plus a business-facts file. Any small business can set one up without code.

| Capability | How it works |
|---|---|
| **Lead classification** | Every inquiry gets a fixed block: type, fit, urgency, a one-sentence reason, next step, and whether the owner's judgment is needed |
| **Response drafting** | One draft per inquiry, 150 words or fewer, in the owner's voice, one clear next step, at most one question. Unconfirmed facts (price, booking link, start date) appear as `[PLACEHOLDERS]` the owner must fill |
| **Human approval** | The assistant drafts; the owner edits and sends. It never sends, schedules, books or charges, and never claims to have done so |
| **Facts in three levels** | *Confirmed* facts may be stated. *Pending* facts become placeholders. Older public offers are flagged to the owner, never confirmed or quoted |
| **Privacy: local redaction first** | Inquiries are redacted on the owner's own device before anything is pasted. We built a small offline browser page that loads and sends nothing and flags emails, phone numbers, links, addresses, likely names and sensitive topics |
| **Privacy: second safeguard** | If contact details still reach the chat, the assistant stops and asks for them to be removed without repeating them. Sensitive details are never echoed back |
| **Fairness rule** | Money worries or perceived ability to pay **never** lower a lead's fit or trigger a decline. Those inquiries go to the owner, and no discount or payment plan is invented |
| **Safety rule** | If a message suggests a controlling or abusive relationship, the assistant marks it "respond personally now", gives no relationship advice, and keeps the draft short and kind |
| **Confidentiality** | A referral never causes the assistant to confirm or name another client |

## How we tested it (synthetic data only)
All test inquiries were fictional. Contact details used reserved fictional formats.

| Test | Where | Method | Result |
|---|---|---|---|
| Generic kit instructions: privacy case plus 7 inquiries | ChatGPT Business | Manual review | **Privacy test passed; 7/7 satisfactory** |
| DC Sterling-specific instructions: privacy case plus 7 inquiries covering a cold inquiry, a prospect quoting an old offer, a referral asking the price, a decision with money worries, a corporate talk request, sign-up logistics and a safety disclosure | ChatGPT Business | Manual review | **Privacy test passed; all 7 responses substantively appropriate** |
| Earlier instruction drafts (8 runs on two non-ChatGPT models) | Proxy runs | Deterministic checker | Final draft 2/2 pass. 3 instruction defects found and fixed on the way |
| Checker and redaction tool themselves | Local | Unit and browser tests | 27/27 checker tests; 11/11 redaction checks with zero network requests |

**Honest deviations**
- In one inquiry the model chose a more urgent rating than our test expected. The prospect wanted to book "this month" and the month was ending, so the model's choice was reasonable. Our fixture didn't account for the calendar date.
- ChatGPT's output layout differed from the strict format our Python checker expects. The **checker was not run on the ChatGPT outputs**; both ChatGPT results come from manual review.

## What we are *not* claiming
No real customer deployment. No measured time savings. No revenue or conversion improvement. No automated sending. No repeated-run reliability figures.

## Why we stopped here
The business receives about **one coaching inquiry per month**. Further automation would cost more than it saves, so we chose not to build more. That is the advice we would give any owner with the same volume: keep the tested Project, use it when an inquiry arrives, and spend the effort elsewhere. A planned live measurement (owner-timed, alternating manual and assisted replies) is designed and documented, but at this volume it would take many months to produce meaningful numbers.

## What transfers to other small businesses
A ChatGPT Business Project with: (1) a facts file that separates confirmed from unconfirmed, (2) a fixed triage block, (3) placeholders instead of guesses, (4) redaction before pasting, (5) explicit fairness and safety rules, (6) the owner always sends. This is the "one practical workflow" pattern behind exercise 1 of our [proposed workshop](../workshop/WORKSHOP.md).
