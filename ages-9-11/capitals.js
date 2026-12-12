const QUESTIONS = 10; // questions per game

// Add more countries here
const countries = [
  { country: "France", capital: "Paris" },
  { country: "Japan", capital: "Tokyo" },
  { country: "Italy", capital: "Rome" },
  { country: "Spain", capital: "Madrid" },
  { country: "Germany", capital: "Berlin" },
  { country: "Canada", capital: "Ottawa" },
  { country: "Australia", capital: "Canberra" },
  { country: "Brazil", capital: "Brasília" },
  { country: "India", capital: "New Delhi" },
  { country: "China", capital: "Beijing" },
  { country: "Egypt", capital: "Cairo" },
  { country: "Mexico", capital: "Mexico City" },
  { country: "the United Kingdom", capital: "London" },
  { country: "the United States", capital: "Washington, D.C." },
  { country: "Russia", capital: "Moscow" },
  { country: "Kenya", capital: "Nairobi" },
  { country: "Argentina", capital: "Buenos Aires" },
  { country: "South Korea", capital: "Seoul" },
  { country: "Greece", capital: "Athens" },
  { country: "Norway", capital: "Oslo" }
];

let order = [];
let questionNumber = 0;
let correct = 0;
let answer = null;
let waiting = false; // true while showing whether an answer was right

const progress = document.getElementById("progress");
const question = document.getElementById("question");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const again = document.getElementById("again");

function shuffle(list) {
  return list.slice().sort(function () { return Math.random() - 0.5; });
}

function newGame() {
  order = shuffle(countries).slice(0, QUESTIONS);
  questionNumber = 0;
  correct = 0;
  again.hidden = true;
  nextQuestion();
}

function nextQuestion() {
  if (questionNumber === QUESTIONS) return endGame();

  answer = order[questionNumber];
  questionNumber++;
  progress.textContent = "Question " + questionNumber + " of " + QUESTIONS + "  ·  Score: " + correct;
  question.textContent = "What is the capital of " + answer.country + "?";
  popIn(question);
  message.textContent = "";
  waiting = false;

  // 4 choices: the right capital plus 3 others
  const others = shuffle(countries.filter(function (c) { return c !== answer; })).slice(0, 3);
  const options = shuffle(others.concat([answer]));

  choices.innerHTML = "";
  options.forEach(function (c) {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = c.capital;
    if (c === answer) btn.id = "rightAnswer";
    btn.onclick = function () { pick(c, btn); };
    choices.appendChild(btn);
  });
}

function pick(c, btn) {
  if (waiting) return;
  waiting = true;

  if (c === answer) {
    correct++;
    btn.classList.add("right");
    message.textContent = "🎉 " + cheer();
    happySound();
    celebrate(btn);
    say(cheer() + " " + answer.capital + "!");
  } else {
    btn.classList.add("wrong");
    document.getElementById("rightAnswer").classList.add("right");
    message.textContent = "The capital of " + answer.country + " is " + answer.capital + ".";
    oopsSound();
    shake(btn);
    say("The capital of " + answer.country + " is " + answer.capital + ".");
  }
  setTimeout(nextQuestion, 2500);
}

function endGame() {
  progress.textContent = "Finished!";
  question.textContent = "You got " + correct + " out of " + QUESTIONS + "!";
  popIn(question);
  choices.innerHTML = "";
  again.hidden = false;

  if (correct >= 8) {
    message.textContent = "🌟 Amazing! You're a geography star!";
    happySound();
    celebrate(question);
  } else if (correct >= 5) {
    message.textContent = "👍 Nice work! Play again to learn more.";
  } else {
    message.textContent = "💪 Keep practicing, you'll get there!";
  }
  say("You got " + correct + " out of " + QUESTIONS + "!");
}

again.onclick = newGame;

newGame();
