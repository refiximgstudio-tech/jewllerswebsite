import { initHeroScene } from "./scene3d.js";

/* ==================== FALLBACK BULLION RATES & STORAGE KEYS ==================== */

const DEFAULT_RATES_DATA = {
  currency: "INR",
  unit: "10g",
  source: "GoldAPI.io (Reference Rates)",
  updatedDateDisplay: "17 Dec 2026",
  rates: {
    gold24K: 82450.0,
    gold22K: 75524.0,
    gold18K: 61838.0,
    roseGold18K: 62650.0,
    silver925: 965.0,
  },
  perGram: {
    gold24K: 8245.0,
    gold22K: 7552.4,
    gold18K: 6183.8,
    roseGold18K: 6265.0,
    silver925: 96.5,
  },
};

const STORAGE_KEYS = {
  cart: "nandlal_cart_v1",
  wishlist: "nandlal_wishlist_v1",
  promo: "nandlal_promo_v1",
};

const PROMO_CODES = {
  SHADI10: {
    code: "SHADI10",
    type: "making",
    rate: 0.1,
    description: "10% Privilege on Karigar Making Charges",
  },
  NANDLAL5: {
    code: "NANDLAL5",
    type: "subtotal",
    rate: 0.05,
    description: "5% Royal Family Festive Privilege",
  },
};

/* ==================== CURATED 12-PIECE BRIDAL CATALOG ==================== */

const BASE_PRODUCTS = [
  {
    id: "NJ-NCK-01",
    name: "Maharani Kundan & Polki Rani Haar",
    hindiName: "महारानी कुंदन व पोल्की रानी हार",
    category: "necklace",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 42.0,
    makingCharges: 32000,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/necklace-rani-haar.jpg",
    model3DSrc: null,
    featured: true,
    description:
      "Heirloom North Indian multi-layered bridal Rani Haar crafted in 22K BIS hallmarked gold with hand-set Jaipur kundan, ruby accents, and gold ghungroo bead drops.",
  },
  {
    id: "NJ-NCK-02",
    name: "Gulabi Rose-Gold Filigree Choker & Mangalsutra",
    hindiName: "गुलाबी रोज़-गोल्ड फिलिग्री चोकर व मंगलसूत्र",
    category: "necklace",
    metalType: "Rose Gold",
    rateKey: "roseGold18K",
    purity: "18K Rose Gold",
    grossWeightGrams: 28.5,
    makingCharges: 22500,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/necklace-choker.jpg",
    model3DSrc: null,
    featured: false,
    description:
      "Intricately carved floral temple-filigree bridal choker finished in warm rose-gold luster and paired with a traditional black-beaded vati mangalsutra.",
  },
  {
    id: "NJ-NCK-03",
    name: "Shahi Dulhan Complete Bridal Haar Set",
    hindiName: "शाही दुल्हन कम्प्लीट ब्राइडल हार सेट",
    category: "necklace",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 52.0,
    makingCharges: 42000,
    gstPercent: 3,
    stockStatus: "In Stock • Bridal Trunk",
    imageSrc: "assets/images/necklace-bridal-set.jpg",
    preview3DImageSrc: "assets/images/Generate_multiple_angle_views_ne\u2026_a77f95f0.png",
    model3DSrc: null,
    featured: false,
    description:
      "Grand North Indian royal wedding ensemble featuring layered choker, Rani Haar, Maang Tikka, Jhumkas, and matching Haathphool in 22K antique gold.",
  },
  {
    id: "NJ-RNG-01",
    name: "Noor-e-Gulab Rose-Gold Solitaire Ring",
    hindiName: "नूर-ए-गुलाब रोज़-गोल्ड सोलिटेयर अंगूठी",
    category: "ring",
    metalType: "Rose Gold",
    rateKey: "roseGold18K",
    purity: "18K Rose Gold",
    grossWeightGrams: 6.8,
    makingCharges: 11500,
    gstPercent: 3,
    stockStatus: "In Stock • Custom Sizing Free",
    imageSrc: "assets/images/ring.jpg",
    preview3DImageSrc: "assets/images/Gemini_Generated_Image_067b2cc8fe5ccdb9.png",
    model3DSrc: null,
    featured: true,
    description:
      "Our flagship engagement solitaire set in luminous 18K rose gold with a polki-inspired halo gallery and delicate milgrain shank.",
  },
  {
    id: "NJ-RNG-02",
    name: "Surya Rajwadi Kundan Engagement Ring",
    hindiName: "सूर्य राजवाड़ी कुंदन अंगूठी",
    category: "ring",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 9.4,
    makingCharges: 9200,
    gstPercent: 3,
    stockStatus: "In Stock • 2 Pieces Left",
    imageSrc: "assets/images/ring.jpg",
    preview3DImageSrc: "assets/images/Gemini_Generated_Image_067b2cc8fe5ccdb9.png",
    model3DSrc: null,
    featured: false,
    description:
      "Traditional circular lotus-halo cocktail ring handcrafted in 22K royal yellow gold with uncut kundan setting.",
  },
  {
    id: "NJ-PYL-01",
    name: "Shagun Bridal Ghungroo Silver Payal",
    hindiName: "शगुन ब्राइडल घुंघरू चांदी पायल (जोड़ी)",
    category: "payal",
    metalType: "92.5 Silver",
    rateKey: "silver925",
    purity: "92.5 Sterling Silver",
    grossWeightGrams: 68.0,
    makingCharges: 4200,
    gstPercent: 3,
    stockStatus: "In Stock • Gift Boxed",
    imageSrc: "assets/images/payal.jpg",
    model3DSrc: null,
    featured: true,
    description:
      "Auspicious bridal anklet pair in certified 92.5 sterling silver featuring melodic miniature ghungroo bells and rose-gold floral clasps.",
  },
  {
    id: "NJ-PYL-02",
    name: "Meenakari Heritage Silver Payal & Bichhiya",
    hindiName: "मीनाकारी पायल व बिछिया सेट",
    category: "payal",
    metalType: "92.5 Silver",
    rateKey: "silver925",
    purity: "92.5 Sterling Silver",
    grossWeightGrams: 54.5,
    makingCharges: 3600,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/payal.jpg",
    model3DSrc: null,
    featured: false,
    description:
      "Hand-enameled bridal silver payal accompanied by a matching pair of adjustable silver bichhiya toe rings.",
  },
  {
    id: "NJ-JHM-01",
    name: "Chandbali Moti Bridal Jhumkas",
    hindiName: "चाँदबाली मोती ब्राइडल झुमके",
    category: "jhumka",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 22.4,
    makingCharges: 18500,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/jhumka.jpg",
    model3DSrc: null,
    featured: true,
    description:
      "Crescent Chandbali tops suspending hand-carved temple bell jhumkas fringed with luminous ivory pearls.",
  },
  {
    id: "NJ-JHM-02",
    name: "Ananya 18K Polki Drop Jhumkis",
    hindiName: "अनन्या 18K पोल्की झुमकी",
    category: "jhumka",
    metalType: "18K Gold",
    rateKey: "gold18K",
    purity: "18K BIS 750",
    grossWeightGrams: 16.2,
    makingCharges: 14800,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/jhumka.jpg",
    model3DSrc: null,
    featured: false,
    description:
      "Lightweight festive jhumkis crafted in 18K champagne gold for sangeet and mehendi celebrations.",
  },
  {
    id: "NJ-BJB-01",
    name: "Rajputana Jadau Bridal Bajuband",
    hindiName: "राजपूताना जड़ाऊ ब्राइडल बाजूबंद",
    category: "bajuband",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 38.0,
    makingCharges: 29500,
    gstPercent: 3,
    stockStatus: "Made to Order • 7 Days",
    imageSrc: "assets/images/bajuband.jpg",
    model3DSrc: null,
    featured: true,
    description:
      "Regal Rajasthani armlet cuff adorned with central lotus jadau plaque, ruby accents, and hand-braided crimson-gold silk dori.",
  },
  {
    id: "NJ-BJB-02",
    name: "Gulmohar Rose-Gold Bridal Armlet",
    hindiName: "गुलमोहर रोज़-गोल्ड बाजूबंद",
    category: "bajuband",
    metalType: "Rose Gold",
    rateKey: "roseGold18K",
    purity: "18K Rose Gold",
    grossWeightGrams: 26.5,
    makingCharges: 22400,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/bajuband.jpg",
    model3DSrc: null,
    featured: false,
    description:
      "Sculpted rose-gold bridal armlet blending floral filigree with modern adjustable comfort lock.",
  },
  {
    id: "NJ-NTH-01",
    name: "Shahi Moti & Kundan Bridal Nath",
    hindiName: "शाही मोती व कुंदन ब्राइडल नथ",
    category: "nath",
    metalType: "22K Gold",
    rateKey: "gold22K",
    purity: "22K BIS 916",
    grossWeightGrams: 11.5,
    makingCharges: 9800,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/nath.jpg",
    model3DSrc: null,
    featured: true,
    description:
      "Iconic North Indian bridal nath featuring a delicate kundan floral motif and three-strand pearl chain for hair pinning.",
  },
  {
    id: "NJ-NTH-02",
    name: "Kaveri Delicate Diamond Nose Ring",
    hindiName: "कावेरी 18K नोज़ पिन व नथुनी",
    category: "nath",
    metalType: "18K Gold",
    rateKey: "gold18K",
    purity: "18K BIS 750",
    grossWeightGrams: 4.8,
    makingCharges: 6200,
    gstPercent: 3,
    stockStatus: "In Stock • Ready to Ship",
    imageSrc: "assets/images/nath.jpg",
    model3DSrc: null,
    featured: false,
    description:
      "Dainty everyday-to-festive nose ring in 18K gold studded with five sparkling diamond florets.",
  },
];

/* ==================== APPLICATION STATE ==================== */

const state = {
  route: "home",
  ratesData: structuredClone(DEFAULT_RATES_DATA),
  products: [],
  filters: {
    category: "all",
    metal: "All",
    maxPrice: 600000,
    sort: "featured",
    search: "",
  },
  cart: loadJSON(STORAGE_KEYS.cart, []),
  wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
  promoCode: loadJSON(STORAGE_KEYS.promo, ""),
  activeModalProductId: null,
  heroScene: null,
};

/* ==================== HELPERS & LIVE PRICING ENGINE ==================== */

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function calculateProductPrice(product) {
  const ratePerGram = state.ratesData.perGram[product.rateKey] || state.ratesData.perGram.gold22K;
  const metalValue = Math.round(product.grossWeightGrams * ratePerGram);
  const preGstSubtotal = metalValue + product.makingCharges;
  const gstAmount = Math.round(preGstSubtotal * (product.gstPercent / 100));
  const totalCalculatedPriceINR = preGstSubtotal + gstAmount;

  return {
    ratePerGram,
    metalValue,
    makingCharges: product.makingCharges,
    preGstSubtotal,
    gstAmount,
    totalCalculatedPriceINR,
  };
}

function rebuildCatalogWithLivePrices() {
  state.products = BASE_PRODUCTS.map((item) => {
    const pricing = calculateProductPrice(item);
    return {
      ...item,
      pricing,
      totalCalculatedPriceINR: pricing.totalCalculatedPriceINR,
    };
  });
}

function getProductById(id) {
  return state.products.find((p) => p.id === id) || null;
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const pill = document.createElement("div");
  pill.className = "toast-pill";
  pill.textContent = message;
  container.appendChild(pill);
  setTimeout(() => {
    pill.remove();
  }, 3200);
}

/* ==================== LIVE RATES LOADER ==================== */

async function loadLiveRates() {
  try {
    const response = await fetch("assets/data/rates.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    if (payload && payload.rates && payload.perGram) {
      state.ratesData = payload;
    }
  } catch (err) {
    console.info("Using embedded reference bullion rates:", err.message);
  }

  rebuildCatalogWithLivePrices();
  renderRatesUI();
  renderAllProductViews();
  renderCart();
  renderWishlist();
}

function renderRatesUI() {
  const { rates, updatedDateDisplay, source } = state.ratesData;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("nav-rate-22k", formatINR(rates.gold22K));
  setText("rate-24k", formatINR(rates.gold24K));
  setText("rate-22k", formatINR(rates.gold22K));
  setText("rate-18k", formatINR(rates.gold18K));
  setText("rate-925", formatINR(rates.silver925));
  setText("rates-updated-badge", `Updated: ${updatedDateDisplay || "Today"}`);
  setText("rates-source-label", `${source || "INR (₹)"} • Per 10 Grams`);
}

/* ==================== 4-PAGE SPA ROUTER ==================== */

function navigateTo(route, options = {}) {
  const validRoutes = ["home", "products", "services", "contact"];
  const targetRoute = validRoutes.includes(route) ? route : "home";
  state.route = targetRoute;

  document.querySelectorAll(".page-view").forEach((section) => {
    const isMatch = section.dataset.page === targetRoute;
    section.hidden = !isMatch;
    section.classList.toggle("is-active", isMatch);
  });

  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === targetRoute);
  });

  const mainNav = document.getElementById("main-nav");
  const mobileBtn = document.getElementById("btn-mobile-menu");
  if (mainNav) mainNav.classList.remove("is-open");
  if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");

  if (options.category) {
    state.filters.category = options.category;
    syncFilterControlsUI();
    renderCatalogGrid();
  }

  if (options.serviceTopic) {
    const select = document.getElementById("contact-service");
    if (select) select.value = options.serviceTopic;
  }

  if (window.location.hash !== `#${targetRoute}`) {
    history.replaceState(null, "", `#${targetRoute}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== PRODUCT RENDERING ==================== */

function createProductCardHTML(product) {
  const isWished = state.wishlist.includes(product.id);
  const { pricing } = product;

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-media">
        <img src="${product.imageSrc}" alt="${product.name}" loading="lazy" />
        <div class="product-top-badges">
          <span class="purity-chip">${product.purity}</span>
          <button
            type="button"
            class="btn-card-wishlist ${isWished ? "is-saved" : ""}"
            data-action="toggle-wishlist"
            data-id="${product.id}"
            aria-label="Toggle Wishlist for ${product.name}"
            title="Save to Wishlist"
          >
            ${isWished ? "♥" : "♡"}
          </button>
        </div>
        <button
          type="button"
          class="btn-view-3d-float"
          data-action="open-3d"
          data-id="${product.id}"
        >
          ✦ View in 3D
        </button>
      </div>

      <div class="product-body">
        <div class="product-meta-line">
          <span>Wt: <strong>${product.grossWeightGrams.toFixed(1)}g</strong></span>
          <span class="stock-pill">${product.stockStatus}</span>
        </div>

        <h3 class="product-title">${product.name}</h3>
        <p class="product-hindi">${product.hindiName}</p>

        <div class="product-price-panel">
          <div class="price-main-row">
            <span class="price-total">${formatINR(pricing.totalCalculatedPriceINR)}</span>
            <span class="price-gst-tag">Incl. 3% GST</span>
          </div>
          <div class="price-formula-mini">
            Metal ${formatINR(pricing.metalValue)} + Making ${formatINR(pricing.makingCharges)} + GST ${formatINR(pricing.gstAmount)}
          </div>
        </div>

        <div class="product-actions-row">
          <button type="button" class="btn btn-rose btn-sm shimmer-btn" data-action="add-cart" data-id="${product.id}">
            Add to Cart
          </button>
          <button type="button" class="btn btn-maroon-outline btn-sm" data-action="buy-now" data-id="${product.id}">
            Buy Now
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedHomeGrid() {
  const grid = document.getElementById("home-featured-grid");
  if (!grid) return;
  const featured = state.products.filter((p) => p.featured).slice(0, 6);
  grid.innerHTML = featured.map(createProductCardHTML).join("");
}

function getFilteredProducts() {
  const { category, metal, maxPrice, sort, search } = state.filters;
  const query = search.trim().toLowerCase();

  let list = state.products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (metal !== "All" && p.metalType !== metal) return false;
    if (p.totalCalculatedPriceINR > maxPrice) return false;
    if (query) {
      const haystack = `${p.name} ${p.hindiName} ${p.category} ${p.metalType} ${p.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (sort === "price-asc") {
    list = [...list].sort((a, b) => a.totalCalculatedPriceINR - b.totalCalculatedPriceINR);
  } else if (sort === "price-desc") {
    list = [...list].sort((a, b) => b.totalCalculatedPriceINR - a.totalCalculatedPriceINR);
  } else if (sort === "weight-desc") {
    list = [...list].sort((a, b) => b.grossWeightGrams - a.grossWeightGrams);
  }
  return list;
}

function renderCatalogGrid() {
  const grid = document.getElementById("catalog-products-grid");
  const countEl = document.getElementById("catalog-results-count");
  const resetBtn = document.getElementById("btn-reset-filters");
  if (!grid) return;

  const filtered = getFilteredProducts();
  const hasActiveFilters =
    state.filters.category !== "all" ||
    state.filters.metal !== "All" ||
    state.filters.maxPrice < 600000 ||
    state.filters.search.trim() !== "";

  if (countEl) {
    const searchNote = state.filters.search ? ` matching "${state.filters.search}"` : "";
    countEl.textContent = `Showing ${filtered.length} handcrafted piece${filtered.length === 1 ? "" : "s"}${searchNote}`;
  }
  if (resetBtn) {
    resetBtn.hidden = !hasActiveFilters;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog-state">
        <h3>No matching bridal pieces found</h3>
        <p>Try widening your budget slider or switching to "All" metals.</p>
        <button type="button" class="btn btn-rose btn-sm" id="btn-empty-reset">Show All Creations</button>
      </div>
    `;
    const emptyReset = document.getElementById("btn-empty-reset");
    if (emptyReset) emptyReset.addEventListener("click", resetFilters);
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

function renderAllProductViews() {
  renderFeaturedHomeGrid();
  renderCatalogGrid();
}

function syncFilterControlsUI() {
  document.querySelectorAll("#catalog-category-tabs .cat-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.cat === state.filters.category);
  });
  document.querySelectorAll("#metal-filter-group .metal-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.metal === state.filters.metal);
  });
  const slider = document.getElementById("price-range-slider");
  const label = document.getElementById("price-range-label");
  if (slider) slider.value = String(state.filters.maxPrice);
  if (label) label.textContent = formatINR(state.filters.maxPrice);
}

function resetFilters() {
  state.filters = {
    category: "all",
    metal: "All",
    maxPrice: 600000,
    sort: "featured",
    search: "",
  };
  const sortEl = document.getElementById("catalog-sort");
  const searchInput = document.getElementById("global-search-input");
  if (sortEl) sortEl.value = "featured";
  if (searchInput) searchInput.value = "";
  syncFilterControlsUI();
  renderCatalogGrid();
}

/* ==================== CART & WISHLIST STATE ==================== */

function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast(`Added "${product.name}" to your Bridal Bag.`);
}

function updateCartQuantity(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function computeCartTotals() {
  let preGstSubtotal = 0;
  let totalMakingCharges = 0;
  let totalItems = 0;

  const detailedItems = state.cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return null;
      totalItems += entry.qty;
      preGstSubtotal += product.pricing.preGstSubtotal * entry.qty;
      totalMakingCharges += product.pricing.makingCharges * entry.qty;
      return {
        ...entry,
        product,
        lineTotalWithGst: product.pricing.totalCalculatedPriceINR * entry.qty,
      };
    })
    .filter(Boolean);

  let discount = 0;
  const promo = PROMO_CODES[state.promoCode];
  if (promo && preGstSubtotal > 0) {
    if (promo.type === "making") {
      discount = Math.round(totalMakingCharges * promo.rate);
    } else {
      discount = Math.round(preGstSubtotal * promo.rate);
    }
  }

  const discountedPreGst = Math.max(0, preGstSubtotal - discount);
  const gst = Math.round(discountedPreGst * 0.03);
  const grandTotal = discountedPreGst + gst;

  return {
    detailedItems,
    totalItems,
    preGstSubtotal,
    discount,
    promo,
    gst,
    grandTotal,
  };
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const badge = document.getElementById("cart-badge");
  const countLabel = document.getElementById("cart-drawer-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const discountRow = document.getElementById("cart-discount-row");
  const promoNameEl = document.getElementById("cart-promo-name");
  const discountEl = document.getElementById("cart-discount");
  const gstEl = document.getElementById("cart-gst");
  const totalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("btn-proceed-checkout");

  const summary = computeCartTotals();
  if (badge) badge.textContent = String(summary.totalItems);
  if (countLabel) {
    countLabel.textContent = `${summary.totalItems} item${summary.totalItems === 1 ? "" : "s"} selected`;
  }

  if (container) {
    if (summary.detailedItems.length === 0) {
      container.innerHTML = `
        <div class="empty-catalog-state">
          <p>Your Bridal Bag is currently empty.</p>
          <button type="button" class="btn btn-rose btn-sm" id="btn-empty-cart-shop">Explore Jewellery</button>
        </div>
      `;
      const btn = document.getElementById("btn-empty-cart-shop");
      if (btn) {
        btn.addEventListener("click", () => {
          closeAllDrawers();
          navigateTo("products");
        });
      }
    } else {
      container.innerHTML = summary.detailedItems
        .map(
          ({ product, qty, lineTotalWithGst }) => `
          <div class="cart-item-row">
            <img class="cart-item-thumb" src="${product.imageSrc}" alt="${product.name}" />
            <div class="cart-item-info">
              <h4>${product.name}</h4>
              <div class="cart-item-specs">${product.purity} • ${product.grossWeightGrams}g • ${formatINR(lineTotalWithGst)}</div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-cart-qty="-1" data-id="${product.id}" aria-label="Decrease quantity">−</button>
                  <span>${qty}</span>
                  <button type="button" data-cart-qty="1" data-id="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="btn-remove-item" data-cart-remove="${product.id}">Remove</button>
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  if (subtotalEl) subtotalEl.textContent = formatINR(summary.preGstSubtotal);
  if (discountRow && summary.discount > 0 && summary.promo) {
    discountRow.hidden = false;
    if (promoNameEl) promoNameEl.textContent = summary.promo.code;
    if (discountEl) discountEl.textContent = `-${formatINR(summary.discount)}`;
  } else if (discountRow) {
    discountRow.hidden = true;
  }
  if (gstEl) gstEl.textContent = formatINR(summary.gst);
  if (totalEl) totalEl.textContent = formatINR(summary.grandTotal);
  if (checkoutBtn) checkoutBtn.disabled = summary.detailedItems.length === 0;
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed "${product.name}" from Wishlist.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to your Wishlist.`);
  }
  saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
  renderAllProductViews();
  renderWishlist();
}

function renderWishlist() {
  const badge = document.getElementById("wishlist-badge");
  const countLabel = document.getElementById("wishlist-drawer-count");
  const container = document.getElementById("wishlist-items-container");

  const items = state.wishlist.map(getProductById).filter(Boolean);
  if (badge) badge.textContent = String(items.length);
  if (countLabel) countLabel.textContent = `${items.length} saved piece${items.length === 1 ? "" : "s"}`;

  if (!container) return;
  if (items.length === 0) {
    container.innerHTML = `<div class="empty-catalog-state"><p>No pieces saved yet. Tap ♡ on any creation to curate your bridal shortlist.</p></div>`;
    return;
  }

  container.innerHTML = items
    .map(
      (product) => `
      <div class="cart-item-row">
        <img class="cart-item-thumb" src="${product.imageSrc}" alt="${product.name}" />
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <div class="cart-item-specs">${product.purity} • ${product.grossWeightGrams}g • ${formatINR(product.totalCalculatedPriceINR)}</div>
          <div class="cart-item-controls">
            <button type="button" class="btn btn-rose btn-sm" data-wishlist-move="${product.id}">Move to Cart</button>
            <button type="button" class="btn-remove-item" data-wishlist-remove="${product.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

/* ==================== DRAWERS & MODALS ==================== */

function openDrawer(drawerId) {
  closeAllDrawers();
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById(drawerId);
  if (backdrop) backdrop.hidden = false;
  if (drawer) drawer.hidden = false;
}

function closeAllDrawers() {
  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) backdrop.hidden = true;
  document.querySelectorAll(".slide-drawer").forEach((el) => {
    el.hidden = true;
  });
}

function open3DModal(productId) {
  const product = getProductById(productId);
  if (!product) return;
  state.activeModalProductId = productId;

  const modal = document.getElementById("modal-3d");
  if (!modal) return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("modal-3d-purity", product.purity);
  setText("modal-3d-weight", `${product.grossWeightGrams.toFixed(1)}g`);
  setText("modal-3d-category", `${product.category.toUpperCase()} • ${product.metalType}`);
  setText("modal-3d-title", product.name);
  setText("modal-3d-hindi", product.hindiName);
  setText("modal-3d-desc", product.description);
  setText("modal-3d-stock", product.stockStatus);

  setText("bd-weight", `${product.grossWeightGrams.toFixed(1)}g`);
  setText("bd-rate", `${formatINR(product.pricing.ratePerGram)}/g`);
  setText("bd-metal-value", formatINR(product.pricing.metalValue));
  setText("bd-making", formatINR(product.pricing.makingCharges));
  setText("bd-gst", formatINR(product.pricing.gstAmount));
  setText("bd-total", formatINR(product.pricing.totalCalculatedPriceINR));

  modal.hidden = false;

  const viewport = document.getElementById("modal-3d-viewport");
  const previewImg = document.getElementById("modal-3d-image");
  const overlayTop = document.getElementById("viewer-3d-overlay-top");
  const zoomBtn = document.getElementById("btn-3d-img-zoom");

  if (viewport) viewport.classList.add("is-image-mode");
  if (overlayTop) overlayTop.hidden = Boolean(product.preview3DImageSrc);

  if (previewImg) {
    previewImg.src = encodeURI(product.preview3DImageSrc || product.imageSrc);
    previewImg.alt = product.preview3DImageSrc
      ? `${product.name} — 360° & Dimensional View`
      : product.name;
    previewImg.classList.remove("is-zoomed");
    previewImg.style.transformOrigin = "center center";
    previewImg.hidden = false;
  }
  if (zoomBtn) zoomBtn.textContent = "Zoom In";
}

function close3DModal() {
  const modal = document.getElementById("modal-3d");
  if (modal) modal.hidden = true;
}

function openCheckoutModal() {
  const summary = computeCartTotals();
  if (summary.detailedItems.length === 0) {
    showToast("Your Bridal Bag is empty.");
    return;
  }

  closeAllDrawers();
  const modal = document.getElementById("modal-checkout");
  const formView = document.getElementById("checkout-form-view");
  const receiptView = document.getElementById("checkout-receipt-view");
  const miniBox = document.getElementById("checkout-order-mini");

  if (formView) formView.hidden = false;
  if (receiptView) receiptView.hidden = true;
  if (miniBox) {
    miniBox.innerHTML = `
      <strong>Order Summary (${summary.totalItems} item${summary.totalItems === 1 ? "" : "s"}):</strong>
      ${summary.detailedItems.map((i) => `${i.product.name} ×${i.qty}`).join(", ")}
      <div style="margin-top:0.35rem;">Total Payable (Incl. 3% GST): <strong>${formatINR(summary.grandTotal)}</strong></div>
    `;
  }
  if (modal) modal.hidden = false;
}

function closeCheckoutModal() {
  const modal = document.getElementById("modal-checkout");
  if (modal) modal.hidden = true;
}

/* ==================== EVENT WIRING ==================== */

function setupEventListeners() {
  // Navigation & Route Triggers
  document.addEventListener("click", (event) => {
    const routeEl = event.target.closest("[data-route]");
    if (routeEl) {
      event.preventDefault();
      const cat = routeEl.dataset.catLink || null;
      navigateTo(routeEl.dataset.route, cat ? { category: cat } : {});
      return;
    }

    const archCard = event.target.closest("[data-category-jump]");
    if (archCard) {
      navigateTo("products", { category: archCard.dataset.categoryJump });
      return;
    }

    const serviceBtn = event.target.closest("[data-service-topic]");
    if (serviceBtn) {
      navigateTo("contact", { serviceTopic: serviceBtn.dataset.serviceTopic });
      return;
    }

    const actionBtn = event.target.closest("[data-action]");
    if (actionBtn) {
      const { action, id } = actionBtn.dataset;
      if (action === "add-cart") addToCart(id);
      if (action === "buy-now") {
        addToCart(id);
        openCheckoutModal();
      }
      if (action === "toggle-wishlist") toggleWishlist(id);
      if (action === "open-3d") open3DModal(id);
      return;
    }

    const cartQtyBtn = event.target.closest("[data-cart-qty]");
    if (cartQtyBtn) {
      updateCartQuantity(cartQtyBtn.dataset.id, Number(cartQtyBtn.dataset.cartQty));
      return;
    }

    const cartRemoveBtn = event.target.closest("[data-cart-remove]");
    if (cartRemoveBtn) {
      removeFromCart(cartRemoveBtn.dataset.cartRemove);
      return;
    }

    const wishMoveBtn = event.target.closest("[data-wishlist-move]");
    if (wishMoveBtn) {
      addToCart(wishMoveBtn.dataset.wishlistMove);
      toggleWishlist(wishMoveBtn.dataset.wishlistMove);
      return;
    }

    const wishRemoveBtn = event.target.closest("[data-wishlist-remove]");
    if (wishRemoveBtn) {
      toggleWishlist(wishRemoveBtn.dataset.wishlistRemove);
      return;
    }

    const swatchBtn = event.target.closest("[data-hero-metal]");
    if (swatchBtn && state.heroScene) {
      document.querySelectorAll("[data-hero-metal]").forEach((b) => b.classList.remove("is-active"));
      swatchBtn.classList.add("is-active");
      state.heroScene.setHeroMetal(swatchBtn.dataset.heroMetal);
    }
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("btn-mobile-menu");
  const mainNav = document.getElementById("main-nav");
  const closeMobileMenu = () => {
    if (mainNav) mainNav.classList.remove("is-open");
    if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");
  };
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener("click", () => {
      const expanded = mainNav.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(expanded));
    });
    document.addEventListener("click", (e) => {
      if (mainNav.classList.contains("is-open") && !e.target.closest("#site-header")) {
        closeMobileMenu();
      }
    });
  }

  // Live Rate Pill Jump
  const navRatePill = document.getElementById("nav-rate-pill");
  if (navRatePill) {
    navRatePill.addEventListener("click", () => {
      navigateTo("home");
      setTimeout(() => {
        const strip = document.getElementById("live-rates-section");
        if (strip) strip.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    });
  }

  // Hero "Explore in 3D" Button
  const heroExploreBtn = document.getElementById("btn-hero-explore-3d");
  if (heroExploreBtn) {
    heroExploreBtn.addEventListener("click", () => open3DModal("NJ-RNG-01"));
  }

  // Search Drawer
  const searchDrawer = document.getElementById("search-drawer");
  const searchInput = document.getElementById("global-search-input");
  const runSearch = () => {
    if (!searchInput) return;
    state.filters.search = searchInput.value;
    navigateTo("products");
    renderCatalogGrid();
  };

  document.getElementById("btn-search-toggle")?.addEventListener("click", () => {
    if (!searchDrawer) return;
    closeMobileMenu();
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden && searchInput) searchInput.focus();
  });
  document.getElementById("btn-search-close")?.addEventListener("click", () => {
    if (searchDrawer) searchDrawer.hidden = true;
  });
  document.getElementById("btn-search-go")?.addEventListener("click", runSearch);
  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });

  // Catalog Filters
  document.querySelectorAll("#catalog-category-tabs .cat-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters.category = btn.dataset.cat;
      syncFilterControlsUI();
      renderCatalogGrid();
    });
  });

  document.querySelectorAll("#metal-filter-group .metal-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters.metal = btn.dataset.metal;
      syncFilterControlsUI();
      renderCatalogGrid();
    });
  });

  document.getElementById("price-range-slider")?.addEventListener("input", (e) => {
    state.filters.maxPrice = Number(e.target.value);
    const label = document.getElementById("price-range-label");
    if (label) label.textContent = formatINR(state.filters.maxPrice);
    renderCatalogGrid();
  });

  document.getElementById("catalog-sort")?.addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById("btn-reset-filters")?.addEventListener("click", resetFilters);

  // Drawers
  document.getElementById("btn-cart-open")?.addEventListener("click", () => openDrawer("cart-drawer"));
  document.getElementById("btn-wishlist-open")?.addEventListener("click", () => openDrawer("wishlist-drawer"));
  document.getElementById("btn-cart-close")?.addEventListener("click", closeAllDrawers);
  document.getElementById("btn-wishlist-close")?.addEventListener("click", closeAllDrawers);
  document.getElementById("drawer-backdrop")?.addEventListener("click", closeAllDrawers);

  // Promo Code
  const promoInput = document.getElementById("promo-code-input");
  const promoFeedback = document.getElementById("promo-feedback");
  if (promoInput && state.promoCode && PROMO_CODES[state.promoCode]) {
    promoInput.value = state.promoCode;
    if (promoFeedback) promoFeedback.textContent = `✦ ${PROMO_CODES[state.promoCode].description}`;
  }

  document.getElementById("btn-apply-promo")?.addEventListener("click", () => {
    if (!promoInput || !promoFeedback) return;
    const code = promoInput.value.trim().toUpperCase();
    if (!code) {
      state.promoCode = "";
      saveJSON(STORAGE_KEYS.promo, "");
      promoFeedback.textContent = "";
      renderCart();
      return;
    }
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      saveJSON(STORAGE_KEYS.promo, code);
      promoFeedback.style.color = "#1f6b43";
      promoFeedback.textContent = `✦ ${PROMO_CODES[code].description}`;
      renderCart();
      showToast(`Promo code ${code} applied!`);
    } else {
      promoFeedback.style.color = "#98505c";
      promoFeedback.textContent = "Invalid code. Try SHADI10 or NANDLAL5.";
    }
  });

  // View Modal Controls & Zoom
  document.getElementById("btn-close-3d")?.addEventListener("click", close3DModal);
  document.getElementById("modal-3d")?.addEventListener("click", (e) => {
    if (e.target.id === "modal-3d") close3DModal();
  });

  // Product View Image Zoom & Pan
  const modal3DImg = document.getElementById("modal-3d-image");
  const modal3DZoomBtn = document.getElementById("btn-3d-img-zoom");
  const toggleModalImgZoom = () => {
    if (!modal3DImg) return;
    const zoomed = modal3DImg.classList.toggle("is-zoomed");
    if (!zoomed) modal3DImg.style.transformOrigin = "center center";
    if (modal3DZoomBtn) modal3DZoomBtn.textContent = zoomed ? "Reset Zoom" : "Zoom In";
  };
  modal3DImg?.addEventListener("click", toggleModalImgZoom);
  modal3DZoomBtn?.addEventListener("click", toggleModalImgZoom);
  modal3DImg?.addEventListener("pointermove", (e) => {
    if (!modal3DImg.classList.contains("is-zoomed")) return;
    const rect = modal3DImg.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    modal3DImg.style.transformOrigin = `${xPct}% ${yPct}%`;
  });

  document.getElementById("modal-3d-add-cart")?.addEventListener("click", () => {
    if (state.activeModalProductId) addToCart(state.activeModalProductId);
  });

  document.getElementById("modal-3d-buy-now")?.addEventListener("click", () => {
    if (state.activeModalProductId) {
      addToCart(state.activeModalProductId);
      close3DModal();
      openCheckoutModal();
    }
  });

  // Checkout Modal
  document.getElementById("btn-proceed-checkout")?.addEventListener("click", openCheckoutModal);
  document.getElementById("btn-close-checkout")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("modal-checkout")?.addEventListener("click", (e) => {
    if (e.target.id === "modal-checkout") closeCheckoutModal();
  });

  document.querySelectorAll('input[name="fulfillment"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const addressGroup = document.getElementById("co-address-group");
      if (addressGroup) addressGroup.hidden = e.target.value === "pickup";
    });
  });

  document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("co-name")?.value.trim();
    const phone = document.getElementById("co-phone")?.value.trim();
    const fulfillment = document.querySelector('input[name="fulfillment"]:checked')?.value || "delivery";
    const address = document.getElementById("co-address")?.value.trim();
    const payment = document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";

    if (!name || !phone || phone.length < 8) {
      showToast("Please enter a valid customer name and phone number.");
      return;
    }
    if (fulfillment === "delivery" && !address) {
      showToast("Please enter your delivery address & PIN code.");
      return;
    }

    const summary = computeCartTotals();
    const orderId = `NJ-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("rc-order-id", orderId);
    setText("rc-name", `${name} (${phone})`);
    setText(
      "rc-fulfillment",
      fulfillment === "pickup" ? "Showroom Pickup (State Bank Road, Katiya, Bihar 841437)" : `Insured Delivery (${address})`
    );
    setText("rc-payment", payment);
    setText(
      "rc-items-summary",
      summary.detailedItems.map((i) => `${i.product.name} ×${i.qty}`).join(", ")
    );
    setText("rc-total", formatINR(summary.grandTotal));

    document.getElementById("checkout-form-view").hidden = true;
    document.getElementById("checkout-receipt-view").hidden = false;

    state.cart = [];
    saveJSON(STORAGE_KEYS.cart, []);
    renderCart();
    showToast(`Order ${orderId} confirmed! Shubh Vivah blessings from Nandlal Jewellers.`);
  });

  document.getElementById("btn-print-receipt")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-receipt-done")?.addEventListener("click", () => {
    closeCheckoutModal();
    navigateTo("home");
  });

  // Contact Appointment Form
  document.getElementById("contact-appointment-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim();
    const phone = document.getElementById("contact-phone")?.value.trim();
    const service = document.getElementById("contact-service")?.value;
    const date = document.getElementById("contact-date")?.value;
    const message = document.getElementById("contact-message")?.value.trim();

    if (!name || !phone || !message) {
      showToast("Please complete your name, phone number, and inquiry notes.");
      return;
    }

    const box = document.getElementById("contact-success-box");
    const text = document.getElementById("contact-success-text");
    if (box && text) {
      const dateNote = date ? ` for ${date}` : "";
      text.textContent = `Dhanyawad, ${name}! Your "${service}" request${dateNote} has been registered. Our senior bridal advisor will call ${phone} within 30 minutes.`;
      box.hidden = false;
    }
    e.target.reset();
    showToast("Bridal appointment request confirmed!");
  });

  // Keyboard Escape handler
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDrawers();
      close3DModal();
      closeCheckoutModal();
      closeMobileMenu();
    }
  });
}

/* ==================== BOOTSTRAP ==================== */

function init() {
  rebuildCatalogWithLivePrices();
  renderRatesUI();
  renderAllProductViews();
  renderCart();
  renderWishlist();
  setupEventListeners();

  // Initialize Hero 3D Royal Ring Scene
  state.heroScene = initHeroScene(document.getElementById("hero-3d-canvas"));

  // Respect URL hash on load
  const initialHash = window.location.hash.replace("#", "");
  if (["home", "products", "services", "contact"].includes(initialHash)) {
    navigateTo(initialHash);
  }

  // Fetch latest rates from assets/data/rates.json
  loadLiveRates();
}

document.addEventListener("DOMContentLoaded", init);
