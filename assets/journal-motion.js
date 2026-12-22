// Start the clock on interaction, even if the image has been cached for a while.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hover = matchMedia("(any-hover: hover) and (any-pointer: fine)");
  const selector = ".stories article, .article-visual, .journal-item a";
  const imageIn = card => card.querySelector('img[src*="cover.svg"], .cover-motion');
  const loading = new WeakMap();

  // Local SVGs share pattern IDs and keyframe names. Isolate each illustration
  // from page styles and other plates. Keep the original image until ready.
  async function prepare(image) {
    const url = new URL(image.src);
    if (url.origin !== location.origin || !url.pathname.endsWith("/cover.svg")) return;
    const response = await fetch(url, { mode: "same-origin", cache: "force-cache" });
    if (!response.ok) return;
    const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml").documentElement;
    if (svg.localName !== "svg" || !svg.querySelector("#subject") || svg.querySelector("script, foreignObject, image")) return;
    const frame = document.createElement("span");
    frame.className = "cover-motion " + image.className;
    if (image.alt) {
      frame.setAttribute("role", "img");
      frame.setAttribute("aria-label", image.alt);
    } else {
      frame.setAttribute("aria-hidden", "true");
    }
    frame.style.cssText = "display:block;width:100%;aspect-ratio:5/3;pointer-events:none";
    svg.style.cssText = "display:block;width:100%;height:auto";
    frame.attachShadow({ mode: "open" }).append(svg);
    image.replaceWith(frame);
    return frame;
  }

  async function play(card, restart = false) {
    if (reduced.matches || document.hidden) return;
    let frame = imageIn(card);
    if (!frame) return;
    if (!frame.shadowRoot) {
      if (!loading.has(frame)) loading.set(frame, prepare(frame).catch(() => null));
      frame = await loading.get(frame);
    }
    if (!frame?.isConnected || reduced.matches || document.hidden) return;
    const subject = frame.shadowRoot.querySelector("#subject");
    const animations = subject.getAnimations({ subtree: true });
    if (!restart && animations.some(animation => animation.playState === "running")) return;
    subject.classList.remove("play");
    // Resolve the static pose before reapplying a finished CSS animation.
    subject.getAnimations({ subtree: true });
    subject.classList.add("play");
  }

  document.addEventListener("pointerover", event => {
    if (!hover.matches || event.pointerType === "touch") return;
    const card = event.target.closest(selector);
    if (card && !card.contains(event.relatedTarget)) play(card);
  });
  document.addEventListener("focusin", event => {
    const card = event.target.closest(selector);
    if (card && event.target.matches(":focus-visible")) play(card);
  });

  const figure = document.querySelector(".article-visual");
  let replay;
  if (figure) {
    replay = document.createElement("button");
    replay.type = "button";
    replay.className = "cover-replay";
    replay.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M4 10a8.2 8.2 0 1 1 1.5 7M4 4v6h6"/>
    </svg>`;
    function labelReplay() {
      replay.title = document.documentElement.lang === "en" ? "Replay animation" : "Повторить анимацию";
      replay.setAttribute("aria-label", replay.title);
    }
    labelReplay();
    document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", labelReplay));
    replay.addEventListener("click", () => play(figure, true));
    figure.append(replay);
  }

  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .5) continue;
      observer.unobserve(entry.target);
      const card = entry.target.closest(selector);
      if (card) play(card);
    }
  }, { threshold: .5 }) : null;

  function update() {
    observer?.disconnect();
    if (replay) replay.hidden = reduced.matches;
    if (reduced.matches || document.hidden) {
      document.querySelectorAll(".cover-motion").forEach(frame =>
        frame.shadowRoot.querySelector("#subject").classList.remove("play"));
      return;
    }
    if (!observer) return;
    const cards = document.querySelectorAll(hover.matches ? ".article-visual" : selector);
    for (const card of cards) {
      const image = imageIn(card);
      if (image && !image.shadowRoot) observer.observe(image);
    }
  }

  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  hover.addEventListener("change", update);
  document.addEventListener("ddc:journal-rendered", update);
  update();
})();
