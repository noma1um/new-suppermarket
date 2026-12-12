const targetPercent = 68;
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");
const statusText = document.getElementById("statusText");

const statuses = [
  "Interfeys va mahsulot bo‘limlari sozlanmoqda...",
  "Savatcha va buyurtma moduli ustida ish olib borilmoqda...",
  "Sayt hali yakunlanmagan — qurilish ishlari davom etmoqda..."
];

let statusIndex = 0;

window.addEventListener("DOMContentLoaded", () => {
  requestAnimationFrame(() => {
    progressFill.style.width = `${targetPercent}%`;
  });

  let current = 0;
  const stepTime = 18;
  const totalSteps = 55;
  const increment = targetPercent / totalSteps;

  const counter = setInterval(() => {
    current += increment;
    if (current >= targetPercent) {
      current = targetPercent;
      clearInterval(counter);
    }
    progressPercent.textContent = `${Math.round(current)}%`;
  }, stepTime);

  setInterval(() => {
    statusIndex = (statusIndex + 1) % statuses.length;
    statusText.style.opacity = "0";
    setTimeout(() => {
      statusText.textContent = statuses[statusIndex];
      statusText.style.opacity = "1";
    }, 180);
  }, 3200);
});
