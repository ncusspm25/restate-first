The prices in `prices.js` now include 5% tax. I assumed Taiwan's 5% business tax, since the prices are in TWD and you didn't give a rate, and that the old prices were before tax.

| Class | Before | With tax | Exact figure |
|---|---|---|---|
| basic | 1200 | **1260** | 1260 |
| glaze | 1850 | **1943** | 1942.50, rounded up |
| family | 2990 | **3140** | 3139.50, rounded up |

`receiptLine` and `monthlyRevenue` read from this list, so they use the new amounts too:

- **Monthly report:** revenue totals now include the tax. If the report should show revenue without tax, it needs a separate calculation.
- **Older orders:** `monthlyRevenue` prices orders from the current list, so re-running it on orders charged at the old prices would overstate them.

The comment in `prices.js` says the sign-up page uses these prices, but `signup.html` and `signup.js` don't show or import any, so I left them unchanged. I haven't run any code.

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
