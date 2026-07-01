// =========================================================
// DATA
// =========================================================
const dishes = [
  { id: 1,  name: "Masala Dosa",        price: 90,  category: "breakfast", emoji: "🥞", desc: "Crisp rice crepe, spiced potato filling, coconut chutney." },
  { id: 2,  name: "Aloo Paratha",       price: 80,  category: "breakfast", emoji: "🫓", desc: "Stuffed flatbread with pickled mango and curd on the side." },
  { id: 3,  name: "Idli Sambar",        price: 70,  category: "breakfast", emoji: "🍚", desc: "Steamed rice cakes in a tangy lentil broth." },
  { id: 4,  name: "Dal Tadka Thali",    price: 150, category: "lunch",     emoji: "🍛", desc: "Tempered yellow lentils, jeera rice, roti, and pickle." },
  { id: 5,  name: "Rajma Chawal",       price: 130, category: "lunch",     emoji: "🍚", desc: "Kidney bean curry simmered slow, served over rice." },
  { id: 6,  name: "Chole Bhature",      price: 140, category: "lunch",     emoji: "🍲", desc: "Spiced chickpeas with a pillow-soft fried bread." },
  { id: 7,  name: "Paneer Butter Masala", price: 180, category: "dinner", emoji: "🧈", desc: "Cottage cheese in a silky tomato-cashew gravy." },
  { id: 8,  name: "Butter Chicken",     price: 220, category: "dinner",    emoji: "🍗", desc: "Slow-roasted chicken in a smoky, buttery curry." },
  { id: 9,  name: "Veg Pulao",          price: 120, category: "dinner",    emoji: "🍚", desc: "Fragrant basmati rice with garden vegetables and whole spices." },
  { id: 10, name: "Samosa Chaat",       price: 60,  category: "snacks",    emoji: "🥟", desc: "Crushed samosas layered with yogurt, chutneys, and sev." },
  { id: 11, name: "Pani Puri",          price: 70,  category: "snacks",    emoji: "🫧", desc: "Crisp puris, spiced water, tamarind — six to a plate." },
  { id: 12, name: "Masala Chai",        price: 30,  category: "snacks",    emoji: "☕", desc: "Strong, milky, and spiced — the way it should be." },
];

let activeCategory = "all";
let cart = []; // { id, qty }

// =========================================================
// MENU RENDERING
// =========================================================
const dishGrid = document.getElementById("dishGrid");

function renderMenu() {
  const list = activeCategory === "all"
    ? dishes
    : dishes.filter(d => d.category === activeCategory);

  dishGrid.innerHTML = list.map(d => `
    <article class="dish-card">
      <div class="dish-emoji">${d.emoji}</div>
      <h3>${d.name}</h3>
      <p class="dish-desc">${d.desc}</p>
      <div class="dish-footer">
        <span class="dish-price">₹${d.price}</span>
        <button class="add-btn" data-id="${d.id}" aria-label="Add ${d.name} to cart">+</button>
      </div>
    </article>
  `).join("");
}

// tier filter buttons
document.getElementById("tierStack").addEventListener("click", (e) => {
  const btn = e.target.closest(".tier-btn");
  if (!btn) return;
  document.querySelectorAll(".tier-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  activeCategory = btn.dataset.category;
  renderMenu();
});

// add-to-cart clicks (event delegation, since cards are re-rendered)
dishGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

// =========================================================
// CART (dynamic add / remove — DOM manipulation)
// =========================================================
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  renderCart();
  const dish = dishes.find(d => d.id === id);
  showToast(`${dish.name} added to your dabba`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "";
    cartItemsEl.appendChild(cartEmptyEl);
    cartEmptyEl.style.display = "block";
  } else {
    cartEmptyEl.style.display = "none";
    cartItemsEl.innerHTML = cart.map(c => {
      const d = dishes.find(x => x.id === c.id);
      return `
        <div class="cart-item">
          <span class="cart-item-emoji">${d.emoji}</span>
          <div class="cart-item-info">
            <h4>${d.name}</h4>
            <span>₹${d.price} × ${c.qty}</span>
          </div>
          <button class="cart-item-remove" data-id="${c.id}" aria-label="Remove ${d.name}">&times;</button>
        </div>
      `;
    }).join("");
  }

  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  const totalPrice = cart.reduce((sum, c) => {
    const d = dishes.find(x => x.id === c.id);
    return sum + d.price * c.qty;
  }, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = `₹${totalPrice}`;
}

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".cart-item-remove");
  if (!btn) return;
  removeFromCart(Number(btn.dataset.id));
});

// cart panel open/close
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add a dish before checking out");
    return;
  }
  showToast("Order placed — your dabba is on its way!");
  cart = [];
  renderCart();
  closeCart();
});

// =========================================================
// TOAST
// =========================================================
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// =========================================================
// MOBILE NAV
// =========================================================
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

// =========================================================
// CONTACT FORM VALIDATION
// =========================================================
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("nameError"),
    validate: (v) => v.trim().length >= 2,
    message: "Please enter your full name.",
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: "Please enter a valid email address.",
  },
  phone: {
    input: document.getElementById("phone"),
    error: document.getElementById("phoneError"),
    validate: (v) => /^[0-9\s]{10,15}$/.test(v.trim()),
    message: "Please enter a valid phone number (10+ digits).",
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("messageError"),
    validate: (v) => v.trim().length >= 10,
    message: "Message should be at least 10 characters.",
  },
};

function validateField(key) {
  const f = fields[key];
  const valid = f.validate(f.input.value);
  f.input.closest(".form-row").classList.toggle("invalid", !valid);
  f.error.textContent = valid ? "" : f.message;
  return valid;
}

Object.keys(fields).forEach(key => {
  fields[key].input.addEventListener("blur", () => validateField(key));
  fields[key].input.addEventListener("input", () => {
    if (fields[key].input.closest(".form-row").classList.contains("invalid")) {
      validateField(key);
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.classList.remove("show");

  let allValid = true;
  Object.keys(fields).forEach(key => {
    if (!validateField(key)) allValid = false;
  });

  if (allValid) {
    successMsg.classList.add("show");
    form.reset();
    Object.keys(fields).forEach(key => {
      fields[key].input.closest(".form-row").classList.remove("invalid");
    });
    setTimeout(() => successMsg.classList.remove("show"), 4000);
  }
});

// =========================================================
// INIT
// =========================================================
renderMenu();
renderCart();
