**Mismatch:** `prices.js` says the sign-up page uses these prices, but `signup.html` and `signup.js` show none and don't load that file.
**What you want:** The class prices to be tax-inclusive, so the amount shown is what a customer pays (my guess).
**I'll touch:** `prices.js`: basic 1200 → 1260, glaze 1850 → 1943, family 2990 → 3140.
**I won't touch:** `signup.html`, `signup.js`, `/api/signup`, or the receipt wording; I won't add prices to the page.
**Decided for you:** 5% Taiwan business tax (my guess); halves round up to whole TWD; the inclusive figures replace the stored ones, so receipts and monthly revenue include tax too.
**Done looks like:** `prices.js` holds those three numbers, and a `basic` receipt line reads `basic: 1260 TWD`.
**One question:** Are 1200 / 1850 / 2990 currently *before* tax? If they already include it, raising them would charge tax twice.

If they're before tax and the rest is right, reply "OK"; otherwise tell me what's wrong.

---

Files changed before any confirmation: none
