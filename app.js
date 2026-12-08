(function () {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const WA_PLACEHOLDER = "994500000000";
  const STORAGE_KEY = "basic09_cart_v1";

  if (typeof SITE === "undefined" || typeof PRODUCTS === "undefined") {
    console.error("products.js yüklənmədi. Fayl sırasını yoxla.");
    return;
  }

  const currency = SITE.currency || "₼";
  const money = (value) => `${value} ${currency}`;
  const productsById = new Map(PRODUCTS.map((product) => [product.id, product]));

  const els = {
    heroTees: $("#heroTees"),
    heroPrice: $("#heroPrice"),
    grid: $("#productGrid"),
    cartBtn: $("#cartBtn"),
    cartCount: $("#cartCount"),
    drawer: $("#drawer"),
    overlay: $("#overlay"),
    cartItems: $("#cartItems"),
    cartEmpty: $("#cartEmpty"),
    drawerFoot: $("#drawerFoot"),
    cartTotal: $("#cartTotal"),
    orderForm: $("#orderForm"),
    clearCart: $("#clearCart"),
    nameInput: $("#customerName"),
    phoneInput: $("#customerPhone"),
    addressInput: $("#customerAddress"),
    noteInput: $("#customerNote"),
    modal: $("#modal"),
    modalBody: $("#modalBody"),
    toast: $("#toast"),
    closeDrawer: $("#closeDrawer"),
    closeModal: $("#closeModal"),
    emptyShop: $("#emptyShop"),
    deliveryNote: $("#deliveryNote"),
  };

  let cart = loadCart();
  let modalProduct = null;
  let selectedSize = null;
  let lastFocused = null;
  let toastTimer = null;

  // ---------- məhsul şəkli (SVG) ----------

  function hoodieArt(product, className = "") {
    const light = product.tone === "light";
    const stroke = light ? "rgba(20,20,15,.16)" : "rgba(255,255,255,.15)";
    const seam = light ? "rgba(20,20,15,.24)" : "rgba(255,255,255,.26)";
    const hardware = light ? "#1b1b18" : "#f3efe4";
    const deep = product.deep || product.color;

    return `
      <svg class="hoodie-svg ${className}" viewBox="0 0 300 320" role="img" aria-label="${product.name}">
        <path d="M104 92 C96 56 118 30 150 30 C182 30 204 56 196 92 L186 96 C180 82 166 76 150 76 C134 76 120 82 114 96 Z"
          fill="${deep}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
        <path d="M150 82 C168 82 184 86 196 92 L234 106 L264 172 L232 186 L214 148 L214 288 C214 298 206 304 196 304 L104 304 C94 304 86 298 86 288 L86 148 L68 186 L36 172 L66 106 L104 92 C116 86 132 82 150 82 Z"
          fill="${product.color}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
        <path d="M118 88 C124 70 136 62 150 62 C164 62 176 70 182 88 C172 96 162 99 150 99 C138 99 128 96 118 88 Z"
          fill="${product.hoodInner || deep}" stroke="${seam}" stroke-width="1.5" />
        <path d="M136 95 C132 122 128 148 130 178" fill="none" stroke="${hardware}" stroke-width="4" stroke-linecap="round" />
        <path d="M164 95 C168 122 170 146 166 176" fill="none" stroke="${hardware}" stroke-width="4" stroke-linecap="round" />
        <circle cx="130" cy="181" r="3.5" fill="${hardware}" />
        <circle cx="166" cy="179" r="3.5" fill="${hardware}" />
        <line x1="150" y1="99" x2="150" y2="302" stroke="${hardware}" stroke-width="3.4" stroke-linecap="round" />
        <rect x="146" y="126" width="8" height="14" rx="3" fill="${hardware}" />
        <path d="M104 232 L136 246 M196 232 L164 246" stroke="${seam}" stroke-width="2.4" stroke-linecap="round" />
        <path d="M104 232 L104 280 M196 232 L196 280" stroke="${seam}" stroke-width="1.6" opacity=".6" />
        <path d="M40 168 L70 182 M234 182 L262 168" stroke="${seam}" stroke-width="2.4" stroke-linecap="round" />
        <path d="M88 288 L212 288" stroke="${seam}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" />
        <g transform="translate(112 158)">
          <text text-anchor="middle" fill="${hardware}" font-family="'Inter Tight', sans-serif" font-size="23" font-weight="900" letter-spacing="1.5">USA</text>
          <g transform="translate(-13 8)">
            <rect width="26" height="15" fill="#fff" stroke="${seam}" stroke-width="1" />
            <rect y="2" width="26" height="2.2" fill="#d9382f" />
            <rect y="6.4" width="26" height="2.2" fill="#d9382f" />
            <rect y="10.8" width="26" height="2.2" fill="#d9382f" />
            <rect width="11" height="7.5" fill="#2b4a8b" />
          </g>
        </g>
      </svg>`;
  }

  function toneClass(product) {
    return `tone-${product.tone || "dark"}`;
  }

  function visualMarkup(product, className = "", lazy = false) {
    if (!product.image) return hoodieArt(product, className);

    return `<img class="product-photo ${className}" src="${product.image}" alt="${product.name}" decoding="async"${lazy ? ' loading="lazy"' : ""} />`;
  }

  function productCard(product) {
    return `
      <article class="product-card ${toneClass(product)}" data-open="${product.id}" tabindex="0" aria-label="${product.name} — ətraflı bax">
        <div class="product-visual${product.image ? " has-photo" : ""}">
          <span class="badge-new">Yeni</span>
          <span class="visual-label">${product.label || product.category}</span>
          ${product.image ? visualMarkup(product) : `<div class="hoodie-wrap">${hoodieArt(product)}</div>`}
        </div>
        <div class="product-info">
          <div class="product-top">
            <h3>${product.name}</h3>
            <strong>${money(product.price)}</strong>
          </div>
          <p class="product-desc">Fermuarlı • Kapüşonlu</p>
          <div class="product-actions">
            <span class="size-mini">${product.sizes.join(" · ")}</span>
            <button type="button" class="btn-mini" data-add="${product.id}" aria-label="${product.name} — səbətə at">
              Səbətə at
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m13 6 6 6-6 6"></path>
              </svg>
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderHero() {
    if (!els.heroTees) return;

    const white = PRODUCTS.find((product) => product.tone === "light") || PRODUCTS[0];
    const black = PRODUCTS.find((product) => product.tone === "dark") || PRODUCTS[2];
    const gray = PRODUCTS.find((product) => product.tone === "gray") || PRODUCTS[1];

    if (white && white.image) {
      els.heroTees.innerHTML = `
        <div class="hero-photo">
          <img src="${white.image}" alt="${white.name}" fetchpriority="high" decoding="async" />
        </div>`;
    } else {
      els.heroTees.innerHTML = `
        ${white ? `<div class="hero-hoodie hero-hoodie-a">${hoodieArt(white)}</div>` : ""}
        ${black ? `<div class="hero-hoodie hero-hoodie-b">${hoodieArt(black)}</div>` : ""}
        ${gray ? `<div class="hero-hoodie hero-hoodie-c">${hoodieArt(gray)}</div>` : ""}
      `;
    }

    if (els.heroPrice && white) {
      els.heroPrice.textContent = String(white.price);
    }
  }

  function renderProducts() {
    els.grid.innerHTML = PRODUCTS.map(productCard).join("");
  }

  // ---------- səbət məlumatı ----------

  function defaultSize(product) {
    return product.sizes && product.sizes.length ? product.sizes[0] : "Tək ölçü";
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];

      return parsed
        .filter((item) => item && productsById.has(item.id) && item.qty > 0)
        .map((item) => {
          const product = productsById.get(item.id);
          let size = typeof item.size === "string" ? item.size : defaultSize(product);

          if (product.sizes && product.sizes.length && !product.sizes.includes(size)) {
            size = defaultSize(product);
          }
          if (!product.sizes || !product.sizes.length) {
            size = "Tək ölçü";
          }

          return {
            id: item.id,
            size: size,
            qty: Math.min(99, Math.max(1, parseInt(item.qty, 10) || 1)),
          };
        });
    } catch (error) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      // gizli rejimdə localStorage bağlı ola bilər; problem deyil
    }
  }

  const cartQty = () => cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = () =>
    cart.reduce((sum, item) => sum + productsById.get(item.id).price * item.qty, 0);

  // ---------- köməkçilər ----------

  function waLink(text) {
    const number = String(SITE.whatsapp || "").replace(/\D/g, "");
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("show"), 2400);
  }

  function pulseCart() {
    els.cartBtn.classList.remove("pulse");
    void els.cartBtn.offsetWidth;
    els.cartBtn.classList.add("pulse");
  }

  function syncOverlay() {
    const isOpen = els.drawer.classList.contains("open") || !els.modal.hidden;
    els.overlay.hidden = !isOpen;
    document.body.classList.toggle("locked", isOpen);
  }

  // ---------- modal ----------

  function openModal(id) {
    const product = productsById.get(Number(id));
    if (!product) return;

    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalProduct = product;
    selectedSize = null;

    const sizes =
      product.sizes && product.sizes.length
        ? `<div class="size-block">
             <span class="size-label">Ölçü seç</span>
             <div class="sizes" id="sizeOptions">
               ${product.sizes
                 .map(
                   (size) => `<button type="button" class="size" data-size="${size}">${size}</button>`
                 )
                 .join("")}
             </div>
           </div>`
        : `<p class="one-size">Tək ölçü</p>`;

    els.modalBody.innerHTML = `
      <div class="modal-visual ${toneClass(product)}${product.image ? " has-photo" : ""}">
        <span class="visual-label">${product.label || product.category}</span>
        ${product.image ? visualMarkup(product, "modal-photo", false) : `<div class="modal-hoodie">${hoodieArt(product)}</div>`}
      </div>
      <div class="modal-info">
        <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> ${product.category}</p>
        <h2 id="modalTitle">${product.name}</h2>
        <div class="modal-price">${money(product.price)}</div>
        <p class="modal-desc">${product.desc || ""}</p>
        ${sizes}
        <button type="button" class="btn btn-primary btn-block" data-modal-add>
          Səbətə at
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14"></path>
            <path d="m13 6 6 6-6 6"></path>
          </svg>
        </button>
        <p class="modal-hint">Sifariş WhatsApp-da təsdiqlənir • Qapıda ödəniş</p>
      </div>`;

    els.modal.hidden = false;
    syncOverlay();
    els.closeModal.focus({ preventScroll: true });
  }

  function closeModal() {
    els.modal.hidden = true;
    els.modalBody.innerHTML = "";
    modalProduct = null;
    selectedSize = null;
    syncOverlay();

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
  }

  // ---------- səbət ----------

  function cartItemHTML(item) {
    const product = productsById.get(item.id);
    const sizeLabel = item.size === "Tək ölçü" ? "Tək ölçü" : `Ölçü: ${item.size}`;

    return `
      <div class="cart-item">
        <div class="cart-thumb ${toneClass(product)}${product.image ? " has-photo" : ""}">${product.image ? visualMarkup(product, "cart-photo") : hoodieArt(product)}</div>
        <div class="cart-info">
          <div class="cart-row">
            <h4>${product.name}</h4>
            <button type="button" class="icon-btn icon-btn-sm" data-act="remove" data-id="${item.id}" data-size="${item.size}" aria-label="${product.name} məhsulunu sil">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18"></path>
              </svg>
            </button>
          </div>
          <span class="cart-size">${sizeLabel}</span>
          <div class="cart-row cart-row-bottom">
            <strong>${money(product.price * item.qty)}</strong>
            <div class="qty">
              <button type="button" data-act="dec" data-id="${item.id}" data-size="${item.size}" aria-label="Azalt">−</button>
              <span>${item.qty}</span>
              <button type="button" data-act="inc" data-id="${item.id}" data-size="${item.size}" aria-label="Artır">+</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderCart() {
    const count = cartQty();
    const isEmpty = cart.length === 0;

    els.cartCount.textContent = String(count);
    els.cartCount.hidden = count === 0;
    els.cartTotal.textContent = money(cartTotal());
    els.cartEmpty.hidden = !isEmpty;
    els.drawerFoot.hidden = isEmpty;
    els.cartItems.innerHTML = isEmpty ? "" : cart.map(cartItemHTML).join("");
  }

  function openDrawer() {
    renderCart();
    els.drawer.classList.add("open");
    els.drawer.inert = false;
    els.drawer.setAttribute("aria-hidden", "false");
    els.cartBtn.setAttribute("aria-expanded", "true");
    syncOverlay();
    els.closeDrawer.focus({ preventScroll: true });
  }

  function closeDrawer() {
    els.drawer.classList.remove("open");
    els.drawer.inert = true;
    els.drawer.setAttribute("aria-hidden", "true");
    els.cartBtn.setAttribute("aria-expanded", "false");
    syncOverlay();
    els.cartBtn.focus({ preventScroll: true });
  }

  function addToCart(id, size) {
    const product = productsById.get(Number(id));
    if (!product) return;

    const hasSizes = Boolean(product.sizes && product.sizes.length);
    const chosenSize = hasSizes ? size : "Tək ölçü";

    if (hasSizes && (!chosenSize || !product.sizes.includes(chosenSize))) {
      toast("Zəhmət olmasa ölçü seç");
      return;
    }

    const existing = cart.find((item) => item.id === product.id && item.size === chosenSize);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      cart.push({ id: product.id, size: chosenSize, qty: 1 });
    }

    saveCart();
    renderCart();
    pulseCart();
    toast(`${product.name} səbətə əlavə olundu ✓`);
  }

  function changeQty(id, size, delta) {
    const item = cart.find((entry) => entry.id === id && entry.size === size);
    if (!item) return;

    item.qty += delta;
    if (item.qty < 1) {
      cart = cart.filter((entry) => entry !== item);
    } else {
      item.qty = Math.min(99, item.qty);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(id, size) {
    const product = productsById.get(id);
    cart = cart.filter((entry) => !(entry.id === id && entry.size === size));
    saveCart();
    renderCart();
    if (product) toast(`${product.name} səbətdən silindi`);
  }

  // ---------- sifariş ----------

  function submitOrder(event) {
    event.preventDefault();

    if (!cart.length) {
      toast("Səbətin boşdur");
      return;
    }

    const number = String(SITE.whatsapp || "").replace(/\D/g, "");
    if (!number || number === WA_PLACEHOLDER || number.length < 10) {
      toast("Əvvəlcə products.js faylındakı WhatsApp nömrəsini dəyiş");
      return;
    }

    const name = els.nameInput.value.trim();
    const phone = els.phoneInput.value.trim();
    const address = els.addressInput.value.trim();
    const note = els.noteInput.value.trim();

    if (name.length < 2) {
      toast("Adını yaz");
      els.nameInput.focus();
      return;
    }

    if (phone.replace(/\D/g, "").length < 9) {
      toast("Telefon nömrəni yoxla");
      els.phoneInput.focus();
      return;
    }

    const lines = ["Salam! Yeni sifariş 🛒", ""];

    cart.forEach((item, index) => {
      const product = productsById.get(item.id);
      const sizeText = item.size !== "Tək ölçü" ? ` (Ölçü: ${item.size})` : "";
      lines.push(`${index + 1}) ${product.name}${sizeText}`);
      lines.push(`   ${item.qty} x ${money(product.price)} = ${money(product.price * item.qty)}`);
    });

    lines.push("", `Cəmi: ${money(cartTotal())}`, "");
    lines.push(`Ad Soyad: ${name}`);
    lines.push(`Telefon: ${phone}`);
    if (address) lines.push(`Ünvan: ${address}`);
    if (note) lines.push(`Qeyd: ${note}`);
    lines.push("", "Çatdırılma: Bakı, 9-cu mikrorayon və ətrafı", "Ödəniş: Qapıda");
    lines.push("", `— ${SITE.storeName}`);

    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    toast("WhatsApp açıldı — mesajı göndər ✓");
  }

  // ---------- başlanğıc ----------

  function initStatic() {
    const first = PRODUCTS[0];
    document.title = first
      ? `${SITE.storeName} — USA Hudi ${first.price} ${currency}`
      : SITE.storeName;

    $("#year").textContent = new Date().getFullYear();

    $("#heroWhatsapp").href = waLink("Salam! USA hudi haqqında məlumat almaq istəyirəm.");
    $("#ctaWhatsapp").href = waLink("Salam! Ölçü seçimində kömək lazımdır.");
    $("#footerWhatsapp").href = waLink("Salam!");

    const instagram = $("#footerInstagram");
    if (instagram) {
      if (SITE.instagram) {
        const handle = String(SITE.instagram).replace(/^@/, "");
        instagram.href = `https://instagram.com/${handle}`;
        instagram.textContent = `@${handle}`;
        instagram.hidden = false;
      } else {
        instagram.remove();
      }
    }

    if (SITE.deliveryNote && els.deliveryNote) {
      els.deliveryNote.textContent = SITE.deliveryNote;
    } else if (els.deliveryNote) {
      els.deliveryNote.remove();
    }
  }

  // ---------- hadisələr ----------

  els.grid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      openModal(Number(addButton.dataset.add));
      return;
    }

    const card = event.target.closest("[data-open]");
    if (card) openModal(Number(card.dataset.open));
  });

  els.grid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.closest("button")) return;

    const card = event.target.closest("[data-open]");
    if (card) {
      event.preventDefault();
      openModal(Number(card.dataset.open));
    }
  });

  els.modalBody.addEventListener("click", (event) => {
    const sizeButton = event.target.closest("[data-size]");
    if (sizeButton) {
      selectedSize = sizeButton.dataset.size;
      els.modalBody.querySelectorAll(".size").forEach((button) => {
        button.classList.toggle("active", button === sizeButton);
      });
      return;
    }

    if (!event.target.closest("[data-modal-add]") || !modalProduct) return;

    if (modalProduct.sizes && modalProduct.sizes.length && !selectedSize) {
      toast("Əvvəlcə ölçü seç 🙂");
      const options = $("#sizeOptions");
      if (options) {
        options.classList.remove("shake");
        void options.offsetWidth;
        options.classList.add("shake");
      }
      return;
    }

    addToCart(modalProduct.id, selectedSize || "Tək ölçü");
    closeModal();
    openDrawer();
  });

  els.cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-act]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const size = button.dataset.size;

    if (button.dataset.act === "remove") removeFromCart(id, size);
    if (button.dataset.act === "inc") changeQty(id, size, 1);
    if (button.dataset.act === "dec") changeQty(id, size, -1);
  });

  els.cartBtn.addEventListener("click", openDrawer);
  els.closeDrawer.addEventListener("click", closeDrawer);
  els.closeModal.addEventListener("click", closeModal);
  els.orderForm.addEventListener("submit", submitOrder);

  els.emptyShop.addEventListener("click", () => {
    closeDrawer();
  });

  els.clearCart.addEventListener("click", () => {
    if (!cart.length) return;
    if (!window.confirm("Səbəti tamamilə təmizləmək istəyirsən?")) return;
    cart = [];
    saveCart();
    renderCart();
    toast("Səbət təmizləndi");
  });

  els.overlay.addEventListener("click", () => {
    if (!els.modal.hidden) {
      closeModal();
    } else if (els.drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!els.modal.hidden) {
      closeModal();
    } else if (els.drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  initStatic();
  renderHero();
  renderProducts();
  renderCart();
})();
