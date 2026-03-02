const QUESTIONS_PER_LEVEL = 15;
const VISIBLE_QUESTIONS = 5;
const STORAGE_KEY = "code_quest_state_v1";

const LEVELS = [
  {
    id: 1,
    title: "HTML Basics",
    questions: [
      { prompt: "What does HTML primarily define?", options: ["Page structure", "Server logic", "Database schema", "Animations"], answer: 0 },
      { prompt: "Which tag creates a paragraph?", options: ["<p>", "<h1>", "<span>", "<a>"], answer: 0 },
      { prompt: "Which tag adds a hyperlink?", options: ["<a>", "<link>", "<url>", "<nav>"], answer: 0 },
      { prompt: "Which tag is used for the largest heading?", options: ["<h6>", "<h1>", "<header>", "<title>"], answer: 1 },
      { prompt: "Where should visible page content go?", options: ["<body>", "<head>", "<meta>", "<style>"], answer: 0 },
      { prompt: "Which attribute provides alternate text for images?", options: ["title", "alt", "srcset", "name"], answer: 1 },
      { prompt: "Which tag creates an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 0 },
      { prompt: "Which tag defines one list item?", options: ["<list-item>", "<li>", "<item>", "<ul>"], answer: 1 },
      { prompt: "Which tag inserts an image?", options: ["<img>", "<image>", "<picture>", "<media>"], answer: 0 },
      { prompt: "Which tag is commonly used for generic block containers?", options: ["<section>", "<span>", "<div>", "<container>"], answer: 2 },
      { prompt: "Which tag creates a line break?", options: ["<break>", "<br>", "<lb>", "<line>"], answer: 1 },
      { prompt: "Which part of a form gathers user input?", options: ["<data>", "<input>", "<collect>", "<type>"], answer: 1 },
      { prompt: "Which attribute usually identifies one unique element?", options: ["class", "name", "id", "target"], answer: 2 },
      { prompt: "Which tag defines a table row?", options: ["<td>", "<tr>", "<th>", "<row>"], answer: 1 },
      { prompt: "Which tag wraps JavaScript in HTML?", options: ["<js>", "<script>", "<javascript>", "<code>"], answer: 1 }
    ]
  },
  {
    id: 2,
    title: "CSS Basics",
    questions: [
      { prompt: "What is CSS mainly used for?", options: ["Styling pages", "Creating databases", "Managing servers", "Compiling code"], answer: 0 },
      { prompt: "Which property changes text color?", options: ["font-color", "text-color", "color", "shade"], answer: 2 },
      { prompt: "Which selector targets an element by id?", options: [".box", "#box", "box", "*box"], answer: 1 },
      { prompt: "Which selector targets elements by class?", options: ["#card", ".card", "card()", "card"], answer: 1 },
      { prompt: "What does margin control?", options: ["Inner spacing", "Outer spacing", "Font size", "Border color"], answer: 1 },
      { prompt: "What does padding control?", options: ["Outside element spacing", "Inside element spacing", "Page width", "Element order"], answer: 1 },
      { prompt: "Which property sets background color?", options: ["background-color", "color-bg", "fill", "bg"], answer: 0 },
      { prompt: "Which value makes text bold?", options: ["font-weight: bold", "text-style: bold", "font-size: bold", "weight: 700px"], answer: 0 },
      { prompt: "Which property controls rounded corners?", options: ["corner-radius", "radius", "border-round", "border-radius"], answer: 3 },
      { prompt: "Which display value places elements in a flexible row/column layout?", options: ["grid", "flex", "block", "inline"], answer: 1 },
      { prompt: "Which property sets element width?", options: ["size", "element-width", "width", "max"], answer: 2 },
      { prompt: "How do you write a CSS comment?", options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"], answer: 2 },
      { prompt: "Which unit is relative to root font size?", options: ["px", "vh", "rem", "%"], answer: 2 },
      { prompt: "Which pseudo-class applies while hovering?", options: [":active", ":hover", ":focus", ":visited"], answer: 1 },
      { prompt: "Which property changes text size?", options: ["text-size", "font-size", "font-scale", "size"], answer: 1 }
    ]
  },
  {
    id: 3,
    title: "JavaScript Basics",
    questions: [
      { prompt: "JavaScript is mainly used to:", options: ["Add interactivity", "Store SQL data", "Design logos", "Compile CSS"], answer: 0 },
      { prompt: "Which keyword declares a variable that can change?", options: ["const", "let", "static", "fixed"], answer: 1 },
      { prompt: "Which method logs output to the browser console?", options: ["console.log()", "print()", "alert.log()", "debug.write()"], answer: 0 },
      { prompt: "Which symbol is used for strict equality?", options: ["==", "=", "===", "!="], answer: 2 },
      { prompt: "How do you call a function named `start`?", options: ["call start", "start[]", "start()", "function start"], answer: 2 },
      { prompt: "Which method gets an element by id?", options: ["document.query()", "document.byId()", "document.getElementById()", "element.get()"], answer: 2 },
      { prompt: "Which event fires when a button is pressed?", options: ["scroll", "load", "click", "change"], answer: 2 },
      { prompt: "What does `if` do?", options: ["Repeats a block", "Runs code conditionally", "Declares a variable", "Stops execution"], answer: 1 },
      { prompt: "Which loop repeats while a condition is true?", options: ["for", "foreach", "while", "repeat"], answer: 2 },
      { prompt: "Which type is `true`?", options: ["string", "number", "boolean", "object"], answer: 2 },
      { prompt: "How do you write a single-line comment?", options: ["/* */", "<!-- -->", "//", "#"], answer: 2 },
      { prompt: "Which method converts text to a number (base 10)?", options: ["Number.parseInt()", "String.toInt()", "parseNumber()", "int()"], answer: 0 },
      { prompt: "What does `Array.length` return?", options: ["Last index", "Total items", "Array type", "First value"], answer: 1 },
      { prompt: "Which keyword defines a constant?", options: ["let", "const", "var", "static"], answer: 1 },
      { prompt: "Which statement stops a loop early?", options: ["continue", "return", "break", "exit"], answer: 2 }
    ]
  }
];

const levelText = document.getElementById("levelText");
const questionText = document.getElementById("questionText");
const scoreText = document.getElementById("scoreText");
const batchText = document.getElementById("batchText");
const percentText = document.getElementById("percentText");
const progressFill = document.getElementById("progressFill");
const backBtn = document.getElementById("backBtn");
const statusText = document.getElementById("statusText");
const questionList = document.getElementById("questionList");
const introScreen = document.getElementById("introScreen");
const enterBtn = document.getElementById("enterBtn");
const appRoot = document.querySelector(".app");

function createLevelState() {
  return LEVELS.map(level => ({
    score: 0,
    solved: new Array(level.questions.length).fill(false),
    answeredChoice: new Array(level.questions.length).fill(null),
    shownCount: VISIBLE_QUESTIONS
  }));
}

function sanitizeState(raw) {
  const fallback = {
    currentLevelIndex: 0,
    unlockedLevelIndex: 0,
    levels: createLevelState()
  };
  if (!raw || typeof raw !== "object") return fallback;

  const levels = createLevelState();
  LEVELS.forEach((level, index) => {
    const incoming = raw.levels && raw.levels[index];
    if (!incoming) return;
    const maxQ = level.questions.length;
    levels[index].score = Number.isFinite(Number(incoming.score))
      ? Math.max(0, Math.min(maxQ, Math.floor(Number(incoming.score))))
      : 0;
    levels[index].shownCount = Number.isFinite(Number(incoming.shownCount))
      ? Math.max(VISIBLE_QUESTIONS, Math.min(maxQ, Math.floor(Number(incoming.shownCount))))
      : VISIBLE_QUESTIONS;
    if (Array.isArray(incoming.solved)) {
      levels[index].solved = incoming.solved.slice(0, maxQ).map(Boolean);
      while (levels[index].solved.length < maxQ) levels[index].solved.push(false);
    }
    if (Array.isArray(incoming.answeredChoice)) {
      levels[index].answeredChoice = incoming.answeredChoice.slice(0, maxQ).map(v => (
        Number.isFinite(Number(v)) ? Number(v) : null
      ));
      while (levels[index].answeredChoice.length < maxQ) levels[index].answeredChoice.push(null);
    }
    const solvedCount = levels[index].solved.filter(Boolean).length;
    levels[index].score = Math.min(levels[index].score, solvedCount);
    levels[index].shownCount = Math.max(levels[index].shownCount, Math.min(maxQ, solvedCount + VISIBLE_QUESTIONS));
  });

  const unlockedLevelIndex = Number.isFinite(Number(raw.unlockedLevelIndex))
    ? Math.max(0, Math.min(LEVELS.length - 1, Math.floor(Number(raw.unlockedLevelIndex))))
    : 0;
  const currentLevelIndex = Number.isFinite(Number(raw.currentLevelIndex))
    ? Math.max(0, Math.min(unlockedLevelIndex, Math.floor(Number(raw.currentLevelIndex))))
    : 0;

  return { currentLevelIndex, unlockedLevelIndex, levels };
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return sanitizeState(raw);
  } catch {
    return sanitizeState(null);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentLevel() {
  return LEVELS[state.currentLevelIndex];
}

function currentLevelState() {
  return state.levels[state.currentLevelIndex];
}

function getSolvedCount(levelState) {
  return levelState.solved.filter(Boolean).length;
}

function totalQuestionCount() {
  return LEVELS.reduce((sum, level) => sum + level.questions.length, 0);
}

function solvedAcrossAllLevels() {
  return state.levels.reduce((sum, levelState) => sum + getSolvedCount(levelState), 0);
}

function getVisibleQuestionIndexes(levelIndex) {
  const level = LEVELS[levelIndex];
  const levelState = state.levels[levelIndex];
  const limit = Math.min(level.questions.length, levelState.shownCount);
  const unresolved = [];
  for (let i = 0; i < limit; i += 1) {
    if (!levelState.solved[i]) unresolved.push(i);
  }
  return unresolved.slice(0, VISIBLE_QUESTIONS);
}

function updateProgressUI() {
  const level = currentLevel();
  const levelState = currentLevelState();
  const solvedCount = getSolvedCount(levelState);
  const totalLevelQuestions = level.questions.length;
  const globalSolved = solvedAcrossAllLevels();
  const globalTotal = totalQuestionCount();
  const pct = Math.round((globalSolved / globalTotal) * 100);
  const batchNumber = Math.min(Math.ceil((solvedCount + 1) / VISIBLE_QUESTIONS), Math.ceil(totalLevelQuestions / VISIBLE_QUESTIONS));
  const totalBatches = Math.ceil(totalLevelQuestions / VISIBLE_QUESTIONS);

  levelText.textContent = `Level ${level.id}: ${level.title}`;
  questionText.textContent = `Question ${Math.min(solvedCount + 1, totalLevelQuestions)} / ${totalLevelQuestions}`;
  scoreText.textContent = `Score: ${levelState.score} / ${totalLevelQuestions}`;
  batchText.textContent = `Batch ${batchNumber} / ${totalBatches}`;
  percentText.textContent = `Overall Progress: ${pct}%`;
  progressFill.style.width = `${pct}%`;

  if (state.currentLevelIndex === 0) {
    backBtn.disabled = true;
  } else {
    backBtn.disabled = false;
  }
}

function renderQuestions() {
  const level = currentLevel();
  const levelState = currentLevelState();
  const visibleIndexes = getVisibleQuestionIndexes(state.currentLevelIndex);

  questionList.innerHTML = "";

  if (visibleIndexes.length === 0) {
    questionList.innerHTML = `<div class="complete">Level ${level.id} complete. Loading next level...</div>`;
    return;
  }

  visibleIndexes.forEach(questionIndex => {
    const item = level.questions[questionIndex];
    const card = document.createElement("article");
    card.className = "question-card";
    card.innerHTML = `
      <div class="question-head">
        <span class="q-number">#${questionIndex + 1}</span>
        <span class="q-status" id="status-${questionIndex}"></span>
      </div>
      <h3>${item.prompt}</h3>
      <div class="options" id="opts-${questionIndex}"></div>
    `;

    const optionsEl = card.querySelector(`#opts-${questionIndex}`);
    const statusEl = card.querySelector(`#status-${questionIndex}`);

    item.options.forEach((option, optionIndex) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = option;
      btn.type = "button";
      btn.addEventListener("click", () => {
        if (levelState.solved[questionIndex]) return;
        levelState.answeredChoice[questionIndex] = optionIndex;

        if (optionIndex === item.answer) {
          levelState.solved[questionIndex] = true;
          levelState.score += 1;
          statusEl.textContent = "Correct";
          statusEl.className = "q-status ok";
          if (levelState.shownCount < level.questions.length) {
            levelState.shownCount += 1;
          }
          saveState();
          checkLevelCompletion();
          render();
        } else {
          statusEl.textContent = "Try again";
          statusEl.className = "q-status bad";
          btn.classList.add("wrong");
          saveState();
        }
      });
      optionsEl.appendChild(btn);
    });

    questionList.appendChild(card);
  });
}

function checkLevelCompletion() {
  const level = currentLevel();
  const levelState = currentLevelState();
  const solvedCount = getSolvedCount(levelState);

  if (solvedCount < level.questions.length) {
    statusText.textContent = `Keep going. ${level.questions.length - solvedCount} questions left in this level.`;
    return;
  }

  const nextLevelIndex = state.currentLevelIndex + 1;
  if (nextLevelIndex < LEVELS.length) {
    state.unlockedLevelIndex = Math.max(state.unlockedLevelIndex, nextLevelIndex);
    state.currentLevelIndex = nextLevelIndex;
    saveState();
    statusText.textContent = `Level ${LEVELS[nextLevelIndex].id} unlocked. Starting now...`;
  } else {
    statusText.textContent = "All levels completed. Great work.";
  }
}

backBtn.addEventListener("click", () => {
  if (state.currentLevelIndex === 0) return;
  state.currentLevelIndex -= 1;
  saveState();
  render();
});

function renderLevelScores() {
  const summary = LEVELS
    .map((level, index) => `L${level.id}: ${state.levels[index].score}/${level.questions.length}`)
    .join(" | ");
  statusText.textContent = summary;
}

function render() {
  updateProgressUI();
  renderQuestions();
  const current = statusText.textContent;
  if (!current || current.startsWith("L1:")) renderLevelScores();
}

// Ensure every level has at least the required number of questions.
LEVELS.forEach(level => {
  if (level.questions.length < QUESTIONS_PER_LEVEL) {
    throw new Error(`Level ${level.id} must have at least ${QUESTIONS_PER_LEVEL} questions.`);
  }
});

function showApp() {
  if (introScreen) introScreen.style.display = "none";
  if (appRoot) appRoot.classList.remove("hidden");
  render();
}

if (appRoot) appRoot.classList.add("hidden");

if (enterBtn) {
  enterBtn.addEventListener("click", showApp);
} else {
  showApp();
}
