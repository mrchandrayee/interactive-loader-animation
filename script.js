// The loaders are CSS-driven. This script adds a subtle reveal on scroll
// and lets users pause/resume all animations with the Space key.
const cards = document.querySelectorAll(".loader-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach((card) => observer.observe(card));
} else {
  cards.forEach((card) => card.classList.add("in-view"));
}
let paused = false;
document.addEventListener("keydown", (event) => {
  if (event.code === "Space" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    paused = !paused;
    document.body.classList.toggle("animations-paused", paused);
  }
});
