const introScreen = document.getElementById("introScreen");
const continueBtn = document.getElementById("continueBtn");
const valentineScreen = document.getElementById("valentineScreen");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const music = document.getElementById("bgMusic");

// Continue button click → hide intro, show Valentine, start music
continueBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  valentineScreen.classList.remove("hidden");
  music.play().catch(() => console.log("Music autoplay blocked; tap to start"));
});

// NO button runs away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 600);

// Confetti
function launchConfetti() {
  const colors = ["#ff4d6d", "#ffb3c1", "#ffe066", "#6bf178", "#4d9aff", "#bb4dff"];
  for (let i = 0; i < 150; i++) {
    const confetto = document.createElement("div");
    confetto.style.position = "fixed";
    confetto.style.width = Math.random() * 12 + 8 + "px";
    confetto.style.height = Math.random() * 12 + 8 + "px";
    confetto.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetto.style.left = Math.random() * 100 + "vw";
    confetto.style.top = "-20px";
    confetto.style.borderRadius = "50%";
    confetto.style.opacity = Math.random() * 0.8 + 0.2;
    confetto.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetto.style.zIndex = 9999;
    confetto.style.pointerEvents = "none";

    confetto.animate([
      { transform: `translateY(0) rotate(0deg)` },
      { transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg)` }
    ], {
      duration: 3000 + Math.random() * 2000,
      iterations: 1,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    });

    document.body.appendChild(confetto);
    setTimeout(() => confetto.remove(), 5000);
  }
}

// YES button click
yesBtn.addEventListener("click", () => {
  response.classList.remove("hidden");
  launchConfetti();

  // Go to letter page on next click
  function goToLetter() {
    window.location.href = "letter.html";
    document.removeEventListener("click", goToLetter);
  }

  setTimeout(() => {
    document.addEventListener("click", goToLetter);
  }, 500);
});
