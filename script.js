const slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
slides[index].classList.remove('active');
index = (index + 1) % slides.length;
slides[index].classList.add('active');
}, 3000);

function startSurprise() {
document.getElementById("bgMusic").play();
document.getElementById("message").innerText =
"Always cheering for you 🎀🐱";
startConfetti();
setTimeout(() => {
window.location.href = "surprise.html";
}, 2500);
}

/* Confetti */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let pieces = [];

function startConfetti() {
for (let i = 0; i < 120; i++) {
pieces.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height,
r: Math.random() * 6 + 4
});
}
requestAnimationFrame(update);
}

function update() {
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.fillStyle = "#ffb6c1";
pieces.forEach(p => {
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();
p.y += 2;
});
requestAnimationFrame(update);
}
