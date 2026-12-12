// Builds the sidebar on every page from the list in games.js

// Work out which age folder this page is in (none = the home page)
const currentGroup = AGE_GROUPS.find(function (group) {
  return location.pathname.includes("/" + group.folder + "/");
});
const ROOT = currentGroup ? "../" : ""; // path back to the top folder
const currentFile = location.pathname.split("/").pop();

// Color the page to match its age group
document.body.dataset.theme = currentGroup ? currentGroup.theme : "home";

let html = '<a class="logo" href="' + ROOT + 'index.html"><span class="logo-icon">🎈</span> Fun Games</a><nav>';

AGE_GROUPS.forEach(function (group) {
  html += '<div class="nav-group" data-theme="' + group.theme + '">';
  html += '<a class="nav-age" href="' + ROOT + "index.html#" + group.folder + '">' +
    group.icon + " " + group.title + " <small>" + group.ages + "</small></a><ul>";

  group.games.forEach(function (game) {
    const here = group === currentGroup && game.file === currentFile;
    html += '<li><a href="' + ROOT + group.folder + "/" + game.file + '"' +
      (here ? ' class="current"' : "") + ">" +
      '<span class="nav-emoji">' + game.emoji + "</span>" + game.name + "</a></li>";
  });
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
