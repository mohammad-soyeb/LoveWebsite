
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");

// Random movement across the visible screen

function moveNoButton() {

  const padding = 12;

  const buttonWidth = noBtn.offsetWidth;
  const buttonHeight = noBtn.offsetHeight;

  const currentX = noBtn.getBoundingClientRect().left;
  const currentY = noBtn.getBoundingClientRect().top;

  const maxX = window.innerWidth - buttonWidth - padding;
  const maxY = window.innerHeight - buttonHeight - padding;

  // Reduced movement distance
  const distance = 130;

  // Random direction and distance
  const angle = Math.random() * Math.PI * 2;
  const moveDistance = 45 + Math.random() * distance;

  let newX = currentX + Math.cos(angle) * moveDistance;
  let newY = currentY + Math.sin(angle) * moveDistance;

  // Keep button inside screen
  newX = Math.max(padding, Math.min(newX, maxX));
  newY = Math.max(padding, Math.min(newY, maxY));

  noBtn.style.position = "fixed";
  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
}


// Desktop: Move when mouse comes near
noBtn.addEventListener("mouseenter", moveNoButton);

// Mobile: Move immediately when touched
noBtn.addEventListener("touchstart", function(event) {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

// Click fallback
noBtn.addEventListener("click", function(event) {
  event.preventDefault();
  moveNoButton();
});

// YES button
yesBtn.addEventListener("click", function() {

  card.innerHTML = `
    <div class="heart">💖</div>

    <p class="eyebrow">AMI JANTAM!</p>

    <h1>Jantam tumi amake valobasho! 🥰</h1>

    <p class="subtitle">
      Ami-o tomake onek onek valobashi!
    </p>

    <div style="font-size:45px; margin-top:20px;">
      😘 💋 ❤️
    </div>

    <p class="hint">You made my day! 💗</p>
  `;

  createHearts();
});

// Floating hearts
function createHearts() {

  const symbols = ["💗", "💕", "💖", "❤️", "💘"];

  for (let i = 0; i < 30; i++) {

    const heart = document.createElement("span");

    heart.innerHTML =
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
        duration: 3000 + Math.random() * 2000,
        easing: "ease-out"
      }
    );

    setTimeout(() => heart.remove(), 5500);
  }
}
