const noTexts = [
  "No 🙃",
  "Are you sure?",
  "Think again 😳",
  "Pleaseeee 🥺",
  "What if I buy you chocolate 🍫",
  "I’ll be sad 😢",
  "Okay okay… just click yes 💘"
];

let noClickCount = 0;
let evasiveMode = false;
let yesScale = 1;

// Scaling behavior
const NORMAL_SCALE_STEP = 0.12;
const AGGRESSIVE_SCALE_STEP = 0.35;
const FULLSCREEN_SCALE = 15;

function sayNo() {
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.querySelector(".yes");

  // Choose scale aggressiveness
  const scaleStep = evasiveMode
    ? AGGRESSIVE_SCALE_STEP
    : NORMAL_SCALE_STEP;

  // Grow Yes button
  if (yesScale < FULLSCREEN_SCALE) {
    yesScale += scaleStep;
    yesBtn.style.transform = `scale(${yesScale})`;
  }

  yesBtn.style.zIndex = 10;

  if (!evasiveMode) {
    noClickCount++;

    if (noClickCount < noTexts.length) {
      noBtn.innerText = noTexts[noClickCount];
    } else {
      // RESET to "No" and ENTER aggressive phase
      evasiveMode = true;
      noBtn.innerText = "No 🙃";
      noBtn.style.position = "fixed";
      moveButtonRandomly(noBtn);
    }
  } else {
    moveButtonRandomly(noBtn);
  }
}

function moveButtonRandomly(button) {
  const padding = 20;
  const maxX = window.innerWidth - button.offsetWidth - padding;
  const maxY = window.innerHeight - button.offsetHeight - padding;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  button.style.left = `${randomX}px`;
  button.style.top = `${randomY}px`;
}

function sayYes() {
  const card = document.getElementById("card");

  card.innerHTML = `
    <img src="images/yes.png" class="main-img" alt="Happy Valentine" />
    <h1>Yay!!! 💕🥰</h1>
    <p>I can’t wait to spend Valentine’s with you ❤️</p>
    <p>🌹🍫✨</p>
  `;
}
