const pictures = ["🐶", "🐱", "🦊", "🐸", "🐵", "🐼", "🦁", "🐷"];
const PAIRS = 6;

let first = null;  // the first card flipped this turn
let locked = false; // true while two wrong cards are showing
let moves = 0;
let found = 0;

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const message = document.getElementById("message");
const again = document.getElementById("again");

function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function newGame() {
  const chosen = shuffle(pictures).slice(0, PAIRS);
  const deck = shuffle(chosen.concat(chosen));

  first = null;
  locked = false;
  moves = 0;
  found = 0;
  movesEl.textContent = "Moves: 0";
  message.textContent = "";
  again.style.display = "none";

  board.innerHTML = "";
  deck.forEach(function (picture, i) {
    const card = document.createElement("button");
    card.className = "mem";
    card.innerHTML =
      '<span class="flipper"><span class="face-down">❓</span>' +
      '<span class="face-up">' + picture + "</span></span>";
    card.dataset.picture = picture;
    card.style.animationDelay = i * 0.05 + "s";
    card.onclick = function () { flip(card); };
    board.appendChild(card);
  });
}

function flip(card) {
  if (locked || card.classList.contains("open")) return;

  card.classList.add("open"); // CSS turns the card over in 3D
  beep(600, 0, 0.1);

  if (!first) {
    first = card;
    return;
  }

  moves++;
  movesEl.textContent = "Moves: " + moves;

  if (first.dataset.picture === card.dataset.picture) {
    // A pair!
    first.classList.add("matched");
    card.classList.add("matched");
    replay(first, "bounce");
    replay(card, "bounce");
    beep(880, 0.1, 0.2);
    first = null;
    found++;
    if (found === PAIRS) setTimeout(win, 600);
  } else {
    // Not a pair: show them for a moment, then flip them back
    const other = first;
    first = null;
    locked = true;
    setTimeout(function () {
      [other, card].forEach(function (c) {
        c.classList.remove("open");
      });
      locked = false;
    }, 1100);
  }
}

function win() {
  message.textContent = "🎉 You found them all in " + moves + " moves!";
  happySound();
  celebrate(board);
  say("You did it! You found them all in " + moves + " moves!");
  again.style.display = "inline-block";
}

again.onclick = newGame;

newGame();
