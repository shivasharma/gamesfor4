// Add more words here: an uppercase word and a picture for it
const words = [
  { word: "CAT", emoji: "🐱" },
  { word: "DOG", emoji: "🐶" },
  { word: "SUN", emoji: "☀️" },
  { word: "FISH", emoji: "🐟" },
  { word: "APPLE", emoji: "🍎" },
  { word: "TREE", emoji: "🌳" },
  { word: "MOON", emoji: "🌙" },
  { word: "BOOK", emoji: "📖" },
  { word: "CAKE", emoji: "🎂" },
  { word: "FROG", emoji: "🐸" },
  { word: "STAR", emoji: "⭐" },
  { word: "BALL", emoji: "⚽" }
];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let points = 0;
let current = null;
let answer = "";

const picture = document.getElementById("picture");
const wordEl = document.getElementById("word");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function newRound() {
  current = randomItem(words);
  const hole = Math.floor(Math.random() * current.word.length);
  answer = current.word[hole];

  picture.textContent = current.emoji;
  popIn(picture);
  wordEl.textContent = current.word.split("").map(function (letter, i) {
    return i === hole ? "_" : letter;
  }).join("");
  message.textContent = "";

  // 3 letter choices: the right one plus 2 random ones
  const options = [answer];
  while (options.length < 3) {
    const letter = randomItem(alphabet);
    if (!options.includes(letter)) options.push(letter);
  }
  options.sort(function () { return Math.random() - 0.5; });

  choices.innerHTML = "";
  options.forEach(function (letter) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = letter;
    btn.onclick = function () { pick(letter, btn); };
    choices.appendChild(btn);
  });
}

function pick(letter, btn) {
  if (letter === answer) {
    points++;
    score.textContent = "Points: " + points + " 🏆";
    wordEl.textContent = current.word;
    popIn(wordEl);
    message.textContent = "🎉 " + cheer() + " " + current.word + "!";
    happySound();
    celebrate(btn);
    say(cheer() + " " + current.word.split("").join(", ") + ". " + current.word.toLowerCase() + "!");
    setTimeout(newRound, 2500);
  } else {
    message.textContent = "Not " + letter + ". " + tryAgain();
    oopsSound();
    shake(btn);
    say("Not " + letter + ". " + tryAgain());
  }
}

document.getElementById("hear").onclick = function () {
  say(current.word.toLowerCase());
};

newRound();
