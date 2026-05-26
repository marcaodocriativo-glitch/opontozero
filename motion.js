// motion.js — Lenis + GSAP scroll effects
// Runs after React mounts and Lenis/GSAP CDNs load.

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  function ready() {
    return window.Lenis && window.gsap && window.ScrollTrigger && document.querySelector(".hero-headline");
  }

  function waitFor(fn, cb, tries = 80) {
    if (fn()) return cb();
    if (tries <= 0) return;
    setTimeout(() => waitFor(fn, cb, tries - 1), 100);
  }

  waitFor(ready, init);

  function init() {
    const { gsap, ScrollTrigger, Lenis } = window;
    gsap.registerPlugin(ScrollTrigger);

    /* ====================================================================
       LENIS — smooth scroll engine, drives ScrollTrigger
       ==================================================================== */
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      smoothWheel: true,
    });
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Anchor links honor lenis
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -60, duration: 1.4 });
    });

    /* ====================================================================
       VELOCITY-DRIVEN: ambient line drift
       ==================================================================== */
    const alTrack = document.querySelector(".ambient-lines .al-track");

    let velocity = 0;
    let alOffset = 0;

    lenis.on("scroll", ({ scroll, velocity: v }) => {
      velocity = v;
      // Ambient lines drift (offset moves opposite of scroll direction, slowly)
      alOffset = scroll * -0.08;
      if (alTrack) alTrack.style.transform = `translate3d(0, ${alOffset.toFixed(1)}px, 0)`;
    });

    /* ====================================================================
       HEADLINE SPLIT — words with stagger reveal (hero already animates;
       this enhances OTHER big headlines)
       ==================================================================== */
    function splitWords(el) {
      // Walk children; replace text nodes with word spans, keep element children
      const out = [];
      const walk = (node, parentSpan) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const text = child.textContent;
            const frag = document.createDocumentFragment();
            const parts = text.split(/(\s+)/);
            parts.forEach((p) => {
              if (/^\s+$/.test(p) || p === "") {
                frag.appendChild(document.createTextNode(p));
              } else {
                const wrap = document.createElement("span");
                wrap.className = "wsplit";
                wrap.style.display = "inline-block";
                wrap.style.willChange = "transform, filter, opacity";
                wrap.textContent = p;
                frag.appendChild(wrap);
                out.push(wrap);
              }
            });
            child.replaceWith(frag);
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            if (child.tagName === "BR") return;
            walk(child);
          }
        });
      };
      walk(el);
      return out;
    }

    // Apply to section titles (excluding hero — hero has its own animation)
    document.querySelectorAll(".section-title, .cta-final h2, .nicollas-header h3").forEach((el) => {
      // Skip if inside hero
      if (el.closest(".hero")) return;
      const words = splitWords(el);
      if (!words.length) return;
      gsap.set(words, { yPercent: 110, filter: "blur(14px)", opacity: 0 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        once: true,
        onEnter: () => {
          gsap.to(words, {
            yPercent: 0,
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.045,
          });
        },
      });
    });

    /* ====================================================================
       PARALLAX — portrait + big numbers + hero grid
       ==================================================================== */
    // Portrait inside Solution
    const portraitImg = document.querySelector(".portrait-frame img");
    if (portraitImg) {
      gsap.fromTo(
        portraitImg,
        { scale: 1.18, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: portraitImg.closest(".solution"),
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }

    // Hero grid background subtle pan
    const heroBg = document.querySelector(".hero-bg");
    if (heroBg) {
      gsap.fromTo(
        heroBg,
        { yPercent: 0 },
        {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }

    // Pain section numbers slide subtly (now on the stacked cards)
    document.querySelectorAll(".pain-num-big").forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.7, opacity: 0.3, filter: "blur(12px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el.closest(".pain-card"),
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    // Big 7 seal — scale+blur in
    const bigSeven = document.querySelector(".guarantee-seal .big-seven");
    if (bigSeven) {
      gsap.fromTo(
        bigSeven,
        { scale: 0.4, filter: "blur(30px)", opacity: 0 },
        {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1.6,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: bigSeven, start: "top 80%", once: true },
        }
      );
    }

    // Big "07" in proof bio
    document.querySelectorAll(".proof-bio .stat .num").forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.6, opacity: 0, filter: "blur(20px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    });

    // Price number scale-in (the counter already animates the value; just add a scale pop)
    const priceNum = document.querySelector(".price-main .num");
    if (priceNum) {
      gsap.fromTo(
        priceNum,
        { scale: 0.85, filter: "blur(12px)" },
        {
          scale: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: priceNum, start: "top 80%", once: true },
        }
      );
    }

    /* ====================================================================
       Refresh ScrollTrigger after images load
       ==================================================================== */
    window.addEventListener("load", () => ScrollTrigger.refresh());
    setTimeout(() => ScrollTrigger.refresh(), 1200);
    setTimeout(() => ScrollTrigger.refresh(), 3000);
  }
})();
