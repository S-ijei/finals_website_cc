const products = [
  { id: 1, name: "Japanese Curry", price: 149, image: "/assets/japanese-card.jpg" },
  { id: 2, name: "Laksa Curry", price: 149, image: "/assets/laksa-curry.jpg" },
  { id: 3, name: "Seasonal Curry", price: 149, image: "/assets/seasonal-curry.jpg" },
];
let cart = JSON.parse(localStorage.getItem("curryCart") || '{"1":1,"2":1}'),
  service = "Takeout";
const grid = document.querySelector(".menu-grid"),
  items = document.querySelector(".order-items"),
  total = document.querySelector("[data-total]");
function render() {
  grid.innerHTML = products
    .map(
      (p) =>
        `<article class="dish card"><img src="${p.image}" alt="${p.name}"><div class="dish-body"><span class="tag">ITEM-000${p.id}</span><h3>${p.name}</h3><strong>₱${p.price.toFixed(2)}</strong><div class="actions"><div class="stepper"><button data-change="${p.id},-1">−</button><span>${cart[p.id] || 0}</span><button data-change="${p.id},1">+</button></div><button class="primary" data-change="${p.id},1">Add</button></div></div></article>`,
    )
    .join("");
  const selected = products.filter((p) => cart[p.id] > 0);
  items.innerHTML = selected.length
    ? selected
        .map(
          (p) =>
            `<div class="order-item"><span>${cart[p.id]} × ${p.name}</span><strong>₱${(cart[p.id] * p.price).toFixed(2)}</strong></div>`,
        )
        .join("")
    : "Your bowl is waiting.";
  total.textContent = "₱" + selected.reduce((s, p) => s + cart[p.id] * p.price, 0).toFixed(2);
  document.querySelector("[data-cart]").textContent = Object.values(cart).reduce(
    (a, b) => a + b,
    0,
  );
  localStorage.setItem("curryCart", JSON.stringify(cart));
  document.querySelectorAll("[data-change]").forEach(
    (b) =>
      (b.onclick = () => {
        const [id, n] = b.dataset.change.split(",");
        cart[id] = Math.max(0, (cart[id] || 0) + Number(n));
        render();
      }),
  );
}
document.querySelectorAll("[data-service]").forEach(
  (b) =>
    (b.onclick = () => {
      service = b.dataset.service;
      document
        .querySelectorAll("[data-service]")
        .forEach((x) => x.classList.toggle("active", x === b));
    }),
);
document.querySelector("#checkout").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target),
    selected = products.filter((p) => cart[p.id] > 0);
  if (!selected.length) return;
  const order = {
    id: "ORD-" + String(Date.now()).slice(-6),
    firstName: data.get("firstName"),
    lastName: data.get("lastName"),
    phone: data.get("phone"),
    email: data.get("email") || "Not provided",
    service,
    date: new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    status: "Pending",
    items: selected.map((p) => ({ name: p.name, qty: cart[p.id], price: p.price })),
    total: selected.reduce((s, p) => s + cart[p.id] * p.price, 0),
  };
  localStorage.setItem("latestCurryOrder", JSON.stringify(order));
  const orders = JSON.parse(localStorage.getItem("curryOrders") || "[]");
  orders.unshift(order);
  localStorage.setItem("curryOrders", JSON.stringify(orders));
  location.href = "/order-confirmation.html";
};
document.querySelector(".search input").oninput = (e) => {
  document
    .querySelectorAll(".dish")
    .forEach((card, i) =>
      card.classList.toggle(
        "hidden",
        !products[i].name.toLowerCase().includes(e.target.value.toLowerCase()),
      ),
    );
};
render();
