// smooth.js — Lenis-style smooth scroll + custom cursor
// Loaded as plain JS (no Babel), runs after React mounts.

(function () {
  const CHECKOUT_URL = "https://pay.hub.la/RXtgAeYzo4vN6Llr5ijc";
  window.PONTO_ZERO_CHECKOUT = CHECKOUT_URL;

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     SMOOTH SCROLL — wheel-driven lerp on window.scrollY
     ======================================================================== */
  if (!isCoarsePointer && !reduceMotion) {
    let target = window.scrollY;
    let current = window.scrollY;
    const ease = 0.085;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const onWheel = (e) => {
      e.preventDefault();
      // Scale up a bit so it feels responsive
      target += e.deltaY * 1.0;
      target = Math.max(0, Math.min(maxScroll(), target));
    };
    window.addEventListener("wheel", onWheel, { passive: false });

    // Keep target synced when user uses keys / scrollbar / programmatic jumps
    window.addEventListener("keydown", (e) => {
      const keys = ["PageDown", "PageUp", "Home", "End", "ArrowDown", "ArrowUp", "Space"];
      if (keys.includes(e.code) || keys.includes(e.key)) {
        setTimeout(() => { target = window.scrollY; current = window.scrollY; }, 50);
      }
    });

    // Anchor links — animate target
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 60;
      target = Math.max(0, Math.min(maxScroll(), top));
    });

    function loop() {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.05) current = target;
      window.scrollTo(0, current);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ========================================================================
     CUSTOM CURSOR
     ======================================================================== */
  if (!isCoarsePointer && !reduceMotion) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let dx = mx, dy = my;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    window.addEventListener("mousedown", () => ring.classList.add("click"));
    window.addEventListener("mouseup", () => ring.classList.remove("click"));

    // Hover targets — buttons, links, accordion toggles, etc.
    const HOVER_SELECTORS = "a, button, [role='button'], .btn, .obj-toggle, .faq-toggle, .nav-logo, .testimonial-card, .benefit, .pain-item, .price-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(HOVER_SELECTORS)) ring.classList.add("hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest && e.target.closest(HOVER_SELECTORS)) ring.classList.remove("hover");
    });

    function cursorLoop() {
      // Dot: tight follow
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      // Ring: lagging follow
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(cursorLoop);
    }
    requestAnimationFrame(cursorLoop);
  }

  /* ========================================================================
     CTA URL — apply to all "data-checkout" links
     ======================================================================== */
  function applyCheckoutLinks() {
    document.querySelectorAll("[data-checkout]").forEach((el) => {
      el.setAttribute("href", CHECKOUT_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }
  // Initial + retry after React renders
  setTimeout(applyCheckoutLinks, 100);
  setTimeout(applyCheckoutLinks, 600);
  setTimeout(applyCheckoutLinks, 1500);
})();
