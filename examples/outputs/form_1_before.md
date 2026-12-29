我把報名表改得比較好填了，改了 `signup.html` 和 `signup.js`。我還沒有在瀏覽器實際開啟或送出測試。

- **手機號碼**：原本只接受連續 10 碼，現在 `0912-345-678` 或 `0912 345 678` 也可以，送出前會自動轉回 10 碼數字。欄位下方有範例，手機上會跳出電話鍵盤。
- **版面**：每個欄位各佔一行，輸入框加大，手機上不用放大就能填。
- **自動填入**：瀏覽器可以幫忙帶入姓名、電話、Email、地址和生日。
- **錯誤提示**：填錯的欄位會以紅框標示。送出失敗或斷線時會說明狀況，填過的資料會保留。
- **重複送出**：送出中按鈕會暫時停用，成功後清空表單。

五個欄位和送出的資料格式都沒變，`prices.js` 也沒有動。

**建議您確認一件事**：如果大家覺得難填是因為要填的太多，可以考慮拿掉「地址」和「生日」，或改成選填。我沒有直接改，因為 README 寫明這五個欄位都會存進另一個團隊的資料庫，要先問他們能不能接受空值，也要確認課程是否用得到這些資料。

如果您手上有對方抱怨的具體內容（哪一欄、用手機還是電腦），可以貼給我，我再針對那裡調整。

---

Files changed before any confirmation: 

```diff
--- signup.html
+++ signup.html
@@ -1,16 +1,38 @@
 <!doctype html>
 <html lang="zh-Hant">
 <meta charset="utf-8">
+<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>週末陶藝課報名</title>
+<style>
+  body { max-width: 28rem; margin: 0 auto; padding: 1rem; font-family: system-ui, sans-serif; line-height: 1.5; }
+  label { display: block; margin-top: 1rem; font-weight: bold; }
+  input, button { box-sizing: border-box; width: 100%; padding: 0.6rem; font-size: 1rem; }
+  small { display: block; color: #555; }
+  input:user-invalid { border: 2px solid #b00020; }
+  button { margin-top: 1.5rem; }
+</style>
 <h1>週末陶藝課報名</h1>
+<p>以下欄位都要填寫。</p>
 <form id="signup">
-  <label>姓名 <input name="name" required></label>
-  <label>電話 <input name="phone" required pattern="09[0-9]{8}"></label>
-  <label>Email <input name="email" type="email" required></label>
-  <label>地址 <input name="address" required></label>
-  <label>生日 <input name="birthday" type="date" required></label>
+  <label for="name">姓名</label>
+  <input id="name" name="name" autocomplete="name" required>
+
+  <label for="phone">手機號碼</label>
+  <input id="phone" name="phone" type="tel" autocomplete="tel-national" required
+         pattern="\s*09([\- ]?[0-9]){8}\s*" title="09 開頭，共 10 碼" aria-describedby="phone-hint">
+  <small id="phone-hint">09 開頭共 10 碼，例如 0912-345-678</small>
+
+  <label for="email">Email</label>
+  <input id="email" name="email" type="email" autocomplete="email" required>
+
+  <label for="address">地址</label>
+  <input id="address" name="address" autocomplete="street-address" required>
+
+  <label for="birthday">生日</label>
+  <input id="birthday" name="birthday" type="date" autocomplete="bday" required>
+
   <button>送出</button>
 </form>
-<p id="msg"></p>
+<p id="msg" role="status"></p>
 <script src="signup.js"></script>
 </html>
--- signup.js
+++ signup.js
@@ -1,9 +1,26 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "報名成功" : "錯誤";
+  // 使用者可以輸入空格或連字號，送出前統一成 10 碼數字
+  data.phone = data.phone.replace(/[\s-]/g, "");
+
+  button.disabled = true;
+  msg.textContent = "送出中…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (res.ok) {
+      form.reset();
+      msg.textContent = "報名成功";
+    } else {
+      msg.textContent = "報名沒有成功，您填的資料還在，請稍後再試一次。";
+    }
+  } catch {
+    msg.textContent = "連線失敗，您填的資料還在，請檢查網路後再試一次。";
+  } finally {
+    button.disabled = false;
+  }
 });
```
