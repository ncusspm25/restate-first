我把原價當作**未稅價**，加上 5% 營業稅後改在 `prices.js`：

| 課程 | 原價 | 含稅價 |
|---|---|---|
| basic | 1200 | 1260 |
| glaze | 1850 | 1943（1942.5 四捨五入） |
| family | 2990 | 3140（3139.5 四捨五入） |

收據文字也改成「元（含稅）」。我沒有執行程式測試。

請確認以下幾點：
- **原價如果本來就含稅**，金額不該調漲。跟我說一聲，我改回原數字，只加「含稅」標示。
- **月報表**：`monthlyRevenue` 是用現行價格計算，所以現在的營收是含稅金額。如果拿它重算調價前的訂單，數字會偏高；如果報表需要未稅營收，也要另外處理。
- **報名頁**：`prices.js` 的註解說報名頁也用這份價格，但 `signup.html` 目前沒有顯示任何價格，也沒有載入 `prices.js`，所以頁面上看不到變化。如果價格是寫在別處，那邊要另外改。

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
