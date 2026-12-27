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
