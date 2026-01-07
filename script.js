/* =========================
   CONFIGURATION
========================= */
const correctPassword = "neha@0801";
const birthdayTime = new Date("2026-01-08T00:00:00").getTime();

/* =========================
   ELEMENT REFERENCES
========================= */
const lockScreen = document.getElementById("lockScreen");
const countdownSection = document.getElementById("countdown-section");
const birthdaySection = document.getElementById("birthday-section");
const timer = document.getElementById("timer");
const music = document.getElementById("music");

/* =========================
   INITIAL STATE
========================= */
// Ensure birthday content is hidden and scrolling disabled
birthdaySection.classList.add("hidden");
countdownSection.classList.add("hidden");
document.body.classList.add("no-scroll");

/* =========================
   PASSWORD UNLOCK
========================= */
function unlock() {
  const input = document.getElementById("passwordInput").value;

  if (input !== correctPassword) {
    document.getElementById("error").innerText = "Wrong password 😔";
    return;
  }

  // Hide password screen
  lockScreen.style.display = "none";

  // Decide what to show
  const now = Date.now();

  if (now < birthdayTime) {
    // BEFORE birthday → show only countdown
    countdownSection.classList.remove("hidden");
    startCountdown();
  } else {
    // AFTER birthday → show celebration
    showBirthday();
  }
}

/* =========================
   COUNTDOWN LOGIC
========================= */
function startCountdown() {
  const interval = setInterval(() => {
    const now = Date.now();
    const diff = birthdayTime - now;

    if (diff <= 0) {
      clearInterval(interval);
      showBirthday();
      return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    timer.innerText = `${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

/* =========================
   BIRTHDAY MODE
========================= */
function showBirthday() {
  // Hide countdown
  countdownSection.classList.add("hidden");

  // Show birthday content
  birthdaySection.classList.remove("hidden");

  // Enable scrolling
  document.body.classList.remove("no-scroll");

  // Start music & celebration
  music.play();
  startConfetti();
}

/* =========================
   SURPRISE REVEAL
========================= */
function revealSurprise() {
  document.getElementById("surprise").classList.remove("hidden");
}

/* =========================
   CONFETTI (GUARANTEED)
========================= */
function startConfetti() {
  const container = document.getElementById("confetti-container");
  const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#118ab2", "#ef476f"];

  setInterval(() => {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration =
      Math.random() * 3 + 3 + "s";

    container.appendChild(confetti);

    setTimeout(() => confetti.remove(), 6000);
  }, 120);
}
