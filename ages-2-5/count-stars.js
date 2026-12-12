const MAX_STARS = 8; // change this to make the game easier or harder

let points = 0;
let answer = 0;
let tapped = 0;

const sky = document.getElementById("sky");
const choices = document.getElementById("choices");
const message = document.getElementById("message");
const score = document.getElementById("score");

function randomNumber(max) {
  return Math.floor(Math.random() * max) + 1;
}

function newRound() {
  answer = randomNumber(MAX_STARS);
  tapped = 0;
  message.textContent = "";

  // Draw the stars. Tapping a star counts it out loud.
  sky.innerHTML = "";
  for (let i = 0; i < answer; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = "⭐";
    star.style.animationDelay = i * 0.08 + "s"; // stars twinkle in one by one
    star.onclick = function () {
      if (star.classList.contains("counted")) return;
      star.classList.add("counted");
      tapped++;
      beep(400 + tapped * 60, 0, 0.15); // each tap goes a little higher
      say(String(tapped));
    };
    sky.appendChild(star);
  }

  // Make 3 number choices: the right one plus 2 others
  const options = [answer];
  while (options.length < 3) {
    const n = randomNumber(MAX_STARS);
    if (!options.includes(n)) options.push(n);
  }
  options.sort(function (a, b) { return a - b; });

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
    message.textContent = "🎉 " + cheer() + " " + answer + " stars!";
    happySound();
    celebrate(btn);
    say(cheer() + " " + answer + " stars!");
    setTimeout(newRound, 1500);
  } else {
    message.textContent = "Not quite! Tap the stars to count them.";
    oopsSound();
    shake(btn);
    say("Not quite. Let's count the stars!");
  }
}

newRound();
