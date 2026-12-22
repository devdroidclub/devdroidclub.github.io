(() => {
  const id = 110906380;
  // Public site token from Cloudflare Web Analytics, not an API credential.
  const basicToken = "4c980717529a4d3892bb9ce12e3f27cf";
  if (basicToken) {
    const beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.dataset.cfBeacon = JSON.stringify({ token: basicToken, spa: false });
    document.head.append(beacon);
  }
  const key = "ddc-analytics-consent";
  // The earlier "accepted" choice only covered site analytics, not linking a visit to a brief.
  const accepted = "accepted-v2";
  const getChoice = () => {
    try {
      const saved = localStorage.getItem(key);
      return saved === accepted || saved === "rejected" ? saved : null;
    } catch { return null; }
  };
  let choice = getChoice();
  let active = false;
  const entryKey = "ddc-lead-entry";
  const tags = ["utm_source", "utm_medium", "utm_campaign"];
  let entry;

  function readEntry() {
    try { return JSON.parse(sessionStorage.getItem(entryKey)); } catch { return null; }
  }

  function captureEntry() {
    const referrer = /^https?:\/\//i.test(document.referrer) ? new URL(document.referrer) : null;
    const internal = referrer?.origin === location.origin;
    const navigation = performance.getEntriesByType?.("navigation")[0]?.type;
    if (internal || navigation === "reload" || navigation === "back_forward") {
      const previous = readEntry();
      if (previous?.landing) return previous;
    }
    const params = new URLSearchParams(location.search);
    const result = {
      landing: new URL(document.querySelector('link[rel="canonical"]')?.href || location.href).pathname,
      host: internal ? "" : referrer?.hostname.replace(/^www\./, "") || "",
      click: params.get("gclid") ? "Google Ads" : params.get("yclid") ? "Яндекс (yclid)" : ""
    };
    for (const tag of tags) {
      const value = params.get(tag)?.trim();
      if (/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,79}$/u.test(value || "") && !/\d{10,}/.test(value)) {
        result[tag] = value;
      }
    }
    try { sessionStorage.setItem(entryKey, JSON.stringify(result)); } catch { /* This page only. */ }
    return result;
  }

  function sourceLabel({ utm_source, utm_medium, utm_campaign, click, host }) {
    if (utm_source) return "UTM · " + [utm_source, utm_medium, utm_campaign].filter(Boolean).join(" / ");
    if (click) return click;
    if (!host) return "Прямой переход или источник неизвестен";
    if (/^(google\.(com|ru|co\.uk)|yandex\.(ru|com|by|kz)|ya\.ru|bing\.com|duckduckgo\.com)$/.test(host)) {
      return "Поисковая система · " + host;
    }
    if (/^(t\.me|telegram\.me|web\.telegram\.org)$/.test(host)) return "Telegram · " + host;
    return "Переход с " + host;
  }

  // Both forms use new FormData(form). Keep the source above potentially long project text.
  document.querySelector("#contactForm, #handoffForm")?.addEventListener("formdata", ({ formData }) => {
    if (choice !== accepted || !entry) return;
    formData.set("lead_source", sourceLabel(entry) + " · Вход " + entry.landing);
    for (const tag of tags) {
      if (entry[tag]) formData.set(tag, entry[tag]);
    }
  });
  const project = location.pathname.startsWith("/project/");
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "ddc-settings";
  (document.querySelector(".footer-bottom, .footer-inner > div, footer.wrap") || document.body).append(settings);
  const panel = document.createElement("aside");
  panel.id = "consentBanner";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "consentTitle");
  panel.innerHTML = `
    <button id="consentClose" type="button">×</button>
    <div><strong id="consentTitle"></strong><p></p><a href="/?privacy=1" target="_blank" rel="noopener"></a></div>
    <button id="analyticsAccept" type="button"></button>
    <button id="analyticsReject" type="button"></button>`;
  const firstSection = document.querySelector("main > #home, main > #project");
  if (firstSection) {
    firstSection.after(panel);
    panel.classList.add("consent-inline");
  } else {
    document.body.append(panel);
  }
  const find = selector => panel.querySelector(selector);
  function translate() {
    const en = document.documentElement.lang.startsWith("en");
    settings.textContent = en ? "Analytics settings" : "Настройки аналитики";
    find("strong").textContent = settings.textContent;
    find("p").textContent = en
      ? (basicToken ? "We count views without cookies. " : "") + "With your permission, we analyse visits and include how you found us with your enquiry."
      : (basicToken ? "Считаем просмотры без cookies. " : "") + "С вашего разрешения анализируем визиты и добавляем к заявке сведения о том, откуда вы пришли.";
    find("a").textContent = en ? "Privacy policy" : "Политика конфиденциальности";
    find("#analyticsAccept").textContent = en ? "Allow analytics" : "Разрешить аналитику";
    find("#analyticsReject").textContent = en ? "Necessary only" : "Только необходимые";
    find("#consentClose").ariaLabel = en ? "Close with current settings" : "Закрыть с текущими настройками";
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  function goal(name) {
    if (active) window.ym(id, "reachGoal", name);
  }
  window.ddcGoal = goal;
  function start() {
    if (active) return;
    active = true;
    window["disableYaCounter" + id] = false;
    window.ym = window.ym || function () { (window.ym.a ||= []).push(arguments); };
    window.ym.l = Date.now();
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + id;
    if (!document.querySelector('script[src="' + script.src + '"]')) document.head.append(script);
    window.ym(id, "init", { ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer",
      referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
    if (project) goal("project_open");
  }
  function apply(nextChoice) {
    choice = nextChoice;
    if (choice === accepted) {
      if (!entry) entry = captureEntry();
      start();
      return;
    }
    entry = null;
    try { sessionStorage.removeItem(entryKey); } catch { /* Storage unavailable. */ }
    if (active) {
      active = false;
      window.ym(id, "destruct");
      window["disableYaCounter" + id] = true;
    }
  }
  function close() {
    const restoreFocus = panel.contains(document.activeElement);
    panel.hidden = true;
    if (restoreFocus && !panel.classList.contains("consent-inline")) {
      settings.focus({ preventScroll: true });
    }
  }
  function choose(choice) {
    try { localStorage.setItem(key, choice); } catch { /* Current page only. */ }
    close();
    apply(choice);
  }
  settings.onclick = () => {
    panel.classList.remove("consent-inline");
    panel.hidden = false;
    find("#analyticsAccept").focus();
  };
  find("#analyticsAccept").onclick = () => choose(accepted);
  find("#analyticsReject").onclick = () => choose("rejected");
  function dismiss() {
    if (choice) close();
    else choose("rejected");
  }
  find("#consentClose").onclick = dismiss;
  panel.onkeydown = event => { if (event.key === "Escape") dismiss(); };
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      panel.hidden = Boolean(getChoice());
      apply(getChoice());
    }
  });
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link?.hostname !== "t.me") return;
    const account = link.pathname.split("/")[1].toLowerCase();
    if (account === "devdroidclub") goal("telegram_channel_click");
    if (account === "stasivstas") goal("telegram_click");
  }, true);
  window.addEventListener("pageshow", event => {
    if (event.persisted) apply(getChoice());
  });
  panel.hidden = Boolean(choice);
  apply(choice);
})();
