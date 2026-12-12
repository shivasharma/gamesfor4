const GAME_SECONDS = 60;
const HIGHEST_TABLE = 12; // questions go up to 12 × 12

let score = 0;
let timeLeft = 0;
let a = 0;
let b = 0;
let timer = null;
let best = Number(localStorage.getItem("timesBest")) || 0; // remembered between visits

const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const question = document.getElementById("question");
const input = document.getElementById("answer");
const game = document.getElementById("game");
const start = document.getElementById("start");
const message = document.getElementById("message");

bestEl.textContent = "Best: " + best;

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function newQuestion() {
  a = randomNumber(2, HIGHEST_TABLE);
  b = randomNumber(2, HIGHEST_TABLE);
  question.textContent = a + " × " + b + " = ?";
  popIn(question);
  input.value = "";
  input.focus();
}

function startGame() {
  score = 0;
  timeLeft = GAME_SECONDS;
  scoreEl.textContent = "Score: 0";
  timerEl.textContent = "⏱ " + timeLeft;
  message.textContent = "";
  start.style.display = "none";
  game.hidden = false;
  newQuestion();
  timer = setInterval(tick, 1000);
}

function tick() {
  timeLeft--;
  timerEl.textContent = "⏱ " + timeLeft;
  if (timeLeft <= 10) {
    popIn(timerEl);
    beep(900, 0, 0.05); // ticking sound for the last 10 seconds
  }
  if (timeLeft <= 0) endGame();
}

document.getElementById("form").onsubmit = function (event) {
  event.preventDefault();
  if (input.value === "") return;

  if (Number(input.value) === a * b) {
    score++;
    scoreEl.textContent = "Score: " + score;
    popIn(scoreEl);
    beep(600 + Math.min(score, 20) * 20, 0, 0.12);
    message.textContent = "✅ Yes!";
  } else {
    oopsSound();
    shake(input);
    message.textContent = "❌ " + a + " × " + b + " = " + a * b;
  }
  newQuestion();
};

function endGame() {
  clearInterval(timer);
  game.hidden = true;
  start.textContent = "🔄 Play again";
  start.style.display = "inline-block";

  if (score > best) {
    best = score;
    localStorage.setItem("timesBest", best);
    bestEl.textContent = "Best: " + best;
    message.textContent = "🏆 New record! You got " + score + "!";
    happySound();
    celebrate(bestEl);
    say("Time's up! New record! You got " + score + "!");
  } else {
    message.textContent = "⏰ Time's up! You got " + score + ".";
    replay(message, "pop");
    say("Time's up! You got " + score + ". Can you beat " + best + "?");
  }
}

start.onclick = startGame;
