(() => {
  "use strict";

  const source = document.querySelector("#case-copy");
  if (!source) return;

  document.documentElement.classList.add("js");

  const copy = JSON.parse(source.textContent);
  let saved;
  try { saved = localStorage.getItem("ddc-language"); } catch { /* Default to Russian. */ }
  let lang = saved === "en" ? "en" : "ru";
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const get = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  const mainNav = document.querySelector("#mainNav");
  const menuButton = document.querySelector("#menuButton");
  let lightbox = null;
  let lightboxOpener = null;

  function closeLabel() {
    return lang === "en" ? "Close image" : "Закрыть изображение";
  }

  function ensureLightbox() {
    if (lightbox || typeof HTMLDialogElement === "undefined") return lightbox;
    lightbox = document.createElement("dialog");
    lightbox.className = "case-lightbox";
    lightbox.setAttribute("aria-label", lang === "en" ? "Image preview" : "Просмотр изображения");
    lightbox.innerHTML = `
      <button class="case-lightbox-close" type="button" aria-label="${closeLabel()}">×</button>
      <figure>
        <img alt="">
        <figcaption></figcaption>
      </figure>
    `;
    document.body.append(lightbox);
    lightbox.querySelector(".case-lightbox-close").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => {
      lightboxOpener?.focus({ preventScroll: true });
      lightboxOpener = null;
    });
    return lightbox;
  }

  function openLightbox(link) {
    const dialog = ensureLightbox();
    if (!dialog || typeof dialog.showModal !== "function") return;
    const image = link.querySelector("img");
    const describedBy = link.getAttribute("aria-describedby");
    const caption = describedBy ? document.getElementById(describedBy)?.textContent.trim() : "";
    const dialogImage = dialog.querySelector("img");
    dialog.querySelector("figcaption").textContent = caption || image?.alt || "";
    dialogImage.src = link.href;
    dialogImage.alt = image?.alt || "";
    dialog.querySelector(".case-lightbox-close").setAttribute("aria-label", closeLabel());
    dialog.setAttribute("aria-label", lang === "en" ? "Image preview" : "Просмотр изображения");
    lightboxOpener = link;
    dialog.showModal();
    dialog.querySelector(".case-lightbox-close").focus();
  }

  function initializeLightbox() {
    all("[data-case-lightbox]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (!ensureLightbox()) return;
        event.preventDefault();
        openLightbox(link);
      });
    });
  }

  function updateMenuButton() {
    if (!mainNav || !menuButton) return;
    const open = mainNav.classList.contains("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? copy[lang].menu.close : copy[lang].menu.open;
  }

  function closeMenu() {
    if (!mainNav) return;
    mainNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    updateMenuButton();
  }

  function setLanguage(next) {
    lang = next === "en" ? "en" : "ru";
    try { localStorage.setItem("ddc-language", lang); } catch { /* Tab only. */ }
    document.documentElement.lang = lang;
    const en = lang === "en";
    const labels = [
      [".brand", en ? "DDC home" : "DDC — на главную"],
      ["#mainNav", en ? "Main navigation" : "Основная навигация"],
      [".language", en ? "Language" : "Язык"],
      [".breadcrumbs", en ? "Breadcrumbs" : "Хлебные крошки"],
      [".footer-links", en ? "Footer navigation" : "Навигация в подвале"]
    ];
    for (const [selector, label] of labels) {
      document.querySelector(selector)?.setAttribute("aria-label", label);
    }
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.content = en ? "en_GB" : "ru_RU";
    document.title = copy[lang].title;
    document.querySelector('meta[name="description"]').content = copy[lang].description;
    document.querySelector('meta[property="og:title"]').content = copy[lang].title;
    document.querySelector('meta[property="og:description"]').content = copy[lang].description;
    document.querySelector('meta[name="twitter:title"]').content = copy[lang].title;
    document.querySelector('meta[name="twitter:description"]').content = copy[lang].description;

    all("[data-i18n]").forEach((element) => {
      const value = get(copy[lang], element.dataset.i18n);
      if (typeof value === "string") element.textContent = value;
    });
    all("[data-i18n-html]").forEach((element) => {
      const value = get(copy[lang], element.dataset.i18nHtml);
      if (typeof value === "string") element.innerHTML = value;
    });
    all("[data-i18n-alt]").forEach((element) => {
      const value = get(copy[lang], element.dataset.i18nAlt);
      if (typeof value === "string") element.alt = value;
    });
    all("[data-i18n-aria]").forEach((element) => {
      const value = get(copy[lang], element.dataset.i18nAria);
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });
    all("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    updateMenuButton();
  }

  function initializeReveal() {
    all(".reveal-group").forEach((group) => {
      [...group.children].forEach((child, index) => {
        child.classList.add("reveal");
        child.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 55}ms`);
      });
    });
    const elements = all(".reveal");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    elements.forEach((element) => observer.observe(element));
  }

  all("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  menuButton?.addEventListener("click", () => {
    const open = !mainNav.classList.contains("is-open");
    mainNav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    updateMenuButton();
  });
  all("#mainNav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  setLanguage(lang);
  initializeReveal();
  initializeLightbox();
})();
