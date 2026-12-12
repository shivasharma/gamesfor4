// Shared sounds for all games (made in the browser, no sound files needed)
const audio = new AudioContext();

function beep(freq, start, length) {
  audio.resume();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(audio.destination);
  gain.gain.setValueAtTime(0.2, audio.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + start + length);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + length);
}

function happySound() {
  beep(523, 0, 0.15);    // C
  beep(659, 0.15, 0.15); // E
  beep(784, 0.3, 0.3);   // G
}

function oopsSound() {
  beep(300, 0, 0.2);
  beep(200, 0.2, 0.3);
}

// --- Voice: pick the most natural-sounding English voice this browser has ---
let bestVoice = null;

function pickVoice() {
  const voices = speechSynthesis.getVoices().filter(function (v) {
    return v.lang.startsWith("en");
  });
  // Best first: Edge's "Natural" voices, then Google's and Apple's good ones
  const favorites = ["Natural", "Neural", "Google US English", "Samantha", "Aria", "Jenny", "Zira"];
  for (const name of favorites) {
    const found = voices.find(function (v) { return v.name.includes(name); });
    if (found) {
      bestVoice = found;
      return;
    }
  }
  bestVoice = voices[0] || null;
}

pickVoice();
speechSynthesis.onvoiceschanged = pickVoice; // some browsers load voices late

function say(text) {
  speechSynthesis.cancel();
  const talk = new SpeechSynthesisUtterance(text);
  if (bestVoice) talk.voice = bestVoice;
  talk.rate = 0.9;  // a little slower, easier for kids
  talk.pitch = 1.15; // a little brighter and friendlier
  speechSynthesis.speak(talk);
}
