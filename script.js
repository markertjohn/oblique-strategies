const strategies = [
  "Start from the ending you fear.",
  "Subtract one proud detail.",
  "Make the mistake twice, on purpose.",
  "Trade polish for momentum.",
  "Limit yourself to three moves.",
  "Invert foreground and background roles.",
  "Let silence answer first.",
  "Use the wrong tool expertly.",
  "Make it work upside down.",
  "Hide the center; frame the edges.",
  "Reduce variety, increase contrast.",
  "Stretch time until it snaps.",
  "Give the problem a costume.",
  "Move one decision to chance.",
  "Repeat the smallest fragment.",
  "Break symmetry, keep balance.",
  "Replace accuracy with attitude.",
  "Switch scale: miniature → monumental.",
  "Explain it to a plant.",
  "Choose the second-best option.",
  "Erase the clever part.",
  "Slow everything to 60%.",
  "Cut the loudest color.",
  "Use only straight lines today.",
  "Use only curves today.",
  "Echo the error as a motif.",
  "Make the interface disappear.",
  "Let rhythm lead design.",
  "Ask what would embarrass you.",
  "Design for one person you know.",
  "Introduce an unnecessary rule.",
  "Swap materials, not forms.",
  "Constrain to two fonts, infinite spacing.",
  "Make the shadow the hero.",
  "Stop at version 0.7.",
  "Add friction where it’s too smooth.",
  "Work with half the data.",
  "Choose one verb and obey it.",
  "Translate it into a map.",
  "Leave one piece unfinished.",
  "Declare a holiday from taste.",
  "Make it readable from far away.",
  "Use one color; vary light.",
  "Describe it without adjectives.",
  "Replace lines with dots.",
  "Replace dots with lines.",
  "Let randomness pick the order.",
  "Mirror once, then nudge off-axis.",
  "Change the tool every 10 minutes.",
  "Freeze the part that keeps moving.",
  "Move the part that stays still.",
  "Add a rule you must break later.",
  "Crop to the most awkward area.",
  "Start with the constraint you avoid.",
  "Design for five minutes of use.",
  "Design for five years of neglect.",
  "Split it into three equal wrong parts.",
  "Name it before you make it.",
  "Rename it after you make it.",
  "Turn a warning into a feature.",
  "Expose the scaffolding.",
  "Steal the rhythm from a song.",
  "Remove all borders.",
  "Only borders, no fills.",
  "Use the cheapest possible material.",
  "Summarize in seven words.",
  "Replace text with an icon.",
  "Replace icon with text.",
  "Follow the bug to its habitat.",
  "Double the spacing; halve the elements.",
  "Pretend it must be printed.",
  "Pretend it must be whispered.",
  "Design for gloves on hands.",
  "Design for hands behind back.",
  "Hide one easter egg of kindness.",
  "Let gravity design the layout.",
  "Enforce a grid, then skip one line.",
  "Use three versions side by side.",
  "Invite contradiction in the corner.",
  "Ask what can be removed twice.",
  "Draw it blindfolded, then refine.",
  "Change one dimension only.",
  "Treat the error as the brief.",
  "Replace certainty with curiosity.",
  "Give it a bedtime and wake time.",
  "Turn requirements into haiku.",
  "Make it work in monochrome first.",
  "Stop before the final flourish."
];


// Build a big wall of phrases from your existing strategies array
const bg = document.getElementById('bg');
if (bg) {
  const wall = (strategies.join(' • ') + ' • ').repeat(25);
  const a = document.createElement('div');
  const b = document.createElement('div');
  a.className = 'bgText';
  b.className = 'bgText delay';
  a.textContent = wall;
  b.textContent = wall;
  bg.append(a, b);
}

// === Draw button logic (add this) ===
let count = 0;
const drawBtn = document.getElementById('draw');
const cardEl  = document.getElementById('card');
const counter = document.getElementById('counter');

drawBtn.addEventListener('click', () => {
  const card = strategies[Math.floor(Math.random() * strategies.length)];
  cardEl.classList.remove('show');
  cardEl.classList.add('flip');
  setTimeout(() => {
    cardEl.textContent = card;
    cardEl.classList.remove('flip');
    cardEl.classList.add('show');
  }, 300);

  if (counter) {
    count++;
    counter.textContent = `Card #${count}`;
  }
});

