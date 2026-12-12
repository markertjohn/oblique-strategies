// Cosmic Oracle deck: John's own oblique strategies.
// The first block is the Cosmic Oracle set (Figma Make, Aug 2025).
// The second block is the rest of his personal list, written in the same voice.
const strategies = [
  "TUNE IN > TURN ON",
  "USE AN OLD IDEA.EXE",
  "WHAT WOULD YOUR CLOSEST FRIEND DO?",
  "HONOR THY ERROR AS HIDDEN INTENTION",
  "AMPLIFY THE EMBARRASSING DETAILS",
  "EXECUTE PREVIOUS MISTAKES.BAT",
  "TURN IT UPSIDE DOWN",
  "THINK OF THE RADIO FREQUENCY",
  "GIVE WAY TO WORST IMPULSE",
  "WORK AGAINST BETTER JUDGEMENT",
  "WHAT CONTEXT LOOKS RIGHT?",
  "RUN CLUSTER ANALYSIS",
  "MAGNIFY DIFFICULT DETAILS",
  "PUT IN EARPLUGS.WAV",
  "WATER.H2O",
  "ALWAYS FIRST STEPS",
  "DISPLAY YOUR TALENTS",
  "FACED WITH CHOICE > DO BOTH",
  "USE FEWER NOTES",
  "WORK AT DIFFERENT SPEED",
  "CONSIDER TRANSITIONS",
  "WHAT ARE YOU THINKING NOW?",
  "STEAL A SOLUTION",
  "SLOW PREP / FAST EXECUTION",
  "MOST IMPORTANT = EASILY FORGOTTEN",
  "EMPHASIZE THE FLAWS",
  "MAKE BLANK VALUABLE",
  "STATE PROBLEM CLEARLY",
  "SEARCH IN PROGRESS > FOUND",

  "GARDENING NOT ARCHITECTURE",
  "CASCADES ARE SOMETIMES SMALL",
  "REPETITION = A FORM OF CHANGE",
  "WHEN IS IT FOR? WHO IS IT FOR?",
  "USE AN UNACCEPTABLE COLOR.HEX",
  "DESTROY NOTHING / DESTROY THE MOST IMPORTANT THING",
  "TRUST IN THE YOU OF NOW",
  "CONSIDER DIFFERENT FADING SYSTEMS",
  "LET THE SILENCE LEAD",
  "MOVE TOWARD THE MISTAKE",
  "COLLAPSE THE STRUCTURE",
  "BACKGROUND > FOREGROUND",
  "ASK THE SOUND WHAT IT WANTS",
  "WHAT TO INCREASE? WHAT TO REDUCE?",
  "USE THE WHOLE ANIMAL",
  "WHEN IN DOUBT > KEEP IT FUN"
];

const card = document.getElementById("card");
const box = card.querySelector(".strategy-box");
const strategyEl = document.getElementById("strategy");
const drawBtn = document.getElementById("draw");
const counter = document.getElementById("counter");

// Shuffled deck so no card repeats until every card has been drawn.
let deck = [];
let last = null;
let count = 0;
let flipping = false;

function nextCard() {
  if (deck.length === 0) {
    deck = strategies.slice();
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    if (deck[deck.length - 1] === last) deck.unshift(deck.pop());
  }
  last = deck.pop();
  return last;
}

function drawCard() {
  if (flipping) return;
  flipping = true;
  drawBtn.disabled = true;
  drawBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span>PROCESSING...';
  card.classList.add("flipping");

  setTimeout(() => {
    strategyEl.textContent = "> " + nextCard();
    count++;
    counter.textContent = `CARD #${count} · ${deck.length} LEFT IN DECK`;
    card.classList.remove("flipping");
    box.classList.remove("reveal");
    void box.offsetWidth;
    box.classList.add("reveal");
  }, 400);

  setTimeout(() => {
    flipping = false;
    drawBtn.disabled = false;
    drawBtn.textContent = "DRAW CARD";
  }, 1200);
}

drawBtn.addEventListener("click", drawCard);
document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.code === "Enter") && document.activeElement !== drawBtn) {
    e.preventDefault();
    drawCard();
  }
});

// Floating particles
const particles = document.getElementById("particles");
for (let i = 0; i < 10; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.color = i % 2 === 0 ? "var(--cyan)" : "var(--yellow)";
  p.style.left = Math.random() * 100 + "%";
  p.style.top = Math.random() * 100 + "%";
  p.style.animationDuration = 3 + Math.random() * 2 + "s";
  p.style.animationDelay = Math.random() * 2 + "s";
  particles.appendChild(p);
}
