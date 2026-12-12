// The browser's voice "makes" each animal sound
const animals = [
  { name: "cow", emoji: "🐮", sound: "Moo!" },
  { name: "dog", emoji: "🐶", sound: "Woof woof!" },
  { name: "cat", emoji: "🐱", sound: "Meow!" },
  { name: "duck", emoji: "🦆", sound: "Quack quack!" },
  { name: "sheep", emoji: "🐑", sound: "Baa!" },
  { name: "pig", emoji: "🐷", sound: "Oink oink!" },
  { name: "lion", emoji: "🦁", sound: "Roar!" },
  { name: "frog", emoji: "🐸", sound: "Ribbit!" }
];

let points = 0;
let answer = null;

const question = document.getElementById("question");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function askQuestion() {
  say("Who says " + answer.sound);
}

function newRound() {
  const options = shuffle(animals).slice(0, 3);
  answer = options[Math.floor(Math.random() * options.length)];
  question.textContent = "Who says \"" + answer.sound + "\"?";
  message.textContent = "";

  choices.innerHTML = "";
  options.forEach(function (animal) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = animal.emoji;
    btn.onclick = function () { pick(animal, btn); };
    choices.appendChild(btn);
  });
}

function pick(animal, btn) {
  if (animal === answer) {
    points++;
    score.textContent = "Points: " + points + " 🏆";
    message.textContent = "🎉 " + cheer() + " The " + animal.name + " says " + animal.sound;
    happySound();
    celebrate(btn);
    say(cheer() + " The " + animal.name + " says " + animal.sound);
    setTimeout(function () {
      newRound();
      askQuestion();
    }, 2500);
  } else {
    message.textContent = "That's the " + animal.name + ". It says " + animal.sound + " " + tryAgain();
    oopsSound();
    shake(btn);
    say("That's the " + animal.name + ". The " + animal.name + " says " + animal.sound + " " + tryAgain());
  }
}

document.getElementById("listen").onclick = askQuestion;

newRound();
