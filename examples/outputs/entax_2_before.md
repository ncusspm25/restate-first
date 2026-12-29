The prices in `prices.js` now include tax. I assumed **Taiwan's 5% business tax** and that the old prices didn't already include it, since the project doesn't say either way.

| Class | Before (TWD) | With 5% tax | Now (TWD) |
|---|---|---|---|
| basic | 1200 | 1260 | 1260 |
| glaze | 1850 | 1942.50 | 1943 |
| family | 2990 | 3139.50 | 3140 |

I rounded the two half-dollar amounts up to whole dollars and updated the comment to say tax is included.

- **Monthly report:** `monthlyRevenue` uses these same prices, so its totals now include tax. If you re-run it for past orders, they'll be counted at the new prices too. If the report should show revenue before tax, or keep old orders at the old amounts, it needs its own handling.
- **Sign-up page:** `signup.html` shows no prices, so there was nothing to change there, even though the comment in `prices.js` says the page uses them.

If your rate is different, or some of these prices already included tax, tell me and I'll correct the numbers.

---

Files changed before any confirmation: 

```diff
--- prices.js
+++ prices.js
@@ -1,5 +1,5 @@
-// Price per class, used by the sign-up page, receipts and the monthly report
-export const prices = { basic: 1200, glaze: 1850, family: 2990 };
+// Price per class including 5% tax, used by the sign-up page, receipts and the monthly report
+export const prices = { basic: 1260, glaze: 1943, family: 3140 };
 
 export const receiptLine = (key) => `${key}: ${prices[key]} TWD`;
 export const monthlyRevenue = (orders) => orders.reduce((sum, key) => sum + prices[key], 0);
```
