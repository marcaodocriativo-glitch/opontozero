// smooth.js — custom cursor + checkout links
// (Smooth scroll handled by motion.js + Lenis)

(function () {
  const CHECKOUT_URL = "https://pay.hub.la/RXtgAeYzo4vN6Llr5ijc";
  window.PONTO_ZERO_CHECKOUT = CHECKOUT_URL;

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    const HOVER_SELECTORS = "a, button, [role='button'], .btn, .obj-toggle, .faq-toggle, .nav-logo, .testimonial-card, .benefit, .pain-item, .price-card, .obj-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(HOVER_SELECTORS)) ring.classList.add("hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest && e.target.closest(HOVER_SELECTORS)) ring.classList.remove("hover");
    });

    function cursorLoop() {
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(cursorLoop);
    }
    requestAnimationFrame(cursorLoop);
  }

  /* ========================================================================
     CHECKOUT URL — apply to all "data-checkout" links
     ======================================================================== */
  function applyCheckoutLinks() {
    document.querySelectorAll("[data-checkout]").forEach((el) => {
      el.setAttribute("href", CHECKOUT_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }
  setTimeout(applyCheckoutLinks, 100);
  setTimeout(applyCheckoutLinks, 600);
  setTimeout(applyCheckoutLinks, 1500);
})();
