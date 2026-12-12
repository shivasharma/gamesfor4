// The list of every age group and game.
// The sidebar and the home page are both built from this list,
// so to add a game: put its files in the age folder and add one line here.
const AGE_GROUPS = [
  {
    folder: "ages-2-5",
    title: "Little Kids",
    ages: "Ages 2–5",
    icon: "🧸",
    theme: "sunny",
    games: [
      { file: "color-match.html", name: "Color Match", emoji: "🎨", about: "Find the same color" },
      { file: "count-stars.html", name: "Count the Stars", emoji: "⭐", about: "Tap and count along" },
      { file: "animal-sounds.html", name: "Animal Sounds", emoji: "🐶", about: "Who says moo?" },
      { file: "shape-puzzle.html", name: "Shape Puzzle", emoji: "🔺", about: "Match the shadow" }
    ]
  },
  {
    folder: "ages-6-8",
    title: "Big Kids",
    ages: "Ages 6–8",
    icon: "🚀",
    theme: "leafy",
    games: [
      { file: "math-quiz.html", name: "Math Quiz", emoji: "➕", about: "Add and take away" },
      { file: "missing-letter.html", name: "Missing Letter", emoji: "🔤", about: "Finish the word" },
      { file: "memory-match.html", name: "Memory Match", emoji: "🧠", about: "Flip and find pairs" },
      { file: "copy-pattern.html", name: "Copy the Pattern", emoji: "🎵", about: "Watch, listen, repeat" }
    ]
  },
  {
    folder: "ages-9-11",
    title: "Big Brains",
    ages: "Ages 9–11",
    icon: "🏆",
    theme: "cosmic",
    games: [
      { file: "times-tables.html", name: "Times Table Race", emoji: "✖️", about: "60-second challenge" },
      { file: "word-scramble.html", name: "Word Scramble", emoji: "🔀", about: "Unmix the letters" },
      { file: "capitals.html", name: "Capital Cities", emoji: "🌍", about: "Know the world" },
      { file: "number-detective.html", name: "Number Detective", emoji: "🕵️", about: "Crack the secret number" }
    ]
  }
];
