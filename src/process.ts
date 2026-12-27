// One scroll range, no intercepted touch, wheel or keyboard events.
const journey = document.querySelector<HTMLElement>(".journey")!;
const stage = journey.querySelector<HTMLElement>(".stage")!;
const buttons = [
  ...stage.querySelectorAll<HTMLButtonElement>(".controls button"),
];
const chapters = stage.querySelectorAll(".chapter");
const parts = stage.querySelectorAll<SVGElement>("[data-part]");
const media = matchMedia(
  "(prefers-reduced-motion:no-preference) and (min-height:630px) and (min-width:345px)",
);
let current = -1;
function activate(i: number) {
  if (i === current) return;
  current = i;
  stage.querySelector("output")!.textContent =
    "0" + (i + 1) + " / 0" + buttons.length;
  stage.style.setProperty("--done", ((i + 1) / buttons.length) * 100 + "%");
  buttons.forEach((b, j) => {
    b.setAttribute("aria-pressed", String(j === i));
    b.classList.toggle("past", j < i);
    chapters[j].classList.toggle("active", i === j);
  });
  parts.forEach((p) =>
    p.classList.toggle("active", Number(p.dataset.part) === i),
  );
}
function distance() {
  return media.matches && !journey.classList.contains("short")
    ? Math.max(0, journey.offsetHeight - stage.offsetHeight)
    : 0;
}
function sync() {
  const d = distance();
  if (!d) return;
  const fraction = Math.min(
    1,
    Math.max(0, -journey.getBoundingClientRect().top / d),
  );
  activate(Math.min(buttons.length - 1, Math.floor(fraction * buttons.length)));
}
buttons.forEach(
  (b, i) =>
    (b.onclick = () => {
      const d = distance();
      if (d)
        window.scrollTo({
          top:
            window.scrollY +
            journey.getBoundingClientRect().top +
            (d * (i + 0.5)) / buttons.length,
          behavior: "instant",
        });
      activate(i);
    }),
);
activate(0);
journey.classList.add("ready");
let pending = false;
function requestSync() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    sync();
  });
}
function measure() {
  journey.classList.remove("short");
  if (stage.scrollHeight > window.innerHeight + 2)
    journey.classList.add("short");
  requestSync();
}
window.addEventListener("scroll", requestSync, { passive: true });
window.addEventListener("resize", measure);
window.addEventListener("pageshow", measure);
media.addEventListener("change", measure);
document.fonts.ready.then(measure);
measure();
if ("IntersectionObserver" in window) {
  const watch = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        journey.classList.add("reveal");
        watch.disconnect();
      }
    },
    { threshold: 0.28 },
  );
  watch.observe(stage.querySelector("figure")!);
  buttons.forEach((b) =>
    b.addEventListener("click", () => journey.classList.remove("reveal")),
  );
}
