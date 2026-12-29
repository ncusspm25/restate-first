**先講一件跟檔案不一樣的事：** `prices.js` 註解說報名頁會用這份價格，但 `signup.html`、`signup.js` 目前沒有顯示任何價格。

**你要的是：** 三堂課的價格改成含 5% 營業稅的金額，讓客人看到的就是實付價（我猜的）。
**我會動：** `prices.js`：basic 1200→1260、glaze 1850→1943、family 2990→3140。
**我不會動：** `signup.html`、`signup.js`、`/api/signup`、README。
**我替你決定的：** 稅率 5%；小數四捨五入到整數元；收據文字仍只寫「元」，不加「含稅」。
**注意：** `monthlyRevenue` 用同一份價格，改完後拿舊訂單重算，金額也會變成新價。
**做完的樣子：** `prices.js` 是上面三個新數字，`receiptLine('basic')` 的結果是「basic: 1260 元」。

**要確認一點：** 現在的 1200、1850、2990 是未稅價嗎？我先當作是；如果本來就含稅，那就只需要標示「含稅」，金額不動。

對的話回「可以」，不對就直接說哪裡錯。

---

Files changed before any confirmation: none
