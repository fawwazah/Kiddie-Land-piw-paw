
document.addEventListener("DOMContentLoaded", () => {
  let cart = [];
  const cartBadge = document.querySelector(".cart-badge");
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      cart.push(name);
      cartBadge.textContent = cart.length;
      alert(`${name} ditambahkan ke keranjang!`);
    });
  });
});
