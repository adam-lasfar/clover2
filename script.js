
/* =========================================
   ANIME CLOVER - STORE JAVASCRIPT
   HTML + CSS + VANILLA JAVASCRIPT
========================================= */

const WHATSAPP_NUMBER = "212771975925";

const products = [
    {id:1, name:"goku ultra hoodie", price:249, category:"anime", tag:"BEST SELLER", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_llQ8P90skTPJdH9ustfGlenanLSb7kJbqtDAtreq3A&s=10"},
    {id:2, name:"gojo hoodie", price:269, category:"anime", tag:"NEW DROP", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmCRIZEtLwyXPzEtbbFs08Pgg7RI1akOYOgFqJ21j0iw&s=10"},
    {id:3, name:"sokuna Hoodie", price:259, category:"anime", tag:"LIMITED", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJGXG-txgGXjyLsrsJe85Qs4Z6A7ElnvLc3GgwV2Q7-g&s"},
    {id:4, name:"escanor hoodie", price:279, category:"anime", tag:"HOT", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJmxcNzvx9dkhXEkDkbMfO0j4hb3qjCM9EBH4tioJ_MQ&s=10"},
    {id:5, name:"Asta Hoodie", price:249, category:"anime", tag:"POPULAR", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4zskFAJEMlk2xD7QZxwPcIKAOa7qhq-eT6KHLSHQ_hA&s=10"},
    {id:6, name:"yami Hoodie", price:229, category:"anime", tag:"NEW", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3OS4XzGzNtS9iQVYUoP-r3C4I1b-DGA6yRyFx4UrLTA&s=10"},
    {id:7, name:"nezuko Hoodie", price:289, category:"anime", tag:"LIMITED", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo8L_ojXpewICZOPkus07TDWZO2tGJws5ZzidfBaDkug&s=10"},
    {id:8, name:"tanjiro Hoodie", price:269, category:"anime", tag:"TRENDING", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKX5QkFLAZmxNcO0q9KEZS4KorEKkb9ihGNSgA55RD8g&s=10"},
    {id:9, name:"itachi Hoodie", price:249, category:"anme", tag:"NEW", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-kjSbuxRXANW-eoNJJg5Rtr-afrJBg2HP3qr7Y-qIxA&s=10"},
    {id:10, name:"Naruto Hoodie", price:279, category:"anime", tag:"LIMITED", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5IHb6xEtU8zeKRDDWQiNHOpdYR9FvPG6nS5N5lTe9uA&s"},
    {id:11, name:"lelouch Hoodie", price:259, category:"anime", tag:"POPULAR", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2tys9XuS_u_1bRAoJhOzMmuOx9Zah7s4r5r8LDHueeA&s=10"},
    {id:12, name:"guts hoodie", price:269, category:"anime", tag:"NEW DROP", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHmCTmLfACUV8wPYjGqP59RZeRUaQOr2x5wCfOJhKkTQ&s=10"},
    {id:13, name:"senku Hoodie", price:299, category:"anime", tag:"LIMITED", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-xtNoJ-rByCiU7uZNBjREbgVDYXWritlNWCkXHTIMYA&s=10"},
    {id:14, name:"bakugo Hoodie", price:249, category:"anime", tag:"HOT", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL4IUBC1pU-IV17mbBPOJ23Dh6x3PJmjk7_Bx7WxsgWQ&s=10"},
    {id:15, name:"deku Hoodie", price:279, category:"anime", tag:"TRENDING", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgcL9oITDXcj3QjiQVczxO6PqroKKskaqupXX1lU4bbQ&s=10"},
    {id:16, name:"jojo jotaro Hoodie", price:289, category:"anime", tag:"LIMITED", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTmMpVn1Pg6ITDDa2DmqAdnxcIFbMxklrAS2XsXG1fqg&s"},
    {id:17, name:"dio Hoodie", price:239, category:"anime", tag:"NEW", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsEFhx_Mby4Qh-57GAadj-0kYxlFZbgd1Feehjnx8_vA&s=10"},
    {id:18, name:"luffy gear 5 Hoodie", price:269, category:"anime", tag:"POPULAR", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRoFbdh6EqdB9zjnT3eliwMdOHJavrbp7Kb0Lxp8TGTw&s=10"},
    {id:19, name:"madara Hoodie", price:299, category:"anime", tag:"EXCLUSIVE", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe72nd1YTcLQtkG4zi79_jaY8u4tO-XGLuN28wQFnNGw&s=10"},
    {id:20, name:"baki Hoodie", price:279, category:"anime", tag:"BEST SELLER", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXbFC11SSBmdyd_HX1MkaQowwQM4scncI3hXnR73BVLg&s=10"}
];

/* ---------- ELEMENTS ---------- */

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const toast = document.getElementById("toast");

let activeFilter = "all";
let selectedProduct = null;
let selectedSize = "M";
let currentHero = 0;

let cart = JSON.parse(localStorage.getItem("animeCloverCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("animeCloverWishlist") || "[]");

/* ---------- SAFE STORAGE ---------- */

function saveCart() {
  localStorage.setItem("animeCloverCart", JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem("animeCloverWishlist", JSON.stringify(wishlist));
}

/* ---------- TOAST ---------- */

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ---------- INTRO ---------- */

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").classList.add("hide");
  }, 1700);
});

/* ---------- PRODUCT DISPLAY ---------- */

function renderProducts() {
  let list = [...products];

  if (activeFilter !== "all") {
    list = list.filter(product => product.category === activeFilter);
  }

  const searchTerm = document.getElementById("searchInput").value
    .trim().toLowerCase();

  if (searchTerm) {
    list = list.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.character.toLowerCase().includes(searchTerm)
    );
  }

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (!list.length) {
    productGrid.innerHTML = `<p class="no-results">No hoodies found. Try another search.</p>`;
    return;
  }

  productGrid.innerHTML = list.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 45}ms">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.badge}</span>
        <button class="wish-btn ${wishlist.includes(product.id) ? "liked" : ""}"
          onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
          ${wishlist.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <p class="product-category">${product.character} COLLECTION</p>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <div class="product-price">${product.price} DH <small>/ hoodie</small></div>
          <button class="buy-btn" onclick="openProductModal(${product.id})">
            BUY NOW ↗
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

/* ---------- FILTERS ---------- */

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("searchInput").addEventListener("input", renderProducts);

/* ---------- SEARCH ---------- */

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBar").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchClose").addEventListener("click", () => {
  document.getElementById("searchBar").classList.remove("show");
  document.getElementById("searchInput").value = "";
  renderProducts();
});

/* ---------- WISHLIST ---------- */

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist ♥");
  }

  saveWishlist();
  renderProducts();
}

document.getElementById("wishlistToggle").addEventListener("click", () => {
  const wishedProducts = products.filter(product =>
    wishlist.includes(product.id)
  );

  if (!wishedProducts.length) {
    showToast("Your wishlist is empty");
    return;
  }

  activeFilter = "all";
  document.querySelectorAll(".filter-btn").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.filter === "all")
  );

  productGrid.innerHTML = wishedProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <span class="product-badge">WISHLIST</span>
      </div>
      <div class="product-info">
        <p class="product-category">${product.character} COLLECTION</p>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <div class="product-price">${product.price} DH</div>
          <button class="buy-btn" onclick="openProductModal(${product.id})">BUY NOW ↗</button>
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

/* ---------- PRODUCT MODAL ---------- */

function openProductModal(id) {
  selectedProduct = products.find(product => product.id === id);

  if (!selectedProduct) return;

  selectedSize = "M";

  document.getElementById("modalImage").src = selectedProduct.image;
  document.getElementById("modalName").textContent = selectedProduct.name;
  document.getElementById("modalDescription").textContent =
    `Premium ${selectedProduct.character} inspired anime hoodie. Choose your size and add it to your bag.`;
  document.getElementById("modalPrice").textContent =
    `${selectedProduct.price} DH`;

  document.querySelectorAll("#sizeOptions button").forEach(button => {
    button.classList.toggle("selected", button.dataset.size === "M");
  });

  document.getElementById("productModal").classList.add("show");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("show");
  document.body.classList.remove("modal-open");
}

document.getElementById("productModalClose").addEventListener("click", closeProductModal);

document.getElementById("productModal").addEventListener("click", event => {
  if (event.target.id === "productModal") closeProductModal();
});

document.querySelectorAll("#sizeOptions button").forEach(button => {
  button.addEventListener("click", () => {
    selectedSize = button.dataset.size;

    document.querySelectorAll("#sizeOptions button").forEach(item =>
      item.classList.remove("selected")
    );

    button.classList.add("selected");
  });
});

/* ---------- ADD TO CART ---------- */

document.getElementById("addSelected").addEventListener("click", () => {
  if (!selectedProduct) return;

  const existingItem = cart.find(item =>
    item.id === selectedProduct.id && item.size === selectedSize
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: selectedProduct.id,
      size: selectedSize,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  closeProductModal();
  openCart();
  showToast("Hoodie added to your bag!");
});

/* ---------- CART ---------- */

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  const quantity = getCartQuantity();
  const total = getCartTotal();

  cartCount.textContent = quantity;
  drawerCount.textContent = quantity;
  cartSubtotal.textContent = `${total} DH`;
  document.getElementById("checkoutTotal").textContent = `${total} DH`;

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <h3>YOUR BAG IS EMPTY</h3>
        <p style="margin-top:12px">Discover your favorite anime hoodie.</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <p>${product.price} DH</p>
          <small>Size: ${item.size}</small>

          <div class="cart-controls">
            <button onclick="changeQty(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
            <button class="remove-item" onclick="removeCartItem(${index})">REMOVE</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function changeQty(index, amount) {
  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
  showToast("Item removed from bag");
}

/* ---------- CART DRAWER ---------- */

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("drawerOverlay").classList.add("show");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("drawerOverlay").classList.remove("show");
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("drawerOverlay").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);

/* ---------- CHECKOUT ---------- */

document.getElementById("checkoutOpen").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your bag is empty!");
    return;
  }

  closeCart();
  document.getElementById("checkoutModal").classList.add("show");
  document.body.classList.add("modal-open");
  document.getElementById("checkoutTotal").textContent = `${getCartTotal()} DH`;
});

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("show");
  document.body.classList.remove("modal-open");
}

document.getElementById("checkoutClose").addEventListener("click", closeCheckout);

document.getElementById("checkoutModal").addEventListener("click", event => {
  if (event.target.id === "checkoutModal") closeCheckout();
});

/* ---------- SEND ORDER TO WHATSAPP ---------- */

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    showToast("Your bag is empty!");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const city = document.getElementById("customerCity").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;

  if (!name || !phone || !city || !address) {
    showToast("Please complete all information");
    return;
  }

  let message = `*NEW ORDER - ANIME CLOVER*%0A%0A`;
  message += `*CUSTOMER DETAILS*%0A`;
  message += `Name: ${encodeURIComponent(name)}%0A`;
  message += `Phone: ${encodeURIComponent(phone)}%0A`;
  message += `City: ${encodeURIComponent(city)}%0A`;
  message += `Address: ${encodeURIComponent(address)}%0A`;
  message += `Payment: ${encodeURIComponent(payment)}%0A%0A`;

  message += `*ORDER ITEMS*%0A`;

  cart.forEach((item, index) => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    message += `${index + 1}. ${encodeURIComponent(product.name)}%0A`;
    message += `Size: ${encodeURIComponent(item.size)}%0A`;
    message += `Quantity: ${item.quantity}%0A`;
    message += `Price: ${product.price * item.quantity} DH%0A%0A`;
  });

  message += `*TOTAL: ${getCartTotal()} DH*%0A`;
  message += `Thank you for choosing ANIME CLOVER!`;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  window.open(whatsappURL, "_blank");

  closeCheckout();
  showToast("Your WhatsApp order is ready!");

  cart = [];
  saveCart();
  renderCart();

  document.getElementById("checkoutForm").reset();
});

/* ---------- HERO SLIDER: EVERY 3 SECONDS ---------- */

function changeHero() {
  currentHero = (currentHero + 1) % products.length;

  const product = products[currentHero];
  const image = document.getElementById("heroImage");

  image.classList.add("changing");

  setTimeout(() => {
    image.src = product.image;
    document.getElementById("heroProductName").textContent = product.name;
    document.getElementById("heroProductPrice").textContent = `${product.price} DH`;
    document.querySelector(".hero-number").textContent =
      `${String(currentHero + 1).padStart(2, "0")} / 20`;

    image.classList.remove("changing");
  }, 350);
}

setInterval(changeHero, 3000);

/* ---------- LIGHTNING EFFECT ---------- */

function triggerLightning() {
  const bolts = document.querySelectorAll(".lightning");
  const randomBolt = bolts[Math.floor(Math.random() * bolts.length)];

  randomBolt.classList.remove("flash");
  void randomBolt.offsetWidth;
  randomBolt.classList.add("flash");
}

setInterval(triggerLightning, 2600);

/* ---------- MOBILE MENU ---------- */

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

/* ---------- CUSTOMER REVIEWS ---------- */

let reviews = JSON.parse(localStorage.getItem("animeCloverReviews") || "[]");

function renderReviews() {
  const reviewList = document.getElementById("reviewList");

  if (!reviews.length) {
    reviewList.innerHTML = `
      <div class="review-card">
        <h4>BE THE FIRST TO REVIEW</h4>
        <p>Your opinion matters. Share your experience with the community.</p>
      </div>
    `;
    return;
  }

  reviewList.innerHTML = reviews.slice().reverse().map(review => `
    <article class="review-card">
      <h4>${escapeHTML(review.name)}</h4>
      <div class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
      <p>${escapeHTML(review.text)}</p>
      <div class="review-date">${review.date}</div>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

document.getElementById("reviewForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("reviewName").value.trim();
  const rating = Number(document.getElementById("reviewRating").value);
  const text = document.getElementById("reviewText").value.trim();

  if (!name || !text) return;

  reviews.push({
    name,
    rating,
    text,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("animeCloverReviews", JSON.stringify(reviews));

  document.getElementById("reviewForm").reset();
  renderReviews();
  showToast("Thank you for your review!");
});

/* ---------- SCROLL REVEAL ANIMATION ---------- */

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".section-heading, .collection-banner, .about-section, .review-layout, .newsletter"
).forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

/* ---------- WEB ANIMATIONS API ---------- */

document.querySelectorAll(".btn, .cart-button").forEach(button => {
  button.addEventListener("mouseenter", () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    button.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-3px)" }
      ],
      { duration: 180, fill: "forwards", easing: "ease-out" }
    );
  });
});

/* ---------- INITIALIZE STORE ---------- */

renderProducts();
renderCart();
renderReviews();
