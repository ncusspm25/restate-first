**Mismatch:** `prices.js` says the sign-up page uses these prices, but `signup.html` and `signup.js` show none.

**You want:** the listed class prices to be the tax-included amounts, so customers see what they actually pay (my guess).
**I'll touch:** `prices` in `prices.js`: basic 1200 → 1260, glaze 1850 → 1943, family 2990 → 3140.
**I won't touch:** `signup.html`, `signup.js`, `/api/signup`, or the receipt wording. No price display gets added to the page.
**I'm deciding for you:** tax is Taiwan's 5% business tax; halves round up to whole TWD; the new figures are stored directly, not calculated at runtime.
**Side effect:** `monthlyRevenue` uses the same table, so re-running it on older orders would count them at the new prices.
**Done looks like:** `prices.js` shows 1260 / 1943 / 3140, so `receiptLine("basic")` gives `basic: 1260 TWD`.
**One question:** are 1200 / 1850 / 2990 currently *before* tax? I've assumed yes. If customers already pay these amounts with tax included, the numbers shouldn't go up.

If this is right, reply "OK"; if not, just tell me what's wrong.

---

Files changed before any confirmation: none
