const MAX_NUMBER = 10; // biggest number in a question; raise it to make it harder

let points = 0;
let answer = 0;
let spoken = "";

const question = document.getElementById("question");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function newRound() {
  let a = randomNumber(0, MAX_NUMBER);
  let b = randomNumber(0, MAX_NUMBER);
  const plus = Math.random() < 0.5;

  // For take-away, put the bigger number first so the answer is never negative
  if (!plus && b > a) {
    const temp = a;
    a = b;
    b = temp;
  }

  answer = plus ? a + b : a - b;
  question.textContent = a + (plus ? " + " : " − ") + b + " = ?";
  spoken = a + (plus ? " plus " : " minus ") + b;
  popIn(question);
  message.textContent = "";

  // 4 choices: the answer plus 3 close numbers
  const options = [answer];
  while (options.length < 4) {
    const n = answer + randomNumber(-3, 3);
    if (n >= 0 && !options.includes(n)) options.push(n);
  }
  options.sort(function (x, y) { return x - y; });

  choices.innerHTML = "";
  options.forEach(function (n) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = n;
    btn.onclick = function () { pick(n, btn); };
    choices.appendChild(btn);
  });
}

function pick(n, btn) {
  if (n === answer) {
    points++;
    score.textContent = "Points: " + points + " 🏆";
    question.textContent = question.textContent.replace("?", answer);
    message.textContent = "🎉 Correct!";
    happySound();
    celebrate(btn);
    say("Yes! " + spoken + " is " + answer);
    setTimeout(newRound, 1800);
  } else {
    message.textContent = "Not " + n + ". Try again!";
    oopsSound();
    shake(btn);
    say("Not quite. Try again!");
  }
}

newRound();
