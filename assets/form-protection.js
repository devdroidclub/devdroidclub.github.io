(() => {
  "use strict";
  const form = document.querySelector("#contactForm, #handoffForm");
  if (!form) return;
  const consent = form.elements.consent;
  const box = form.querySelector(".spam-check");
  const slot = box.querySelector("[data-turnstile]");
  const message = box.querySelector("[role=status]");
  const retry = box.querySelector("button");
  const fallback = box.querySelector("a");
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);
  // Public site key only. Formgong holds the verification secret.
  const sitekey = local ? "1x00000000000000000000AA" : "0x4AAAAAAG2E_INqEPrvantc";
  const texts = {
    ru: {
      checking: "Проверяем, что заявку отправляет человек…",
      failed: "Проверка не прошла. Текст остался в форме. Повторите проверку или напишите нам.",
      expired: "Время проверки истекло. Повторите её перед отправкой.",
      retry: "Повторить проверку",
      telegram: "Написать в Telegram"
    },
    en: {
      checking: "Checking that you’re human…",
      failed: "The check failed. Your text is still here. Retry or contact us directly.",
      expired: "The check expired. Please retry before sending.",
      retry: "Retry check",
      telegram: "Message us on Telegram"
    }
  };
  const language = () => document.documentElement.lang === "en" ? "en" : "ru";
  let script, timer, widget, state;
  let generation = 0;
  let pending = false;

  function display(next) {
    state = next;
    const copy = texts[language()];
    message.textContent = copy[next] || "";
    retry.textContent = copy.retry;
    fallback.textContent = copy.telegram;
    retry.hidden = !["failed", "expired"].includes(next);
    fallback.hidden = next === "ready" && !form.querySelector(".form-status").textContent;
    box.hidden = !next;
  }

  function clear() {
    generation++;
    pending = false;
    clearTimeout(timer);
    if (widget !== undefined) window.turnstile.remove(widget);
    widget = undefined;
    slot.replaceChildren();
    display("");
  }

  function start() {
    clear();
    if (!consent.checked || form.hidden) return;
    display("checking");
    const current = generation;
    function fail(reason = "failed") {
      if (current !== generation) return;
      clearTimeout(timer);
      pending = false;
      display(reason);
    }
    function render() {
      if (current !== generation || !consent.checked) return;
      clearTimeout(timer);
      if (!window.turnstile?.render) return fail();
      try {
        timer = setTimeout(fail, 30000);
        widget = window.turnstile.render(slot, {
          sitekey, language: language(), theme: "light",
          size: slot.clientWidth < 300 ? "compact" : "flexible",
          retry: "never", "refresh-expired": "manual", "refresh-timeout": "manual",
          "before-interactive-callback": () => { if (current === generation) clearTimeout(timer); },
          "error-callback": () => { fail(); return true; },
          "timeout-callback": () => fail("expired"),
          "expired-callback": () => fail("expired"),
          callback: () => {
            if (current !== generation || !consent.checked) return;
            clearTimeout(timer);
            display("ready");
            if (pending && form.getClientRects().length) {
              pending = false;
              form.requestSubmit();
            }
          }
        });
      } catch { fail(); }
    }
    if (window.turnstile?.render) return render();
    script?.remove();
    script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = render;
    script.onerror = () => fail();
    timer = setTimeout(fail, 15000);
    document.head.append(script);
  }

  consent.addEventListener("change", start);
  retry.onclick = start;
  form.addEventListener("reset", clear);
  form.addEventListener("input", () => { pending = false; });
  form.addEventListener("submit", event => {
    const busy = form.hasAttribute("aria-busy");
    if (!busy && state === "ready" && consent.checked && form.elements.namedItem("cf-turnstile-response")?.value) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (busy || !consent.checked || form.elements.botcheck.value) return;
    if (state !== "checking") start();
    pending = state === "checking";
    box.focus();
  }, true);
  // A token can only be used once, even if the request times out.
  form.addEventListener("ddc:form-finished", start);
  new MutationObserver(() => { if (consent.checked) start(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (consent.checked) start();
})();
