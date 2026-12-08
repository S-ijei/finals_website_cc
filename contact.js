document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const notice = document.querySelector(".notice");
  notice.textContent = "Thanks for reaching out. We’ll be in touch soon.";
  event.target.reset();
});
