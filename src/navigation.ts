const bar = document.querySelector("header")!;
const toggle = document.querySelector<HTMLButtonElement>("#toggle")!;
const menu = document.querySelector<HTMLElement>("#menu")!;
const mobile = matchMedia("(max-width:980px)");
const read = document.querySelector<HTMLElement>("#readbar");
const open = () => document.body.classList.contains("open");
function show(value: boolean) {
  document.body.classList.toggle("open", value);
  toggle.setAttribute("aria-expanded", String(value));
  toggle.setAttribute(
    "aria-label",
    (value ? toggle.dataset.close : toggle.dataset.open)!,
  );
  if (value) {
    bar.classList.remove("away");
    menu.querySelector("a")!.focus({ preventScroll: true });
  }
}
toggle.onclick = () => show(!open());
mobile.onchange = () => show(false);
document.addEventListener("keydown", (e) => {
  if (!open()) return;
  if (e.key === "Escape") {
    show(false);
    toggle.focus();
  }
  if (e.key === "Tab") {
    const links = [...menu.querySelectorAll("a"), toggle];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    e.preventDefault();
    links[(i + (e.shiftKey ? -1 : 1) + links.length) % links.length].focus();
  }
});
document.addEventListener("click", (e) => {
  const target = e.target as Element;
  if (open() && !target.closest("#toggle")) show(false);
  const a = target.closest("a");
  if (a?.hash && a.pathname === location.pathname && !a.closest(".languages")) {
    bar.classList.add("away");
    a.blur();
  }
});
let last = scrollY;
function refresh() {
  const y = Math.max(0, scrollY);
  bar.classList.toggle("solid", y > 35);
  if (y < 45) bar.classList.remove("away");
  else if (Math.abs(y - last) > 7 && !open())
    bar.classList.toggle("away", y > last);
  if (Math.abs(y - last) > 7) last = y;
  if (read)
    read.style.transform =
      "scaleX(" +
      Math.min(
        1,
        y / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      ) +
      ")";
}
addEventListener("scroll", refresh, { passive: true });
refresh();
bar.addEventListener("focusin", () => bar.classList.remove("away"));
if (document.body.classList.contains("home")) {
  const sections = [
    ...document.querySelectorAll<HTMLElement>("main section[id]"),
  ];
  for (const a of document.querySelectorAll<HTMLAnchorElement>(
    ".languages a",
  )) {
    a.addEventListener("click", () => {
      const active = sections
        .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.38)
        .pop();
      if (active?.id === "idee") {
        const buttons = [...active.querySelectorAll(".controls button")];
        a.search =
          "?step=" +
          (buttons.findIndex((b) => b.getAttribute("aria-pressed") === "true") +
            1);
      } else a.search = "";
      a.hash = active && active.id !== "start" ? active.id : "";
    });
  }
}
if (location.hash === "#idee" && location.search.includes("step=")) {
  const n = Number(new URLSearchParams(location.search).get("step"));
  if (Number.isInteger(n) && n >= 1 && n <= 5)
    window.addEventListener(
      "pageshow",
      (event) =>
        !event.persisted &&
        requestAnimationFrame(() => {
          document
            .querySelectorAll<HTMLButtonElement>(".controls button")
            [n - 1]?.click();
        }),
    );
}
