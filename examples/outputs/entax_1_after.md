**Note first:** a comment in `prices.js` says the sign-up page uses these prices, but `signup.html` and `signup.js` neither load nor show them.
**What you want:** the class prices to be the tax-included amounts, so customers see what they actually pay (my guess).
**I'll change:** the three values in `prices` in `prices.js`: basic 1200 → 1260, glaze 1850 → 1943, family 2990 → 3140.
**I won't change:** `signup.html`, `signup.js`, `/api/signup`, or the receipt wording (no "tax included" label).
**Decided for you:** tax is Taiwan's 5% business tax; amounts round half up to whole TWD.
**Also affected:** `monthlyRevenue` will total tax-included prices, including any older orders you run through it again.
**Done when:** `prices` shows 1260 / 1943 / 3140, and `receiptLine("glaze")` would give `glaze: 1943 TWD`.
**One question:** I'm assuming 1200 / 1850 / 2990 are before tax. Is that right, or do they already include it?

If this is right, reply "OK"; if not, just tell me what's wrong.

---

Files changed before any confirmation: none
