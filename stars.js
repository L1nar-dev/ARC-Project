// Made by L1nar. All rights reserved.
const watermark = "Made by L1nar. All rights reserved.";
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function drawStars() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.scale(ratio, ratio);
  const count = Math.round((window.innerWidth * window.innerHeight) / 9000);
  for (let i = 0; i < count; i++) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const size = 0.5 + Math.random() * 1.3;
    ctx.fillStyle = `rgba(239, 230, 207, ${0.25 + Math.random() * 0.6})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

drawStars();
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawStars, 200);
});
// Made by L1nar. All rights reserved.
