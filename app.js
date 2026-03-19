/* eslint-disable no-use-before-define */
(() => {
  const CONFIG = {
    // Put your real number in international format, e.g. "+351912345678"
    // Leave empty to keep the mockup safe (no fake numbers).
    phoneE164: "",
    whatsappNumber: "",
    whatsappMessage:
      "Olá PROVMOTO, preciso de transporte urgente para a minha moto. Local de pickup: ... / Modelo: ...",
    phoneDisplay: "a definir",
    companyName: "PROVMOTO",
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function setTextIfExists(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function telHref() {
    return CONFIG.phoneE164 ? `tel:${CONFIG.phoneE164}` : null;
  }

  function whatsappHref() {
    if (!CONFIG.whatsappNumber) return null;
    const digitsOnly = CONFIG.whatsappNumber.replace(/[^\d]/g, "");
    if (!digitsOnly) return null;
    return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  }

  function bindConversionLinks() {
    const tel = telHref();
    const wa = whatsappHref();

    // Update visible phone text
    setTextIfExists("phoneDisplay", CONFIG.phoneDisplay || "a definir");
    setTextIfExists("footerPhone", CONFIG.phoneDisplay || "a definir");

    // Bind call + whatsapp CTA buttons
    $$(".js-call").forEach((a) => {
      if (!tel) {
        a.setAttribute("href", "#contact");
        a.setAttribute("aria-label", `Contactar ${CONFIG.companyName} (adicione o telefone real no app.js)`);
        return;
      }
      a.setAttribute("href", tel);
    });

    $$(".js-whatsapp").forEach((a) => {
      if (!wa) {
        a.setAttribute("href", "#contact");
        a.setAttribute("aria-label", `Enviar mensagem via WhatsApp (adicione o número real no app.js)`);
        return;
      }
      a.setAttribute("href", wa);
    });
  }

  function initStickyCTAs() {
    // Keep a single source of truth by reusing the same href binding.
    // (Sticky CTAs use the same js-* classes.)
    bindConversionLinks();
  }

  function revealOnScroll() {
    const els = $$("[data-reveal]");
    if (!els.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));
  }

  function initYear() {
    const year = new Date().getFullYear();
    const el = $("#year");
    if (el) el.textContent = String(year);
  }

  function initAnchorSmoothScroll() {
    // Mobile-first: keep smooth scrolling subtle.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    });
  }

  // Boot
  initYear();
  initStickyCTAs();
  revealOnScroll();
  initAnchorSmoothScroll();
})();

