I updated `prices.js` so the prices include tax. I assumed the old prices excluded it and used **5%, Taiwan's standard VAT rate**, since the prices are in TWD. I rounded to whole dollars, with halves rounding up.

| Class | Before | With tax |
|---|---|---|
| basic | 1200 | 1260 |
| glaze | 1850 | 1943 (from 1942.50) |
| family | 2990 | 3140 (from 3139.50) |

The comment in `prices.js` says receipts and the monthly report use these prices too, so both will show the higher figures:

- **Monthly report:** `monthlyRevenue` now totals revenue with tax included. It also prices every order at the current rate, so re-running it for past orders placed at the old prices would overstate them.
- **Receipts:** `receiptLine` shows the new amount but doesn't say it includes tax or list the tax separately.

If the report should stay net of tax, or the old prices already included tax, tell me and I'll change it.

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
