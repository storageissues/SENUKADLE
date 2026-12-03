const puzzles = [
  {
    answer: "CAMEO",
    hint: "The OG debating ship - LKA's 26 failed us (But it's fine, long distance works)",
    finalHint: "Bro travelled 7000 kms to see u, be grateful senuka"
  },
  {
    answer: "RUBIKS",
    hint: "One of your only other passions except for debating (Yes he has other passions!!! Kaveesha could never ofc)",
    finalHint: "Red, Orange, Yellow, Geen..."
  },
  {
    answer: "TEAM CHERRY",
    hint: "Senuka: A man who’s very performative. Name the founding team of your most favourite indie game.",
    finalHint: "Nest"
  },
  {
    answer: "AFRO",
    hint: "The general population is overly saddened by the near funeral of this. The loss of this might just be a direct betrayal of Gavin.",
    finalHint: "Goodluck charm"
  },
  {
    answer: "TISM",
    hint: "Us and the spectrum heavily ponders for the day you confirm this about yourself (The cap says what)",
    finalHint: "AU____"
  },
  {
    answer: "ALOLAN VULPIX",
    hint: " YOUR FAV Pokemon (Hang Methira and Raashid if this is wrong)",
    finalHint: "Look at the theme"
  },
  {
   answer: "GIRLY POPS",
    hint: "You’re now officially indicted as one of the few __ 🎀 Still below Gavin ofc (Had to mention him twice)",
    finalHint: "We two collect them one by one" 
  }
];

let currentPuzzle = 0;
let attempts = 0;
let gameLocked = false;

const board = document.getElementById("game-board");
const input = document.getElementById("guess-input");
const message = document.getElementById("message");

function normalise(word) {
  return word.toUpperCase().replace(/[^A-Z]/g, "");
}

// Create six empty rows
function createBoard() {
  board.innerHTML = "";

  const answerLength =
    normalise(puzzles[currentPuzzle].answer).length;

  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.className = "guess-row";

    for (let c = 0; c < answerLength; c++) {
      const tile = document.createElement("div");
      tile.className = "tile";
      row.appendChild(tile);
    }

    board.appendChild(row);
  }
}

// Update tiles as the user types
function updateCurrentRow() {
  if (gameLocked) return;

  const answerLength =
    normalise(puzzles[currentPuzzle].answer).length;

  let letters = normalise(input.value).slice(0, answerLength);

  input.value = letters;

  const row = board.children[attempts];

  if (!row) return;

  for (let i = 0; i < answerLength; i++) {
    const tile = row.children[i];

    tile.textContent = letters[i] || "";
    tile.classList.toggle("filled", Boolean(letters[i]));
  }
}
const INTRO_END = 35;   // song stops at 0:28
const FADE_MS = 400;    // text fade-out time before a new line appears

// Times are when each lyric should be fully visible, in seconds
const introLines = [
  { text: "Senuka Was a Girl in a Village Doing Alright",        time: 6 },
  { text: "Then He Became a Performative Alpha Male Overnight",  time: 9 },
  { text: "Now He's Gotta Learn How to Do it Right",             time: 12 },
  { text: "So Much to Learn and See.....",                       time: 15 },
  { text: "To Officially Test His Performativeness",             time: 16.5 },
  { text: "Visakha 01 & 01 Proudly Present,",                 time: 22 },
  { text: "SENUKADLE 2026",                                     time: 29, title: true }
];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

//BOWS
let bowTimer = null;

function startBows(text) {
  const screen = document.getElementById("intro-screen");
  const rect = text.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  // put the text above the bows, no CSS needed
  text.style.position = "relative";
  text.style.zIndex = "2";

  // one layer that holds every bow, sitting behind the text
  const layer = document.createElement("div");
  layer.className = "bow";   // so stopBows() can remove it
  layer.style.position = "fixed";
  layer.style.inset = "0";
  layer.style.zIndex = "1";
  layer.style.pointerEvents = "none";
  layer.style.overflow = "hidden";
  screen.appendChild(layer);

  // far enough to leave the screen from the centre, even at the corners
  const reach = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 150;
  const COUNT = 70;

  for (let i = 0; i < COUNT; i++) {
    const bow = document.createElement("div");
    bow.textContent = "🎀";
    bow.style.position = "absolute";
    bow.style.left = cx + "px";
    bow.style.top = cy + "px";
    bow.style.fontSize = (24 + Math.random() * 40) + "px";
    layer.appendChild(bow);

    // evenly spread angles with a little randomness, so it looks like an explosion
    const angle = (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
    const dist = reach * (0.7 + Math.random() * 0.5);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const rot = (Math.random() - 0.5) * 900;

    bow.animate([
      { transform: "translate(-50%, -50%) scale(0) rotate(0deg)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2) rotate(${rot}deg)`, opacity: 1 }
    ], {
      duration: 1800 + Math.random() * 800,
      easing: "cubic-bezier(0.1, 0.8, 0.3, 1)",  // fast pop, then slows
      fill: "forwards"
    });
  }

  // remove the layer once the bows have flown off screen
  bowTimer = setTimeout(() => layer.remove(), 2800);
}

function stopBows() {
  clearTimeout(bowTimer);
  bowTimer = null;
  document.querySelectorAll(".bow").forEach(b => b.remove());
}
//DOORS
async function openDoors(screen, text) {
  stopBows();   // <- add this
  const cs = getComputedStyle(text);

    function makeDoor(side) {
    const door = document.createElement("div");
    door.className = "door door-" + side;
    door.style.background = getComputedStyle(screen).backgroundColor; // same purple as the intro

    const inner = document.createElement("div");
    inner.className = "door-inner";

    // copy of the title, styled and sized exactly like the real one
    const copy = document.createElement("div");
    copy.textContent = text.textContent;
    copy.style.width = text.offsetWidth + "px";      // same width, so "2026" wraps the same way
    copy.style.textAlign = "center";
    copy.style.color = cs.color;
    copy.style.fontSize = cs.fontSize;
    copy.style.fontWeight = cs.fontWeight;
    copy.style.fontFamily = cs.fontFamily;
    copy.style.letterSpacing = cs.letterSpacing;
    copy.style.lineHeight = cs.lineHeight;

    inner.appendChild(copy);
    door.appendChild(inner);
    document.body.appendChild(door);
    return door;
  }

  const left = makeDoor("left");
  const right = makeDoor("right");

  displayPuzzle();              // set up the Wordle underneath
  screen.style.display = "none"; // the doors now cover the screen

  void left.offsetWidth;        // forces the browser to register the starting position

  left.classList.add("open");
  right.classList.add("open");

  await sleep(1300);            // wait for the slide to finish
  left.remove();
  right.remove();
}


//INTRO
async function startIntro() {
  const screen = document.getElementById("intro-screen");
  const text = document.getElementById("intro-text");
  const music = document.getElementById("intro-music");

  document.getElementById("start-intro").style.display = "none";

music.currentTime = 0;
music.volume = 1;
try {
  await music.play();
} catch (err) {
  console.error("Audio failed:", err);
  alert("Couldn't play the song. Check that sofia-theme.mp3 is in the same folder as index.html.");
  document.getElementById("start-intro").style.display = "block";
  return;
}

  function showLine(line) {
    text.classList.remove("show");
    setTimeout(() => {
      text.textContent = line.text;
      text.classList.toggle("title", Boolean(line.title));
      text.classList.add("show");
      if (line.title) startBows(text);
    }, FADE_MS);
  }

  await new Promise(resolve => {
    let next = 0;

    const timer = setInterval(() => {
      const t = music.currentTime;

      // Start each line's fade-out early so the new text lands exactly on its timestamp
      while (next < introLines.length && t >= introLines[next].time - FADE_MS / 1000) {
        showLine(introLines[next]);
        next++;
      }

      // Fade the volume out during the last second
      if (t >= INTRO_END - 1) {
        music.volume = Math.max(0, INTRO_END - t);
      }

      // Stop the song at 0:28
      if (t >= INTRO_END) {
        clearInterval(timer);
        music.pause();
        resolve();
      }
    }, 50);
  });

    await sleep(2000);
  await openDoors(screen, text);
}


// Start a puzzle
function displayPuzzle() {
  attempts = 0;
  gameLocked = false;

  input.value = "";
  input.disabled = false;
  input.style.display = "block";

  document.getElementById("submit-button").style.display = "block";
  document.getElementById("hint-button").style.display = "inline-block";

  document.getElementById("progress").textContent =
    "Puzzle " + (currentPuzzle + 1) + " of " + puzzles.length;

  document.getElementById("puzzle-title").textContent =
    "Puzzle " + (currentPuzzle + 1);

  message.textContent = "GL <3";

  createBoard();
  updateCurrentRow();
}

// Calculate Wordle colours, including repeated letters
function getTileColours(guess, answer) {
  const result = Array(guess.length).fill("absent");
  const remaining = answer.split("");

  // Green letters first
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Yellow letters second
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "correct") continue;

    const index = remaining.indexOf(guess[i]);

    if (index !== -1) {
      result[i] = "present";
      remaining[index] = null;
    }
  }

  return result;
}

// Submit a guess
function submitGuess() {
  if (gameLocked) return;

  const guess = normalise(input.value);
  const answer = normalise(puzzles[currentPuzzle].answer);

  if (!guess) {
    message.textContent = "Enter a guess first!";
    return;
  }

  if (guess.length !== answer.length) {
    message.textContent =
      "You need exactly " + answer.length + " letters!";
    return;
  }

  attempts++;
  gameLocked = true;
  input.disabled = true;

  const row = board.children[attempts - 1];
  const tiles = row.children;

  const colours = getTileColours(guess, answer);

  for (let i = 0; i < answer.length; i++) {
    const tile = tiles[i];

    tile.style.animationDelay = (i * 0.12) + "s";

    setTimeout(function() {
      tile.classList.add(colours[i]);
      tile.classList.add("flip");
    }, i * 120);
  }

  const animationTime = answer.length * 120 + 650;

  setTimeout(function() {
    finishGuess(guess, answer);
  }, animationTime);
}

// Check result after animation
function finishGuess(guess, answer) {
  if (guess === answer) {
    message.textContent = "YOU GOT IT!";
    setTimeout(nextPuzzle, 1800);
    return;
  }

  if (attempts === 6) {
    message.textContent =
      "The answer was " + puzzles[currentPuzzle].answer + "!";

    setTimeout(nextPuzzle, 2500);
    return;
  }

  if (attempts === 5) {
    message.textContent =
      "ONE LAST TRY! " + puzzles[currentPuzzle].finalHint;
  } else {
    message.textContent =
      (6 - attempts) + " attempts remaining.";
  }

  // Unlock the next guess
  input.value = "";
  input.disabled = false;
  gameLocked = false;

  updateCurrentRow();
  input.focus();
}

// Move to next puzzle
function nextPuzzle() {
  currentPuzzle++;

  if (currentPuzzle < puzzles.length) {
    displayPuzzle();
  } else {
    finishGame();
  }
}
//confettiiii
function startConfetti() {
  const confettiContainer = document.createElement("div");

  confettiContainer.id = "confetti-container";

  confettiContainer.style.position = "fixed";
  confettiContainer.style.top = "0";
  confettiContainer.style.left = "0";
  confettiContainer.style.width = "100%";
  confettiContainer.style.height = "100%";
  confettiContainer.style.pointerEvents = "none";
  confettiContainer.style.overflow = "hidden";
  confettiContainer.style.zIndex = "9999";

  document.body.appendChild(confettiContainer);

  const colours = [
    "#ff69b4",
    "#ffb347",
    "#6aaa64",
    "#87ceeb",
    "#d8a7ff",
    "#ffdf00"
  ];

  setInterval(function() {
    const piece = document.createElement("div");

    piece.style.position = "absolute";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.top = "-15px";
    piece.style.width = "9px";
    piece.style.height = "14px";
    piece.style.backgroundColor =
      colours[Math.floor(Math.random() * colours.length)];

    piece.style.borderRadius = "2px";
    piece.style.opacity = Math.random() + 0.3;
    piece.style.transform =
      "rotate(" + Math.random() * 360 + "deg)";

    confettiContainer.appendChild(piece);

    const duration = 3000 + Math.random() * 3000;
    const horizontalMovement = (Math.random() - 0.5) * 200;

    piece.animate([
      {
        transform: "translate(0, 0) rotate(0deg)",
        top: "-15px"
      },
      {
        transform: "translate(" + horizontalMovement + "px, 105vh) rotate(720deg)",
        top: "100vh"
      }
    ], {
      duration: duration,
      easing: "linear"
    });

    setTimeout(function() {
      piece.remove();
    }, duration);

  }, 100);
}


// Final birthday screen
function finishGame() {
  document.querySelector("h1").style.display = "none";
document.querySelectorAll("p").forEach(p => {
  p.style.display = "none";
});
  startConfetti();
  board.innerHTML = "";

  document.getElementById("progress").textContent =
    "SENUKADLE COMPLETED";

  document.getElementById("puzzle-title").textContent =
    "YOU DID IT! Did Not Doubt:)";

  message.textContent = "";

  input.style.display = "none";
  document.getElementById("submit-button").style.display = "none";
  document.getElementById("hint-button").style.display = "none";

  const birthday = document.createElement("div");

birthday.innerHTML = `
  <h1>HAPPY BIRTHDAY SENUKA!</h1>

  <h2>WE LOVE YOU! YOU'RE THE GOAT 
  <br> 🐐🐐🐐</h2>

  <p class="warning">(Pls Don't Turn Into a Serial Baby Killer)</p>

  <p class="signature">- VISAKHIAN 01 & 01 -</p>
`;

birthday.style.color = "#131B2B";
birthday.style.textAlign = "center";
birthday.style.lineHeight = "1.6";

const heading = birthday.querySelector("h1");
heading.style.fontSize = "38px";
heading.style.fontWeight = "900";
heading.style.marginBottom = "12px";

const subheading = birthday.querySelector("h2");
subheading.style.fontSize = "25px";
subheading.style.fontWeight = "bold";

const warning = birthday.querySelector(".warning");
warning.style.fontSize = "16px";
warning.style.fontWeight = "normal";

const signature = birthday.querySelector(".signature");
signature.style.fontSize = "13px";
signature.style.marginTop = "20px";
signature.style.color = " #5B91A3";
signature.style.fontWeight = "bold";

board.appendChild(birthday);

}

// Hint button
document.getElementById("hint-button").addEventListener(
  "click",
  function() {
    if (!gameLocked) {
      message.textContent = puzzles[currentPuzzle].hint;
    }
  }
);

// Guess button
document.getElementById("submit-button").addEventListener(
  "click",
  submitGuess
);

// Update tiles whenever someone types or deletes a letter
input.addEventListener("input", updateCurrentRow);

// Enter submits the guess
input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    submitGuess();
  }
});

// Start game
//introbutton
