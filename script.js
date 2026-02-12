// ---------- PLAY MUSIC ON FIRST CLICK ----------
document.addEventListener("click", function startMusic() {
  const music = document.getElementById("bgMusic");
  if(music) music.play();
  document.removeEventListener("click", startMusic);
});

// ---------- NO BUTTON ----------
const noBtn = document.getElementById("noBtn");
if(noBtn){
  noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });
}

// ---------- TYPING ANIMATION ----------
const text = "Will you be my Valentine? ❤️";
const valentineText = document.getElementById("valentineText");
let i = 0;
function typeWriter(){
  if(valentineText && i < text.length){
    valentineText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
typeWriter();

// ---------- HEART PARTICLES ----------
function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

// ---------- SHOW SECOND SCREEN ----------
function showSecondScreen(){
  const screen1 = document.getElementById("screen1");
  const screen2 = document.getElementById("screen2");
  screen1.style.opacity = 0;
  screen1.style.pointerEvents = "none";
  screen2.style.opacity = 1;
  screen2.style.pointerEvents = "auto";
}
