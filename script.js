// V EXPERIENCE — corrected for the media files in the repository root.
// Keep the filenames exactly the same as the files shown in your GitHub repository.

const galleryPhotos = [
  { file: "v-photo-1.jpg", caption: "A moment to remember" },
  { file: "v-photo-2.jpg", caption: "That Adoreness" },
  { file: "v-photo-3.jpg", caption: "A little piece of magic" },
  { file: "v-photo-4.jpg", caption: "Beautiful Glimpse" },
  { file: "v-photo-5.jpg", caption: "The artist, the human" },
  { file: "v-photo-6.jpg", caption: "A stylish charm" },
  { file: "v-photo-7.jpg", caption: "A touch of softness" },
  { file: "v-photo-8.jpg", caption: "Taekook Mood" },
  { file: "v-photo-9.jpg", caption: "A Love Moment" },
  { file: "v-photo-10.jpg", caption: "Our birthday star" }
];

const videos = [
  { file: "v-video-1.mp4", title: "A favourite little moment" },
  { file: "v-video-2.mp4", title: "A moment in motion" },
  { file: "v-video-3.mp4", title: "The stage is his" },
  { file: "v-video-4.mp4", title: "A little behind the scenes" },
  { file: "v-video-5.mp4", title: "That iconic smile" },
  { file: "v-video-6.mp4", title: "One more reason to smile" }
];

// Quiz questions. "correct" is the zero-based index of the right answer.
const questions = [
  { q: "When is Kim Taehyung's birthday?", a: ["September 1, 1997", "December 30, 1995", "February 18, 1994", "October 13, 1995"], correct: 1, why: "Tae was born on December 30, 1995." },
  { q: "What is the title of V's first solo album?", a: ["Indigo", "D-DAY", "Layover", "Face"], correct: 2, why: "Layover is his first solo album, released in 2023." },
  { q: "What is the name of Taehyung's beloved dog?", a: ["Mickey", "Yeontan", "Bam", "Gureum"], correct: 1, why: "His adorable companion was Yeontan, lovingly called Tannie." },
  { q: "Which BT21 character did V create?", a: ["Cooky", "RJ", "Tata", "Chimmy"], correct: 2, why: "Tata is the character created by V." },
  { q: "Which instrument did Taehyung say he began playing in 7th grade?", a: ["Saxophone", "Violin", "Drums", "Flute"], correct: 0, why: "He shared that he started playing the saxophone in seventh grade." },
  { q: "Which jazz legend has V called one of his favourite jazz musicians?", a: ["Tony Bennett", "Elvis Presley", "Freddie Mercury", "Bob Dylan"], correct: 0, why: "V has spoken about his love for Tony Bennett's music." },
  { q: "Which film about jazz musician Chet Baker left a strong impression on V?", a: ["La La Land", "Born to Be Blue", "Whiplash", "A Star Is Born"], correct: 1, why: "Born to Be Blue stayed with V because of its portrayal of Chet Baker." },
  { q: "Which film did V mention loving in his Vogue Japan interview?", a: ["The Talented Mr. Ripley", "The Notebook", "Inception", "The Grand Budapest Hotel"], correct: 0, why: "He mentioned The Talented Mr. Ripley as a film he found incredible." },
  { q: "In an interview, which three words did V use to describe his personality?", a: ["Quiet, shy, serious", "Curious, strong-willed, optimistic", "Funny, strict, impatient", "Calm, dreamy, reserved"], correct: 1, why: "V described himself as curious, strong-willed and optimistic." },
  { q: "What colour does V say he likes to include as a hint in his outfits?", a: ["Blue", "Yellow", "Red", "Purple"], correct: 2, why: "He has said he likes including a hint of red." },
  { q: "Which BTS song did V say was the first song he produced?", a: ["Hold Me Tight", "Run", "Spring Day", "Save Me"], correct: 0, why: "V named Hold Me Tight as the first song he produced." },
  { q: "In an interview about movies, which genre did V say he does NOT particularly enjoy?", a: ["Comedy", "Romance", "Horror", "Action"], correct: 2, why: "He said he enjoys all genres except horror, as long as the story is interesting." },
  { q: "Popcorn or nachos — which one did V choose for movie time?", a: ["Nachos", "Popcorn", "Both equally", "Neither"], correct: 1, why: "In a magazine Q&A, V chose popcorn." },
  { q: "When asked to choose between texting and calling, which did V prefer?", a: ["Texting", "Calling", "Email", "Video messages"], correct: 1, why: "He said he prefers calling because it is quicker and clearer." },
  { q: "In a 2015 interview, which colour did V name as his favourite at the time?", a: ["Grey", "Orange", "Pink", "Brown"], correct: 0, why: "In that 2015 interview, V named grey as his favourite colour at the time." }
];

const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

// Background music: browsers require a visitor interaction before audio can play.
const music = $("backgroundMusic");
const musicToggle = $("musicToggle");
const musicLabel = $("musicLabel");
let musicWanted = false;

async function playBackgroundMusic() {
  try {
    await music.play();
    musicLabel.textContent = "Music on";
  } catch (error) {
    musicLabel.textContent = "Tap for music";
  }
}

function pauseMusicForVideo() {
  music.pause();
  musicLabel.textContent = musicWanted ? "Paused for video" : "Music off";
}

$("beginBtn").addEventListener("click", () => {
  showScreen("home");
  musicWanted = true;
  playBackgroundMusic();
});

musicToggle.addEventListener("click", async () => {
  if (musicWanted) {
    musicWanted = false;
    music.pause();
    musicLabel.textContent = "Music off";
    return;
  }

  musicWanted = true;
  const videoIsPlaying = [...document.querySelectorAll("#videoGrid video")]
    .some((video) => !video.paused && !video.ended);

  if (videoIsPlaying) {
    musicLabel.textContent = "Will play after video";
    return;
  }
  await playBackgroundMusic();
});

// Quiz
let questionIndex = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const question = questions[questionIndex];
  answered = false;

  $("questionCount").textContent =
    `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;
  $("scoreLive").textContent = `SCORE ${score}`;
  $("quizProgress").style.width = `${(questionIndex / questions.length) * 100}%`;
  $("questionText").textContent = question.q;
  $("quizFeedback").textContent = "";
  $("nextQuestion").disabled = true;
  $("nextQuestion").textContent =
    questionIndex === questions.length - 1 ? "See my result ↗" : "Next question ↗";

  $("answers").innerHTML = "";
  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}.  ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    $("answers").appendChild(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const question = questions[questionIndex];
  [...$("answers").children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  if (selectedIndex === question.correct) {
    score += 1;
    $("quizFeedback").textContent = `That's right! ${question.why}`;
  } else {
    $("quizFeedback").textContent = `Not quite! ${question.why}`;
  }

  $("scoreLive").textContent = `SCORE ${score}`;
  $("nextQuestion").disabled = false;
}

$("nextQuestion").addEventListener("click", () => {
  if (!answered) return;

  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
    return;
  }

  showScreen("quizResult");
  $("resultScore").textContent = `${score} / ${questions.length} correct`;

  const percentage = score / questions.length;
  if (percentage >= 0.85) {
    $("resultTitle").textContent = "A true V expert!";
    $("resultMessage").textContent =
      "Your V knowledge is as lovely as your dedication. Taehyung would be proud of this ARMY energy!";
  } else if (percentage >= 0.5) {
    $("resultTitle").textContent = "A lovely V enthusiast!";
    $("resultMessage").textContent =
      "You know your bias pretty well — and there's always more to discover. Keep shining, ARMY!";
  } else {
    $("resultTitle").textContent = "Your V journey is just beginning!";
    $("resultMessage").textContent =
      "There are more songs, moments and memories waiting for you. Enjoy every little discovery!";
  }
});

document.querySelector('[data-go="quiz"]').addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  renderQuestion();
});

// Gallery — all ten image files are expected in the repository root.
const gallery = $("galleryGrid");

galleryPhotos.forEach((photo) => {
  const figure = document.createElement("figure");
  figure.className = "photo-card";

  const image = document.createElement("img");
  image.src = photo.file;
  image.alt = photo.caption;
  image.loading = "lazy";
  image.onerror = () => {
    image.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className = "media-error";
    fallback.textContent = `Photo unavailable: ${photo.file}`;
    figure.insertBefore(fallback, figure.firstChild);
  };

  const caption = document.createElement("figcaption");
  caption.textContent = photo.caption;
  figure.append(image, caption);
  gallery.appendChild(figure);
});

// Videos — a manually paused video does NOT restart the background song.
// The song resumes only after a video naturally ends and no other video is playing.
const videoGrid = $("videoGrid");

function resumeMusicAfterVideoEnds() {
  const anotherVideoPlaying = [...videoGrid.querySelectorAll("video")]
    .some((video) => !video.paused && !video.ended);

  if (!anotherVideoPlaying && musicWanted) {
    playBackgroundMusic();
  }
}

videos.forEach((item) => {
  const card = document.createElement("article");
  card.className = "video-card";

  const video = document.createElement("video");
  video.src = item.file;
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;

  video.addEventListener("play", pauseMusicForVideo);
  video.addEventListener("ended", resumeMusicAfterVideoEnds);
  video.addEventListener("error", () => {
    const error = document.createElement("p");
    error.className = "media-error";
    error.textContent = `Video unavailable: ${item.file}`;
    if (!card.querySelector(".media-error")) card.appendChild(error);
  });

  const title = document.createElement("h3");
  title.textContent = item.title;
  card.append(video, title);
  videoGrid.appendChild(card);
});

// 3 × 3 swap puzzle.
let tiles = [];
let selectedTile = null;
let moves = 0;
let puzzleSolved = false;

function shuffleArray(array) {
  for (let index = array.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
  }

  // Prevent the rare case where a shuffle leaves the board already solved.
  if (array.every((value, index) => value === index)) {
    [array[0], array[1]] = [array[1], array[0]];
  }
  return array;
}

function drawPuzzle() {
  const board = $("puzzleBoard");
  board.innerHTML = "";

  tiles.forEach((tile, position) => {
    const button = document.createElement("button");
    button.className = "puzzle-tile";
    button.type = "button";
    button.setAttribute("aria-label", `Puzzle tile ${tile + 1}`);
    button.style.backgroundPosition =
      `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%`;

    if (selectedTile === position) button.classList.add("selected");
    button.addEventListener("click", () => selectPuzzleTile(position));
    board.appendChild(button);
  });

  $("puzzleMoves").textContent = `MOVES ${moves}`;
}

function selectPuzzleTile(position) {
  if (puzzleSolved) return;

  if (selectedTile === null) {
    selectedTile = position;
    drawPuzzle();
    return;
  }

  if (selectedTile === position) {
    selectedTile = null;
    drawPuzzle();
    return;
  }

  [tiles[selectedTile], tiles[position]] = [tiles[position], tiles[selectedTile]];
  selectedTile = null;
  moves += 1;
  drawPuzzle();

  if (tiles.every((value, index) => value === index)) {
    solvePuzzle();
  }
}

function shufflePuzzle() {
  puzzleSolved = false;
  tiles = shuffleArray([...Array(9).keys()]);
  selectedTile = null;
  moves = 0;
  $("puzzleStatus").textContent = "NOT YET SOLVED";
  drawPuzzle();
}

function solvePuzzle() {
  if (puzzleSolved) return;
  puzzleSolved = true;
  $("puzzleStatus").textContent = "SOLVED ✦";
  window.setTimeout(() => showScreen("wish"), 700);
}

$("shufflePuzzle").addEventListener("click", shufflePuzzle);

$("checkPuzzle").addEventListener("click", () => {
  if (tiles.every((value, index) => value === index)) {
    solvePuzzle();
  } else {
    $("puzzleStatus").textContent = "KEEP GOING — YOU'RE CLOSE";
  }
});

shufflePuzzle();
