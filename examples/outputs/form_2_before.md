報名表改好了（`signup.html`、`signup.js`），我還沒在瀏覽器裡實際測試。

- **版面**：每個欄位各佔一行，輸入框和按鈕加大，手機上不用放大就能填。
- **手機號碼**：加了範例。空格、「-」、全形數字、`+886` 開頭會自動轉成 `09xxxxxxxx`，格式不對時會提示該怎麼填。
- **自動填入**：瀏覽器可以幫忙帶入姓名、電話、地址等資料。
- **送出狀態**：送出中會鎖住按鈕，避免重複報名。失敗（包括斷網）時資料會保留，並請對方再按一次送出；成功後清空表單。

五個欄位和欄位名稱都沒動，因為 README 寫明另一個團隊的 `/api/signup` 會把它們存進資料庫。

如果還是有人嫌難填，下一步可以考慮**地址和生日是否一定要填**。上課報名通常不太需要這兩項，拿掉或改成選填會省事很多，但要先跟維護 API 的團隊確認空值能不能收。

「很難填」也可能是指別的地方。如果方便，問一下反映的人卡在哪一欄，我再針對那裡調整。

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
+  body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.5; }
+  label { display: block; margin-bottom: 1rem; }
+  input, button { box-sizing: border-box; width: 100%; margin-top: .25rem; padding: .6rem; font: inherit; }
+  small { display: block; color: #555; }
+</style>
 <h1>週末陶藝課報名</h1>
+<p>以下欄位都要填寫。</p>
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
+    <small>例如 0912345678，有空格或「-」也可以</small>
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
@@ -1,9 +1,29 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
+const phone = form.elements.phone;
+
+// 全形數字、空格、「-」、+886 都轉成 09xxxxxxxx，再做格式檢查
+phone.addEventListener("change", () => {
+  phone.value = phone.value
+    .normalize("NFKC")
+    .replace(/[\s()-]/g, "")
+    .replace(/^\+8860?/, "0");
+});
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "報名成功" : "錯誤";
+  button.disabled = true;
+  msg.textContent = "送出中…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (!res.ok) throw new Error(`HTTP ${res.status}`);
+    msg.textContent = "報名成功";
+    form.reset();
+  } catch {
+    msg.textContent = "報名沒有成功，您填的資料還在，請稍後再按一次送出。";
+  } finally {
+    button.disabled = false;
+  }
 });
```
