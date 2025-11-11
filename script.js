// --- LOGIN PAGE ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "user@gmail.com" && password === "12345") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      window.location.href = "index.html";
    } else {
      document.getElementById("errorMsg").innerText = "Invalid credentials!";
    }
  });
}

// --- PRODUCT PAGE ---
if (window.location.pathname.endsWith("index.html")) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const logoutBtn = document.getElementById("logoutBtn");
  const welcomeMessage = document.getElementById("welcomeMessage");
  const productList = document.getElementById("productList");

  if (isLoggedIn !== "true") {
    window.location.href = "login.html";
  }

  logoutBtn.style.display = "inline-block";
  welcomeMessage.innerHTML = `<h3>Welcome, ${localStorage.getItem("userEmail")} 👋</h3>`;

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("cart");
    window.location.href = "login.html";
  });

  const products = [
    { id: 1, name: "Smart Watch", price: 2499, img: "images/product1.jpg" },
    { id: 2, name: "Bluetooth Speaker", price: 1299, img: "images/product2.jpg" },
    { id: 3, name: "Wireless Headphones", price: 1999, img: "images/product3.jpg" },
  ];

  // Display products
  products.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h2>${p.name}</h2>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// --- CART LOGIC ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id, name, price) {
  const item = { id, name, price };
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

function updateCartCount() {
  const countEl = document.getElementById("cartCount");
  if (countEl) countEl.textContent = cart.length;
}
updateCartCount();

const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    const list = document.getElementById("cartItems");
    list.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });
    document.getElementById("totalPrice").textContent = total;
    cartModal.style.display = "block";
  });
}

const closeCart = document.getElementById("closeCart");
if (closeCart) closeCart.addEventListener("click", () => cartModal.style.display = "none");

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    window.location.href = "checkout.html";
  });
}

// --- CHECKOUT PAGE ---
if (window.location.pathname.endsWith("checkout.html")) {
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const items = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;
  items.forEach((item) => {
    total += item.price;
    checkoutItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
  });
  checkoutTotal.textContent = total;

  document.getElementById("confirmOrder").addEventListener("click", () => {
    alert("🎉 Order Confirmed! Thank you for shopping.");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });
}
