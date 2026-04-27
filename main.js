/* ============================================
   FLOWPRO PLUMBING — Main JavaScript
   Handles: Navbar, Mobile Menu, Scroll Reveal,
            Counter Animation, Form, Back-to-top
   ============================================ */

(function () {
  "use strict";

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById("navbar");

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ── Hamburger / Mobile Menu ── */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function closeMenu() {
    mobileMenu.classList.remove("open");
    hamburger.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (hamburger) hamburger.addEventListener("click", toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ── Scroll Reveal ── */
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ── Counter Animation ── */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      current = Math.min(Math.round(step * frame), target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, duration / steps);
  }

  const counters = document.querySelectorAll("[data-counter]");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = "true";
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => counterObserver.observe(c));

  /* ── Smooth active nav link on scroll ── */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => a.classList.remove("active"));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add("active");
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((s) => sectionObserver.observe(s));

  /* ── Contact Form ── */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const btn = contactForm.querySelector(".form-submit .btn");
      const originalText = btn.innerHTML;

      btn.innerHTML = `<span>Sending…</span>`;
      btn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;

        if (formSuccess) {
          formSuccess.classList.add("show");
          setTimeout(() => formSuccess.classList.remove("show"), 5000);
        }
      }, 1600);
    });
  }

  /* ── Back to Top ── */
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ── Service card accessibility ── */
  const serviceCards = document.querySelectorAll(".service-card");
  serviceCards.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const link = card.querySelector("a");
        if (link) link.click();
      }
    });
  });

  /* ── Testimonials auto-scroll on mobile ── */
  const testimonialsGrid = document.querySelector(".testimonials-grid");
  // Lightweight touch-drag support for future use — placeholder kept intentional

  /* ── Pricing toggle (Annual/Monthly) ── */
  const pricingToggle = document.getElementById("pricingToggle");
  const priceAmounts = document.querySelectorAll("[data-monthly][data-annual]");

  if (pricingToggle) {
    pricingToggle.addEventListener("change", function () {
      const isAnnual = this.checked;
      priceAmounts.forEach((el) => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });

      const toggleLabel = document.getElementById("toggleLabel");
      if (toggleLabel) {
        toggleLabel.textContent = isAnnual ? "Annual (Save 20%)" : "Monthly";
      }
    });
  }

  /* ── Hero entrance animation ── */
  window.addEventListener("load", () => {
    document.querySelectorAll(".hero-animate").forEach((el, i) => {
      el.style.animationDelay = `${i * 0.15}s`;
      el.classList.add("hero-entered");
    });
  });
})();
