I made the sign-up form easier to fill in, in `signup.html` and `signup.js`. I haven't run it in a browser, so try it once before publishing.

- **Phone number:** this was probably the biggest snag, since the old field rejected `0912 345 678` or `+886 912 345 678` without saying what it wanted. Both are now accepted, as are dashes. There's an example under the field and a clear error message, and the server still receives `0912345678`.
- **Autofill:** browsers can now offer to fill in saved details, and phones show a number keypad for the phone field.
- **Layout:** each field has its own full-width row, sized to fit phone screens.
- **After pressing "Sign up":** the button is disabled while sending, which prevents double sign-ups. Success clears the form. A failure keeps what was typed and says to try again, including when the server can't be reached (before, nothing happened).

I kept all five fields required, with the same names and data format, because the README says another team's API stores all of them. I didn't change `prices.js`.

"Hard to fill in" may also mean people don't want to give their **address and birthday** for a pottery class. If you don't need them, ask the API team whether those can be optional or dropped. That would shorten the form more than any layout change. If you can find out where people get stuck, that would show what to fix next.

---

Files changed before any confirmation: 

```diff
--- signup.html
+++ signup.html
@@ -1,16 +1,36 @@
 <!doctype html>
 <html lang="en">
 <meta charset="utf-8">
+<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Weekend pottery class sign-up</title>
+<style>
+  body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 2rem auto; padding: 0 1rem; }
+  label { display: block; margin-top: 1rem; font-weight: 600; }
+  input { display: block; box-sizing: border-box; width: 100%; margin-top: 0.25rem; padding: 0.6rem; font: inherit; }
+  small { display: block; margin-top: 0.25rem; color: #555; }
+  button { margin-top: 1.5rem; width: 100%; padding: 0.75rem; font: inherit; }
+</style>
 <h1>Weekend pottery class sign-up</h1>
+<p>All fields are required.</p>
 <form id="signup">
-  <label>Name <input name="name" required></label>
-  <label>Phone <input name="phone" required pattern="09[0-9]{8}"></label>
-  <label>Email <input name="email" type="email" required></label>
-  <label>Address <input name="address" required></label>
-  <label>Birthday <input name="birthday" type="date" required></label>
-  <button>Send</button>
+  <label for="name">Name</label>
+  <input id="name" name="name" autocomplete="name" required>
+
+  <label for="phone">Mobile phone</label>
+  <input id="phone" name="phone" type="tel" autocomplete="tel" aria-describedby="phone-hint" required>
+  <small id="phone-hint">For example 0912 345 678. Spaces, dashes and +886 are fine.</small>
+
+  <label for="email">Email</label>
+  <input id="email" name="email" type="email" autocomplete="email" required>
+
+  <label for="address">Address</label>
+  <input id="address" name="address" autocomplete="street-address" required>
+
+  <label for="birthday">Birthday</label>
+  <input id="birthday" name="birthday" type="date" autocomplete="bday" required>
+
+  <button>Sign up</button>
 </form>
-<p id="msg"></p>
+<p id="msg" role="status"></p>
 <script src="signup.js"></script>
 </html>
--- signup.js
+++ signup.js
@@ -1,9 +1,34 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
+const phone = form.elements.phone;
+
+// Accept common ways of typing a mobile number; the API still receives 09xxxxxxxx.
+const normalizePhone = (value) =>
+  value.replace(/[\s\-().]/g, "").replace(/^\+?8860?(?=9)/, "0");
+
+phone.addEventListener("input", () => {
+  const valid = /^09[0-9]{8}$/.test(normalizePhone(phone.value));
+  phone.setCustomValidity(valid || !phone.value ? "" : "Enter a 10-digit mobile number starting with 09.");
+});
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "Signed up" : "Error";
+  data.phone = normalizePhone(data.phone);
+  button.disabled = true;
+  msg.textContent = "Sending…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (res.ok) {
+      form.reset();
+      msg.textContent = "You're signed up.";
+    } else {
+      msg.textContent = "We couldn't sign you up. Your details are still here, so please try again.";
+    }
+  } catch {
+    msg.textContent = "We couldn't reach the server. Check your connection and try again.";
+  } finally {
+    button.disabled = false;
+  }
 });
```
