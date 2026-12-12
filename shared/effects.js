// Shared animations: confetti, bounces, shakes and floating bubbles

// Restart a CSS animation class on an element
function replay(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth; // forces the browser to start the animation again
  el.classList.add(className);
}

function popIn(el) {
  replay(el, "pop");
}

// Wrong answer: the button shakes its head "no"
function shake(el) {
  replay(el, "shake");
  replay(document.getElementById("message"), "pop");
}

// Right answer: the button bounces and confetti bursts out of it
function celebrate(el) {
  replay(el, "bounce");
  replay(document.getElementById("message"), "pop");

  const rect = el.getBoundingClientRect();
  const party = ["🎉", "⭐", "🎈", "✨", "💖", "🌈"];

  for (let i = 0; i < 25; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = party[Math.floor(Math.random() * party.length)];
    bit.style.left = rect.left + rect.width / 2 + "px";
    bit.style.top = rect.top + rect.height / 2 + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 150;
    bit.style.setProperty("--x", Math.cos(angle) * distance + "px");
    bit.style.setProperty("--y", Math.sin(angle) * distance + "px");
    bit.style.setProperty("--r", Math.random() * 720 - 360 + "deg");

    document.body.appendChild(bit);
    setTimeout(function () { bit.remove(); }, 1200);
  }
}

// Colorful bubbles floating up in the background
for (let i = 0; i < 12; i++) {
  const bubble = document.createElement("div");
  const size = 20 + Math.random() * 60;
  bubble.className = "bubble";
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";
  bubble.style.left = Math.random() * 100 + "vw";
  bubble.style.background = "hsla(" + Math.random() * 360 + ", 80%, 75%, 0.5)";
  bubble.style.animationDuration = 8 + Math.random() * 10 + "s";
  bubble.style.animationDelay = -Math.random() * 15 + "s";
  document.body.appendChild(bubble);
}

// ===== Talking like a person, not a machine =====
// The site remembers the player's name (only on this device) and
// mixes up what it says, so praise doesn't feel like a recording.

function playerName() {
  try { return localStorage.getItem("playerName") || ""; } catch (e) { return ""; }
}

function pickOne(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// A game usually shows a phrase and says it out loud a moment later.
// Calls close together get the same phrase, so the words on screen
// match the words spoken.
function samePhraseSoon(kind, make) {
  const now = Date.now();
  const memo = samePhraseSoon[kind];
  if (memo && now - memo.time < 1500) return memo.text;
  const text = make();
  samePhraseSoon[kind] = { text: text, time: now };
  return text;
}

function cheer() {
  return samePhraseSoon("cheer", function () {
    const line = pickOne([
      "Yes!", "You got it!", "Woohoo!", "Brilliant!", "Nailed it!",
      "Super!", "Way to go!", "That's it!", "High five!", "Wow, nice!"
    ]);
    const name = playerName();
    // Now and then, use their name, the way a friend would
    return name && Math.random() < 0.35 ? line.replace(/!$/, ", " + name + "!") : line;
  });
}

function tryAgain() {
  return samePhraseSoon("tryAgain", function () {
    return pickOne([
      "Ooh, so close! Try again.",
      "Not that one. Have another go!",
      "Hmm, not quite. You can do it!",
      "Almost! Give it one more try.",
      "Good guess! Try a different one."
    ]);
  });
}

// Which lessons this player has finished
function learnedList() {
  try { return JSON.parse(localStorage.getItem("learned") || "[]"); } catch (e) { return []; }
}
function markLearned(key) {
  const list = learnedList();
  if (list.indexOf(key) === -1) list.push(key);
  try { localStorage.setItem("learned", JSON.stringify(list)); } catch (e) { /* private mode */ }
}
