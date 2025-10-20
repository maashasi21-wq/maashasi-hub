
document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".title");
  let glow = 0;
  setInterval(() => {
    glow = (glow + 1) % 20;
    title.style.textShadow = `0 0 ${glow}px #7f5af0`;
  }, 100);
});
