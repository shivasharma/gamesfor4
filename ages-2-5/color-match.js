const colors = [
  { name: "Red", code: "#e63946" },
  { name: "Blue", code: "#1d70f5" },
  { name: "Green", code: "#2a9d3f" },
  { name: "Yellow", code: "#f4c430" },
  { name: "Orange", code: "#f77f00" },
  { name: "Purple", code: "#8e44ad" },
  { name: "Pink", code: "#ff69b4" }
];

let stars = 0;
let answer = null;

const target = document.getElementById("target");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

// Sounds come from sounds.js
function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function newRound() {
  const options = shuffle(colors).slice(0, 4);
  answer = options[Math.floor(Math.random() * options.length)];
  target.style.background = answer.code;
  popIn(target);
  choices.innerHTML = "";

  options.forEach(function (color) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.style.background = color.code;
    btn.textContent = color.name;
    btn.onclick = function () { pick(color, btn); };
    choices.appendChild(btn);
  });
}

function pick(color, btn) {
  if (color === answer) {
    stars++;
    score.textContent = "Stars: " + stars + " ⭐";
    message.textContent = "🎉 " + cheer() + " That's " + color.name + "!";
    happySound();
    celebrate(btn);
    say(cheer() + " " + color.name);
    setTimeout(newRound, 1200);
  } else {
    message.textContent = "Oops! That's " + color.name + ". " + tryAgain();
    oopsSound();
    shake(btn);
    say("That's " + color.name + ". " + tryAgain());
  }
}

newRound();
