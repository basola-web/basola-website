import "./process";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const video = document.querySelector("video")!;
const film = document.querySelector<HTMLButtonElement>("#film")!;
function update() {
  film.classList.toggle("playing", !video.paused);
  film.setAttribute(
    "aria-label",
    (video.paused ? film.dataset.play : film.dataset.pause)!,
  );
}
const play = () => video.play().catch(update);
video.addEventListener("play", update);
video.addEventListener("pause", update);
film.onclick = () => (video.paused ? play() : video.pause());
if (!motion.matches) play();
motion.addEventListener("change", () => {
  if (motion.matches) video.pause();
});
document.querySelectorAll<HTMLAnchorElement>(".option").forEach(
  (a) =>
    (a.onclick = () => {
      const selector = document.querySelector("select")!;
      selector.value = a.dataset.key!;
      selector.focus({ preventScroll: true });
    }),
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          io.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll("[data-in]").forEach((e) => io.observe(e));
}

const team = document.getElementById("team")!;
const more = team.querySelector<HTMLButtonElement>(".allPeople")!;
const expandText = more.textContent;
team.classList.add("expandable");
more.onclick = () => {
  const expanded = team.classList.toggle("expanded");
  more.setAttribute("aria-expanded", String(expanded));
  more.textContent = expanded ? more.dataset.less! : expandText;
  if (!expanded) more.scrollIntoView({ block: "center", behavior: "instant" });
};
const form = document.querySelector("form")!;
if (new URLSearchParams(location.search).get("topic") === "lab") {
  const category = form.querySelector("select")!;
  if (!category.value) category.value = "collaboration";
}
const submit = form.querySelector("button")!;
const normal = submit.innerHTML;
form.addEventListener("submit", () => {
  submit.textContent = submit.dataset.send!;
  submit.disabled = true;
});
addEventListener("pageshow", () => {
  submit.disabled = false;
  submit.innerHTML = normal;
});
if (new URLSearchParams(location.search).get("sent") === "1") {
  const thanks = document.querySelector<HTMLElement>(".thanks")!;
  thanks.hidden = false;
  thanks.focus({ preventScroll: true });
  history.replaceState(null, "", location.pathname + "#contact");
}
