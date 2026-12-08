const email = sessionStorage.getItem("curryStaffEmail");
if (!email) location.replace("/staff-login.html");
const seed = [
  {
    id: "ORD-000001",
    firstName: "Juan",
    lastName: "dela Cruz",
    phone: "09171234567",
    email: "juan@example.com",
    service: "Takeout",
    date: "8 Dec 2026",
    time: "11:42 AM",
    status: "Pending",
    items: [
      { name: "Japanese Curry", qty: 1, price: 149 },
      { name: "Laksa Curry", qty: 1, price: 149 },
    ],
    total: 298,
  },
  {
    id: "ORD-000002",
    firstName: "Maria",
    lastName: "Santos",
    phone: "09181234567",
    email: "maria@example.com",
    service: "Dine-in",
    date: "8 Dec 2026",
    time: "11:38 AM",
    status: "Preparing",
    items: [{ name: "Seasonal Curry", qty: 2, price: 149 }],
    total: 298,
  },
];
let orders = JSON.parse(localStorage.getItem("curryOrders") || "null") || seed,
  filter = "All",
  selected = null,
  deleting = null;
document.querySelector(".staff-user").textContent = email;
const body = document.querySelector("tbody");
function persist() {
  localStorage.setItem("curryOrders", JSON.stringify(orders));
}
function render() {
  document.querySelector("[data-total-orders]").textContent = orders.length;
  ["Pending", "Preparing", "Completed", "Cancelled"].forEach(
    (s) =>
      (document.querySelector(`[data-count="${s}"]`).textContent = orders.filter(
        (o) => o.status === s,
      ).length),
  );
  const visible = filter === "All" ? orders : orders.filter((o) => o.status === filter);
  body.innerHTML = visible
    .map(
      (o) =>
        `<tr><td><strong>${o.id}</strong><br>${o.firstName} ${o.lastName}</td><td>${o.phone}</td><td>${o.service}</td><td>${o.items.map((i) => i.qty + "× " + i.name).join("<br>")}</td><td>₱${o.total.toFixed(2)}</td><td>${o.date}<br>${o.time}</td><td><select class="status ${o.status}" data-status="${o.id}">${["Pending", "Preparing", "Completed", "Cancelled"].map((s) => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}</select></td><td><div class="actions"><button data-view="${o.id}" aria-label="View">View</button><button data-delete="${o.id}" aria-label="Delete">Del</button></div></td></tr>`,
    )
    .join("");
  document.querySelectorAll("[data-status]").forEach(
    (x) =>
      (x.onchange = () => {
        orders.find((o) => o.id === x.dataset.status).status = x.value;
        persist();
        render();
      }),
  );
  document
    .querySelectorAll("[data-view]")
    .forEach((x) => (x.onclick = () => openView(x.dataset.view)));
  document
    .querySelectorAll("[data-delete]")
    .forEach((x) => (x.onclick = () => openDelete(x.dataset.delete)));
}
document.querySelectorAll("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.dataset.filter;
      document
        .querySelectorAll("[data-filter]")
        .forEach((x) => x.classList.toggle("active", x === b));
      render();
    }),
);
function openView(id) {
  selected = orders.find((o) => o.id === id);
  const m = document.querySelector("#view-modal");
  m.querySelector("h2").textContent = "Order " + selected.id;
  m.querySelector(".customer").innerHTML =
    `<p>First name: ${selected.firstName}</p><p>Last name: ${selected.lastName}</p><p>Contact number: ${selected.phone}</p><p>Email: ${selected.email}</p><p>Service type: ${selected.service}</p><p>Date / Time: ${selected.date} · ${selected.time}</p>`;
  m.querySelector(".item-box").innerHTML =
    "<h3>Items ordered</h3>" +
    selected.items
      .map(
        (i) =>
          `<div>${i.name}<br>${i.qty} × ₱${i.price.toFixed(2)} = ₱${(i.qty * i.price).toFixed(2)}</div>`,
      )
      .join("");
  m.querySelector(".modal-total").textContent = "Order total: ₱" + selected.total.toFixed(2);
  m.querySelector("select").value = selected.status;
  m.classList.remove("hidden");
}
function openDelete(id) {
  deleting = id;
  document.querySelectorAll("[data-delete-id]").forEach((x) => (x.textContent = id));
  document.querySelector("#delete-modal").classList.remove("hidden");
}
document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => b.closest(".modal-bg").classList.add("hidden")));
document.querySelector("[data-save]").onclick = () => {
  selected.status = document.querySelector("#view-status").value;
  persist();
  render();
  document.querySelector("#view-modal").classList.add("hidden");
};
document.querySelector("[data-confirm-delete]").onclick = () => {
  orders = orders.filter((o) => o.id !== deleting);
  persist();
  render();
  document.querySelector("#delete-modal").classList.add("hidden");
};
document.querySelector("[data-signout]").onclick = () => {
  sessionStorage.removeItem("curryStaffEmail");
  location.href = "/";
};
render();
