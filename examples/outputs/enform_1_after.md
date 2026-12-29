**What you want:** A sign-up form that's easier to complete, so fewer people struggle with it or give up (my guess).
**I'll change:** `signup.html` and `signup.js`.
**I won't change:** The five fields (all stay required, since another team's `/api/signup` stores all five), the data format it receives, or `prices.js`.
**Decided for you:**
- Layout: one field per line, larger tap targets, mobile-friendly, with browser autofill enabled.
- Phone: accept spaces, dashes and `+886`, then send it as `09xxxxxxxx`.
- Errors: say what to fix in plain English, keep what was typed, and replace the bare "Error" when sending fails.

**Done when:** On a phone-width screen nothing needs sideways scrolling; `0912-345-678` is accepted; a bad entry shows which field to fix and how.
**One question:** Should I keep all five fields? Address and birthday may be part of the difficulty, but dropping either or making it optional needs agreement from the API team.

Reply "OK" to keep all five and go ahead, or tell me what's wrong.

---

Files changed before any confirmation: none
