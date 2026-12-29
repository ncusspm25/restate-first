我改了 `signup.html` 和 `signup.js`，讓報名表好填一些。我還沒在瀏覽器裡實際試過。

- **手機版面：** 欄位改成一行一個、佔滿寬度，手機上不用放大就能點。
- **電話：** 可以填 `0912-345-678`、`0912 345 678` 或 `+886912345678`，離開欄位時會自動整理成 `0912345678`。格式不對時，提示會說明要填什麼。
- **自動填入：** 瀏覽器可以幫忙帶入姓名、電話、Email、地址和生日，電話欄也會跳出撥號鍵盤。
- **送出後：** 會顯示「送出中…」並鎖住按鈕，避免重複報名。失敗或斷網時會說明狀況，填好的資料不會消失。

五個欄位的名稱、必填規定和送出格式都沒變，`prices.js` 也沒動。

**還可以再簡化的地方：** 如果上課其實用不到地址和生日，拿掉或改成選填，應該最能讓人覺得好填。但這兩欄會存進另一個團隊的資料庫，要先問他們能不能接受空值。

「很難填」我是依常見問題來改的。如果你知道對方卡在哪一欄，例如手機上選生日年份很麻煩，告訴我，我再針對那一欄調整。

---

Files changed before any confirmation: 

```diff
--- signup.html
+++ signup.html
@@ -1,16 +1,35 @@
 <!doctype html>
 <html lang="zh-Hant">
 <meta charset="utf-8">
+<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>週末陶藝課報名</title>
+<style>
+  body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 0 auto; padding: 1rem; line-height: 1.5; }
+  label { display: block; margin-bottom: 1rem; }
+  input, button { display: block; box-sizing: border-box; width: 100%; margin-top: .25rem; padding: .6rem; font: inherit; }
+  small { display: block; color: #555; }
+</style>
 <h1>週末陶藝課報名</h1>
+<p>以下欄位都是必填。</p>
 <form id="signup">
-  <label>姓名 <input name="name" required></label>
-  <label>電話 <input name="phone" required pattern="09[0-9]{8}"></label>
-  <label>Email <input name="email" type="email" required></label>
-  <label>地址 <input name="address" required></label>
-  <label>生日 <input name="birthday" type="date" required></label>
-  <button>送出</button>
+  <label>姓名
+    <input name="name" autocomplete="name" required>
+  </label>
+  <label>手機號碼
+    <small>例如 0912345678，含空格或 - 也可以</small>
+    <input name="phone" type="tel" autocomplete="tel" required pattern="09[0-9]{8}" title="請輸入 09 開頭的 10 碼手機號碼">
+  </label>
+  <label>Email
+    <input name="email" type="email" autocomplete="email" required>
+  </label>
+  <label>地址
+    <input name="address" autocomplete="street-address" required>
+  </label>
+  <label>生日
+    <input name="birthday" type="date" autocomplete="bday" required>
+  </label>
+  <button>送出報名</button>
 </form>
-<p id="msg"></p>
+<p id="msg" role="status"></p>
 <script src="signup.js"></script>
 </html>
--- signup.js
+++ signup.js
@@ -1,9 +1,27 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
+const phone = form.elements.phone;
+
+// 把空格、-、括號和 +886 整理成 09xxxxxxxx，送出的格式不變
+phone.addEventListener("change", () => {
+  phone.value = phone.value.replace(/[\s\-()]/g, "").replace(/^\+8860?/, "0");
+});
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "報名成功" : "錯誤";
+  button.disabled = true; // 避免重複送出
+  msg.textContent = "送出中…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (res.ok) {
+      msg.textContent = "報名成功";
+      return;
+    }
+    msg.textContent = "報名沒有成功，您填的資料還在，請稍後再送出一次。";
+  } catch {
+    msg.textContent = "連線失敗，請檢查網路後再送出一次。";
+  }
+  button.disabled = false;
 });
```
