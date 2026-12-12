// The lesson player. learn.html?lesson=ages-2-5/color-match.html plays one lesson;
// learn.html?age=ages-2-5 lists that age group's lessons.

const params = new URLSearchParams(location.search);
const lessonKey = params.get("lesson");
const area = document.getElementById("lesson-area");
const titleEl = document.getElementById("lesson-title");

// Find the age group and game a lesson belongs to
function findGame(key) {
  const parts = (key || "").split("/");
  const group = AGE_GROUPS.find(function (g) { return g.folder === parts[0]; });
  const game = group && group.games.find(function (g) { return g.file === parts[1]; });
  return { group: group, game: game };
}

if (lessonKey && LESSONS[lessonKey]) {
  playLesson(lessonKey);
} else {
  listLessons(params.get("age"));
}

// ---------- A menu of lessons ----------
function listLessons(ageFolder) {
  const groups = AGE_GROUPS.filter(function (g) { return !ageFolder || g.folder === ageFolder; });
  if (groups.length === 1) document.body.dataset.theme = groups[0].theme;

  let html = '<div class="guide"><span class="guide-face">🦉</span><p class="bubble-talk">' +
    "Pick something to learn. I'll walk you through it, then you can try the game!</p></div>";

  groups.forEach(function (group) {
    html += '<h2 class="lesson-group-title">' + group.icon + " " + group.title + " <small>" + group.ages + "</small></h2>";
    html += '<div class="games" data-theme="' + group.theme + '">';
    group.games.forEach(function (game) {
      const key = group.folder + "/" + game.file;
      const lesson = LESSONS[key];
      if (!lesson) return;
      html += lessonCard(key, lesson);
    });
    html += "</div>";
  });
  area.innerHTML = html;
}

// ---------- One lesson, step by step ----------
function playLesson(key) {
  const lesson = LESSONS[key];
  const found = findGame(key);
  if (found.group) document.body.dataset.theme = found.group.theme;
  document.title = lesson.title + " · Learn with Pip";
  titleEl.textContent = lesson.emoji + " " + lesson.title;

  const total = lesson.steps.length + 1; // every step, plus the quick check
  let step = 0;

  area.innerHTML =
    '<div class="lesson-dots" id="dots"></div>' +
    '<div class="lesson-show" id="show"></div>' +
    '<h2 class="lesson-step-title" id="step-title"></h2>' +
    '<div class="guide"><span class="guide-face" id="pip">🦉</span><p class="bubble-talk" id="talk"></p></div>' +
    '<div class="choices" id="check-choices"></div>' +
    '<p id="message"></p>' +
    '<div class="lesson-controls">' +
      '<button class="big-btn soft" id="prev">⬅ Back</button>' +
      '<button class="big-btn soft" id="again" title="Hear it again">🔊 Again</button>' +
      '<button class="big-btn" id="next">Next ➡</button>' +
    "</div>" +
    '<a class="back" href="index.html#' + (found.group ? found.group.folder : "") + '">⬅ All games and lessons</a>';

  const show = document.getElementById("show");
  const stepTitle = document.getElementById("step-title");
  const talk = document.getElementById("talk");
  const pip = document.getElementById("pip");
  const dots = document.getElementById("dots");
  const checkChoices = document.getElementById("check-choices");
  const message = document.getElementById("message");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  let spoken = "";

  function speak(text) {
    spoken = text;
    replay(pip, "bounce");
    say(text);
  }

  function drawDots() {
    let html = "";
    for (let i = 0; i < total; i++) {
      html += '<span class="dot' + (i < step ? " done" : "") + (i === step ? " now" : "") + '"></span>';
    }
    dots.innerHTML = html;
  }

  function render() {
    drawDots();
    message.textContent = "";
    checkChoices.innerHTML = "";
    prevBtn.style.visibility = step === 0 ? "hidden" : "visible";

    if (step < lesson.steps.length) {
      const s = lesson.steps[step];
      show.textContent = s.show;
      // Long pictures (like "100 → 50 → 25 …") get smaller text so they fit
      show.style.fontSize = s.show.length > 22 ? "clamp(1.4rem, 4vw, 2.4rem)" : s.show.length > 10 ? "clamp(1.8rem, 5.5vw, 3.4rem)" : "";
      stepTitle.textContent = s.title;
      talk.textContent = s.text;
      nextBtn.textContent = step === lesson.steps.length - 1 ? "Quick check ➡" : "Next ➡";
      nextBtn.style.display = "";
      popIn(show);
      speak(s.say || s.text);
    } else {
      renderCheck();
    }
  }

  function renderCheck() {
    const c = lesson.check;
    const name = playerName();
    show.textContent = "🤔";
    show.style.fontSize = "";
    stepTitle.textContent = "Quick check";
    talk.textContent = c.ask;
    nextBtn.style.display = "none";
    popIn(show);
    speak((name ? "Okay " + name + ", let's see. " : "Let's see if it stuck. ") + (c.say || c.ask));

    // Shuffle so the right answer isn't always in the same spot
    const order = c.choices.map(function (_, i) { return i; })
      .sort(function () { return Math.random() - 0.5; });
    order.forEach(function (i) {
      const btn = document.createElement("button");
      btn.className = "choice check-choice";
      btn.textContent = c.choices[i];
      btn.onclick = function () { answerCheck(i, btn); };
      checkChoices.appendChild(btn);
    });
  }

  function answerCheck(i, btn) {
    if (i === lesson.check.answer) {
      happySound();
      celebrate(btn);
      markLearned(key);
      checkChoices.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      step = total; // fill every dot
      drawDots();
      show.textContent = "🏅";
      stepTitle.textContent = "You learned it!";
      const playLink = found.game
        ? '<a class="big-btn play-now" href="' + key + '">' + found.game.emoji + " Play " + found.game.name + " ▶</a>"
        : "";
      message.innerHTML = cheer() + "<br>" + playLink;
      talk.textContent = "That's exactly right. Now you're ready to play. Want to give the game a go?";
      speak(cheer() + " Now you're ready to play the game!");
    } else {
      oopsSound();
      shake(btn);
      btn.disabled = true;
      const hint = tryAgain();
      message.textContent = hint;
      speak(hint);
    }
  }

  prevBtn.onclick = function () {
    if (step > 0) { step--; render(); }
  };
  nextBtn.onclick = function () {
    if (step < lesson.steps.length) { step++; render(); }
  };
  document.getElementById("again").onclick = function () { say(spoken); };

  // Arrow keys work too
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight" && nextBtn.style.display !== "none") nextBtn.click();
    if (event.key === "ArrowLeft" && step > 0 && step < total) prevBtn.click();
  });

  render();
}
