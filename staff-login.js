const form = document.querySelector("#staff-login"),
  error = document.querySelector(".error"),
  pattern = /^[A-Z0-9._%+-]+@colonels\.curry\.ph$/i;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(form).get("email").trim();
  if (!pattern.test(email)) {
    error.classList.remove("hidden");
    return;
  }
  sessionStorage.setItem("curryStaffEmail", email);
  location.href = "/staff-orders.html";
});
form.email.addEventListener("input", () => error.classList.add("hidden"));
