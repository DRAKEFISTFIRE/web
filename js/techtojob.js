(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];


  /* ===================================================================
     NAVEGACIÓN MÓVIL
     =================================================================== */

  const navToggle = $(".nav-toggle");
  const navMenu = $(".nav-menu");
  let navOpen = false;

  const setNavigation = (open) => {
    navOpen = open;
    navMenu?.classList.toggle("is-open", open);
    navToggle?.setAttribute("aria-expanded", String(open));
    navToggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  navToggle?.addEventListener("click", () => setNavigation(!navOpen));

  $$(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => setNavigation(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavigation(false);
  });


  /* ===================================================================
     REVEAL AL HACER SCROLL
     =================================================================== */

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  $$(".reveal").forEach((element) => revealObserver.observe(element));


  /* ===================================================================
     NEWSLETTER (validación visual — el reto no exige backend)
     =================================================================== */

  const newsletterForm = $("#newsletter-form");
  const emailInput = $("#email");
  const formNote = $("#form-note");

  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    formNote.classList.remove("success", "error");

    if (!email || !emailInput.checkValidity()) {
      formNote.textContent = "Introduce un email válido para continuar.";
      formNote.classList.add("error");
      emailInput.focus();
      return;
    }

    formNote.textContent = "¡Listo! Te has apuntado a la newsletter.";
    formNote.classList.add("success");
    newsletterForm.reset();
  });


  /* ===================================================================
     AÑO DINÁMICO EN EL FOOTER
     =================================================================== */

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ===================================================================
     CONTADOR ANIMADO EN LAS STATS
     =================================================================== */

  const countElements = $$("[data-count-to]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCount(element) {
    const target = Number(element.dataset.countTo);
    const suffix = element.dataset.suffix || "";

    if (prefersReducedMotion || Number.isNaN(target)) {
      element.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  countElements.forEach((element) => countObserver.observe(element));


  /* ===================================================================
     NAVBAR: ESTADO AL HACER SCROLL
     =================================================================== */

  const header = $("#site-header");
  let ticking = false;

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 20);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeader();


  /* ===================================================================
     INTERACCIONES SOLO PARA DISPOSITIVOS CON HOVER REAL
     (tilt del code-card + parallax sutil del glow del hero)
     =================================================================== */

  const canHover = window.matchMedia("(hover: hover)").matches;
  const codeCard = $("#code-card");
  const heroSection = $(".hero");
  const orbOne = $(".orb-one");
  const orbTwo = $(".orb-two");

  if (canHover && codeCard) {
    codeCard.addEventListener("mousemove", (event) => {
      const rect = codeCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 10;
      const rotateX = (0.5 - y) * 8;

      codeCard.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    codeCard.addEventListener("mouseleave", () => {
      codeCard.style.transform = "perspective(1000px) rotateY(-8deg) rotateX(3deg)";
    });
  }

  if (canHover && heroSection && orbOne && orbTwo) {
    heroSection.addEventListener("mousemove", (event) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      orbOne.style.transform = `translate(${x * 24}px, ${y * 24}px)`;
      orbTwo.style.transform = `translate(${x * -18}px, ${y * -18}px)`;
    });

    heroSection.addEventListener("mouseleave", () => {
      orbOne.style.transform = "translate(0, 0)";
      orbTwo.style.transform = "translate(0, 0)";
    });
  }
})();