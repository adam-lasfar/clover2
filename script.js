
/* =====================================
   ANIME CLOVER - HOODIES STORE
   ===================================== */

// 1. SETTINGS
const WHATSAPP_NUMBER = "212771975925";

const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";

let database = null;

if (
  window.supabase &&
  !SUPABASE_URL.includes("YOUR_") &&
  !SUPABASE_KEY.includes("YOUR_")
) {
  database = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}

// 2. HOODIE IMAGES
const hoodieImages = [
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=850&q=85",
  "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=850&q=85",
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=850&q=85",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=850&q=85"
];

// 3. HOODIE COLLECTION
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

// 4. STATE
let cart = JSON.parse(localStorage.getItem("cloverCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("cloverWishlist") || "[]");
let currentFilter = "all";
let currentSearch = "";
let selectedProduct = null;
let heroIndex = 0;
let heroTimer = null;

// 5. HELPERS
function saveState() {
  localStorage.setItem("cloverCart", JSON.stringify(cart));
  localStorage.setItem("cloverWishlist", JSON.stringify(wishlist));
}

function money(value) {
  return `${value} DH`;
}

function getProduct(id) {
  return products.find(p => p.id === Number(id));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// 6. HERO SLIDER - CHANGES EVERY 2 SECONDS
function updateHero() {
  const product = products[heroIndex];

  const image = document.getElementById("heroImage");
  image.classList.add("changing");

  setTimeout(() => {
    image.src = product.image;
    image.alt = product.name;
    image.onload = () => image.classList.remove("changing");
    image.onerror = () => image.classList.remove("changing");

    document.getElementById("heroNumber").textContent =
      `${String(heroIndex + 1).padStart(2, "0")} / 20`;

    document.getElementById("heroName").textContent =
      product.name.toUpperCase();

    document.getElementById("heroPrice").textContent =
      money(product.price);

    document.querySelectorAll(".hero-dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === heroIndex);
    });
  }, 250);
}

function nextHero() {
  heroIndex = (heroIndex + 1) % products.length;
  updateHero();
}

function previousHero() {
  heroIndex = (heroIndex - 1 + products.length) % products.length;
  updateHero();
}

function startHeroSlider() {
  clearInterval(heroTimer);
  heroTimer = setInterval(nextHero, 2000);
}

function makeHeroDots() {
  const container = document.getElementById("heroDots");

  container.innerHTML = products.map((product, index) => `
    <button class="hero-dot ${index === 0 ? "active" : ""}"
      data-hero="${index}"
      aria-label="Show hoodie ${index + 1}">
    </button>
  `).join("");
}

document.getElementById("heroNext").addEventListener("click", () => {
  nextHero();
  startHeroSlider();
});

document.getElementById("heroPrev").addEventListener("click", () => {
  previousHero();
  startHeroSlider();
});

document.getElementById("heroDots").addEventListener("click", event => {
  const dot = event.target.closest("[data-hero]");
  if (!dot) return;

  heroIndex = Number(dot.dataset.hero);
  updateHero();
  startHeroSlider();
});

// 7. DISPLAY HOODIES
const productsGrid = document.getElementById("productsGrid");

function renderProducts() {
  let filtered = products.filter(product => {
    const categoryMatch =
      currentFilter === "all" ||
      product.category === currentFilter;

    const searchMatch =
      product.name.toLowerCase().includes(currentSearch) ||
      product.description.toLowerCase().includes(currentSearch);

    return categoryMatch && searchMatch;
  });

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  document.getElementById("productTotal").textContent =
    `${filtered.length} HOODIES`;

  if (!filtered.length) {
    productsGrid.innerHTML =
      '<p class="empty-message">No hoodies found.</p>';
    return;
  }

  productsGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image" data-view="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">ANIME DROP</span>

        <button class="wish-btn ${wishlist.includes(product.id) ? "selected" : ""}"
          data-wish="${product.id}" aria-label="Add to wishlist">
          ${wishlist.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">ANIME HOODIE</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-price">
          <strong>${money(product.price)}</strong>
        </div>

        <button class="add-cart" data-view="${product.id}">
          CHOOSE SIZE & ADD +
        </button>
      </div>
    </article>
  `).join("");
}

// 8. FILTERS
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderProducts();
  });
});

document.getElementById("sortSelect").addEventListener(
  "change",
  renderProducts
);

// 9. SEARCH
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchInput").addEventListener("input", event => {
  currentSearch = event.target.value.trim().toLowerCase();
  renderProducts();
});

// 10. WISHLIST
const wishCount = document.getElementById("wishCount");

function updateWishlist() {
  wishCount.textContent = wishlist.length;
  saveState();
  renderProducts();
  renderWishlist();
}

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist ♥");
  }

  updateWishlist();
}

function renderWishlist() {
  const container = document.getElementById("wishlistItems");

  if (!wishlist.length) {
    container.innerHTML =
      '<p class="empty-message">Your wishlist is empty.</p>';
    return;
  }

  container.innerHTML = wishlist.map(id => {
    const product = getProduct(id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <p>${money(product.price)}</p>
          <button class="remove-item" data-remove-wish="${id}">REMOVE</button>
        </div>
      </div>
    `;
  }).join("");
}

// 11. PRODUCT DETAILS
function openProduct(id) {
  selectedProduct = getProduct(id);
  if (!selectedProduct) return;

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-product">
      <img src="${selectedProduct.image}" alt="${selectedProduct.name}">

      <div>
        <span class="eyebrow">ANIME CLOVER COLLECTION</span>
        <h2>${selectedProduct.name}</h2>
        <p>${selectedProduct.description}</p>
        <p>Premium-inspired anime streetwear for everyday style.</p>

        <div class="modal-price">${money(selectedProduct.price)}</div>

        <label for="sizeSelect">Choose your size</label>
        <select id="sizeSelect" class="size-select">
          <option value="S">S</option>
          <option value="M" selected>M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="XXL">XXL</option>
        </select>

        <button class="btn btn-primary full-btn" id="modalAddCart">
          ADD TO CART ↗
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.add("show");
  document.getElementById("overlay").classList.add("show");
  document.body.classList.add("panel-open");
}

// 12. CART
let cartCount = document.getElementById("cartCount");

function addToCart(productId, size) {
  const product = getProduct(productId);
  if (!product) return;

  const existing = cart.find(item =>
    item.id === product.id && item.size === size
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      size,
      quantity: 1
    });
  }

  updateCart();
  showToast("Hoodie added to your cart!");
}

function updateCart() {
  cartCount.textContent = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  saveState();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");

  if (!cart.length) {
    container.innerHTML =
      '<p class="empty-message">Your cart is empty.</p>';

    document.getElementById("cartTotal").textContent = "0 DH";
    return;
  }

  container.innerHTML = cart.map((item, index) => {
    const product = getProduct(item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div>
          <h4>${product.name}</h4>
          <p>${money(product.price)}</p>
          <small>Size: ${item.size}</small>

          <div class="quantity-controls">
            <button data-quantity="${index}" data-change="-1">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${index}" data-change="1">+</button>
          </div>
        </div>

        <button class="remove-item" data-remove-cart="${index}">✕</button>
      </div>
    `;
  }).join("");

  const total = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  document.getElementById("cartTotal").textContent = money(total);
}

// 13. PANELS
const cartPanel = document.getElementById("cartPanel");
const wishlistPanel = document.getElementById("wishlistPanel");
const overlay = document.getElementById("overlay");
const productModal = document.getElementById("productModal");
const checkoutModal = document.getElementById("checkoutModal");

function openPanel(panel) {
  closePanels();
  panel.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("panel-open");
}

function closePanels() {
  cartPanel.classList.remove("open");
  wishlistPanel.classList.remove("open");
  productModal.classList.remove("show");
  checkoutModal.classList.remove("show");
  overlay.classList.remove("show");
  document.body.classList.remove("panel-open");
}

document.getElementById("cartToggle").addEventListener("click", () => {
  openPanel(cartPanel);
});

document.getElementById("wishlistToggle").addEventListener("click", () => {
  renderWishlist();
  openPanel(wishlistPanel);
});

overlay.addEventListener("click", closePanels);

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", closePanels);
});

document.getElementById("modalClose").addEventListener("click", closePanels);
document.getElementById("checkoutClose").addEventListener("click", closePanels);

// 14. CHECKOUT AND WHATSAPP
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your cart is empty!");
    return;
  }

  closePanels();
  checkoutModal.classList.add("show");
  overlay.classList.add("show");
  document.body.classList.add("panel-open");
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    showToast("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const city = document.getElementById("customerCity").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;

  const total = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const lines = [
    "🍀 *NEW ORDER - ANIME CLOVER*",
    "",
    `👤 Name: ${name}`,
    `📞 Phone: ${phone}`,
    `📍 City: ${city}`,
    `🏠 Address: ${address}`,
    `💳 Payment: ${payment}`,
    "",
    "🛍️ *HOODIES:*"
  ];

  cart.forEach(item => {
    const product = getProduct(item.id);
    if (!product) return;

    lines.push(
      `- ${product.name} | Size: ${item.size} | Qty: ${item.quantity} | ${product.price * item.quantity} DH`
    );
  });

  lines.push("");
  lines.push(`💰 *TOTAL: ${total} DH*`);

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

  window.open(whatsappURL, "_blank");

  cart = [];
  updateCart();
  document.getElementById("checkoutForm").reset();
  closePanels();
  showToast("Your WhatsApp order is ready!");
});

// 15. DATABASE COMMENTS
const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");
const reviewStatus = document.getElementById("reviewStatus");
const reviewSubmit = document.getElementById("reviewSubmit");

function displayReviews(reviews) {
  document.getElementById("reviewCount").textContent =
    `${reviews.length} REVIEWS`;

  if (!reviews.length) {
    reviewsList.innerHTML =
      '<p class="empty-message">No reviews yet. Be the first!</p>';
    return;
  }

  reviewsList.replaceChildren();

  reviews.forEach(review => {
    const article = document.createElement("article");
    article.className = "review-item";

    const top = document.createElement("div");
    top.className = "review-item-top";

    const identity = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = review.name;

    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.textContent =
      "★".repeat(review.rating) +
      "☆".repeat(5 - review.rating);

    identity.append(name, stars);

    const date = document.createElement("small");
    date.textContent = new Date(review.created_at).toLocaleDateString();

    top.append(identity, date);

    const comment = document.createElement("p");
    comment.textContent = review.comment;

    article.append(top, comment);
    reviewsList.appendChild(article);
  });
}

async function loadReviews() {
  if (!database) {
    reviewsList.innerHTML =
      '<p class="empty-message">Connect your Supabase project to display shared comments.</p>';
    document.getElementById("reviewCount").textContent =
      "DATABASE NOT CONNECTED";
    return;
  }

  const { data, error } = await database
    .from("reviews")
    .select("id, name, rating, comment, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    reviewsList.innerHTML =
      '<p class="empty-message">Could not load reviews. Check database settings.</p>';
    return;
  }

  displayReviews(data || []);
}

reviewForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!database) {
    reviewStatus.textContent =
      "Database not connected. Add your Supabase URL and key first.";
    return;
  }

  const name = document.getElementById("reviewName").value.trim();
  const rating = Number(document.getElementById("reviewRating").value);
  const comment = document.getElementById("reviewComment").value.trim();

  if (name.length < 2 || name.length > 50) {
    reviewStatus.textContent = "Name must contain 2 to 50 characters.";
    return;
  }

  if (comment.length < 2 || comment.length > 1000) {
    reviewStatus.textContent = "Comment must contain 2 to 1000 characters.";
    return;
  }

  reviewSubmit.disabled = true;
  reviewSubmit.textContent = "PUBLISHING...";
  reviewStatus.textContent = "";

  const { error } = await database
    .from("reviews")
    .insert([{ name, rating, comment }]);

  if (error) {
    console.error(error);
    reviewStatus.textContent =
      "Could not publish your comment. Check database permissions.";
  } else {
    reviewStatus.textContent = "Your comment has been published!";
    reviewForm.reset();
    await loadReviews();
  }

  reviewSubmit.disabled = false;
  reviewSubmit.textContent = "PUBLISH COMMENT ↗";
});

// 16. REAL-TIME COMMENTS
function subscribeToReviews() {
  if (!database) return;

  database
    .channel("public-reviews")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "reviews"
      },
      () => loadReviews()
    )
    .subscribe();
}

// 17. PRODUCT AND CART CLICK EVENTS
document.addEventListener("click", event => {
  const view = event.target.closest("[data-view]");

  if (view) {
    openProduct(view.dataset.view);
    return;
  }

  const wish = event.target.closest("[data-wish]");

  if (wish) {
    event.stopPropagation();
    toggleWishlist(wish.dataset.wish);
    return;
  }

  const removeWish = event.target.closest("[data-remove-wish]");

  if (removeWish) {
    toggleWishlist(removeWish.dataset.removeWish);
    return;
  }

  const removeCart = event.target.closest("[data-remove-cart]");

  if (removeCart) {
    cart.splice(Number(removeCart.dataset.removeCart), 1);
    updateCart();
    return;
  }

  const quantityButton = event.target.closest("[data-quantity]");

  if (quantityButton) {
    const index = Number(quantityButton.dataset.quantity);
    const change = Number(quantityButton.dataset.change);

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }

    updateCart();
    return;
  }

  if (event.target.id === "modalAddCart") {
    if (!selectedProduct) return;

    const size = document.getElementById("sizeSelect").value;

    addToCart(selectedProduct.id, size);
    closePanels();
  }
});

// 18. MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  });
});

// 19. INTRO
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").classList.add("hide");
  }, 1400);
});

// 20. START WEBSITE
makeHeroDots();
updateHero();
startHeroSlider();

renderProducts();
updateCart();
updateWishlist();

loadReviews();
subscribeToReviews();
