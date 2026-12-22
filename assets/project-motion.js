/* Each drawing runs once on entry. The carousel still belongs to the visitor. */
(() => {
  const figures = [...document.querySelectorAll("[data-drawing]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const replay = document.querySelector("[data-replay]");
  const showcase = document.querySelector("[data-showcase]");

  for (const rink of figures.filter(figure => figure.dataset.drawing === "arena")) {
    rink.insertAdjacentHTML("beforeend", `
      <path id="rink-path" d="M98 144Q142 105 179 124T271 100 395 61"
        fill="none" stroke="var(--signal)" stroke-width="2.5" stroke-dasharray="5 5"/>
      <g class="puck">
        <ellipse rx="17" ry="11" cy="4" fill="var(--ink)" stroke="var(--signal)" stroke-width="2"/>
        <g transform="scale(1 .7)">
          <circle r="17" fill="var(--ink)" stroke="var(--signal)" stroke-width="3"/>
          <g class="puck-face">
            <path d="M0-12a12 12 0 0 1 11 7" fill="none" stroke="var(--paper)" stroke-width="4"/>
            <path d="M-11 0h8v8h-8z" fill="var(--signal)"/>
          </g>
        </g>
      </g>`);
  }

  const visible = new Set();
  function update() {
    if (replay) replay.hidden = reduced.matches;
    for (const figure of figures) {
      const current = !figure.closest(".showcase-slide:not(.is-current)");
      figure.classList.toggle("playing", current && visible.has(figure) && !reduced.matches && !document.hidden);
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .4) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    }, { threshold: .4 });
    figures.forEach(figure => observer.observe(figure));
  } else {
    figures.forEach(figure => visible.add(figure));
  }
  showcase?.addEventListener("ddc:slide", update);
  replay?.addEventListener("click", () => {
    const figure = showcase?.querySelector(".is-current [data-drawing]") || figures[0];
    for (const animation of figure.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  });
  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  update();
})();
