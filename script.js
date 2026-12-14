const road = document.getElementById("road");
const player = document.getElementById("playerCar");
const lanes = [36, 136, 236];
let laneIdx = 1;
let score = 0;
let best = parseInt(localStorage.getItem("race_best") || "0", 10);
let speed = 5;
let enemies = [];
let running = true;
let frameCount = 0;

document.getElementById("best").textContent = best;
player.style.left = lanes[laneIdx] + "px";

window.addEventListener("keydown", e => {
  if (!running) return;
  if ((e.key === "ArrowLeft" || e.key === "a" || e.key === "A") && laneIdx > 0) laneIdx--;
  if ((e.key === "ArrowRight" || e.key === "d" || e.key === "D") && laneIdx < 2) laneIdx++;
  player.style.left = lanes[laneIdx] + "px";
});

function spawnEnemy() {
  const el = document.createElement("div");
  el.className = "car enemy";
  el.textContent = "🚘";
  const l = Math.floor(Math.random() * 3);
  el.style.left = lanes[l] + "px";
  el.style.top = "-75px";
  road.appendChild(el);
  enemies.push({ el, y: -75, lane: l });
}

function loop() {
  if (!running) return;
  frameCount++;
  if (frameCount % Math.max(28, 65 - Math.floor(score / 10)) === 0) spawnEnemy();

  for (let i = enemies.length - 1; i >= 0; i--) {
    const en = enemies[i];
    en.y += speed;
    en.el.style.top = en.y + "px";

    if (en.lane === laneIdx && en.y > 375 && en.y < 485) {
      running = false;
      if (score > best) { best = score; localStorage.setItem("race_best", best); }
      document.getElementById("best").textContent = best;
      document.getElementById("finalScore").textContent = score;
      document.getElementById("gameOver").classList.remove("hidden");
      return;
    }

    if (en.y > 530) {
      en.el.remove();
      enemies.splice(i, 1);
      score++;
      speed = 5 + Math.floor(score / 8) * 0.5;
      document.getElementById("score").textContent = score;
      document.getElementById("speed").textContent = Math.round(110 + speed * 8);
    }
  }
  requestAnimationFrame(loop);
}

document.getElementById("restartBtn").addEventListener("click", () => {
  enemies.forEach(e => e.el.remove());
  enemies = [];
  score = 0;
  speed = 5;
  laneIdx = 1;
  player.style.left = lanes[laneIdx] + "px";
  document.getElementById("score").textContent = "0";
  document.getElementById("gameOver").classList.add("hidden");
  running = true;
  requestAnimationFrame(loop);
});

requestAnimationFrame(loop);
