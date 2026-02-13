// ---------- Typewriter Letter ----------
const letterText = `Ann Kaboo, every moment with you is magic.
Your smile lights up my world, your voice is my favorite sound,
and your love is the greatest gift I have ever received.
I promise to cherish, love, and support you forever.
You are my heart, my soul, my everything.
Forever yours, Raymond 💙`;

let i = 0;
const letterEl = document.getElementById("letter-text");
function typeWriter() {
  if (i < letterText.length) {
    letterEl.innerHTML += letterText.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  }
}
typeWriter();

// ---------- Countdown ----------
const startDate = new Date("2025-01-01");
function updateCountdown() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000*60*60*24));
  document.getElementById("countdown").innerText = `I've loved you for ${days} days 💖`;
}
updateCountdown();
setInterval(updateCountdown, 60000);

// ---------- Gift boxes ----------
const boxes = document.querySelectorAll(".box");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const closeBtn = document.querySelector(".close");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    modal.style.display = "block";
    modalText.textContent = box.dataset.content;
  });
});
closeBtn.onclick = () => { modal.style.display = "none"; }
window.onclick = e => { if (e.target == modal) modal.style.display = "none"; }

// ---------- Music & Voice ----------
const music = document.getElementById("music");
const voice = document.getElementById("voice");
document.getElementById("music-toggle").onclick = () => {
  if (music.paused) music.play(); else music.pause();
}
document.getElementById("voice-toggle").onclick = () => {
  if (voice.paused) voice.play(); else voice.pause();
}
document.getElementById("volume").oninput = e => {
  music.volume = e.target.value;
}

// ---------- Mini game: catch hearts ----------
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let score = 0;
const hearts = [];

function Heart(x,y){
  this.x = x;
  this.y = y;
  this.size = 20;
  this.speed = 1 + Math.random()*2;
}
function addHeart(){ hearts.push(new Heart(Math.random()*canvas.width,0)); }
function drawHearts(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="red";
  hearts.forEach((h,i)=>{
    ctx.fillText("💖", h.x, h.y);
    h.y += h.speed;
    if(h.y > canvas.height) hearts.splice(i,1);
  });
}
canvas.addEventListener("click", e=>{
  hearts.forEach((h,i)=>{
    if(e.offsetX > h.x-10 && e.offsetX < h.x+10 && e.offsetY > h.y-10 && e.offsetY < h.y+10){
      hearts.splice(i,1); score++;
      document.getElementById("score").innerText = score;
    }
  });
});
setInterval(addHeart, 1000);
setInterval(drawHearts, 30);