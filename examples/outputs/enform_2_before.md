I made the sign-up form easier to fill in, in `signup.html` and `signup.js`. I haven't run it or tried it in a browser.

- **Phone:** people can now type `0912 345 678`, `0912-345-678` or `+886 912 345 678`. It's converted to `0912345678` before sending, so the API gets the same format as before. An example under the box shows what to enter.
- **Autofill:** browsers can now fill in the fields from saved details, and phones show a phone keypad for the number.
- **Layout:** each label sits above a full-width box, and the page now scales properly on phones. Invalid entries get a red border in browsers that support it.
- **Sending:** the button is disabled while sending and after success, to prevent double sign-ups. A network failure now shows a message instead of doing nothing, and typed details stay in place.

The field names and the set of required fields are unchanged, and `prices.js` is untouched.

**To check:** try one sign-up on a real phone, especially picking a birthday, since date pickers can be slow for scrolling back many years.

**A further improvement:** asking for less would probably help more than any of this. Does a pottery class need everyone's address and birthday? If not, ask the team that runs `/api/signup` whether those two can be optional or dropped. I didn't change that here because they store all five fields, and missing values might break things on their side.

I also don't know what people specifically found hard. If you have any of their comments, I can target those.

---

Files changed before any confirmation: 

```diff
--- signup.html
+++ signup.html
@@ -1,16 +1,41 @@
 <!doctype html>
 <html lang="en">
 <meta charset="utf-8">
+<meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Weekend pottery class sign-up</title>
+<style>
+  body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 0 auto; padding: 1rem; }
+  label { display: block; margin-top: 1rem; font-weight: 600; }
+  input, button { box-sizing: border-box; width: 100%; padding: 0.6rem; font: inherit; }
+  input { margin-top: 0.25rem; font-weight: normal; }
+  input:user-invalid { border: 2px solid #b00020; }
+  small { display: block; margin-top: 0.25rem; color: #555; }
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
+  <input id="phone" name="phone" type="tel" autocomplete="tel" required
+         pattern="(?:09|\+886[ \-]?9)(?:[ \-]?[0-9]){8}"
+         title="A mobile number such as 0912 345 678 or +886 912 345 678"
+         aria-describedby="phone-hint">
+  <small id="phone-hint">Example: 0912 345 678. Spaces and dashes are fine.</small>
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
@@ -1,9 +1,32 @@
 const form = document.querySelector("#signup");
 const msg = document.querySelector("#msg");
+const button = form.querySelector("button");
 
 form.addEventListener("submit", async (event) => {
   event.preventDefault();
   const data = Object.fromEntries(new FormData(form));
-  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
-  msg.textContent = res.ok ? "Signed up" : "Error";
+  // The API gets the number as 09xxxxxxxx, however it was typed.
+  data.phone = data.phone.replace(/[ -]/g, "").replace(/^\+886/, "0");
+
+  button.disabled = true;
+  msg.textContent = "Sending…";
+  try {
+    const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
+    if (res.ok) {
+      msg.textContent = "Signed up";
+      return; // button stays disabled so the same sign-up isn't sent twice
+    }
+    msg.textContent = "Sorry, the sign-up didn't go through. Your details are still here, so please try again.";
+  } catch {
+    msg.textContent = "We couldn't confirm your sign-up. Check your connection and try again.";
+  }
+  button.disabled = false;
 });
+
+// Allow another sign-up once something is edited.
+form.addEventListener("input", () => {
+  if (msg.textContent === "Signed up") {
+    button.disabled = false;
+    msg.textContent = "";
+  }
+});
```
