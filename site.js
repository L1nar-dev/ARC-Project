// Made by L1nar. All rights reserved.
const siteWatermark = "Made by L1nar. All rights reserved.";
const photos = [...document.querySelectorAll("[data-photo]")];
let current = 0;

const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><div class="v-bar"><button type="button" data-step="-1">Назад</button><button type="button" data-step="1">Вперёд</button><button type="button" data-close>Закрыть</button></div>';
const viewerImage = viewer.querySelector("img");
const viewerCaption = viewer.querySelector("figcaption");

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  viewerImage.src = photos[current].src;
  viewerImage.alt = photos[current].alt;
  viewerCaption.textContent = photos[current].dataset.photo;
}

if (photos.length) {
  document.body.append(viewer);
  photos.forEach((photo, index) => photo.addEventListener("click", () => {
    showPhoto(index);
    viewer.showModal();
  }));
  viewer.addEventListener("click", event => {
    if (event.target === viewer || event.target.hasAttribute("data-close")) viewer.close();
    if (event.target.dataset.step) showPhoto(current + Number(event.target.dataset.step));
  });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  let swipeStart = null;
  viewer.addEventListener("pointerdown", event => { swipeStart = event.clientX; });
  viewer.addEventListener("pointerup", event => {
    if (swipeStart !== null && Math.abs(event.clientX - swipeStart) > 60) showPhoto(current + (event.clientX < swipeStart ? 1 : -1));
    swipeStart = null;
  });
}

document.querySelectorAll(".strip").forEach(strip => {
  let startX = 0;
  let startLeft = 0;
  let dragging = false;
  let moved = false;
  strip.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startLeft = strip.scrollLeft;
  });
  window.addEventListener("pointermove", event => {
    if (!dragging) return;
    const shift = event.clientX - startX;
    if (Math.abs(shift) > 4) moved = true;
    strip.scrollLeft = startLeft - shift;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  strip.addEventListener("click", event => {
    if (!moved) return;
    event.stopPropagation();
    event.preventDefault();
    moved = false;
  }, true);
});

document.querySelectorAll("[data-tabs]").forEach(group => {
  const tabs = [...group.querySelectorAll("[data-tab]")];
  const panels = [...group.querySelectorAll("[data-panel]")];
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(item => item.setAttribute("aria-selected", String(item === tab)));
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
  }));
});
// Made by L1nar. All rights reserved.
