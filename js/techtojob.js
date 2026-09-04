(() => {
  "use strict";

  /*
   * =========================================
   * DOM HELPERS
   * =========================================
   */

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];


  /*
   * =========================================
   * DATOS (en un proyecto real vendrían de una API)
   * =========================================
   */

  const JOBS = [
    { id: "j1", role: "Frontend Developer", company: "Tech Company", location: "Madrid", mode: "Remoto", category: "Desarrollo" },
    { id: "j2", role: "Backend Developer", company: "Nordic Startup", location: "Barcelona", mode: "Híbrido", category: "Desarrollo" },
    { id: "j3", role: "Cybersecurity Analyst", company: "Security Corp", location: "Valencia", mode: "Presencial", category: "Ciberseguridad" },
    { id: "j4", role: "ML Engineer", company: "DataForge", location: "Remoto", mode: "Remoto", category: "IA y datos" },
    { id: "j5", role: "DevOps Engineer", company: "CloudNine", location: "Málaga", mode: "Híbrido", category: "DevOps" },
    { id: "j6", role: "React Native Developer", company: "Mobilia", location: "Barcelona", mode: "Remoto", category: "Desarrollo" },
  ];

  const COMPANIES = [
    { name: "Tech Company", sector: "Software", openings: 12 },
    { name: "Security Corp", sector: "Ciberseguridad", openings: 5 },
    { name: "DataForge", sector: "IA y datos", openings: 8 },
    { name: "CloudNine", sector: "Cloud y DevOps", openings: 4 },
    { name: "Mobilia", sector: "Apps móviles", openings: 3 },
    { name: "Nordic Startup", sector: "Fintech", openings: 6 },
  ];

  function monogramFor(name) {
    const words = name.split(" ").filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }


  /*
   * =========================================
   * RENDER: OFERTAS + FILTROS
   * =========================================
   */

  const jobList = $("#job-list");
  const jobFilters = $("#job-filters");
  let activeFilter = "Todas";

  function renderJobs() {
    if (!jobList) return;

    const jobs =
      activeFilter === "Todas"
        ? JOBS
        : JOBS.filter((job) => job.category === activeFilter);

    if (jobs.length === 0) {
      jobList.innerHTML = `<p class="job-list-empty">No hay ofertas en esta categoría todavía.</p>`;
      return;
    }

    jobList.innerHTML = jobs
      .map(
        (job) => `
          <a href="/ofertas/${job.id}" class="job-row">
            <span class="job-row-logo">${monogramFor(job.company)}</span>
            <span class="job-row-body">
              <h3>${job.role}</h3>
              <p>${job.company} · ${job.location}</p>
            </span>
            <span class="job-row-mode">${job.mode}</span>
            <span class="job-row-arrow" aria-hidden="true">→</span>
          </a>
        `
      )
      .join("");
  }

  jobFilters?.addEventListener("click", (event) => {
    const chip = event.target.closest(".job-filter-chip");
    if (!chip) return;

    activeFilter = chip.dataset.filter;

    $$(".job-filter-chip", jobFilters).forEach((el) => {
      el.classList.toggle("is-active", el === chip);
    });

    renderJobs();
  });

  renderJobs();


  /*
   * =========================================
   * RENDER: EMPRESAS
   * =========================================
   */

  const companyGrid = $("#company-grid");

  function renderCompanies() {
    if (!companyGrid) return;

    companyGrid.innerHTML = COMPANIES.map(
      (company) => `
        <article class="company-card">
          <span class="company-logo">${monogramFor(company.name)}</span>
          <h3>${company.name}</h3>
          <p>${company.sector}</p>
          <span class="company-openings">${company.openings} ofertas abiertas</span>
        </article>
      `
    ).join("");
  }

  renderCompanies();


  /*
   * =========================================
   * MOBILE NAVIGATION
   * =========================================
   */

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


  /*
   * =========================================
   * SCROLL REVEAL
   * =========================================
   */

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


  /*
   * =========================================
   * NEWSLETTER
   * =========================================
   */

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

    // El reto no necesita backend: solo mostramos el estado visual.
    formNote.textContent = "¡Listo! Te has apuntado a la newsletter.";
    formNote.classList.add("success");
    newsletterForm.reset();
  });


  /*
   * =========================================
   * DYNAMIC YEAR
   * =========================================
   */

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /*
   * =========================================
   * HEADER SCROLL STATE
   * =========================================
   */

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


  /*
   * =========================================
   * CODE CARD TILT
   * =========================================
   * Solo se activa en dispositivos que soportan hover real.
   */

  const canHover = window.matchMedia("(hover: hover)").matches;
  const codeCard = $("#code-card");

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
})();