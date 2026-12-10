(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Scroll progress + cinematic reveal.
  const progress = $("#scrollProgress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => observer.observe(el));

  // Mobile navigation.
  const menuToggle = $("#menuToggle");
  const nav = $("#mainNav");
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  $$("a", nav).forEach((link) => link.addEventListener("click", () => nav.classList.remove("open")));

  // Hidden blade interaction: a short full-screen Animus-style activation.
  const bladeBtn = $("#bladeBtn");
  const bladeFlash = $("#bladeFlash");
  let bladeTimer;
  bladeBtn.addEventListener("click", () => {
    bladeFlash.classList.add("active");
    clearTimeout(bladeTimer);
    bladeTimer = setTimeout(() => bladeFlash.classList.remove("active"), 1450);
  });
  bladeFlash.addEventListener("click", () => bladeFlash.classList.remove("active"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      bladeFlash.classList.remove("active");
    }
  });

  // Subtle cursor aura on devices that have a fine pointer.
  if (window.matchMedia("(pointer:fine)").matches) {
    const glow = $(".cursor-glow");
    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // Gentle parallax on the hero image, disabled for reduced-motion users.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const hero = $(".hero-backdrop");
    window.addEventListener("scroll", () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        hero.style.backgroundPosition = `center ${24 + window.scrollY * 0.025}%`;
      }
    }, { passive: true });
  }
})();