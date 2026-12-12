
const homePage = document.getElementById("homePage");
const lovePage = document.getElementById("lovePage");
const scratchPage = document.getElementById("scratchPage");
const reasonsPage = document.getElementById("reasonsPage");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const canvas = document.getElementById("scratchCanvas");
const ctx = canvas.getContext("2d");

const scratchHint = document.getElementById("scratchHint");


// PAGE NAVIGATION

function showPage(page) {
  [homePage, lovePage, scratchPage, reasonsPage].forEach(p => {
    p.classList.add("hidden");
  });

  page.classList.remove("hidden");
}

document.getElementById("loveOption").addEventListener("click", () => {
  showPage(lovePage);
});

document.getElementById("scratchOption").addEventListener("click", () => {
  showPage(scratchPage);
  setTimeout(setupScratch, 50);
});

document.getElementById("reasonsOption").addEventListener("click", () => {
  showPage(reasonsPage);
});

document.getElementById("backLove").addEventListener("click", () => {
  showPage(homePage);
});

document.getElementById("backScratch").addEventListener("click", () => {
  showPage(homePage);
});

document.getElementById("backReasons").addEventListener("click", () => {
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

noBtn.addEventListener("touchstart", event => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

noBtn.addEventListener("click", event => {
  event.preventDefault();
  moveNoButton();
});


// YES BUTTON

yesBtn.addEventListener("click", () => {
  document.getElementById("loveQuestion").classList.add("hidden");
  document.getElementById("loveSuccess").classList.remove("hidden");
  createHearts();
});


// SCRATCH CARD

let isDrawing = false;
let scratchCompleted = false;
let lastCheck = 0;

function setupScratch() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  canvas.style.display = "block";
  canvas.style.opacity = "1";
  canvas.style.transition = "none";

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  const gradient = ctx.createLinearGradient(
    0, 0, rect.width, rect.height
  );

  gradient.addColorStop(0, "#ff85b3");
  gradient.addColorStop(0.5, "#ff5b9c");
  gradient.addColorStop(1, "#e83c83");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, rect.width, rect.height);

  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.font = "25px Arial";
  ctx.fillText("♡", 25, 40);
  ctx.fillText("♡", rect.width - 55, rect.height - 25);

  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.font = "bold 19px Arial";
  ctx.fillText("SCRATCH ME! 💗", rect.width / 2, rect.height / 2 - 8);

  ctx.font = "13px Arial";
  ctx.fillText(
    "Your surprise is waiting...",
    rect.width / 2,
    rect.height / 2 + 20
  );

  ctx.globalCompositeOperation = "destination-out";

  scratchCompleted = false;
  isDrawing = false;
  lastCheck = 0;

  scratchHint.textContent = "👆 Finger ba mouse diye scratch koro!";
}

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

function checkScratchProgress() {
  if (scratchCompleted) return;

  const imageData = ctx.getImageData(
    0, 0, canvas.width, canvas.height
  );

  const data = imageData.data;

  let transparent = 0;
  let total = 0;

  for (let i = 3; i < data.length; i += 32) {
    total++;

    if (data[i] < 50) {
      transparent++;
    }
  }

  if (transparent / total > 0.50) {
    revealSurprise();
  }
}

function revealSurprise() {
  scratchCompleted = true;
  isDrawing = false;

  canvas.style.transition = "opacity 0.7s ease";
  canvas.style.opacity = "0";

  scratchHint.textContent = "Surprise! I Love You! ❤️";

  setTimeout(() => {
    canvas.style.display = "none";
  }, 750);

  createHearts();
}

canvas.addEventListener("pointerdown", startScratch);
canvas.addEventListener("pointermove", scratch);
canvas.addEventListener("pointerup", stopScratch);
canvas.addEventListener("pointercancel", stopScratch);
canvas.addEventListener("lostpointercapture", stopScratch);


// 100 REASONS

const reasons = [
  "Tomar shundor hashi-r jonno! 😊",
  "Tumi amake happy rakho.",
  "Tomar chokher mayar jonno.",
  "Tumi amar kotha shuno.",
  "Tomar cute expression-er jonno.",
  "Tumi amar best friend.",
  "Tomar sathe kotha bolte valo lage.",
  "Tumi amar din-ta shundor kore dao.",
  "Tomar care korar jonno.",
  "Tumi amar favourite person.",

  "Tomar sathe future imagine kori.",
  "Tumi amar mon valo kore dao.",
  "Tomar voice shunte valo lage.",
  "Tomar paglami amar valo lage.",
  "Tumi amake bujhte cheshta koro.",
  "Tomar sathe time spend korte chai.",
  "Tumi amar safe place.",
  "Tomar smile amar weakness.",
  "Tumi amar life-e special.",
  "Tomar chotto chotto obhiman-er jonno.",

  "Tumi amar upor trust koro.",
  "Tomar sathe shopno dekhte valo lage.",
  "Tumi amar moner manush.",
  "Tomar message pele valo lage.",
  "Tumi amar boring din-o special koro.",
  "Tomar kindness-er jonno.",
  "Tumi amake motivate koro.",
  "Tomar sathe hasahashi korte valo lage.",
  "Tumi amar shanti.",
  "Tumi amar favourite notification.",

  "Tomar cute rag-er jonno.",
  "Tumi amar pashe thako.",
  "Tomar sathe ghurte chai.",
  "Tumi amar kache onek precious.",
  "Tomar honesty-r jonno.",
  "Tumi amar chotto prithibi.",
  "Tomar sathe golpo korte valo lage.",
  "Tumi amake special feel korau.",
  "Tomar bhalobashar jonno.",
  "Tumi amar heart-er favourite.",

  "Tomar sathe brishti dekhte chai.",
  "Tumi amar moner shobcheye kacher.",
  "Tomar chotto care amar onek valo lage.",
  "Tumi amar happiness.",
  "Tomar sathe memories banate chai.",
  "Tumi amar favourite human.",
  "Tomar sathe shopno puron korte chai.",
  "Tumi amar inspiration.",
  "Tumi amar kache priceless.",
  "Tomar jonno amar mukhe hashi ashe.",

  "Tumi amake nijer moto thakte dao.",
  "Tomar sathe silence-o valo lage.",
  "Tumi amar favourite story.",
  "Tomar sathe protita moment special.",
  "Tumi amar moner shobcheye shundor jayga.",
  "Tomar chotto chotto surprise-er jonno.",
  "Tumi amar din-er best part.",
  "Tomar sathe coffee khete chai.",
  "Tumi amar comfort person.",
  "Tomar sathe shob kichu share korte chai.",

  "Tumi amar moner kotha bujho.",
  "Tomar sathe sunset dekhte chai.",
  "Tumi amar dream partner.",
  "Tomar cute kotha bolar jonno.",
  "Tumi amar kache onek important.",
  "Tomar sathe protidin kotha bolte chai.",
  "Tumi amar favourite habit.",
  "Tomar sathe old hote chai.",
  "Tumi amar chotto happiness.",
  "Tumi amar jiboner shundor ekta gift.",

  "Tomar sathe notun jayga explore korte chai.",
  "Tumi amar moner shobcheye priyo.",
  "Tomar sathe future build korte chai.",
  "Tumi amar inspiration to be better.",
  "Tomar sathe protita season enjoy korte chai.",
  "Tumi amar favourite memory maker.",
  "Tomar sathe shob badha par korte chai.",
  "Tumi amar onek boro blessing.",
  "Tomar sathe protidin notun kichu shikhte chai.",
  "Tumi amar heart-er shobcheye special person.",

  "Tumi amar chokhe shobcheye shundor.",
  "Tomar sathe chotto chotto adventure chai.",
  "Tumi amar forever favourite.",
  "Tomar jonno ami aro bhalo hote chai.",
  "Tumi amar shobcheye priyo surprise.",
  "Tomar sathe protita birthday celebrate korte chai.",
  "Tumi amar moner shanti.",
  "Tumi amar shobcheye shundor golpo.",
  "Tomar sathe hajar memory banate chai.",
  "Tumi amar life-er ekta special chapter.",

  "Tumi amar kache shob shomoy special.",
  "Tomar sathe protita din notun mone hoy.",
  "Tumi amar favourite person to annoy.",
  "Tumi amar moner shobcheye shundor onubhuti.",
  "Tomar sathe shob kichu share korte chai.",
  "Tumi amar smile-er ekta karon.",
  "Tomake niye amar onek shopno.",
  "Tumi amar jiboner onek boro happiness.",
  "Tomar sathe forever thakte chai.",
  "Because tumi tumi-i! I Love You! ❤️"
];

const heartGrid = document.getElementById("heartGrid");
const reasonDisplay = document.getElementById("reasonDisplay");
const reasonCount = document.getElementById("reasonCount");
const progressFill = document.getElementById("progressFill");

const discoveredReasons = new Set();

// Create 100 clickable hearts
reasons.forEach((reason, index) => {

  const heart = document.createElement("button");

  heart.className = "reason-heart";
  heart.textContent = "♡";
  heart.type = "button";
  heart.setAttribute("aria-label", `Reason ${index + 1}`);

  heart.addEventListener("click", () => {

    // Show selected reason
    reasonDisplay.innerHTML = `
      <div class="reason-icon">💖</div>
      <h2>Reason #${index + 1}</h2>
      <p>${reason}</p>
    `;

    // Mark heart as discovered
    if (!discoveredReasons.has(index)) {
      discoveredReasons.add(index);
      heart.classList.add("opened");
      heart.textContent = "♥";
    }

    // Update progress
    const count = discoveredReasons.size;

    reasonCount.textContent =
      `${count} / 100 Reasons Discovered`;

    progressFill.style.width = `${count}%`;

    // All 100 discovered
    if (count === 100) {
      setTimeout(() => {
        reasonDisplay.innerHTML = `
          <div class="reason-icon">💝</div>
          <h2>100 Reasons Completed!</h2>
          <p>
            Ei 100 ta reason-o tomar jonno amar
            bhalobasha explain korar jonno enough na!
            I Love You Forever! ❤️
          </p>
        `;

        createHearts();
      }, 400);
    }

  });

  heartGrid.appendChild(heart);
});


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
