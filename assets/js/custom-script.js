---
---

document.documentElement.classList.remove("no-js");

document.addEventListener("DOMContentLoaded", function () {
  animateSkillBars();
  initAccordion();
  initAvatarHover();
});

function animateSkillBars() {
  document.querySelectorAll(".progress-bar[data-level]").forEach(function (bar, index) {
    const level = Number(bar.dataset.level);
    let width = 0;
    const id = setInterval(function () {
      if (width >= level) {
        clearInterval(id);
        return;
      }
      width++;
      bar.style.width = width + "%";
    }, index);
  });
}

function initAccordion() {
  const buttons = document.querySelectorAll(".experiences [aria-controls]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const opening = button.getAttribute("aria-expanded") !== "true";
      buttons.forEach(function (other) {
        setExpanded(other, false);
      });
      setExpanded(button, opening);
    });
  });
}

function setExpanded(button, expanded) {
  button.setAttribute("aria-expanded", String(expanded));
  document.getElementById(button.getAttribute("aria-controls")).classList.toggle("show", expanded);
}

function initAvatarHover() {
  const image = document.querySelector(".avatar[data-hover-src]");
  if (!image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  const still = image.getAttribute("src");
  const animated = image.dataset.hoverSrc;
  image.parentElement.addEventListener("mouseenter", function () {
    image.src = animated;
  });
  image.parentElement.addEventListener("mouseleave", function () {
    image.src = still;
  });
}
