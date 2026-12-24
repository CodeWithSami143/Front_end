/**
 * Prismora — Interactive Frontend Behavior
 * Pure Vanilla JS + Bootstrap 5 APIs
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Navbar shadow on scroll
  const navbar = document.getElementById("mainNavbar");
  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. Interactive Theme Mood Switcher (Rainbow / Sunset / Aurora / Candy)
  const moodDots = document.querySelectorAll(".mood-dot");
  const moodNames = {
    prism: "Prism Spectrum",
    sunset: "Coral Sunset",
    aurora: "Mint Aurora",
    candy: "Electric Candy",
  };

  moodDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const theme = dot.dataset.theme;
      if (theme === "prism") {
        document.body.removeAttribute("data-theme");
      } else {
        document.body.setAttribute("data-theme", theme);
      }
      moodDots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      showToast(`Color mood switched to ${moodNames[theme] || theme}!`);
    });
  });

  // 3. Hero Carousel synced with Figma-style 3 Pagination Dots
  const heroCarouselEl = document.getElementById("heroCarousel");
  const dotBtns = document.querySelectorAll(".hero-dot-btn");
  if (heroCarouselEl && typeof bootstrap !== "undefined") {
    const heroCarousel = new bootstrap.Carousel(heroCarouselEl, {
      interval: 5500,
      ride: "carousel",
      pause: "hover",
    });

    dotBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        heroCarousel.to(idx);
      });
    });

    heroCarouselEl.addEventListener("slid.bs.carousel", (event) => {
      dotBtns.forEach((b) => b.classList.remove("active"));
      if (dotBtns[event.to]) {
        dotBtns[event.to].classList.add("active");
      }
    });
  }

  // 4. Scroll Reveal Animation
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Animated Stats Counter (Figma Achievements 2x2 Grid)
  const statCounters = document.querySelectorAll(".stat-number[data-target]");
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString("en-US");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString("en-US");
      }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && statCounters.length > 0) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    statCounters.forEach((counter) => statsObserver.observe(counter));
  }

  // 6. Interactive Customer Testimonial Switcher (6 partner pills)
  const testimonials = [
    {
      quote:
        "“Switching our creative workflow to Prismora transformed how our studio builds colorful brand systems. What used to take three weeks of back-and-forth asset handoffs now ships in two vibrant days—with shared color tokens, motion presets, and instant client previews.”",
      name: "Maya Lin",
      org: "ChromaWave Visual Collective",
    },
    {
      quote:
        "“Our illustration team fell in love with Prismora's live palette rooms. Every campaign feels cohesive, bold, and alive without losing brand consistency across social, web, and print launches.”",
      name: "Rafael Ortega",
      org: "Solstice Motion Studio",
    },
    {
      quote:
        "“Having interactive artboards, asset libraries, and automated handoff specs in one colorful hub cut our agency onboarding time in half. Clients genuinely enjoy reviewing work here.”",
      name: "Nadia Rahman",
      org: "Kite & Canvas Agency",
    },
    {
      quote:
        "“Prismora gives indie creators enterprise-grade polish with zero clutter. Our digital zine subscribers doubled after launching our redesigned interactive storefront.”",
      name: "Devon Brooks",
      org: "NeonInk Publishing",
    },
    {
      quote:
        "“The real-time color harmony engine helped our product designers unify 14 regional sub-brands under one bright, accessible design language.”",
      name: "Sora Takahashi",
      org: "Lumina Labs Tokyo",
    },
    {
      quote:
        "“From moodboarding to responsive Bootstrap prototypes, Prismora keeps our whole creative collective synchronized and energized every single sprint.”",
      name: "Elena Novak",
      org: "Spectrum Guild Europe",
    },
  ];

  const brandPills = document.querySelectorAll(".mini-brand-pill");
  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const orgEl = document.getElementById("testimonialOrg");

  brandPills.forEach((pill, index) => {
    pill.addEventListener("click", () => {
      const item = testimonials[index];
      if (!item || !quoteEl || !authorEl || !orgEl) return;
      brandPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      quoteEl.style.opacity = "0";
      setTimeout(() => {
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.name;
        orgEl.textContent = item.org;
        quoteEl.style.opacity = "1";
      }, 150);
    });
  });

  // 7. Interactive Blog Article Reader Modal
  const articleModalEl = document.getElementById("articleModal");
  const articleModal = articleModalEl ? new bootstrap.Modal(articleModalEl) : null;
  const articleData = {
    1: {
      tag: "Color Systems",
      title: "Designing Vibrant Brand Palettes That Pass Accessibility Checks",
      image: "assets/images/update-1.jpg",
      body: "Bold, saturated color doesn't have to sacrifice readability. By pairing high-luminance pastel surfaces with deep indigo typography (#1E1B4B) and calibrated accent gradients, creative teams achieve WCAG AA contrast while keeping every screen energetic and joyful.",
    },
    2: {
      tag: "Studio Workflow",
      title: "How Indie Agencies Ship Interactive Prototypes 3x Faster",
      image: "assets/images/update-2.jpg",
      body: "Modern creative studios combine reusable layout grids, automated token syncing, and live browser previews so clients can test real animations, modals, and responsive breakpoints early in the sprint.",
    },
    3: {
      tag: "Community Spotlight",
      title: "Inside Spectrum Guild's Global 48-Hour Color Jam Challenge",
      image: "assets/images/update-3.jpg",
      body: "Over 1,400 illustrators, UI designers, and motion artists teamed up across 28 cities to craft playful digital posters and micro-experiences around a single shared rainbow swatch kit.",
    },
  };

  document.querySelectorAll("[data-article]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!articleModal) return;
      const key = btn.getAttribute("data-article");
      const data = articleData[key];
      if (!data) return;

      document.getElementById("articleModalTag").textContent = data.tag;
      document.getElementById("articleModalTitle").textContent = data.title;
      document.getElementById("articleModalImg").src = data.image;
      document.getElementById("articleModalBody").textContent = data.body;
      articleModal.show();
    });
  });

  // 8. Auth / Demo Modal Mode Switching (Login, Sign up, Get a Demo)
  const authModalEl = document.getElementById("authModal");
  const authModal = authModalEl ? new bootstrap.Modal(authModalEl) : null;
  const authModalTitle = document.getElementById("authModalTitle");
  const authModalSubmit = document.getElementById("authModalSubmit");
  const authNameGroup = document.getElementById("authNameGroup");
  const authForm = document.getElementById("authForm");

  document.querySelectorAll("[data-auth-mode]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (!authModal) return;
      const mode = trigger.getAttribute("data-auth-mode");
      if (mode === "login") {
        authModalTitle.textContent = "Welcome Back to Prismora";
        authModalSubmit.textContent = "Login to Studio";
        authNameGroup.classList.add("d-none");
      } else if (mode === "demo") {
        authModalTitle.textContent = "Book Your Live Colorful Demo";
        authModalSubmit.textContent = "Request Demo";
        authNameGroup.classList.remove("d-none");
      } else {
        authModalTitle.textContent = "Create Your Free Prismora Studio";
        authModalSubmit.textContent = "Start Creating Free";
        authNameGroup.classList.remove("d-none");
      }
      authModal.show();
    });
  });

  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("authEmail").value.trim();
      if (!email) return;
      authModal.hide();
      authForm.reset();
      showToast(`Success! Confirmation sent to ${email}.`);
    });
  }

  // 9. Footer Newsletter Subscription
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletterEmail");
      const val = emailInput.value.trim();
      if (!val || !val.includes("@")) {
        showToast("Please enter a valid email address.");
        return;
      }
      emailInput.value = "";
      showToast(`Subscribed ${val} to Prismora weekly color drops!`);
    });
  }

  // 10. Active Nav Link Highlight on Scroll
  const navLinks = document.querySelectorAll(".prism-navbar .nav-link[href^='#']");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 120;
      let currentId = "hero";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        const hrefId = link.getAttribute("href").slice(1);
        link.classList.toggle("active", hrefId === currentId);
      });
    },
    { passive: true }
  );

  // Toast helper
  function showToast(message) {
    const toastEl = document.getElementById("prismToast");
    const toastBody = document.getElementById("prismToastBody");
    if (!toastEl || !toastBody || typeof bootstrap === "undefined") return;
    toastBody.textContent = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 });
    toast.show();
  }
});
