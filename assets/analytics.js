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
  const getChoice = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  let choice = getChoice();
  let active = false;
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
  document.body.append(panel);
  const find = selector => panel.querySelector(selector);
  function translate() {
    const en = document.documentElement.lang.startsWith("en");
    settings.textContent = en ? "Analytics settings" : "Настройки аналитики";
    find("strong").textContent = settings.textContent;
    find("p").textContent = en
      ? (basicToken ? "We count page views without cookies. With your permission, Yandex Metrika and Webvisor help us improve the site." : "With your permission, Yandex Metrika and Webvisor help us improve the site. Choose necessary only to keep optional analytics off.")
      : (basicToken ? "Мы считаем просмотры страниц без cookies. С вашего разрешения подключим Яндекс Метрику и Вебвизор, чтобы улучшать сайт." : "С вашего разрешения Яндекс Метрика и Вебвизор помогут нам улучшать сайт. Выберите «Только необходимые», чтобы отключить необязательную аналитику.");
    find("a").textContent = en ? "Privacy policy (RU)" : "Политика конфиденциальности";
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
    if (choice === "accepted") start();
    else if (active) {
      active = false;
      window.ym(id, "destruct");
      window["disableYaCounter" + id] = true;
    }
  }
  function close() {
    const restoreFocus = panel.contains(document.activeElement);
    panel.hidden = true;
    if (restoreFocus) settings.focus({ preventScroll: true });
  }
  function choose(choice) {
    try { localStorage.setItem(key, choice); } catch { /* Current page only. */ }
    close();
    apply(choice);
  }
  settings.onclick = () => {
    panel.hidden = false;
    find("#analyticsAccept").focus();
  };
  find("#analyticsAccept").onclick = () => choose("accepted");
  find("#analyticsReject").onclick = () => choose("rejected");
  function dismiss() {
    if (choice === "accepted" || choice === "rejected") close();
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
    if (link && link.hostname === "t.me") goal("telegram_click");
  }, true);
  window.addEventListener("pageshow", event => {
    if (event.persisted) apply(getChoice());
  });
  panel.hidden = choice === "accepted" || choice === "rejected";
  apply(choice);
})();
