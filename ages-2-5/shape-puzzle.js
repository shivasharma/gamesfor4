// Each shape is drawn with SVG inside a 100 x 100 box
const shapes = [
  { name: "circle",   color: "#e63946", svg: '<circle cx="50" cy="50" r="45"/>' },
  { name: "square",   color: "#1d70f5", svg: '<rect x="8" y="8" width="84" height="84"/>' },
  { name: "triangle", color: "#2a9d3f", svg: '<polygon points="50,5 95,92 5,92"/>' },
  { name: "star",     color: "#f4c430", svg: '<polygon points="50,5 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38"/>' },
  { name: "diamond",  color: "#f77f00", svg: '<polygon points="50,3 92,50 50,97 8,50"/>' },
  { name: "heart",    color: "#ff69b4", svg: '<path d="M50,88 C20,65 5,45 15,25 C25,8 45,12 50,28 C55,12 75,8 85,25 C95,45 80,65 50,88 Z"/>' }
];

let points = 0;
let answer = null;

const target = document.getElementById("target");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

function drawShape(shape, color) {
  return '<svg viewBox="0 0 100 100" fill="' + color + '">' + shape.svg + '</svg>';
}

function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function newRound() {
  const options = shuffle(shapes).slice(0, 3);
  answer = options[Math.floor(Math.random() * options.length)];
  target.innerHTML = drawShape(answer, "#555"); // the gray "shadow"
  popIn(target);
  message.textContent = "";

  choices.innerHTML = "";
  options.forEach(function (shape) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.innerHTML = drawShape(shape, shape.color);
    btn.onclick = function () { pick(shape, btn); };
    choices.appendChild(btn);
  });
}

function pick(shape, btn) {
  if (shape === answer) {
    points++;
    score.textContent = "Points: " + points + " 🏆";
    target.innerHTML = drawShape(shape, shape.color); // shadow fills with color
    message.textContent = "🎉 " + cheer() + " It's a " + shape.name + "!";
    happySound();
    celebrate(btn);
    popIn(target);
    say(cheer() + " It's a " + shape.name);
    setTimeout(newRound, 1500);
  } else {
    message.textContent = "That's a " + shape.name + ". " + tryAgain();
    oopsSound();
    shake(btn);
    say("That's a " + shape.name + ". " + tryAgain());
  }
}

newRound();
