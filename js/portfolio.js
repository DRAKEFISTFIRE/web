// ─────────────────────────────────────────────────────────────
// PROJECT NAVIGATION
// ─────────────────────────────────────────────────────────────

function goToProject(event, id) {
  // Evita que el click se propague a elementos padre.
  if (event) {
    event.stopPropagation();
  }

  window.location.href =
    'project.html?id=' + encodeURIComponent(id);
}


// ─────────────────────────────────────────────────────────────
// CURSOR — EDITORIAL CROSS
// ─────────────────────────────────────────────────────────────

(function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');

  if (!cursor || !ring) return;

  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

  if (!finePointer) return;

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  // ───────────────────────────────────────────────────────────
  // LIMPIAMOS LA ESTRUCTURA VISUAL ANTERIOR
  // ───────────────────────────────────────────────────────────

  cursor.innerHTML = '';

  ring.innerHTML = `
    <span class="cursor-corner cursor-corner-tl"></span>
    <span class="cursor-corner cursor-corner-tr"></span>
    <span class="cursor-corner cursor-corner-br"></span>
    <span class="cursor-corner cursor-corner-bl"></span>

    <span class="cursor-label"></span>
  `;


  const ringLabel =
    ring.querySelector('.cursor-label');


  // ───────────────────────────────────────────────────────────
  // CSS DEL NUEVO CURSOR
  // ───────────────────────────────────────────────────────────

  if (!document.getElementById('editorial-cursor-style')) {

    const style =
      document.createElement('style');

    style.id =
      'editorial-cursor-style';

    style.textContent = `

      @media (hover: hover) and (pointer: fine) {

        html {
          cursor: none !important;
        }

        html *,
        html a,
        html button,
        html input,
        html textarea,
        html select {
          cursor: none !important;
        }


        /* ─────────────────────────────
           PUNTO CENTRAL
        ───────────────────────────── */

        #cursor {
          position: fixed !important;

          left: 0 !important;
          top: 0 !important;

          width: 5px !important;
          height: 5px !important;

          margin: 0 !important;

          background: #111 !important;

          border-radius: 0 !important;

          opacity: 0 !important;

          pointer-events: none !important;

          z-index: 2147483647 !important;

          transform:
            translate3d(
              var(--x),
              var(--y),
              0
            )
            translate(-50%, -50%) !important;

          transition:
            opacity .15s ease;
        }


        #cursor.is-visible {
          opacity: 1 !important;
        }


        #cursor.is-idle {
          opacity: 0 !important;
        }


        /* ─────────────────────────────
           CRUZ
        ───────────────────────────── */

        #cursor::before,
        #cursor::after {

          content: "";

          position: absolute;

          background: #111;

          display: block;
        }


        #cursor::before {

          width: 25px;
          height: 1px;

          left: 50%;
          top: 50%;

          transform:
            translate(-50%, -50%);
        }


        #cursor::after {

          width: 1px;
          height: 25px;

          left: 50%;
          top: 50%;

          transform:
            translate(-50%, -50%);
        }


        /* ─────────────────────────────
           MARCO
        ───────────────────────────── */

        #cursor-ring {

          position: fixed !important;

          left: 0 !important;
          top: 0 !important;

          width: 64px !important;
          height: 64px !important;

          margin: 0 !important;

          padding: 0 !important;

          border: none !important;

          border-radius: 0 !important;

          background: transparent !important;

          box-shadow: none !important;

          opacity: 0 !important;

          pointer-events: none !important;

          z-index: 2147483646 !important;

          transform:
            translate3d(
              var(--ring-x),
              var(--ring-y),
              0
            )
            translate(-50%, -50%)
            scale(.65) !important;

          transition:
            opacity .2s ease,
            transform .25s
              cubic-bezier(.16, 1, .3, 1);
        }


        #cursor-ring.is-visible {
          opacity: 1 !important;
        }


        #cursor-ring.is-idle {
          opacity: 0 !important;
        }


        /* ─────────────────────────────
           ESQUINAS
        ───────────────────────────── */

        #cursor-ring .cursor-corner {

          position: absolute;

          width: 14px;
          height: 14px;

          border-color: #111;
          border-style: solid;

          display: block;
        }


        #cursor-ring .cursor-corner-tl {

          left: 0;
          top: 0;

          border-width:
            1px 0 0 1px;
        }


        #cursor-ring .cursor-corner-tr {

          right: 0;
          top: 0;

          border-width:
            1px 1px 0 0;
        }


        #cursor-ring .cursor-corner-br {

          right: 0;
          bottom: 0;

          border-width:
            0 1px 1px 0;
        }


        #cursor-ring .cursor-corner-bl {

          left: 0;
          bottom: 0;

          border-width:
            0 0 1px 1px;
        }


        /* ─────────────────────────────
           LABEL
        ───────────────────────────── */

        #cursor-ring .cursor-label {

          position: absolute;

          left: 50%;
          top: calc(100% + 10px);

          transform:
            translateX(-50%);

          color: #111;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 8px;

          font-weight: 700;

          line-height: 1;

          letter-spacing:
            .18em;

          white-space: nowrap;

          text-transform: uppercase;

          opacity: 0;

          transition:
            opacity .18s ease;
        }


        /* ─────────────────────────────
           HOVER
        ───────────────────────────── */

        #cursor.is-hovering {

          opacity: 0 !important;
        }


        #cursor-ring.is-hovering {

          opacity: 1 !important;

          transform:
            translate3d(
              var(--ring-x),
              var(--ring-y),
              0
            )
            translate(-50%, -50%)
            scale(1) !important;
        }


        #cursor-ring.is-hovering
        .cursor-label {

          opacity: 1;
        }


        /* ─────────────────────────────
           CLICK
        ───────────────────────────── */

        #cursor-ring.is-clicking {

          transform:
            translate3d(
              var(--ring-x),
              var(--ring-y),
              0
            )
            translate(-50%, -50%)
            scale(.78) !important;
        }


        #cursor-ring.is-clicking
        .cursor-corner {

          width: 20px;
          height: 20px;
        }


        /* ─────────────────────────────
           REDUCED MOTION
        ───────────────────────────── */

        @media (prefers-reduced-motion: reduce) {

          #cursor,
          #cursor-ring {

            transition: none !important;
          }
        }
      }
    `;

    document.head.appendChild(style);
  }


  // ───────────────────────────────────────────────────────────
  // CONFIG
  // ───────────────────────────────────────────────────────────

const CONFIG = {
  idleDelay: 3500,
  dotEase: reduceMotion ? 1 : 0.42,
  ringEase: reduceMotion ? 1 : 0.42,
  epsilon: 0.01
};


  // ───────────────────────────────────────────────────────────
  // LABELS
  // ───────────────────────────────────────────────────────────

  const LABELS = [

    {
      selector:
        '.project-card, .mobile-project-card, .project-detail-btn',

      text: 'VIEW'
    },

    {
      selector:
        'a[target="_blank"]',

      text: 'VISIT'
    },

    {
      selector:
        '.btn-primary, .hamburger-btn',

      text: 'GO'
    }
  ];


  // ───────────────────────────────────────────────────────────
  // INTERACTIVE
  // ───────────────────────────────────────────────────────────

  const HOVER_SELECTOR = [

    'a',
    'button',
    'select',
    'input',
    'textarea',

    '[role="link"]',
    '[role="button"]',

    '.tab-btn',
    '.mnl',
    '.skill-row',
    '.soft-cell',
    '.craft-principle'

  ].join(',');


  // ───────────────────────────────────────────────────────────
  // STATE
  // ───────────────────────────────────────────────────────────

  const pointer = {

    x: window.innerWidth / 2,
    y: window.innerHeight / 2

  };


  const dot = {

    x: pointer.x,
    y: pointer.y

  };


  const ringPosition = {

    x: pointer.x,
    y: pointer.y

  };


  let isVisible = false;

  let isHovering = false;

  let isClicking = false;

  let idleTimer = 0;

  let rafId = 0;


  // ───────────────────────────────────────────────────────────
  // HELPERS
  // ───────────────────────────────────────────────────────────

  function isElement(target) {

    return target instanceof Element;

  }


  function getHoverState(target) {

    if (!isElement(target)) {
      return null;
    }


    // Primero labels específicos.
    for (const item of LABELS) {

      const element =
        target.closest(
          item.selector
        );

      if (element) {
        return item.text;
      }
    }


    // Después cualquier interactivo.
    if (
      target.closest(
        HOVER_SELECTOR
      )
    ) {
      return '';
    }


    return null;
  }


  // ───────────────────────────────────────────────────────────
  // VISIBILITY
  // ───────────────────────────────────────────────────────────

  function showCursor() {

    if (isVisible) return;

    isVisible = true;

    cursor.classList.add(
      'is-visible'
    );

    ring.classList.add(
      'is-visible'
    );

    cursor.classList.remove(
      'is-idle'
    );

    ring.classList.remove(
      'is-idle'
    );
  }


  function hideCursor() {

    if (!isVisible) return;

    isVisible = false;

    cursor.classList.remove(
      'is-visible'
    );

    ring.classList.remove(
      'is-visible'
    );

    cursor.classList.add(
      'is-idle'
    );

    ring.classList.add(
      'is-idle'
    );

    clearHover();
  }


  function resetIdleTimer() {

    window.clearTimeout(
      idleTimer
    );

    idleTimer =
      window.setTimeout(
        () => {
          hideCursor();
        },
        CONFIG.idleDelay
      );
  }


  // ───────────────────────────────────────────────────────────
  // HOVER
  // ───────────────────────────────────────────────────────────

  function setHover(label) {

    const shouldHover =
      label !== null;


    if (
      shouldHover === isHovering &&
      (
        !shouldHover ||
        ringLabel?.textContent === label
      )
    ) {
      return;
    }


    isHovering =
      shouldHover;


    cursor.classList.toggle(
      'is-hovering',
      shouldHover
    );


    ring.classList.toggle(
      'is-hovering',
      shouldHover
    );


    if (ringLabel) {

      ringLabel.textContent =
        shouldHover
          ? label
          : '';
    }
  }


  function clearHover() {

    if (!isHovering) return;

    isHovering = false;


    cursor.classList.remove(
      'is-hovering'
    );


    ring.classList.remove(
      'is-hovering'
    );


    if (ringLabel) {
      ringLabel.textContent = '';
    }
  }


  // ───────────────────────────────────────────────────────────
  // POINTER MOVE
  // ───────────────────────────────────────────────────────────

  function handlePointerMove(event) {

    pointer.x =
      event.clientX;

    pointer.y =
      event.clientY;


    showCursor();

    resetIdleTimer();


    const target =
      isElement(event.target)
        ? event.target
        : null;


    setHover(
      target
        ? getHoverState(target)
        : null
    );
  }


  document.addEventListener(
    'pointermove',
    handlePointerMove,
    {
      passive: true
    }
  );


  // ───────────────────────────────────────────────────────────
  // POINTER ENTER / LEAVE
  // ───────────────────────────────────────────────────────────

  document.addEventListener(
    'pointerover',
    (event) => {

      if (
        event.pointerType !== 'mouse'
      ) {
        return;
      }

      showCursor();

      resetIdleTimer();
    },
    {
      passive: true
    }
  );


  document.addEventListener(
    'pointerout',
    (event) => {

      if (
        event.pointerType !== 'mouse'
      ) {
        return;
      }


      if (
        event.relatedTarget
      ) {
        return;
      }


      hideCursor();
    },
    {
      passive: true
    }
  );


  window.addEventListener(
    'mouseout',
    (event) => {

      if (
        event.relatedTarget
      ) {
        return;
      }

      hideCursor();
    },
    {
      passive: true
    }
  );


  // ───────────────────────────────────────────────────────────
  // BLUR / FOCUS
  // ───────────────────────────────────────────────────────────

  window.addEventListener(
    'blur',
    hideCursor
  );


  window.addEventListener(
    'focus',
    () => {
      clearHover();
    }
  );


  // ───────────────────────────────────────────────────────────
  // CLICK
  // ───────────────────────────────────────────────────────────

  function startClick() {

    isClicking = true;

    ring.classList.add(
      'is-clicking'
    );
  }


  function endClick() {

    if (!isClicking) return;

    isClicking = false;

    ring.classList.remove(
      'is-clicking'
    );
  }


  document.addEventListener(
    'pointerdown',
    (event) => {

      if (
        event.pointerType !== 'mouse'
      ) {
        return;
      }

      startClick();
    },
    {
      passive: true
    }
  );


  document.addEventListener(
    'pointerup',
    (event) => {

      if (
        event.pointerType !== 'mouse'
      ) {
        return;
      }

      endClick();
    },
    {
      passive: true
    }
  );


  document.addEventListener(
    'pointercancel',
    endClick,
    {
      passive: true
    }
  );


  window.addEventListener(
    'blur',
    endClick
  );


  // ───────────────────────────────────────────────────────────
  // ANIMATION
  // ───────────────────────────────────────────────────────────

function animateCursor() {

  dot.x +=
    (pointer.x - dot.x) *
    CONFIG.dotEase;

  dot.y +=
    (pointer.y - dot.y) *
    CONFIG.dotEase;


  // EL HUD USA EXACTAMENTE LA MISMA POSICIÓN
  ringPosition.x = dot.x;
  ringPosition.y = dot.y;


  cursor.style.setProperty(
    '--x',
    `${dot.x}px`
  );

  cursor.style.setProperty(
    '--y',
    `${dot.y}px`
  );


  ring.style.setProperty(
    '--ring-x',
    `${dot.x}px`
  );

  ring.style.setProperty(
    '--ring-y',
    `${dot.y}px`
  );


  rafId =
    requestAnimationFrame(
      animateCursor
    );
}

  // ───────────────────────────────────────────────────────────
  // INITIAL POSITION
  // ───────────────────────────────────────────────────────────

  cursor.style.setProperty(
    '--x',
    `${pointer.x}px`
  );

  cursor.style.setProperty(
    '--y',
    `${pointer.y}px`
  );


  ring.style.setProperty(
    '--ring-x',
    `${pointer.x}px`
  );

  ring.style.setProperty(
    '--ring-y',
    `${pointer.y}px`
  );


  // ───────────────────────────────────────────────────────────
  // START
  // ───────────────────────────────────────────────────────────

  rafId =
    requestAnimationFrame(
      animateCursor
    );


  // ───────────────────────────────────────────────────────────
  // CLEANUP
  // ───────────────────────────────────────────────────────────

  window.addEventListener(
    'beforeunload',
    () => {

      cancelAnimationFrame(
        rafId
      );

      window.clearTimeout(
        idleTimer
      );

    },
    {
      once: true
    }
  );

})();


// ─────────────────────────────────────────────────────────────
// STANDARDS MARQUEE
// ─────────────────────────────────────────────────────────────

(function initStandardsMarquee() {
  const track =
    document.getElementById('stdMarqueeTrack');

  if (!track) return;

  const tags = [
    'Clean Code',
    'DRY',
    'SOLID',
    'REST API',
    'Semantic HTML',
    'Conventional Commits',
    'Code Review',
    'Zero Bugs Shipped',
    'Lazy Loading',
    'WCAG AA',
    'Feature Branches',
    'Atomic PRs',
    'JWT Auth',
    'Input Sanitisation',
    'CSS Custom Properties',
    'Composable Architecture',
    'SQL Injection Prevention',
    'Mobile First',
    'Performance Budgets',
    'Type Safety',
    'Single Responsibility',
    'Open/Closed',
    'Dependency Injection',
    'No Side Effects',
    'Self-Documenting'
  ];

  // Dos copias = loop infinito.
  const fullTags = [
    ...tags,
    ...tags
  ];

  track.innerHTML = fullTags
    .map(
      (tag) => `
        <span class="mq-item">
          <span class="mq-dot"></span>
          ${tag}
        </span>
      `
    )
    .join('');
})();


// ─────────────────────────────────────────────────────────────
// STANDARDS COUNTERS
// ─────────────────────────────────────────────────────────────

(function initStandardsCounters() {
  const counters =
    document.querySelectorAll(
      '[data-std-target]'
    );

  if (!counters.length) return;


  function animateCounter(element) {
    const target =
      Number(element.dataset.stdTarget);

    const display =
      element.dataset.stdDisplay;


    // Valores especiales:
    // data-std-display="∞"
    // data-std-display="100%"
    // etc.
    if (display) {
      element.textContent = display;
      return;
    }


    if (!Number.isFinite(target)) {
      return;
    }


    // Si ya está en el valor final,
    // no creamos otro intervalo.
    if (
      Number(element.textContent) === target
    ) {
      return;
    }


    const duration = 1200;
    const startTime = performance.now();


    function updateCounter(now) {
      const elapsed =
        now - startTime;

      const progress =
        Math.min(
          elapsed / duration,
          1
        );


      // Ease-out cubic.
      const eased =
        1 - Math.pow(
          1 - progress,
          3
        );


      const value =
        Math.round(
          target * eased
        );


      element.textContent = value;


      if (progress < 1) {
        requestAnimationFrame(
          updateCounter
        );
      }
    }


    requestAnimationFrame(
      updateCounter
    );
  }


  const observer =
    new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          animateCounter(
            entry.target
          );

          obs.unobserve(
            entry.target
          );
        }
      },
      {
        threshold: 0.4
      }
    );


  counters.forEach(
    (counter) => {
      observer.observe(counter);
    }
  );
})();


// ─────────────────────────────────────────────────────────────
// STARS — LIMITADAS + LIGERAS
// ─────────────────────────────────────────────────────────────

(function initStars() {
  const starsContainer =
    document.getElementById('stars');

  if (!starsContainer) return;

  const MAX_STARS = 50;
  const STAR_INTERVAL = 350;
  const STAR_LIFETIME = 15000;


  function createStar() {
    // Control del número de elementos.
    if (
      starsContainer.childElementCount >=
      MAX_STARS
    ) {
      starsContainer.firstElementChild?.remove();
    }


    const star =
      document.createElement('div');

    star.className = 'star';


    // Algunas estrellas son más brillantes.
    if (Math.random() > 0.85) {
      star.classList.add('bright');
    }


    const x =
      Math.random() *
      window.innerWidth;

    const y =
      Math.random() *
      window.innerHeight;

    const size =
      1 +
      Math.random() * 2.5;


    star.style.transform =
      `translate3d(${x}px, ${y}px, 0)`;

    star.style.width =
      `${size}px`;

    star.style.height =
      `${size}px`;


    starsContainer.appendChild(
      star
    );


    // Limpieza automática.
    window.setTimeout(
      () => {
        star.remove();
      },
      STAR_LIFETIME
    );
  }


  // Creamos algunas inicialmente para evitar
  // que la pantalla empiece completamente vacía.
  for (let i = 0; i < 12; i++) {
    createStar();
  }


  window.setInterval(
    createStar,
    STAR_INTERVAL
  );
})();


// ─────────────────────────────────────────────────────────────
// NAV SCROLL — THROTTLED
// ─────────────────────────────────────────────────────────────

(function initNavScroll() {
  const nav =
    document.getElementById('nav');

  if (!nav) return;


  let lastScroll = 0;
  let ticking = false;


  function updateNav() {
    nav.classList.toggle(
      'scrolled',
      lastScroll > 80
    );

    ticking = false;
  }


  window.addEventListener(
    'scroll',
    () => {
      lastScroll =
        window.scrollY;


      if (ticking) {
        return;
      }


      ticking = true;


      requestAnimationFrame(
        updateNav
      );
    },
    {
      passive: true
    }
  );


  // Estado inicial.
  nav.classList.toggle(
    'scrolled',
    window.scrollY > 80
  );
})();


// ─────────────────────────────────────────────────────────────
// REVEAL ON SCROLL — ONE SHOT
// ─────────────────────────────────────────────────────────────

(function initReveal() {
  const revealElements =
    document.querySelectorAll(
      '.reveal'
    );

  if (!revealElements.length) return;


  const observer =
    new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }


          const element =
            entry.target;


          element.classList.add(
            'visible'
          );


          const bars =
            element.querySelectorAll(
              '.skill-fill'
            );


          bars.forEach(
            (bar) => {
              const width =
                bar.dataset.w;


              if (
                width !== undefined
              ) {
                bar.style.width =
                  `${width}%`;
              }
            }
          );


          // One shot:
          // dejamos de observarlo.
          obs.unobserve(
            element
          );
        }
      },
      {
        threshold: 0.15
      }
    );


  revealElements.forEach(
    (element) => {
      observer.observe(
        element
      );
    }
  );
})();


// ─────────────────────────────────────────────────────────────
// TABS — CERO GLITCH
// ─────────────────────────────────────────────────────────────

function showTab(id, btn) {
  const panels =
    document.querySelectorAll(
      '.skills-panel'
    );

  const buttons =
    document.querySelectorAll(
      '.tab-btn'
    );


  // Cerramos todos los paneles.
  panels.forEach(
    (panel) => {
      panel.classList.remove(
        'active'
      );
    }
  );


  // Quitamos active de todos los botones.
  buttons.forEach(
    (button) => {
      button.classList.remove(
        'active'
      );
    }
  );


  const panel =
    document.getElementById(
      `tab-${id}`
    );


  // Evitamos errores.
  if (!panel || !btn) {
    return;
  }


  panel.classList.add(
    'active'
  );

  btn.classList.add(
    'active'
  );


  const bars =
    panel.querySelectorAll(
      '.skill-fill'
    );


  // Primero volvemos a 0%.
  bars.forEach(
    (bar) => {
      bar.style.width = '0%';
    }
  );


  // Dos frames:
  // 1. navegador pinta 0%
  // 2. navegador pinta el valor final
  // Resultado: animación limpia.
  requestAnimationFrame(
    () => {
      requestAnimationFrame(
        () => {
          bars.forEach(
            (bar) => {
              const width =
                bar.dataset.w;


              if (
                width !== undefined
              ) {
                bar.style.width =
                  `${width}%`;
              }
            }
          );
        }
      );
    }
  );
}


// ─────────────────────────────────────────────────────────────
// MOBILE NAV
// ─────────────────────────────────────────────────────────────

(function initMobileNav() {
  const hamburgerBtn =
    document.getElementById(
      'hamburgerBtn'
    );

  const mobileNav =
    document.getElementById(
      'mobileNav'
    );


  if (
    !hamburgerBtn ||
    !mobileNav
  ) {
    return;
  }


  function closeMobileNav() {
    mobileNav.classList.remove(
      'open'
    );

    hamburgerBtn.classList.remove(
      'open'
    );

    hamburgerBtn.setAttribute(
      'aria-expanded',
      'false'
    );

    mobileNav.setAttribute(
      'aria-hidden',
      'true'
    );
  }


  function toggleMobileNav() {
    const isOpen =
      mobileNav.classList.toggle(
        'open'
      );


    hamburgerBtn.classList.toggle(
      'open',
      isOpen
    );


    hamburgerBtn.setAttribute(
      'aria-expanded',
      String(isOpen)
    );


    mobileNav.setAttribute(
      'aria-hidden',
      String(!isOpen)
    );
  }


  hamburgerBtn.addEventListener(
    'click',
    toggleMobileNav
  );


  // Cerrar al pulsar un enlace del menú.
  mobileNav.addEventListener(
    'click',
    (event) => {
      const link =
        event.target.closest('a');

      if (!link) return;

      closeMobileNav();
    }
  );


  // ESC también cierra el menú.
  document.addEventListener(
    'keydown',
    (event) => {
      if (
        event.key === 'Escape' &&
        mobileNav.classList.contains('open')
      ) {
        closeMobileNav();
        hamburgerBtn.focus();
      }
    }
  );


  // Estado inicial correcto para accesibilidad.
  hamburgerBtn.setAttribute(
    'aria-expanded',
    'false'
  );

  mobileNav.setAttribute(
    'aria-hidden',
    'true'
  );
})();