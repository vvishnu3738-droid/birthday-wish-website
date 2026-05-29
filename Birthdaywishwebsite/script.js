// Floating hearts
setInterval(createHeart, 500);
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (20 + Math.random() * 30) + "px";
  heart.style.color = ["red", "pink", "#ff6f61"][Math.floor(Math.random() * 3)];
  heart.style.animationDuration = (3 + Math.random() * 2) + "s";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

// Play button starts music and shows wish page
const playBtn = document.getElementById("play-btn");
const music = document.getElementById("bg-music");
playBtn.addEventListener("click", () => {
  document.getElementById("music-screen").style.display = "none";
  showPage("wish-page");
  music.play();
});

// Page switching
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Surprise button
const surpriseBtn = document.getElementById("surprise-btn");
surpriseBtn.addEventListener("click", () => {
  showPage("surprise-page");

  // Candle blows out after 3 seconds
  setTimeout(() => {
    document.getElementById("candle").innerText = "💨 Candle blown out!";
    document.getElementById("birthday-message").style.display = "block";
    launchFireworks();
  }, 3000);
});

// Fireworks animation
function launchFireworks() {
  const fireworks = document.getElementById("fireworks");
  for (let i = 0; i < 30; i++) {
    const firework = document.createElement("div");
    firework.className = "firework";
    firework.style.left = Math.random() * 100 + "vw";
    firework.style.top = Math.random() * 100 + "vh";
    firework.style.background = ["red", "yellow", "blue", "pink", "white"][Math.floor(Math.random() * 5)];
    fireworks.appendChild(firework);
    setTimeout(() => firework.remove(), 1000);
  }
}
