const light = document.querySelector(".mouse-light");
let audio = null;
let musicaPrincipal = "musicas/heart-to-heart.mp3";

async function carregarConfig() {
  try {
    const res = await fetch("config.json?cache=" + Date.now());
    const config = await res.json();

    if (config.musicaPrincipal) {
      musicaPrincipal = config.musicaPrincipal;
    }
  } catch (erro) {
    console.log("Config não carregou, usando música padrão.");
  }
}

carregarConfig();

document.addEventListener("mousemove", (e) => {
  if (!light) return;
  light.style.left = e.clientX + "px";
  light.style.top = e.clientY + "px";
});

async function entrarSite() {
  document.getElementById("entrada").style.display = "none";
  document.querySelector(".profile").style.display = "flex";

  await carregarConfig();

  audio = new Audio(musicaPrincipal);
  audio.volume = 0.7;
  audio.loop = true;

  audio.play().catch((erro) => {
    console.log("Erro ao tocar música:", erro);
  });
}

function criarNeve() {
  const snow = document.getElementById("snow");
  if (!snow) return;

  for (let i = 0; i < 60; i++) {
    const floco = document.createElement("div");
    floco.className = "snowflake";
    floco.innerHTML = "✦";
    floco.style.left = Math.random() * 100 + "vw";
    floco.style.animationDuration = 4 + Math.random() * 9 + "s";
    floco.style.fontSize = 8 + Math.random() * 15 + "px";
    floco.style.opacity = Math.random();
    floco.style.animationDelay = Math.random() * 5 + "s";
    snow.appendChild(floco);
  }
}

criarNeve();

fetch("/api/visit")
  .then(res => res.json())
  .then(data => {
    document.getElementById("visits").innerText = data.total;
  });