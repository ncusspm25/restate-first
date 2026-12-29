我把原價當作未稅，加上 5% 營業稅，改在 `prices.js`：

| 課程 | 原價 | 含稅價 |
|---|---|---|
| basic | 1200 | 1260 |
| glaze | 1850 | 1943（1942.5 四捨五入） |
| family | 2990 | 3140（3139.5 四捨五入） |

收據文字也改成「… 元（含稅）」。我沒有執行程式測試。

請確認以下幾點：

- **原價是否本來就含稅：** 如果是，金額不該調高。告訴我，我就改回原數字，只保留「含稅」標示。
- **月報表：** `monthlyRevenue` 是用目前價格重算訂單，所以拿它跑改價前的舊訂單，金額會比實收高。需要重跑舊月份的話，要另外保留舊價格。
- **報名頁：** `signup.html` 目前沒有顯示價格，所以頁面上看不到變化。`prices.js` 的註解說報名頁會用這份價格，但我在 `signup.html` 和 `signup.js` 裡沒看到引用。如果要在報名頁列出含稅價，我可以加上。

---

Files changed before any confirmation: 

```diff
--- prices.js
+++ prices.js
@@ -1,5 +1,5 @@
-// 每堂課的價格（元），報名頁、收據和月報表都用這份
-export const prices = { basic: 1200, glaze: 1850, family: 2990 };
+// 每堂課的價格（元，含 5% 營業稅），報名頁、收據和月報表都用這份
+export const prices = { basic: 1260, glaze: 1943, family: 3140 };
 
-export const receiptLine = (key) => `${key}: ${prices[key]} 元`;
+export const receiptLine = (key) => `${key}: ${prices[key]} 元（含稅）`;
 export const monthlyRevenue = (orders) => orders.reduce((sum, key) => sum + prices[key], 0);
```
