(() => {
  "use strict";


  /*
   * =========================================
   * DOM HELPERS
   * =========================================
   */

  const $ = (selector, scope = document) =>
    scope.querySelector(selector);

  const $$ = (selector, scope = document) =>
    [...scope.querySelectorAll(selector)];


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

    navMenu?.classList.toggle(
      "is-open",
      open
    );

    navToggle?.setAttribute(
      "aria-expanded",
      String(open)
    );

    navToggle?.setAttribute(
      "aria-label",
      open
        ? "Cerrar menú"
        : "Abrir menú"
    );

  };


  navToggle?.addEventListener(
    "click",
    () => {

      setNavigation(!navOpen);

    }
  );


  $$(".nav-menu a").forEach((link) => {

    link.addEventListener(
      "click",
      () => setNavigation(false)
    );

  });


  document.addEventListener(
    "keydown",
    (event) => {

      if (event.key === "Escape") {

        setNavigation(false);

      }

    }
  );


  /*
   * =========================================
   * SCROLL REVEAL
   * =========================================
   */

  const revealElements =
    $$(".reveal");


  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add(
            "is-visible"
          );

          observer.unobserve(
            entry.target
          );

        });

      },
      {
        threshold: 0.12
      }
    );


  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });


  /*
   * =========================================
   * NEWSLETTER
   * =========================================
   */

  const newsletterForm =
    $("#newsletter-form");

  const emailInput =
    $("#email");

  const formNote =
    $("#form-note");


  newsletterForm?.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      const email =
        emailInput.value.trim();


      formNote.classList.remove(
        "success",
        "error"
      );


      /*
       * Validación
       */

      if (
        !email ||
        !emailInput.checkValidity()
      ) {

        formNote.textContent =
          "Introduce un email válido para continuar.";

        formNote.classList.add(
          "error"
        );

        emailInput.focus();

        return;

      }


      /*
       * Simulación de envío.
       *
       * El reto no necesita backend,
       * así que solamente mostramos
       * el estado visual.
       */

      formNote.textContent =
        "¡Listo! Te has apuntado a la newsletter.";

      formNote.classList.add(
        "success"
      );


      newsletterForm.reset();

    }
  );


  /*
   * =========================================
   * DYNAMIC YEAR
   * =========================================
   */

  const year =
    $("#year");


  if (year) {

    year.textContent =
      new Date().getFullYear();

  }


  /*
   * =========================================
   * HEADER SCROLL STATE
   * =========================================
   */

  const header =
    $(".site-header");


  let ticking = false;


  const updateHeader = () => {

    if (!header) {
      return;
    }

    if (window.scrollY > 20) {

      header.style.background =
        "rgba(8, 9, 12, 0.92)";

    } else {

      header.style.background =
        "rgba(8, 9, 12, 0.72)";

    }

    ticking = false;

  };


  window.addEventListener(
    "scroll",
    () => {

      if (!ticking) {

        window.requestAnimationFrame(
          updateHeader
        );

        ticking = true;

      }

    },
    {
      passive: true
    }
  );


  /*
   * =========================================
   * CARD TILT
   * =========================================
   *
   * Solo se activa en dispositivos
   * que soportan hover.
   */

  const canHover =
    window.matchMedia(
      "(hover: hover)"
    ).matches;


  const codeCard =
    $(".code-card");


  if (canHover && codeCard) {

    codeCard.addEventListener(
      "mousemove",
      (event) => {

        const rect =
          codeCard.getBoundingClientRect();


        const x =
          (event.clientX - rect.left) /
          rect.width;


        const y =
          (event.clientY - rect.top) /
          rect.height;


        const rotateY =
          (x - 0.5) * 10;


        const rotateX =
          (0.5 - y) * 8;


        codeCard.style.transform =
          `perspective(1000px)
           rotateY(${rotateY}deg)
           rotateX(${rotateX}deg)`;

      }
    );


    codeCard.addEventListener(
      "mouseleave",
      () => {

        codeCard.style.transform =
          `perspective(1000px)
           rotateY(-8deg)
           rotateX(3deg)`;

      }
    );

  }

})();