const form = document.querySelector("#signup");
const msg = document.querySelector("#msg");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify(data) });
  msg.textContent = res.ok ? "Signed up" : "Error";
});
