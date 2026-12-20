/**
 * ============================================================================
 *  MOTION CONTROLLER — Powered by Motion (Framer Motion's vanilla JS engine)
 * ============================================================================
 *  Coordinates hero entrance, scroll progress hairline, subtle portrait
 *  parallax, staggered section reveals, and modal transitions.
 *  Falls back gracefully to IntersectionObserver + Web Animations API offline.
 * ============================================================================
 */

window.MotionController = (function () {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const EASE = [0.22, 1, 0.36, 1];
  let revealObserver = null;

  function getEngine() {
    return window.Motion && typeof window.Motion.animate === "function"
      ? window.Motion
      : null;
  }

  function animateElement(el, keyframes, options) {
    if (!el || prefersReduced) {
      if (el) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
      return null;
    }

    const M = getEngine();
    if (M) {
      return M.animate(el, keyframes, options);
    }

    // Native Web Animations API fallback
    if (typeof el.animate === "function") {
      const durationMs = Math.round((options.duration || 0.55) * 1000);
      const delayMs = Math.round((options.delay || 0) * 1000);
      const frames = [];
      const keys = Object.keys(keyframes);
      const count = Math.max(
        ...keys.map((k) => (Array.isArray(keyframes[k]) ? keyframes[k].length : 1))
      );
      for (let i = 0; i < count; i++) {
        const frame = {};
        keys.forEach((k) => {
          const v = keyframes[k];
          frame[k] = Array.isArray(v) ? v[Math.min(i, v.length - 1)] : v;
        });
        frames.push(frame);
      }
      const anim = el.animate(frames, {
        duration: durationMs,
        delay: delayMs,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      });
      anim.onfinish = () => {
        el.style.opacity = "1";
        el.style.transform = "none";
      };
      return anim;
    }

    el.style.opacity = "1";
    el.style.transform = "none";
    return null;
  }

  function initHeroEntrance() {
    const items = Array.from(document.querySelectorAll("[data-hero-item]"));
    const media = document.getElementById("heroMedia");

    if (prefersReduced) {
      items.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      if (media) {
        media.style.opacity = "1";
        media.style.transform = "none";
      }
      return;
    }

    const M = getEngine();
    if (M && typeof M.stagger === "function") {
      items.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(16px)";
      });
      M.animate(
        items,
        { opacity: [0, 1], y: [16, 0] },
        { duration: 0.6, delay: M.stagger(0.065), ease: EASE }
      );
    } else {
      items.forEach((el, i) => {
        el.style.opacity = "0";
        animateElement(
          el,
          { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] },
          { duration: 0.55, delay: i * 0.06 }
        );
      });
    }

    if (media) {
      media.style.opacity = "0";
      if (M) {
        M.animate(
          media,
          { opacity: [0, 1], scale: [0.96, 1], y: [18, 0] },
          { duration: 0.72, delay: 0.14, ease: EASE }
        );
      } else {
        animateElement(
          media,
          {
            opacity: [0, 1],
            transform: ["translateY(18px) scale(0.96)", "translateY(0px) scale(1)"],
          },
          { duration: 0.7, delay: 0.12 }
        );
      }
    }
  }

  function initScrollEffects() {
    const progressBar = document.getElementById("scrollProgressBar");
    const header = document.getElementById("siteHeader");
    const portraitWrapper = document.querySelector(".portrait-wrapper");

    const updateHeaderState = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    if (prefersReduced) return;

    const M = getEngine();
    if (M && typeof M.scroll === "function") {
      if (progressBar) {
        M.scroll(
          M.animate(progressBar, { scaleX: [0, 1] }, { ease: "linear" })
        );
      }
      if (portraitWrapper) {
        M.scroll(
          M.animate(portraitWrapper, { y: [0, 26] }, { ease: "linear" }),
          { target: document.querySelector(".hero"), offset: ["start start", "end start"] }
        );
      }
    } else {
      // Smooth requestAnimationFrame fallback
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const doc = document.documentElement;
          const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
          if (progressBar) {
            progressBar.style.transform = `scaleX(${progress})`;
          }
          if (portraitWrapper && window.scrollY < 900) {
            const shift = Math.min(26, window.scrollY * 0.04);
            portraitWrapper.style.transform = `translate3d(0, ${shift}px, 0)`;
          }
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function observeReveals() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    const targets = Array.from(document.querySelectorAll(".reveal"));
    if (!targets.length) return;

    if (prefersReduced) {
      targets.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const M = getEngine();
    const revealEl = (el, delay = 0) => {
      if (el.dataset.revealed === "true") return;
      el.dataset.revealed = "true";
      if (M) {
        M.animate(
          el,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.56, delay, ease: EASE }
        );
      } else {
        animateElement(
          el,
          { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] },
          { duration: 0.54, delay }
        );
      }
    };

    // Prepare initial hidden state only for elements below the fold
    const foldY = window.innerHeight * 0.96;
    targets.forEach((el) => {
      if (el.dataset.revealed === "true") return;
      const rect = el.getBoundingClientRect();
      if (rect.top < foldY && rect.bottom > 0) {
        el.dataset.revealed = "true";
        el.style.opacity = "1";
      } else {
        el.style.opacity = "0";
      }
    });

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          let staggerIdx = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealEl(entry.target, Math.min(staggerIdx * 0.055, 0.28));
              staggerIdx++;
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      targets.forEach((el) => {
        if (el.dataset.revealed !== "true") {
          revealObserver.observe(el);
        }
      });
    } else {
      targets.forEach((el) => revealEl(el));
    }
  }

  function animateModalOpen(dialog) {
    if (!dialog || prefersReduced) return;
    const M = getEngine();
    if (M) {
      M.animate(
        dialog,
        { opacity: [0, 1], scale: [0.94, 1], y: [14, 0] },
        { duration: 0.28, ease: EASE }
      );
    } else {
      animateElement(
        dialog,
        {
          opacity: [0, 1],
          transform: ["translateY(14px) scale(0.95)", "translateY(0) scale(1)"],
        },
        { duration: 0.26 }
      );
    }
  }

  function animatePopupIn(el) {
    if (!el || prefersReduced) return;
    const M = getEngine();
    if (M) {
      M.animate(
        el,
        { opacity: [0, 1], y: [22, 0], scale: [0.97, 1] },
        { duration: 0.36, ease: EASE }
      );
    } else {
      animateElement(
        el,
        {
          opacity: [0, 1],
          transform: ["translateY(22px) scale(0.97)", "translateY(0) scale(1)"],
        },
        { duration: 0.32 }
      );
    }
  }

  function init() {
    initHeroEntrance();
    initScrollEffects();
    observeReveals();
  }

  return {
    init,
    observeReveals,
    animateModalOpen,
    animatePopupIn,
  };
})();
