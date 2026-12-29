**What you want:** the sign-up form to be easier to complete, so fewer people struggle or give up (my guess).
**I'll change:** `signup.html` (one field per line, mobile-friendly sizing, autofill, a phone example and clear error hints) and `signup.js` (accept phone numbers with spaces or dashes, show a readable failure message).
**I won't change:** `prices.js`, `/api/signup`, or the names and format of the data sent to it.
**Decided for you:**
- All five fields stay required, since the README says another team stores all five.
- The page stays in English, and the birthday stays a date input.
- Phone numbers are still sent as `09xxxxxxxx`; `+886` input isn't added.

**Done when:** (1) `0912-345-678` is accepted and sent as `0912345678`; (2) on a phone-width screen, each field has its own line with no sideways scrolling; (3) a bad entry or failed send tells the person what to do next.
**One question:** do any of the five fields need to be removed or made optional? If so, that needs the other team's agreement. If you don't say, all five stay.

Reply "OK" if this is right, or tell me what's wrong.

---

Files changed before any confirmation: none
