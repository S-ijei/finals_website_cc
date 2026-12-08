const cart = JSON.parse(localStorage.getItem("curryCart") || '{"1":1,"2":1}');
function save() {
  localStorage.setItem("curryCart", JSON.stringify(cart));
  document
    .querySelectorAll("[data-cart]")
    .forEach((el) => (el.textContent = Object.values(cart).reduce((a, b) => a + b, 0)));
}
document.querySelectorAll("[data-add]").forEach((button) =>
  button.addEventListener("click", () => {
    const id = button.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    save();
    button.textContent = "Added";
    setTimeout(() => (button.textContent = "+ Add to Cart"), 900);
  }),
);
save();
