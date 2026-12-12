// Friendly greeting based on time of day
const hour = new Date().getHours();
let greeting = "Good evening";
if (hour < 12) greeting = "Good morning";
else if (hour < 18) greeting = "Good afternoon";
document.getElementById("greeting").textContent = greeting + ", friend! Ready to play?";

// Build one section of game cards for each age group (from games.js)
const sections = document.getElementById("sections");

AGE_GROUPS.forEach(function (group) {
  const section = document.createElement("section");
  section.className = "age-group";
  section.id = group.folder;
  section.dataset.theme = group.theme;

  let cards = "";
  group.games.forEach(function (game, i) {
    cards +=
      '<a class="card" href="' + group.folder + "/" + game.file + '" style="animation-delay:' + i * 0.1 + 's">' +
        '<span class="card-emoji">' + game.emoji + "</span>" +
        '<span class="card-name">' + game.name + "</span>" +
        '<span class="card-about">' + game.about + "</span>" +
        '<span class="card-play">Play ▶</span>' +
        '<span class="card-shine"></span>' +
      "</a>";
  });

  section.innerHTML =
    '<h2><span class="age-icon">' + group.icon + "</span> " + group.title +
    " <small>" + group.ages + "</small></h2>" +
    '<div class="games">' + cards + "</div>";
  sections.appendChild(section);
});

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
