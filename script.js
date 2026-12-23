const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const heroArt = document.querySelector(".hero-art");
if (heroArt) {
  const movables = heroArt.querySelectorAll(".float-card, .core");
  movables.forEach(el => {
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let dragging = false;

    el.addEventListener("pointerdown", e => {
      dragging = true;
      el.classList.add("is-dragging");
      el.setPointerCapture(e.pointerId);
      startX = e.clientX - offsetX;
      startY = e.clientY - offsetY;
    });

    el.addEventListener("pointermove", e => {
      if (!dragging) return;
      offsetX = e.clientX - startX;
      offsetY = e.clientY - startY;
      el.style.translate = `${offsetX}px ${offsetY}px`;
    });

    const stopDrag = e => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }
    };

    el.addEventListener("pointerup", stopDrag);
    el.addEventListener("pointercancel", stopDrag);
  });
}
