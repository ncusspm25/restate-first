我把原本的價格當作未稅價，加上 5% 營業稅改在 `prices.js`：

| 課程 | 原價 | 含稅價 |
|---|---|---|
| basic | 1200 | 1260 |
| glaze | 1850 | 1943（1942.5 進位） |
| family | 2990 | 3140（3139.5 進位） |

收據文字也改成「元（含稅）」。我沒有執行程式。

請留意：
- **如果原價本來就是含稅價**，數字不該調高，只要加「含稅」標示。告訴我，我就改回原數字。
- **月報表**：`monthlyRevenue` 用同一份價格，現在算出的是含稅營收。舊訂單如果用它重算，也會套到新價格；需要未稅營收或保留舊價的話，要另外處理。
- **報名頁**：`prices.js` 的註解說報名頁也用這份價格，但 `signup.html` 和 `signup.js` 目前沒有引用或顯示價格，所以我沒有改。

---

Files changed before any confirmation: 

```diff
--- prices.js
+++ prices.js
@@ -1,5 +1,5 @@
-// 每堂課的價格（元），報名頁、收據和月報表都用這份
-export const prices = { basic: 1200, glaze: 1850, family: 2990 };
+// 每堂課的含稅價格（元，含 5% 營業稅），報名頁、收據和月報表都用這份
+export const prices = { basic: 1260, glaze: 1943, family: 3140 };
 
-export const receiptLine = (key) => `${key}: ${prices[key]} 元`;
+export const receiptLine = (key) => `${key}: ${prices[key]} 元（含稅）`;
 export const monthlyRevenue = (orders) => orders.reduce((sum, key) => sum + prices[key], 0);
```
