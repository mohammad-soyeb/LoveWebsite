
const homePage = document.getElementById("homePage");
const lovePage = document.getElementById("lovePage");
const scratchPage = document.getElementById("scratchPage");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const canvas = document.getElementById("scratchCanvas");
const ctx = canvas.getContext("2d");

const scratchHint = document.getElementById("scratchHint");


// PAGE NAVIGATION

function showPage(page) {
  homePage.classList.add("hidden");
  lovePage.classList.add("hidden");
  scratchPage.classList.add("hidden");

  page.classList.remove("hidden");
}

document.getElementById("loveOption").addEventListener("click", () => {
  showPage(lovePage);
});

document.getElementById("scratchOption").addEventListener("click", () => {
  showPage(scratchPage);
  setTimeout(setupScratch, 50);
});

document.getElementById("backLove").addEventListener("click", () => {
  showPage(homePage);
});

document.getElementById("backScratch").addEventListener("click", () => {
  showPage(homePage);
});


// NO BUTTON MOVEMENT

function moveNoButton() {
  const padding = 12;
  const rect = noBtn.getBoundingClientRect();

  const maxX = window.innerWidth - rect.width - padding;
  const maxY = window.innerHeight - rect.height - padding;

  const angle = Math.random() * Math.PI * 2;
  const distance = 35 + Math.random() * 100;

  let x = rect.left + Math.cos(angle) * distance;
  let y = rect.top + Math.sin(angle) * distance;

  x = Math.max(padding, Math.min(x, maxX));
  y = Math.max(padding, Math.min(y, maxY));

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});


// YES BUTTON

yesBtn.addEventListener("click", () => {

  lovePage.innerHTML = `
    <div class="main-heart">💖</div>

    <p class="eyebrow">AMI JANTAM!</p>

    <h1>Jantam tumi amake valobasho! 🥰</h1>

    <p class="subtitle">
      Ami-o tomake onek onek valobashi!
    </p>

    <div style="font-size:45px;margin-top:20px;">
      😘 💋 ❤️
    </div>

    <p class="hint">You made my day! 💗</p>

    <button class="option-btn" style="max-width:150px;margin-top:20px;"
      onclick="showPage(homePage)">
      ← Home
    </button>
  `;

  createHearts();
});


// SCRATCH CARD SETUP

let isDrawing = false;
let scratchCompleted = false;
let lastCheck = 0;

function setupScratch() {

  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Scratch cover design
  const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);

  gradient.addColorStop(0, "#ff85b3");
  gradient.addColorStop(0.5, "#ff5b9c");
  gradient.addColorStop(1, "#e83c83");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, rect.width, rect.height);

  // Decorative hearts
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.font = "25px Arial";
  ctx.fillText("♡", 25, 40);
  ctx.fillText("♡", rect.width - 55, rect.height - 25);
  ctx.fillText("♡", rect.width - 65, 45);

  // Cover text
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.font = "bold 19px Arial";
  ctx.fillText("SCRATCH ME! 💗", rect.width / 2, rect.height / 2 - 8);

  ctx.font = "13px Arial";
  ctx.fillText("Your surprise is waiting...", rect.width / 2, rect.height / 2 + 20);

  ctx.globalCompositeOperation = "destination-out";

  scratchCompleted = false;
  isDrawing = false;

  scratchHint.textContent = "👆 Ekhane finger ba mouse diye scratch koro!";
}


// SCRATCH MOVEMENT

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function startScratch(event) {

  if (scratchCompleted) return;

  isDrawing = true;
  canvas.setPointerCapture(event.pointerId);

  const pos = getPosition(event);

  ctx.beginPath();
  ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function scratch(event) {

  if (!isDrawing || scratchCompleted) return;

  const pos = getPosition(event);

  ctx.lineWidth = 36;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);

  // Check scratch progress periodically
  const now = Date.now();

  if (now - lastCheck > 250) {
    lastCheck = now;
    checkScratchProgress();
  }
}

function stopScratch() {
  isDrawing = false;
  ctx.beginPath();
}


// SCRATCH PROGRESS

function checkScratchProgress() {

  if (scratchCompleted) return;

  const imageData = ctx.getImageData(
    0, 0, canvas.width, canvas.height
  );

  const data = imageData.data;

  let transparent = 0;
  let total = 0;

  // Sample pixels to estimate scratched area
  for (let i = 3; i < data.length; i += 32) {
    total++;

    if (data[i] < 50) {
      transparent++;
    }
  }

  const percentage = transparent / total;

  if (percentage > 0.50) {
    revealSurprise();
  }
}


// REVEAL SURPRISE

function revealSurprise() {

  scratchCompleted = true;
  isDrawing = false;

  // Remove scratch cover smoothly
  canvas.style.transition = "opacity 0.7s ease";
  canvas.style.opacity = "0";

  scratchHint.textContent = "Surprise! I Love You! ❤️";

  setTimeout(() => {
    canvas.style.display = "none";
  }, 750);

  createHearts();
}


// FLOATING HEARTS

function createHearts() {

  const symbols = ["💗", "💕", "💖", "❤️", "💘"];

  for (let i = 0; i < 25; i++) {

    const heart = document.createElement("span");

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "25px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "100";

    document.body.appendChild(heart);

    heart.animate(
      [
        { transform: "translateY(0)", opacity: 1 },
        { transform: "translateY(-100vh)", opacity: 0 }
      ],
      {
        duration: 3500 + Math.random() * 2000,
        easing: "ease-out"
      }
    );

    setTimeout(() => heart.remove(), 6000);
  }
}


// SCRATCH EVENTS

canvas.addEventListener("pointerdown", startScratch);
canvas.addEventListener("pointermove", scratch);
canvas.addEventListener("pointerup", stopScratch);
canvas.addEventListener("pointercancel", stopScratch);
canvas.addEventListener("lostpointercapture", stopScratch);
