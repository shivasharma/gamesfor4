// Lessons for the "Learn" side of the site.
// Each lesson teaches the idea behind one game, then sends the player to that game.
// Keys are "<age folder>/<game file>", matching games.js.
//
// A step can have:
//   show  - the big picture (emoji or short text)
//   title - a heading under the picture
//   text  - what Pip says (also read out loud, unless "say" is given)
//   say   - a different, more speakable version of text
// The last part, "check", is one friendly question to see if it stuck.

const LESSONS = {
  // ---------- Ages 2–5: short sentences, lots of pictures, everything read aloud ----------
  "ages-2-5/color-match.html": {
    title: "Meet the Colors",
    emoji: "🌈",
    about: "Red, blue, green and friends",
    steps: [
      { show: "🍎 🚒 ❤️", title: "Red", text: "This is red. Apples are red. Fire trucks are red too!" },
      { show: "🌊 🐳 🫐", title: "Blue", text: "This is blue. The sea is blue. Whales can be blue!" },
      { show: "🐸 🌳 🥦", title: "Green", text: "This is green. Frogs are green. Trees are green." },
      { show: "🍌 ☀️ 🐤", title: "Yellow", text: "This is yellow. Bananas and the sun are yellow." },
      { show: "🍊 🥕 🦊", title: "Orange", text: "This is orange. Just like an orange! And carrots." },
      { show: "🍇 🔮 🍆", title: "Purple", text: "This is purple. Grapes can be purple. Yum!" }
    ],
    check: { ask: "Which one is yellow?", choices: ["🐸", "🍌", "🍇"], answer: 1 }
  },

  "ages-2-5/count-stars.html": {
    title: "Let's Count!",
    emoji: "🔢",
    about: "Count from 1 to 5",
    steps: [
      { show: "⭐", title: "One", text: "Here is one star. One!" },
      { show: "⭐ ⭐", title: "Two", text: "One, two. Two stars!" },
      { show: "⭐ ⭐ ⭐", title: "Three", text: "One, two, three. Three stars!" },
      { show: "⭐ ⭐ ⭐ ⭐", title: "Four", text: "One, two, three, four. Four stars!" },
      { show: "⭐ ⭐ ⭐ ⭐ ⭐", title: "Five", text: "One, two, three, four, five. Five! That's a whole hand. ✋" },
      { show: "👉 ⭐", title: "A counting trick", text: "Touch each star one time while you count. Then you won't miss any!" }
    ],
    check: { ask: "How many apples? 🍎 🍎 🍎", choices: ["2", "3", "4"], answer: 1 }
  },

  "ages-2-5/animal-sounds.html": {
    title: "Animal Friends",
    emoji: "🐾",
    about: "Who says what?",
    steps: [
      { show: "🐮", title: "Cow", text: "This is a cow. The cow says moo!" },
      { show: "🐶", title: "Dog", text: "This is a dog. The dog says woof woof!" },
      { show: "🐱", title: "Cat", text: "This is a cat. The cat says meow!" },
      { show: "🦆", title: "Duck", text: "This is a duck. The duck says quack quack!" },
      { show: "🐑", title: "Sheep", text: "This is a sheep. The sheep says baa!" },
      { show: "🦁", title: "Lion", text: "This is a lion. The lion says ROAR! Can you roar too?" }
    ],
    check: { ask: "Who says quack?", choices: ["🐮", "🦆", "🐶"], answer: 1 }
  },

  "ages-2-5/shape-puzzle.html": {
    title: "Shapes All Around",
    emoji: "🔷",
    about: "Circles, squares and more",
    steps: [
      { show: "⚪", title: "Circle", text: "A circle is round, round, round. Like a ball or a wheel." },
      { show: "🟥", title: "Square", text: "A square has four sides, all the same. Like a window." },
      { show: "🔺", title: "Triangle", text: "A triangle has three sides. Like a slice of pizza! 🍕" },
      { show: "⭐", title: "Star", text: "A star has five pointy tips. Twinkle twinkle!" },
      { show: "❤️", title: "Heart", text: "A heart is a love shape. You can make one with your hands!" }
    ],
    check: { ask: "Which shape has three sides?", choices: ["⚪", "🔺", "🟥"], answer: 1 }
  },

  // ---------- Ages 6–8: simple ideas plus a trick to use ----------
  "ages-6-8/math-quiz.html": {
    title: "Adding & Taking Away",
    emoji: "🧮",
    about: "Two tricks for quick sums",
    steps: [
      { show: "🍎🍎 + 🍎 = 🍎🍎🍎", title: "Adding means putting together", text: "When you add, groups join up. Two apples and one more apple makes three apples." },
      { show: "5 ➜ 6, 7, 8", title: "Trick: count on", text: "For 5 + 3, don't start at 1! Hold 5 in your head, then count up three more: 6, 7, 8.", say: "For 5 plus 3, don't start at 1. Hold 5 in your head, then count up three more: 6, 7, 8." },
      { show: "🍪🍪🍪🍪🍪 ➜ 🍪🍪🍪", title: "Taking away means some leave", text: "You have five cookies and eat two. Three are left. Taking away makes the group smaller." },
      { show: "9 ➜ 8, 7", title: "Trick: count back", text: "For 9 − 2, start at 9 and step back two: 8, 7. The answer is 7.", say: "For 9 take away 2, start at 9 and step back two: 8, 7. The answer is 7." },
      { show: "➕ ➖", title: "Plus or minus?", text: "Plus (+) means the answer gets bigger. Minus (−) means it gets smaller. Check your answer makes sense!", say: "Plus means the answer gets bigger. Minus means it gets smaller. Check your answer makes sense!" }
    ],
    check: { ask: "Count on from 7. What is 7 + 2?", say: "Count on from 7. What is 7 plus 2?", choices: ["8", "9", "10"], answer: 1 }
  },

  "ages-6-8/missing-letter.html": {
    title: "Sounding Out Words",
    emoji: "🔤",
    about: "Vowels and letter sounds",
    steps: [
      { show: "A E I O U", title: "Meet the vowels", text: "A, E, I, O and U are vowels. Almost every word has at least one of them inside." },
      { show: "C · A · T", title: "Say it slowly", text: "Stretch a word out like gum: c... a... t. Each sound is one letter. Put them back together: cat!", say: "Stretch a word out like gum. c, a, t. Put the sounds back together: cat!" },
      { show: "🐶 D _ G", title: "Use the picture", text: "Stuck? Look at the picture and say the word out loud. Dog. Which sound is in the middle? Oh! O!", say: "Stuck? Look at the picture and say the word out loud. Dog. Which sound is in the middle? O!" },
      { show: "SH · CH · TH", title: "Letter buddies", text: "Some letters team up to make one new sound: sh like shoe, ch like chip, th like thumb." }
    ],
    check: { ask: "🐟 F _ S H — which letter is missing?", say: "Fish. Which letter is missing?", choices: ["A", "I", "O"], answer: 1 }
  },

  "ages-6-8/memory-match.html": {
    title: "Memory Tricks",
    emoji: "🧠",
    about: "Train your super memory",
    steps: [
      { show: "🗣️", title: "Say it out loud", text: "When you flip a card, whisper what it is: \"cat, top corner.\" Saying things helps them stick." },
      { show: "🗺️", title: "Remember the place", text: "Your brain is great at places. Think: the dog was in the top row, near the end." },
      { show: "🐢", title: "Go slow to go fast", text: "Rushing makes you forget. Take a breath, look carefully, then flip." },
      { show: "🎯", title: "Flip what you know first", text: "If you remember where a match is, go get it! Save brand-new cards for when you're not sure." }
    ],
    check: { ask: "You saw a 🐸 in the corner. Now you flip another 🐸. What do you do?", choices: ["Flip a new card", "Flip the corner card", "Start over"], answer: 1 }
  },

  "ages-6-8/copy-pattern.html": {
    title: "Spotting Patterns",
    emoji: "🎵",
    about: "Things that repeat",
    steps: [
      { show: "🔴🔵🔴🔵🔴🔵", title: "What is a pattern?", text: "A pattern is something that repeats. Red, blue, red, blue, again and again." },
      { show: "🍎🍌🍌 🍎🍌🍌", title: "Find the chunk", text: "Look for the piece that repeats. Here it's apple, banana, banana. Then it starts again!" },
      { show: "🎶", title: "Make it a song", text: "Hum or sing the pattern as you watch it. Your ears can remember it too!" },
      { show: "✋👆✌️", title: "Use your fingers", text: "Count the steps on your fingers so you know how long the pattern is." }
    ],
    check: { ask: "What comes next? 🍎 🍌 🍎 🍌 🍎 …", choices: ["🍎", "🍌", "🍇"], answer: 1 }
  },

  // ---------- Ages 9–11: real strategies, explained like a coach would ----------
  "ages-9-11/times-tables.html": {
    title: "Times Table Tricks",
    emoji: "✖️",
    about: "Shortcuts for fast facts",
    steps: [
      { show: "3 × 4 = 🍩🍩🍩🍩 ×3", title: "Times means \"groups of\"", text: "3 × 4 is three groups of four. That's 4 + 4 + 4 = 12. Multiplying is just fast adding.", say: "3 times 4 is three groups of four. That's 4 plus 4 plus 4, which is 12. Multiplying is just fast adding." },
      { show: "3 × 8 = 8 × 3", title: "Flip it", text: "Order doesn't matter. If 8 × 3 feels hard, think 3 × 8. That cuts the facts you need to learn almost in half!", say: "Order doesn't matter. If 8 times 3 feels hard, think 3 times 8. That cuts the facts you need to learn almost in half!" },
      { show: "×2  ×5  ×10", title: "The easy ones", text: "×2 is doubling. ×10 just adds a zero. ×5 always ends in 0 or 5, and it's half of ×10.", say: "Times 2 is doubling. Times 10 just adds a zero. Times 5 always ends in 0 or 5, and it's half of times 10." },
      { show: "9 × 7 = 63 → 6 + 3 = 9", title: "The nines trick", text: "For 9 × a number, the tens digit is one less than that number, and the two digits add up to 9. 9 × 7: 6 and 3, so 63!", say: "For 9 times a number, the tens digit is one less than that number, and the two digits add up to 9. 9 times 7: 6 and 3, so 63!" },
      { show: "6 × 8 = 48", title: "Learn the tricky few", text: "The hardest ones are usually 6×7, 6×8, 7×8. Try a rhyme: \"six times eight is forty-eight, shut the gate!\"", say: "The hardest ones are usually 6 times 7, 6 times 8, and 7 times 8. Try a rhyme: six times eight is forty-eight, shut the gate!" }
    ],
    check: { ask: "Use the nines trick: 9 × 6 = ?", say: "Use the nines trick. What is 9 times 6?", choices: ["45", "54", "63"], answer: 1 }
  },

  "ages-9-11/word-scramble.html": {
    title: "Unscrambling Words",
    emoji: "🔀",
    about: "How word detectives think",
    steps: [
      { show: "TH · SH · CH · ING", title: "Hunt for teams", text: "Some letters love to sit together. Spot TH, SH, CH, ER or ING first and you've solved part of the word." },
      { show: "B _ A _ N", title: "Vowels go in the gaps", text: "Most words switch between consonants and vowels. Try putting a vowel between two consonants and see what sounds right." },
      { show: "…ED  …LY  …ER", title: "Check the ending", text: "Lots of words end the same way. If you see E and D, try putting them at the end." },
      { show: "🗣️", title: "Say it out loud", text: "Mutter different orders under your breath. Your ears often recognise a word before your eyes do." }
    ],
    check: { ask: "Unscramble: L P A E P", say: "Unscramble these letters: L, P, A, E, P.", choices: ["PLATE", "APPLE", "PAPER"], answer: 1 }
  },

  "ages-9-11/capitals.html": {
    title: "Capital Cities",
    emoji: "🌍",
    about: "Where countries are run",
    steps: [
      { show: "🏛️", title: "What's a capital?", text: "A capital is the city where a country's government works. It's not always the biggest city!" },
      { show: "🇦🇺 Canberra", title: "Surprise capitals", text: "Australia's capital is Canberra, not Sydney. Canada's is Ottawa, not Toronto. These catch lots of people out!" },
      { show: "🇫🇷 Paris  🇯🇵 Tokyo", title: "Make a picture", text: "Link a city to something you know: the Eiffel Tower in Paris, sushi in Tokyo, pizza in Rome." },
      { show: "🇺🇸 Washington", title: "Watch for the \"the\"", text: "The capital of the United States is Washington, D.C., not New York. The UK's is London." },
      { show: "🔁", title: "Little and often", text: "Learn three new capitals a day and you'll know dozens by the end of the month." }
    ],
    check: { ask: "What is the capital of Australia?", choices: ["Sydney", "Canberra", "Melbourne"], answer: 1 }
  },

  "ages-9-11/number-detective.html": {
    title: "Think Like a Detective",
    emoji: "🕵️",
    about: "The halving strategy",
    steps: [
      { show: "1 … 100", title: "The mystery", text: "A secret number is hiding between 1 and 100. Guessing randomly could take ages. Detectives use a plan." },
      { show: "50", title: "Start in the middle", text: "Guess 50 first. Whether the clue says higher or lower, you've just ruled out half the numbers!" },
      { show: "51 … 100 → 75", title: "Keep halving", text: "If it's higher than 50, the number is between 51 and 100. So guess the middle again: 75." },
      { show: "100 → 50 → 25 → 13 → 7 → 4 → 2 → 1", title: "Why it works", text: "Halving shrinks the possibilities fast. With this plan you will always find the number in 7 guesses or fewer.", say: "Halving shrinks the possibilities fast. With this plan you will always find the number in 7 guesses or fewer." }
    ],
    check: { ask: "The number is between 1 and 100. What's the smartest first guess?", choices: ["1", "50", "99"], answer: 1 }
  }
};

// A card for the lesson lists (home page and learn.html). Both live in the top folder.
function lessonCard(key, lesson, delay) {
  const done = learnedList().indexOf(key) !== -1;
  return '<a class="card lesson-card' + (done ? " learned" : "") + '" href="learn.html?lesson=' + key + '"' +
      ' style="animation-delay:' + (delay || 0) + 's">' +
      (done ? '<span class="card-badge">✅ Learned</span>' : "") +
      '<span class="card-emoji">' + lesson.emoji + "</span>" +
      '<span class="card-name">' + lesson.title + "</span>" +
      '<span class="card-about">' + lesson.about + "</span>" +
      '<span class="card-play">' + (done ? "Learn again 📖" : "Learn 📖") + "</span>" +
      '<span class="card-shine"></span>' +
    "</a>";
}
