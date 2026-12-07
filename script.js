/**
 * Varina Cafe — Interactive Scripts
 * Handles navigation, menu filtering, gallery lightbox,
 * live opening-hours status, product pre-fill, and contact form validation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileNav();
  initMenuFilters();
  initGalleryLightbox();
  initLiveHoursStatus();
  initFeaturedPreFill();
  initContactForm();
  initOrderBag();
  initScrollReveal();
  updateCopyrightYear();
});

/**
 * Adds a solid cream backdrop to the fixed header once the user scrolls.
 */
function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const toggleHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  toggleHeaderState();
  window.addEventListener("scroll", toggleHeaderState, { passive: true });
}

/**
 * Mobile hamburger menu toggle and automatic close on link selection.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const navList = document.getElementById("nav-list");
  if (!toggleBtn || !navList) return;

  const setMenuOpen = (isOpen) => {
    navList.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  };

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = navList.classList.contains("open");
    setMenuOpen(!isCurrentlyOpen);
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navList.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/**
 * Filters menu cards by category tab.
 */
function initMenuFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");
  if (!filterButtons.length || !menuCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      menuCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/**
 * Opens gallery images in an accessible lightbox modal.
 */
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const triggers = document.querySelectorAll(".gallery-trigger");

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.dataset.src;
      const caption = trigger.dataset.caption || "";
      if (!src) return;

      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

/**
 * Highlights today's schedule row and displays live open/closed status.
 */
function initLiveHoursStatus() {
  const statusEl = document.getElementById("live-status");
  const statusText = statusEl?.querySelector(".status-text");
  const rows = document.querySelectorAll(".hours-row");
  if (!statusEl || !statusText) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Schedule in minutes from midnight
  const schedule = {
    0: { open: 8 * 60 + 30, close: 19 * 60, label: "8:30 AM – 7:00 PM" },
    1: { open: 7 * 60, close: 20 * 60, label: "7:00 AM – 8:00 PM" },
    2: { open: 7 * 60, close: 20 * 60, label: "7:00 AM – 8:00 PM" },
    3: { open: 7 * 60, close: 20 * 60, label: "7:00 AM – 8:00 PM" },
    4: { open: 7 * 60, close: 20 * 60, label: "7:00 AM – 8:00 PM" },
    5: { open: 7 * 60, close: 20 * 60, label: "7:00 AM – 8:00 PM" },
    6: { open: 8 * 60, close: 21 * 60 + 30, label: "8:00 AM – 9:30 PM" },
  };

  const todayHours = schedule[day];
  const isOpen =
    currentMinutes >= todayHours.open && currentMinutes < todayHours.close;

  statusEl.classList.toggle("closed", !isOpen);
  statusText.textContent = isOpen
    ? `Open Now • Today ${todayHours.label}`
    : `Closed Now • Today's Hours: ${todayHours.label}`;

  rows.forEach((row) => {
    const days = (row.dataset.days || "").split(",").map(Number);
    if (days.includes(day)) {
      row.classList.add("today");
    }
  });
}

/**
 * Pre-fills the contact form when a user clicks a Featured Product CTA.
 */
function initFeaturedPreFill() {
  const productLinks = document.querySelectorAll(".featured-link[data-product]");
  const topicSelect = document.getElementById("guest-topic");
  const messageInput = document.getElementById("guest-message");

  if (!topicSelect || !messageInput) return;

  productLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const productName = link.dataset.product;
      topicSelect.value = "Product Pre-Order";
      messageInput.value = `Hello Varina Cafe! I would like to reserve / pre-order: ${productName}.`;
    });
  });
}

/**
 * Validates and handles the contact / inquiry form submission.
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      feedback.textContent = "Please fill in your name, email address, and message.";
      feedback.className = "form-feedback error";
      return;
    }

    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = `Thank you, ${name}! Your message has been received. Our team will reply shortly.`;
    feedback.className = "form-feedback success";
    form.reset();
  });
}

/**
 * Subtle intersection-based scroll reveal animation.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Keeps the footer copyright year current.
 */
function updateCopyrightYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Interactive Pickup Order Bag:
 * Adds menu items, manages quantities/removals, calculates subtotal,
 * handles drawer open/close, and simulates pickup order submission.
 */
function initOrderBag() {
  const bagBtn = document.getElementById("bag-toggle-btn");
  const bagBadge = document.getElementById("bag-badge");
  const drawer = document.getElementById("order-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const closeBtn = document.getElementById("drawer-close-btn");
  const browseBtn = document.getElementById("drawer-browse-btn");
  const emptyState = document.getElementById("drawer-empty");
  const itemsList = document.getElementById("order-items");
  const subtotalEl = document.getElementById("order-subtotal");
  const pickupSelect = document.getElementById("pickup-time");
  const placeOrderBtn = document.getElementById("place-order-btn");
  const orderFeedback = document.getElementById("order-feedback");
  const addButtons = document.querySelectorAll(".menu-card .add-to-order-btn");

  if (
    !bagBtn ||
    !bagBadge ||
    !drawer ||
    !backdrop ||
    !closeBtn ||
    !emptyState ||
    !itemsList ||
    !subtotalEl ||
    !pickupSelect ||
    !placeOrderBtn ||
    !orderFeedback
  ) {
    return;
  }

  /** @type {{ name: string, price: number, qty: number }[]} */
  let bagItems = [];

  const formatMoney = (amount) => `$${amount.toFixed(2)}`;

  const openDrawer = () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    bagBtn.setAttribute("aria-expanded", "true");
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    bagBtn.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
    document.body.style.overflow = "";
    bagBtn.focus();
  };

  const clearFeedback = () => {
    orderFeedback.textContent = "";
    orderFeedback.className = "order-feedback";
  };

  const renderBag = () => {
    const totalQty = bagItems.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bagItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagBadge.textContent = String(totalQty);
    subtotalEl.textContent = formatMoney(subtotal);
    emptyState.hidden = bagItems.length > 0;
    itemsList.innerHTML = "";

    bagItems.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "order-item";

      const topRow = document.createElement("div");
      topRow.className = "order-item-top";

      const nameSpan = document.createElement("span");
      nameSpan.className = "order-item-name";
      nameSpan.textContent = item.name;

      const priceSpan = document.createElement("span");
      priceSpan.className = "order-item-price";
      priceSpan.textContent = formatMoney(item.price * item.qty);

      topRow.append(nameSpan, priceSpan);

      const controlsRow = document.createElement("div");
      controlsRow.className = "order-item-controls";

      const qtyGroup = document.createElement("div");
      qtyGroup.className = "qty-group";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn";
      decBtn.dataset.action = "decrease";
      decBtn.dataset.index = String(index);
      decBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
      decBtn.textContent = "−";

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-value";
      qtyVal.textContent = String(item.qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn";
      incBtn.dataset.action = "increase";
      incBtn.dataset.index = String(index);
      incBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
      incBtn.textContent = "+";

      qtyGroup.append(decBtn, qtyVal, incBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-item-btn";
      removeBtn.dataset.action = "remove";
      removeBtn.dataset.index = String(index);
      removeBtn.textContent = "Remove";

      controlsRow.append(qtyGroup, removeBtn);
      li.append(topRow, controlsRow);
      itemsList.appendChild(li);
    });
  };

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".menu-card");
      const titleEl = card?.querySelector(".menu-item-title");
      const priceEl = card?.querySelector(".menu-price");
      if (!titleEl || !priceEl) return;

      const name = titleEl.textContent.trim();
      const price = parseFloat(priceEl.textContent.replace(/[^0-9.]/g, ""));
      if (!name || Number.isNaN(price)) return;

      const existing = bagItems.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        bagItems.push({ name, price, qty: 1 });
      }

      clearFeedback();
      renderBag();

      button.textContent = "Added ✓";
      button.classList.add("added");
      window.setTimeout(() => {
        button.textContent = "Add to Order";
        button.classList.remove("added");
      }, 950);
    });
  });

  itemsList.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-action]");
    if (!target) return;

    const index = Number(target.dataset.index);
    const action = target.dataset.action;
    const item = bagItems[index];
    if (!item) return;

    clearFeedback();

    if (action === "increase") {
      item.qty += 1;
    } else if (action === "decrease") {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        bagItems.splice(index, 1);
      }
    } else if (action === "remove") {
      bagItems.splice(index, 1);
    }

    renderBag();
  });

  placeOrderBtn.addEventListener("click", () => {
    if (bagItems.length === 0) {
      orderFeedback.textContent = "Your bag is empty. Add an item from the menu first.";
      orderFeedback.className = "order-feedback error";
      return;
    }

    const pickupWindow = pickupSelect.value;
    if (!pickupWindow) {
      orderFeedback.textContent = "Please select a pickup time window.";
      orderFeedback.className = "order-feedback error";
      pickupSelect.focus();
      return;
    }

    const totalAmount = bagItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

    bagItems = [];
    pickupSelect.value = "";
    renderBag();

    orderFeedback.textContent = `Simulated pickup request ready (${totalCount} item${
      totalCount > 1 ? "s" : ""
    }, ${formatMoney(totalAmount)}) for "${pickupWindow}". No real payment or backend order was submitted.`;
    orderFeedback.className = "order-feedback success";
  });

  bagBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  if (browseBtn) {
    browseBtn.addEventListener("click", closeDrawer);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  renderBag();
}
