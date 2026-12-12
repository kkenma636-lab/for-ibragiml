const message = "лю тя котик Ибрагимка";
const titleEl = document.getElementById("typedTitle");
const noteEl = document.getElementById("note");
const counterEl = document.getElementById("counter");
const biteBtn = document.getElementById("biteBtn");
const emblem = document.getElementById("emblem");

let count = 0;
let charIdx = 0;

const reactions = [
  "Кусь! Теперь ты официально мой главный вампир-котик 🦇",
  "Сердечко поймано — оно бьётся только для тебя 🖤",
  "Ты навсегда мой ❤️‍🔥",
  "Ещё одно сердечко в копилку котика Ибрагимки 🩸",
  "Мяу милый... ты самый лучший 🥀"
];

const floatingSet = ["🖤", "🩸", "❤️‍🔥", "🦇", "💔", "🥀"];

function typeMessage() {
  if (charIdx < message.length) {
    titleEl.textContent += message[charIdx];
    charIdx++;
    setTimeout(typeMessage, 80);
  }
}

function spawnBurst(x, y, amount = 8) {
  for (let i = 0; i < amount; i++) {
    const item = document.createElement("div");
    item.className = "burst-heart";
    item.textContent = floatingSet[Math.floor(Math.random() * floatingSet.length)];
    item.style.left = x + "px";
    item.style.top = y + "px";
    item.style.fontSize = (18 + Math.random() * 18) + "px";
    item.style.setProperty("--move-x", (Math.random() * 180 - 90) + "px");
    item.style.setProperty("--rot", (Math.random() * 50 - 25) + "deg");
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 1800);
  }
}

biteBtn.addEventListener("click", (e) => {
  count++;
  counterEl.textContent = `Сердечек: ${count}`;
  noteEl.textContent = reactions[(count - 1) % reactions.length];
  spawnBurst(e.clientX, e.clientY, 10);
});

emblem.addEventListener("click", (e) => {
  const rect = emblem.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
});

document.addEventListener("click", (e) => {
  if (e.target !== biteBtn && e.target !== emblem) {
    spawnBurst(e.clientX, e.clientY, 5);
  }
});

// Стартовый эффект при открытии страницы
typeMessage();
setTimeout(() => {
  spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 14);
}, 350);