// ===== Pip says hello, using the player's name if we know it =====
const hour = new Date().getHours();
let timeHello = "Good evening";
if (hour < 12) timeHello = "Good morning";
else if (hour < 18) timeHello = "Good afternoon";

const greetingEl = document.getElementById("greeting");
const pipSays = document.getElementById("pip-says");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const changeName = document.getElementById("change-name");

function greet() {
  const name = playerName();
  if (name) {
    greetingEl.textContent = timeHello + ", " + name + "! 👋";
    pipSays.textContent = pickOne([
      "Lovely to see you again. What shall we do today: learn something new, or play?",
      "I was hoping you'd come back! Pick your age below and let's get going.",
      "Ready for some fun? You can learn first, or jump straight into a game."
    ]);
    nameForm.hidden = true;
    changeName.hidden = false;
  } else {
    greetingEl.textContent = timeHello + "! I'm Pip. 👋";
    pipSays.textContent = "I'm a little owl who loves games. Every game here has a short lesson too, so you can learn it first, then play.";
    nameForm.hidden = false;
    changeName.hidden = true;
  }
}

nameForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) { nameInput.focus(); return; }
  try { localStorage.setItem("playerName", name); } catch (e) { /* private mode: just this visit */ }
  greet();
  replay(document.getElementById("pip"), "bounce");
  say("Nice to meet you, " + name + "! Let's have some fun.");
});

changeName.addEventListener("click", function () {
  try { localStorage.removeItem("playerName"); } catch (e) {}
  nameInput.value = "";
  greet();
  nameInput.focus();
});

// Tap Pip to hear Pip talk
document.getElementById("pip").addEventListener("click", function () {
  replay(this, "bounce");
  say(greetingEl.textContent.replace("👋", "") + " " + pipSays.textContent);
});

greet();

// ===== "Pick up where you left off" =====
(function showContinue() {
  let last = null;
  try { last = localStorage.getItem("lastGame"); } catch (e) {}
  if (!last) return;
  const parts = last.split("/");
  const group = AGE_GROUPS.find(function (g) { return g.folder === parts[0]; });
  const game = group && group.games.find(function (g) { return g.file === parts[1]; });
  if (!game) return;
  const box = document.getElementById("continue");
  box.dataset.theme = group.theme;
  box.innerHTML = '<a class="continue-card" href="' + last + '">' +
    '<span class="continue-emoji">' + game.emoji + "</span>" +
    "<span><small>Pick up where you left off</small><br><strong>" + game.name + " ▶</strong></span></a>";
})();

// ===== One section per age group, each with a Play side and a Learn side =====
const sections = document.getElementById("sections");
const learned = learnedList();

AGE_GROUPS.forEach(function (group) {
  const section = document.createElement("section");
  section.className = "age-group";
  section.id = group.folder;
  section.dataset.theme = group.theme;

  let gameCards = "";
  let lessonCards = "";
  let doneCount = 0;

  group.games.forEach(function (game, i) {
    const key = group.folder + "/" + game.file;
    const lesson = LESSONS[key];
    gameCards +=
      '<a class="card" href="' + key + '" style="animation-delay:' + i * 0.1 + 's">' +
        '<span class="card-emoji">' + game.emoji + "</span>" +
        '<span class="card-name">' + game.name + "</span>" +
        '<span class="card-about">' + game.about + "</span>" +
        '<span class="card-play">Play ▶</span>' +
        '<span class="card-shine"></span>' +
      "</a>";
    if (lesson) {
      lessonCards += lessonCard(key, lesson, i * 0.1);
      if (learned.indexOf(key) !== -1) doneCount++;
    }
  });

  const lessonTotal = group.games.filter(function (g) { return LESSONS[group.folder + "/" + g.file]; }).length;

  section.innerHTML =
    '<h2><span class="age-icon">' + group.icon + "</span> " + group.title +
    " <small>" + group.ages + "</small></h2>" +
    '<div class="mode-tabs" role="tablist" aria-label="' + group.title + ': learn or play">' +
      '<button class="mode-tab active" role="tab" aria-selected="true" data-mode="play">🎮 Play</button>' +
      '<button class="mode-tab" role="tab" aria-selected="false" data-mode="learn">📚 Learn' +
        (doneCount ? ' <span class="tab-count">' + doneCount + "/" + lessonTotal + "</span>" : "") +
      "</button>" +
    "</div>" +
    '<p class="mode-hint" data-for="play">Jump right in! Each game takes a minute or two.</p>' +
    '<p class="mode-hint" data-for="learn" hidden>New to a game? Pip will show you how it works, step by step, with a little quiz at the end.</p>' +
    '<div class="games" data-for="play">' + gameCards + "</div>" +
    '<div class="games" data-for="learn" hidden>' + lessonCards + "</div>";
  sections.appendChild(section);

  // Switching between Play and Learn
  section.querySelectorAll(".mode-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const mode = tab.dataset.mode;
      section.querySelectorAll(".mode-tab").forEach(function (t) {
        const on = t === tab;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", on);
      });
      section.querySelectorAll("[data-for]").forEach(function (el) {
        el.hidden = el.dataset.for !== mode;
      });
    });
  });
});

// Links like index.html#ages-2-5-learn open that group on its Learn side
function openFromHash() {
  const match = location.hash.match(/^#(.+)-learn$/);
  if (!match) return;
  const section = document.getElementById(match[1]);
  if (!section) return;
  section.querySelector('.mode-tab[data-mode="learn"]').click();
  section.scrollIntoView();
}
openFromHash();
window.addEventListener("hashchange", openFromHash);

// 3D tilt: each card leans toward the mouse
document.querySelectorAll(".card").forEach(function (card) {
  card.addEventListener("mousemove", function (event) {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform =
      "perspective(700px) rotateY(" + x * 20 + "deg) rotateX(" + -y * 20 + "deg) translateY(-6px)";
    card.style.setProperty("--shine-x", (x + 0.5) * 100 + "%");
    card.style.setProperty("--shine-y", (y + 0.5) * 100 + "%");
  });
  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
});
