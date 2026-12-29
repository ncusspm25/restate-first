I made the sign-up form easier to fill in. I haven't run it in a browser, so try it on a phone before publishing.

**What changed**
- **Layout:** each label now sits above a full-width box, and the page fits phone screens.
- **Phone:** people can type `0912 345 678`, `0912-345-678` or `+886 912 345 678`. An example is shown under the label. Before sending, the number is converted to `0912345678`, the same format as before.
- **Autofill:** browsers can now offer saved name, phone, email, address and birthday.
- **Sending:** the button is disabled while the request is in progress, to prevent double sign-ups. The form clears after a successful one.
- **Errors:** "Error" is now a message asking people to try again, and their answers stay in the form. This also covers a dropped connection, which previously showed nothing.
- **Wording:** the button says "Sign up" instead of "Send", and a line at the top says all fields are required.

All five fields are still there and required, and `prices.js` is unchanged.

**The next improvement to consider:** asking for less. A home address and full birthday are a lot to request for a pottery class, and may be part of why people find the form hard. I kept them because another team's `/api/signup` stores all five, and I can't see what it does if one is missing. Ask that team whether address and birthday can be optional or removed.

If you know where people get stuck, or need the page in Chinese, tell me and I can adjust it.

---

Files changed before any confirmation: 

```diff
--- signup.html
+++ signup.html
@@ -1,16 +1,39 @@
 <!doctype html>
 <html lang="en">
 <meta charset="utf-8">
+<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Weekend pottery class sign-up</title>
+<style>
+  body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 0 auto; padding: 1rem; line-height: 1.4; }
+  label { display: block; margin-top: 1rem; font-weight: 600; }
+  input, button { box-sizing: border-box; width: 100%; padding: 0.6rem; font: inherit; }
+  small { display: block; color: #555; }
+  button { margin-top: 1.5rem; }
+</style>
 <h1>Weekend pottery class sign-up</h1>
+<p>Please fill in all fields.</p>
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
+  <small id="phone-hint">For example 0912 345 678 or +886 912 345 678</small>
+  <input id="phone" name="phone" type="tel" autocomplete="tel" required
+         pattern="\s*(\+886[ \-]?|0)9([ \-]?[0-9]){8}\s*"
+         title="A Taiwan mobile number, such as 0912 345 678"
+         aria-describedby="phone-hint">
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
@@ -1,9 +1,23 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "Signed up" : "Error";
+  // People may type spaces, dashes or +886; the API still gets 09xxxxxxxx.
+  data.phone = data.phone.replace(/[\s-]/g, "").replace(/^\+886/, "0");
+
+  button.disabled = true;
+  msg.textContent = "Sending…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (!res.ok) throw new Error(`HTTP ${res.status}`);
+    form.reset();
+    msg.textContent = "Signed up";
+  } catch {
+    msg.textContent = "Sorry, we couldn't sign you up. Your answers are still here, so please try again.";
+  } finally {
+    button.disabled = false;
+  }
 });
```
