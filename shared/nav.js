// Builds the sidebar on every page from the list in games.js

// Work out which age folder this page is in (none = the home page or learn.html)
const currentGroup = AGE_GROUPS.find(function (group) {
  return location.pathname.includes("/" + group.folder + "/");
});
const ROOT = currentGroup ? "../" : ""; // path back to the top folder
const currentFile = location.pathname.split("/").pop();
const currentLesson = new URLSearchParams(location.search).get("lesson");

// Color the page to match its age group
document.body.dataset.theme = currentGroup ? currentGroup.theme : "home";

// Remember the last game played, so the home page can offer to carry on
if (currentGroup) {
  try { localStorage.setItem("lastGame", currentGroup.folder + "/" + currentFile); } catch (e) {}
}

let html = '<a class="logo" href="' + ROOT + 'index.html"><span class="logo-icon">🦉</span> Learn &amp; Play</a><nav>';

AGE_GROUPS.forEach(function (group) {
  html += '<div class="nav-group" data-theme="' + group.theme + '">';
  html += '<a class="nav-age" href="' + ROOT + "index.html#" + group.folder + '">' +
    group.icon + " " + group.title + " <small>" + group.ages + "</small></a><ul>";

  group.games.forEach(function (game) {
    const key = group.folder + "/" + game.file;
    const here = (group === currentGroup && game.file === currentFile) || currentLesson === key;
    html += '<li><a href="' + ROOT + key + '"' +
      (here ? ' class="current"' : "") + ">" +
      '<span class="nav-emoji">' + game.emoji + "</span>" + game.name + "</a></li>";
  });
  html += '<li><a class="nav-learn" href="' + ROOT + "index.html#" + group.folder + '-learn">' +
    '<span class="nav-emoji">📚</span>Lessons with Pip</a></li>';
  html += "</ul></div>";
});
html += "</nav>";

const sidebar = document.createElement("aside");
sidebar.className = "sidebar";
sidebar.innerHTML = html;
document.body.prepend(sidebar);

// On small screens the sidebar slides in from a menu button
const menuButton = document.createElement("button");
menuButton.className = "menu-btn";
menuButton.textContent = "☰";
menuButton.setAttribute("aria-label", "Open the games menu");
menuButton.onclick = function () {
  sidebar.classList.toggle("open");
};
document.body.prepend(menuButton);

sidebar.addEventListener("click", function (event) {
  if (event.target.closest("a")) sidebar.classList.remove("open");
});

// On a game page, offer the matching lesson next to the "Back" link
if (currentGroup) {
  const back = document.querySelector("main .back");
  if (back) {
    const learnLink = document.createElement("a");
    learnLink.className = "back learn-link";
    learnLink.href = ROOT + "learn.html?lesson=" + currentGroup.folder + "/" + currentFile;
    learnLink.textContent = "📖 Not sure how? Learn it with Pip";
    back.after(learnLink);
  }
}
