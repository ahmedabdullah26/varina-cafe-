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
