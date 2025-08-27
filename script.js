let score = 0;
let timeLeft = 60; // Tempo limite de 1 minuto
let spawnRate = 1000;
let isPaused = false;

let gameInterval;
let fragmentInterval;

const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const resultDisplay = document.getElementById('result');
const pauseButton = document.getElementById('pause-button');

function startGame() {
  // Reset
  score = 0;
  timeLeft = 60;
  spawnRate = 1000;
  isPaused = false;
  gameArea.innerHTML = "";
  scoreDisplay.innerText = "Fragmentos coletados: 0";
  timerDisplay.innerText = "Tempo restante: 60s";
  resultDisplay.innerText = "";
  pauseButton.disabled = false;
  pauseButton.innerText = "Pausar";

  gameInterval = setInterval(updateTimer, 1000);
  spawnFragments();
}

function updateTimer() {
  if (isPaused) return;

  timeLeft--;
  timerDisplay.innerText = `Tempo restante: ${timeLeft}s`;

  if (timeLeft <= 0) {
    endGame(false);
  }
}

function spawnFragments() {
  fragmentInterval = setInterval(() => {
    if (isPaused) return;

    if (score >= 30) {
      endGame(true);
      return;
    }

    const fragment = document.createElement("div");
    fragment.classList.add("memory-fragment");
    fragment.style.left = Math.random() * (gameArea.offsetWidth - 40) + "px";
    fragment.style.top = "-40px";

    fragment.onclick = () => {
      score++;
      scoreDisplay.innerText = "Fragmentos coletados: " + score;
      fragment.remove();

      if (score >= 30) {
        endGame(true);
      }
    };

    gameArea.appendChild(fragment);

    setTimeout(() => {
      if (gameArea.contains(fragment)) {
        fragment.remove();
      }
    }, 3000);

    if (timeLeft % 20 === 0 && spawnRate > 300) {
      clearInterval(fragmentInterval);
      spawnRate -= 100;
      spawnFragments();
    }
  }, spawnRate);
}

function togglePause() {
  isPaused = !isPaused;
  pauseButton.innerText = isPaused ? "Continuar" : "Pausar";

  if (isPaused) {
    clearInterval(gameInterval);
    clearInterval(fragmentInterval);
  } else {
    gameInterval = setInterval(updateTimer, 1000);
    spawnFragments();
  }
}

function restoreGame() {
  clearInterval(gameInterval);
  clearInterval(fragmentInterval);
  pauseButton.disabled = true;
  pauseButton.innerText = "Pausar";
  gameArea.innerHTML = "";
  resultDisplay.innerText = "";
  scoreDisplay.innerText = "Fragmentos coletados: 0";
  timerDisplay.innerText = "Tempo restante: 60s";
}
