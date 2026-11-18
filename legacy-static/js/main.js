/* ================================================================
   VASTRAANGAN — SHARED WEBSITE FUNCTIONALITY
   Cart data is stored in the browser using localStorage.
   ================================================================ */

const CART_KEY = "vastraangan-cart";
const WHATSAPP_NUMBER = "919999999999"; // Replace with the real number, including 91.
const PLACEHOLDER_UPI_ID = "yourname@upi"; // Replace before accepting payments.
const SITE_URL = "https://vastraangan.in"; // Update if the final domain changes.

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  updateCartBadge();
  setCurrentYear();
  renderFeaturedProducts();
  renderShop();
  renderProductPage();
  renderCart();
  setupContactForm();
  setupNewsletterForm();
});

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, size = "M", quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.size === size);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, size, quantity });
  }
  saveCart(cart);
  showToast("Added to your bag");
}

function updateCartBadge() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(element => {
    element.textContent = count;
    element.hidden = count === 0;
  });
}

function setupMobileMenu() {
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".site-nav");
  if (!button || !menu) return;
  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

function setCurrentYear() {
  document.querySelectorAll("[data-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });
}

function productCard(product) {
  return `
    <article class="product-card">
      <a class="product-card__image" href="product.html?id=${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name} in the Vastraangan ${product.categoryLabel} collection" loading="lazy" decoding="async">
        <span class="product-badge">${product.badge}</span>
      </a>
      <div class="product-card__content">
        <p class="product-card__category">${product.categoryLabel}</p>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="price-row">
          <strong>${formatPrice(product.price)}</strong>
          <del>${formatPrice(product.oldPrice)}</del>
        </div>
        <button class="button button--outline quick-add" type="button" data-product-id="${product.id}">Quick add</button>
      </div>
    </article>`;
}

function bindQuickAdd(container) {
  container.querySelectorAll(".quick-add").forEach(button => {
    button.addEventListener("click", () => {
      const product = PRODUCTS.find(item => item.id === Number(button.dataset.productId));
      addToCart(product.id, product.sizes[0]);
      button.textContent = "Added ✓";
      setTimeout(() => { button.textContent = "Quick add"; }, 1400);
    });
  });
}

function renderFeaturedProducts() {
  const container = document.querySelector("[data-featured-products]");
  if (!container) return;
  container.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  bindQuickAdd(container);
}

function renderShop() {
  const grid = document.querySelector("[data-product-grid]");
  const filterButtons = document.querySelectorAll("[data-filter]");
  if (!grid) return;

  function display(category = "all") {
    const products = category === "all" ? PRODUCTS : PRODUCTS.filter(product => product.category === category);
    grid.innerHTML = products.map(productCard).join("");
    bindQuickAdd(grid);
    const count = document.querySelector("[data-product-count]");
    if (count) count.textContent = `${products.length} products`;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("is-active"));
      button.classList.add("is-active");
      display(button.dataset.filter);
    });
  });
  const requestedCategory = window.location.hash.replace("#", "");
  const startingCategory = ["ethnic", "western", "men"].includes(requestedCategory) ? requestedCategory : "all";
  filterButtons.forEach(button => button.classList.toggle("is-active", button.dataset.filter === startingCategory));
  display(startingCategory);
}

function renderProductPage() {
  const container = document.querySelector("[data-product-detail]");
  if (!container) return;
  const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
  const product = PRODUCTS.find(item => item.id === id) || PRODUCTS[0];
  const productUrl = `${SITE_URL}/product.html?id=${product.id}`;
  const productImageUrl = `${SITE_URL}/${product.image}`;
  const seoDescription = `Buy ${product.name} online in India for ${formatPrice(product.price)}. ${product.description} View sizes and order from Vastraangan.`;
  document.title = `Buy ${product.name} Online India | Vastraangan`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = seoDescription;
  setMetaContent('meta[property="og:title"]', `${product.name} | Vastraangan`);
  setMetaContent('meta[property="og:description"]', seoDescription);
  setMetaContent('meta[property="og:url"]', productUrl);
  setMetaContent('meta[property="og:image"]', productImageUrl);
  setMetaContent('meta[property="og:image:alt"]', `${product.name} from Vastraangan`);
  setMetaContent('meta[name="twitter:title"]', `${product.name} | Vastraangan`);
  setMetaContent('meta[name="twitter:description"]', seoDescription);
  setMetaContent('meta[name="twitter:image"]', productImageUrl);
  setMetaContent('meta[name="twitter:image:alt"]', `${product.name} from Vastraangan`);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = productUrl;
  addProductStructuredData(product, productUrl, productImageUrl);
  container.innerHTML = `
    <div class="product-detail__image-wrap">
      <img class="product-detail__image" src="${product.image}" alt="Full view of ${product.name} from Vastraangan" decoding="async" fetchpriority="high">
    </div>
    <div class="product-detail__content">
      <p class="eyebrow">${product.categoryLabel}</p>
      <h1>${product.name}</h1>
      <div class="price-row price-row--large"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del></div>
      <p class="product-description">${product.description}</p>
      <div class="size-heading"><strong>Select size</strong><a href="#size-guide">Size guide</a></div>
      <div class="size-options" role="radiogroup" aria-label="Select size">
        ${product.sizes.map((size, index) => `<button class="size-button ${index === 0 ? "is-selected" : ""}" type="button" data-size="${size}" role="radio" aria-checked="${index === 0}">${size}</button>`).join("")}
      </div>
      <div class="quantity-row">
        <label for="product-quantity">Quantity</label>
        <input id="product-quantity" type="number" min="1" max="10" value="1">
      </div>
      <button class="button button--primary button--wide" type="button" data-add-detail>Add to bag</button>
      <ul class="service-list">
        <li>Free shipping on orders above ₹1,999</li>
        <li>Easy 7-day size exchange</li>
        <li>Secure checkout after payment integration</li>
      </ul>
    </div>`;

  let selectedSize = product.sizes[0];
  container.querySelectorAll(".size-button").forEach(button => {
    button.addEventListener("click", () => {
      container.querySelectorAll(".size-button").forEach(item => {
        item.classList.remove("is-selected");
        item.setAttribute("aria-checked", "false");
      });
      button.classList.add("is-selected");
      button.setAttribute("aria-checked", "true");
      selectedSize = button.dataset.size;
    });
  });
  container.querySelector("[data-add-detail]").addEventListener("click", () => {
    const quantity = Math.max(1, Number(container.querySelector("#product-quantity").value));
    addToCart(product.id, selectedSize, quantity);
  });
}

function renderCart() {
  const itemsContainer = document.querySelector("[data-cart-items]");
  if (!itemsContainer) return;
  const summaryContainer = document.querySelector("[data-cart-summary]");
  const emptyState = document.querySelector("[data-empty-cart]");
  const checkoutSection = document.querySelector("[data-checkout-section]");
  const cart = getCart();

  if (cart.length === 0) {
    itemsContainer.innerHTML = "";
    summaryContainer.hidden = true;
    emptyState.hidden = false;
    checkoutSection.hidden = true;
    return;
  }

  emptyState.hidden = true;
  summaryContainer.hidden = false;
  checkoutSection.hidden = false;
  itemsContainer.innerHTML = cart.map((item, index) => {
    const product = PRODUCTS.find(productItem => productItem.id === item.id);
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name} in your shopping bag" loading="lazy" decoding="async">
        <div class="cart-item__details">
          <h2>${product.name}</h2>
          <p>Size: ${item.size}</p>
          <strong>${formatPrice(product.price)}</strong>
          <div class="cart-item__actions">
            <label>Qty <input type="number" min="1" max="10" value="${item.quantity}" data-cart-quantity="${index}"></label>
            <button class="text-button" type="button" data-remove-item="${index}">Remove</button>
          </div>
        </div>
      </article>`;
  }).join("");

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(productItem => productItem.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  const shipping = subtotal >= 1999 ? 0 : 99;
  summaryContainer.innerHTML = `
    <h2>Order summary</h2>
    <div><span>Subtotal</span><strong>${formatPrice(subtotal)}</strong></div>
    <div><span>Shipping</span><strong>${shipping === 0 ? "Free" : formatPrice(shipping)}</strong></div>
    <div class="summary-total"><span>Total</span><strong>${formatPrice(subtotal + shipping)}</strong></div>
    <a class="button button--primary button--wide" href="#checkout">Proceed to checkout</a>`;

  itemsContainer.querySelectorAll("[data-cart-quantity]").forEach(input => {
    input.addEventListener("change", () => {
      const updatedCart = getCart();
      updatedCart[Number(input.dataset.cartQuantity)].quantity = Math.max(1, Number(input.value));
      saveCart(updatedCart);
      renderCart();
    });
  });
  itemsContainer.querySelectorAll("[data-remove-item]").forEach(button => {
    button.addEventListener("click", () => {
      const updatedCart = getCart();
      updatedCart.splice(Number(button.dataset.removeItem), 1);
      saveCart(updatedCart);
      renderCart();
    });
  });
  setupCheckoutForm();
}

function setupCheckoutForm() {
  const form = document.querySelector("[data-checkout-form]");
  if (!form || form.dataset.ready) return;
  form.dataset.ready = "true";
  const upiId = document.querySelector("[data-upi-id]");
  if (upiId) upiId.textContent = PLACEHOLDER_UPI_ID;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const cart = getCart();
    const itemLines = cart.map(item => {
      const product = PRODUCTS.find(productItem => productItem.id === item.id);
      return `• ${product.name} | Size ${item.size} | Qty ${item.quantity} | ${formatPrice(product.price * item.quantity)}`;
    });
    const subtotal = cart.reduce((sum, item) => {
      const product = PRODUCTS.find(productItem => productItem.id === item.id);
      return sum + product.price * item.quantity;
    }, 0);
    const shipping = subtotal >= 1999 ? 0 : 99;
    const message = [
      "Namaste Vastraangan! I would like to place this order:",
      "",
      ...itemLines,
      "",
      `Order total: ${formatPrice(subtotal + shipping)}`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Address: ${data.get("address")}`,
      "",
      "Please confirm availability and payment details."
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const message = `Namaste Vastraangan!\n\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nMessage: ${data.get("message")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

function setupNewsletterForm() {
  document.querySelectorAll(".newsletter-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      form.innerHTML = "<p>Thank you. You’re on the list!</p>";
    });
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function setMetaContent(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.content = content;
}

function addProductStructuredData(product, productUrl, productImageUrl) {
  const schemaElement = document.querySelector("#product-schema");
  if (!schemaElement) return;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [productImageUrl],
    description: product.description,
    sku: `VAS-${String(product.id).padStart(3, "0")}`,
    brand: {
      "@type": "Brand",
      name: "Vastraangan"
    },
    category: product.categoryLabel,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Vastraangan"
      }
    }
  };
  schemaElement.textContent = JSON.stringify(schema);
}
