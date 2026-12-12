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
