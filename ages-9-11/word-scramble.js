// Add more words here: an uppercase word and a hint for it
const words = [
  { word: "PLANET", hint: "Earth is one of these" },
  { word: "ROCKET", hint: "It flies into space" },
  { word: "CASTLE", hint: "Kings and queens live here" },
  { word: "PUZZLE", hint: "Pieces fit together to make a picture" },
  { word: "DRAGON", hint: "Breathes fire in stories" },
  { word: "PIRATE", hint: "Sails the seas looking for treasure" },
  { word: "GARDEN", hint: "Where flowers and vegetables grow" },
  { word: "JUNGLE", hint: "A wild, hot forest full of monkeys" },
  { word: "WINTER", hint: "The coldest season" },
  { word: "VOLCANO", hint: "A mountain that can erupt with lava" },
  { word: "DOLPHIN", hint: "A smart animal that swims in the sea" },
  { word: "LIBRARY", hint: "A place full of books to borrow" },
  { word: "RAINBOW", hint: "Colors in the sky after rain" },
  { word: "THUNDER", hint: "The loud boom in a storm" }
];

let points = 0;
let current = null;
let picked = []; // the tile buttons tapped so far, in order

const built = document.getElementById("built");
const tiles = document.getElementById("tiles");
const hint = document.getElementById("hint");
const message = document.getElementById("message");
const score = document.getElementById("score");

function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function showBuilt() {
  let text = picked.map(function (tile) { return tile.textContent; }).join("");
  while (text.length < current.word.length) text += "_";
  built.textContent = text;
}

function newRound() {
  current = words[Math.floor(Math.random() * words.length)];
  picked = [];
  hint.textContent = "";
  message.textContent = "";

  // Mix up the letters (and make sure they're actually mixed up)
  let letters = shuffle(current.word.split(""));
  while (letters.join("") === current.word) letters = shuffle(letters);

  tiles.innerHTML = "";
  letters.forEach(function (letter) {
    const tile = document.createElement("button");
    tile.className = "choice";
    tile.textContent = letter;
    tile.onclick = function () { pickTile(tile); };
    tiles.appendChild(tile);
  });
  showBuilt();
}

function pickTile(tile) {
  tile.disabled = true;
  picked.push(tile);
  beep(500 + picked.length * 50, 0, 0.08);
  showBuilt();
  if (picked.length === current.word.length) check();
}

function check() {
  const guess = picked.map(function (tile) { return tile.textContent; }).join("");
  if (guess === current.word) {
    points++;
    score.textContent = "Points: " + points + " 🏆";
    message.textContent = "🎉 You got it: " + current.word + "!";
    happySound();
    celebrate(built);
    say("Yes! " + current.word.toLowerCase() + "!");
    setTimeout(newRound, 2000);
  } else {
    message.textContent = "Not quite! Try again.";
    oopsSound();
    shake(built);
    setTimeout(clearAll, 600);
  }
}

function clearAll() {
  picked.forEach(function (tile) { tile.disabled = false; });
  picked = [];
  showBuilt();
}

document.getElementById("undo").onclick = function () {
  const tile = picked.pop();
  if (tile) tile.disabled = false;
  showBuilt();
};

document.getElementById("hintBtn").onclick = function () {
  hint.textContent = "💡 " + current.hint + " (starts with " + current.word[0] + ")";
  popIn(hint);
};

document.getElementById("skip").onclick = function () {
  message.textContent = "The word was " + current.word + ".";
  setTimeout(newRound, 1500);
};

newRound();
