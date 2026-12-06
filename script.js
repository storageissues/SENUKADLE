const puzzles = [
  {
    answer: "CAMEO",
    hint: "The OG Debating Ship - LK's 26 Failed Us. We Support Long Distance ✊🏽✊🏽 ( SENUKA _____ ) ",
    finalHint: "Travelled 7000 kms to see u 🤳🏽🤳🏽",
  },
  {
    answer: "RUBIKS",
    hint: "One of Senuka's Only Other Passions Except for Debating. Yes, He Has Other Passions!!! (Praying for Kaveesha)",
    finalHint: "Red, Orange, Yellow, Green..."
  },
  
  {
    answer: "AFRO",
    hint: "The Near Funeral of This Higher Entity Overly saddens the General Population. The Loss of This Might be a Direct Betrayal of Gavin.",
    finalHint: "Good luck charm"
  },


   {
    answer: "SHAW",
    hint: "'Bug Language From the Game' - Raashid",
    finalHint: "After a Boss fight...."
  },
  
  {
    answer: "TISM",
    hint: "Us and the Spectrum Heavily Ponder For the Day Senuka Confirms This About Himself (The Cap Says What)",
    finalHint: "AU____"
  },

   { 
      answer: "SERIOUS",
    hint: "On This Very Day, Senuka Spread the Gospel to Visakha 1 and Visakha 1. They Now Spread his Words of Wisdom on Gambling to Their Loved Ones 🔥🔥🔥",
    finalHint: "WSDC"
    
  },
  
   {
     answer: "ALOLAN VULPIX",
    hint: " Senuka: A Man Very Performative. Name His Fav Pokemon (Hang Methira and Raashid If It's Wrong)",
    finalHint: "Web Theme"
   
  },

    {
   answer: "PICKLE",
    hint: "Senuka May Be a Victorian Girl, But He Surprisingly Occasionally Engages in Moving His Limbs",
    finalHint: "Not Paddle"  
  },
  
  {
   answer: "GIRLYPOPS",
    hint: "Senuka is Now Officially Indicted as One of the Very Few __ 🎀 Still Below Gavin ofc (Had To Mention Him Twice)",
    finalHint: "We Collect Them One by One"  
  },
     
  {
   answer: "HAPPY BIRTHDAY",
    hint: "",
    finalHint: "HMMMMMMM" 
  },
];


let currentPuzzle = 0;
let attempts = 0;
let gameLocked = false;

const board = document.getElementById("game-board");
const input = document.getElementById("guess-input");
const message = document.getElementById("message");
const img = document.getElementById("intro-image");

function normalise(word) {
  return word.toUpperCase().replace(/[^A-Z]/g, "");
}


// which tile positions are letters (spaces are skipped)
function getLetterSlots() {
  const slots = [];
  const full = puzzles[currentPuzzle].answer.toUpperCase();
  for (let i = 0; i < full.length; i++) {
    if (/[A-Z]/.test(full[i])) slots.push(i);
  }
  return slots;
}
// Create six empty rows

// Create six empty rows (spaces become ash boxes)
function createBoard() {
  board.innerHTML = "";

  const full = puzzles[currentPuzzle].answer.toUpperCase();

  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.className = "guess-row";

    for (let c = 0; c < full.length; c++) {
      const tile = document.createElement("div");
      tile.className = /[A-Z]/.test(full[c]) ? "tile" : "tile space";
      row.appendChild(tile);
    }

    board.appendChild(row);
  }
}

// Update tiles as the user types
function updateCurrentRow() {
  if (gameLocked) return;

  const slots = getLetterSlots();

  let letters = normalise(input.value).slice(0, slots.length);
  input.value = letters;

  const row = board.children[attempts];
  if (!row) return;

  for (let i = 0; i < slots.length; i++) {
    const tile = row.children[slots[i]];
    tile.textContent = letters[i] || "";
    tile.classList.toggle("filled", Boolean(letters[i]));
  }
}


const INTRO_END = 35;   // song stops at 0:28
const FADE_MS = 400;    // text fade-out time before a new line appears

// Times are when each lyric should be fully visible, in seconds
const introLines = [
  { text: "Senuka Was a Girl in a Village Doing Alright",        time: 6, image: "pic1.jpeg" },
  { text: "Then He Became a Performative Alpha Male Overnight",  time: 9, image: "pic2.jpeg" },
  { text: "Now He's Gotta Figure Out How to Do it Right",         time: 12, image: "pic3.jpeg"},
  { text: "So Much to Learn and See...",                       time: 15, image: "pic4.jpeg" },
  { text: "To Officially Test His Performativeness",             time: 16.5, image: "pic5.jpeg"},
  { text: "Visakha 01 & 01 Proudly Present,",                 time: 22 },
  { text: "SENUKADLE 2026",                                     time: 28.5, title: true }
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
  stopBows();   // removes the bows from the screen before we copy it

  function makeHalf(side) {
    const half = screen.cloneNode(true);

    const btn = half.querySelector("#start-intro");
    if (btn) btn.remove();

    half.style.zIndex = "1001";
    half.style.clipPath = side === "left" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)";
    half.style.transition = "transform 1.2s cubic-bezier(0.77, 0, 0.18, 1)";
    document.body.appendChild(half);
    return half;
  }

  const left = makeHalf("left");
  const right = makeHalf("right");

  displayPuzzle();                 // set up the Wordle underneath
  screen.style.display = "none";   // the two halves now cover the page

  void left.offsetWidth;           // lets the browser register the start position

  left.style.transform = "translateX(-100%)";
  right.style.transform = "translateX(100%)";

  await sleep(1300);
  left.remove();
  right.remove();
}
//INTRO
async function startIntro() {
  const screen = document.getElementById("intro-screen");
  const text = document.getElementById("intro-text");
  const music = document.getElementById("intro-music");

  document.getElementById("start-intro").style.display = "none";
  const endAudio = document.getElementById("end-music");
  endAudio.volume = 0;
  endAudio.play().then(() => endAudio.pause()).catch(() => {});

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
  img.classList.remove("show");

  setTimeout(() => {
    text.textContent = line.text;
    text.classList.toggle("title", Boolean(line.title));
    text.classList.add("show");

    if (line.image) {
      img.src = line.image;
      img.style.display = "block";
      // tiny delay so the fade-in still plays
      requestAnimationFrame(() => img.classList.add("show"));
    } else {
      img.style.display = "none";   // no picture: remove its space so the text centres
    }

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
  const slots = getLetterSlots();

  for (let i = 0; i < answer.length; i++) {
    const tile = tiles[slots[i]];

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

// END MUSIC
const END_FADE_MS = 2000;      // fade-in time
const END_FADEOUT_SEC = 4;     // fade-out length at the end of the song
const END_VOLUME = 1;          // 0 to 1

let endFadeTimer = null;
let endWatchTimer = null;

function startEndMusic() {
  const intro = document.getElementById("intro-music");
  const music = document.getElementById("end-music");

  intro.pause();
  music.pause();
  clearInterval(endFadeTimer);
  clearInterval(endWatchTimer);

  music.loop = false;   // we restart it ourselves so the fades still work

  let startTime = Date.now();

  function play() {
    music.currentTime = 0;
    music.volume = 0;
    startTime = Date.now();
    music.play().catch(err => console.error("End music failed:", err));
  }

  play();

  endWatchTimer = setInterval(() => {
    // song finished, so start it again
    if (music.ended) {
      play();
      return;
    }

    const fadeIn = Math.min(1, (Date.now() - startTime) / END_FADE_MS);
    let vol = fadeIn;

    // fade out over the last few seconds
    if (music.duration && isFinite(music.duration)) {
      const left = music.duration - music.currentTime;
      if (left < END_FADEOUT_SEC) {
        vol = Math.min(vol, Math.max(0, left / END_FADEOUT_SEC));
      }
    }

    music.volume = vol * END_VOLUME;
  }, 50);
}


  function finishGame() {
  startEndMusic();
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
  <p> (You're Gavin's Fav For a Reason) </p>

  <p class="warning">(Pls Don't Turn Into a Serial Baby Killer)</p> 

  <p class="signature">- VISAKHIAN 01 & 01 -</p>
 <img id="birthday-pic" src="Birthday.jpeg" alt="...">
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
  
const pic = birthday.querySelector("#birthday-pic");
pic.style.display = "block";
pic.style.maxWidth = "100%";
pic.style.maxHeight = "320px";
pic.style.margin = "20px auto 0";
pic.style.borderRadius = "12px";
  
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
new Image().src = "birthday-small.jpg";
introLines.forEach(l => { if (l.image) new Image().src = l.image; });
