const MAX = 100;

let secret = 0;
let tries = 0;
let best = Number(localStorage.getItem("detectiveBest")) || 0; // fewest guesses ever

const clue = document.getElementById("clue");
const input = document.getElementById("guess");
const form = document.getElementById("form");
const guesses = document.getElementById("guesses");
const triesEl = document.getElementById("tries");
const bestEl = document.getElementById("best");
const message = document.getElementById("message");
const again = document.getElementById("again");

function showBest() {
  bestEl.textContent = "Best: " + (best ? best + " guesses" : "–");
}

function newGame() {
  secret = Math.floor(Math.random() * MAX) + 1;
  tries = 0;
  triesEl.textContent = "Guesses: 0";
  clue.textContent = "I'm thinking of a number from 1 to " + MAX + "...";
  popIn(clue);
  guesses.innerHTML = "";
  message.textContent = "";
  form.hidden = false;
  again.hidden = true;
  input.value = "";
  input.focus();
  showBest();
}

form.onsubmit = function (event) {
  event.preventDefault();
  const n = Number(input.value);

  if (!Number.isInteger(n) || n < 1 || n > MAX) {
    message.textContent = "Type a number from 1 to " + MAX + ".";
    shake(input);
    return;
  }

  tries++;
  triesEl.textContent = "Guesses: " + tries;
  message.textContent = "";
  input.value = "";
  input.focus();

  // Keep a row of earlier guesses with arrows
  const chip = document.createElement("span");
  chip.className = "guess";
  guesses.appendChild(chip);

  if (n === secret) {
    chip.textContent = n + " ✅";
    win();
  } else if (n < secret) {
    chip.textContent = n + " ⬆️";
    clue.textContent = "⬆️ Higher than " + n + "!";
    beep(700, 0, 0.15);
    say("Higher!");
    popIn(clue);
  } else {
    chip.textContent = n + " ⬇️";
    clue.textContent = "⬇️ Lower than " + n + "!";
    beep(300, 0, 0.15);
    say("Lower!");
    popIn(clue);
  }
};

function win() {
  clue.textContent = "🎉 You cracked it! It was " + secret + "!";
  form.hidden = true;
  again.hidden = false;
  happySound();
  celebrate(clue);

  if (!best || tries < best) {
    best = tries;
    localStorage.setItem("detectiveBest", best);
    message.textContent = "🏆 New record: " + tries + " guesses!";
    say("You cracked it in " + tries + " guesses! That's a new record!");
  } else {
    message.textContent = "You needed " + tries + " guesses. Can you beat " + best + "?";
    say("You cracked it in " + tries + " guesses!");
  }
  showBest();
}

again.onclick = newGame;

newGame();
