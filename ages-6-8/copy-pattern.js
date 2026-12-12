const pads = document.querySelectorAll(".pad");
const notes = [262, 330, 392, 523]; // each color has its own musical note
const SPEED = 700; // milliseconds between flashes; bigger is slower

let pattern = [];
let step = 0;
let listening = false; // true when it's the player's turn

const levelEl = document.getElementById("level");
const message = document.getElementById("message");
const start = document.getElementById("start");

function flash(i) {
  pads[i].classList.add("lit");
  beep(notes[i], 0, 0.4);
  setTimeout(function () { pads[i].classList.remove("lit"); }, 400);
}

function playPattern() {
  listening = false;
  message.textContent = "👀 Watch and listen...";
  pattern.forEach(function (padNumber, k) {
    setTimeout(function () { flash(padNumber); }, SPEED * (k + 1));
  });
  setTimeout(function () {
    listening = true;
    step = 0;
    message.textContent = "👉 Your turn!";
    popIn(message);
  }, SPEED * (pattern.length + 1));
}

function nextLevel() {
  pattern.push(Math.floor(Math.random() * 4));
  levelEl.textContent = "Level: " + pattern.length;
  popIn(levelEl);
  playPattern();
}

pads.forEach(function (pad, i) {
  pad.onclick = function () {
    if (!listening) return;
    flash(i);

    if (i !== pattern[step]) {
      // Wrong color: game over
      listening = false;
      setTimeout(oopsSound, 300);
      shake(pad);
      const score = pattern.length - 1;
      message.textContent = "Nice effort! You remembered " + score + " in a row. Want another go?";
      say("Great try! You remembered " + score + " in a row!");
      start.textContent = "🔄 Play again";
      start.style.display = "inline-block";
      return;
    }

    step++;
    if (step === pattern.length) {
      // Whole pattern copied: next level
      listening = false;
      message.textContent = "🎉 Great memory!";
      setTimeout(happySound, 400);
      celebrate(pad);
      setTimeout(nextLevel, 1600);
    }
  };
});

start.onclick = function () {
  pattern = [];
  start.style.display = "none";
  nextLevel();
};
