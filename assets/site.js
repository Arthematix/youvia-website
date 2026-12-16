// Paste the App Store link here on launch day; every "coming soon" label becomes a download button.
const APP_STORE_URL = "";

if (APP_STORE_URL) {
  for (const el of document.querySelectorAll("[data-store]")) {
    const link = document.createElement("a");
    link.className = el.className;
    link.href = APP_STORE_URL;
    link.textContent = el.dataset.store;
    el.replaceWith(link);
  }
}

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));

// The hero photos slide past the phone as the page scrolls.
const left = document.querySelector(".row.left");
const right = document.querySelector(".row.right");
if (left && !calm) {
  let queued = false;
  const slide = () => {
    queued = false;
    const x = Math.min(scrollY, innerHeight * 1.6) * 0.16;
    left.style.transform = `translateX(${-x}px)`;
    right.style.transform = `translateX(${x}px)`;
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(slide); } }, { passive: true });
}

const gallery = document.querySelector(".gallery");
if (gallery) {
  const [prev, next] = document.querySelectorAll(".arrows button");
  const step = () => gallery.firstElementChild.offsetWidth + 20;
  const update = () => {
    prev.disabled = gallery.scrollLeft < 8;
    next.disabled = gallery.scrollLeft + gallery.clientWidth > gallery.scrollWidth - 8;
  };
  const move = (d) => gallery.scrollBy({ left: d * step(), behavior: calm ? "auto" : "smooth" });
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  gallery.addEventListener("scroll", update, { passive: true });
  update();
}

// The eyes look at the pointer.
const eyes = document.querySelector(".eyes");
if (eyes && !calm && matchMedia("(hover: hover)").matches) {
  const pupils = [...eyes.querySelectorAll(".pupil")];
  const aim = { x: 54, y: -96 }, at = { ...aim };
  let running = false;
  const tick = () => {
    at.x += (aim.x - at.x) * 0.16;
    at.y += (aim.y - at.y) * 0.16;
    pupils.forEach((p) => p.setAttribute("transform", `translate(${at.x} ${at.y})`));
    running = Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) > 0.2;
    if (running) requestAnimationFrame(tick);
  };
  addEventListener("pointermove", (e) => {
    const r = eyes.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1, pull = Math.min(d / 240, 1);
    aim.x = (dx / d) * 54 * pull;
    aim.y = (dy / d) * 96 * pull;
    if (!running) { running = true; requestAnimationFrame(tick); }
  }, { passive: true });
}
