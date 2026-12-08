const order = JSON.parse(localStorage.getItem("latestCurryOrder") || "null");
const root = document.querySelector(".receipt");
if (!order) {
  root.innerHTML =
    '<h1>No recent order</h1><p class="note">Build your order from the menu first.</p><a class="primary" href="/menu.html">Go to menu</a>';
} else {
  document.querySelector("[data-name]").textContent = order.firstName;
  document.querySelector("[data-id]").textContent = order.id;
  document.querySelector("[data-items]").innerHTML = order.items
    .map(
      (i) =>
        `<div class="receipt-item"><span>${i.qty} × ${i.name}</span><span>₱${(i.qty * i.price).toFixed(2)}</span></div>`,
    )
    .join("");
  document.querySelector("[data-total]").textContent = "₱" + order.total.toFixed(2);
  document.querySelector("[data-service]").textContent = order.service;
}
