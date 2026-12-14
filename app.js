const paths = {
  general: {
    name: "General English",
    label: "EVERYDAY COMMUNICATION",
    icon: "☀",
    className: "general",
    description: "Build confidence for conversations, errands, travel, and all the everyday moments in between.",
    focus: "Everyday conversations · Useful grammar · Practical vocabulary",
    exampleLabel: "At a café",
    example: "“Could I get a cup of tea, please?”",
    exampleNote: "A friendly, polite way to order. “Could I get…” works in cafés, shops, and other everyday situations.",
    exercises: [
      {
        type: "choose one",
        prompt: "You want to ask for directions politely. Which phrase sounds most natural?",
        options: ["Tell me where the library is.", "Could you tell me where the library is?", "You know where library?"],
        answer: "Could you tell me where the library is?",
        explanation: "“Could you tell me…” is a polite, natural way to ask someone for information."
      },
      {
        type: "fill in the blank",
        prompt: "Complete the sentence with the past tense of “go”: Yesterday, we ___ to the park.",
        placeholder: "Type one word",
        answers: ["went"],
        explanation: "“Go” is irregular: its past tense is “went.” So the sentence is “Yesterday, we went to the park.”"
      },
      {
        type: "choose one",
        prompt: "Your friend says, “I’m running late.” What do they mean?",
        options: ["They are exercising.", "They are going to arrive later than planned.", "They have finished early."],
        answer: "They are going to arrive later than planned.",
        explanation: "“Running late” means delayed—not literally running. It’s a common phrase for being behind schedule."
      }
    ]
  },
  academic: {
    name: "Academic English",
    label: "STUDY & RESEARCH",
    icon: "▤",
    className: "academic",
    description: "Write clearly, present ideas confidently, and use precise language in your studies.",
    focus: "Essay structure · Clear arguments · Academic vocabulary",
    exampleLabel: "In an essay",
    example: "“The results suggest that sleep may affect memory.”",
    exampleNote: "“Suggest” and “may” show careful academic reasoning: the writer describes evidence without claiming more than it proves.",
    exercises: [
      {
        type: "choose one",
        prompt: "Choose the best linking word: The sample was small; ___, the results should be treated cautiously.",
        options: ["for example", "therefore", "meanwhile"],
        answer: "therefore",
        explanation: "“Therefore” introduces a result or conclusion. A small sample is the reason for treating the results cautiously."
      },
      {
        type: "fill in the blank",
        prompt: "Complete the academic phrase: “The findings ___ that further research is needed.”",
        placeholder: "Type one word",
        answers: ["indicate", "suggest"],
        explanation: "“Indicate” or “suggest” introduces a conclusion supported by evidence. Both are appropriately cautious academic verbs."
      },
      {
        type: "choose one",
        prompt: "Which sentence makes a clear, evidence-based claim?",
        options: ["Social media is bad and everyone knows it.", "The survey results indicate a link between screen time and sleep quality.", "I think phones are probably the worst thing."],
        answer: "The survey results indicate a link between screen time and sleep quality.",
        explanation: "This sentence identifies evidence and makes a specific, measured claim instead of relying on opinion or exaggeration."
      }
    ]
  },
  natural: {
    name: "Natural English",
    label: "SOUND MORE NATURAL",
    icon: "✳",
    className: "natural",
    description: "Explore everyday expressions and phrasal verbs that help you understand natural, native-speaker conversation.",
    focus: "Common expressions · Phrasal verbs · Natural rhythm",
    exampleLabel: "Making plans",
    example: "“Want to grab a bite after class?”",
    exampleNote: "“Grab a bite” is an informal way to suggest getting something to eat. Try it with friends or classmates.",
    exercises: [
      {
        type: "choose one",
        prompt: "Your classmate offers to help. Which reply sounds friendly and natural?",
        options: ["That would be great, thanks!", "I accept your assistance.", "I am in agreement to this."],
        answer: "That would be great, thanks!",
        explanation: "This is a warm, common way to accept an offer in conversation. The other options sound overly formal or unnatural here."
      },
      {
        type: "fill in the blank",
        prompt: "Complete this everyday expression: “I ___ what you mean.”",
        placeholder: "Type one word",
        answers: ["see"],
        explanation: "“I see what you mean” is a natural way to say you understand someone’s point."
      },
      {
        type: "choose one",
        prompt: "If someone says, “Let’s catch up soon,” what do they mean?",
        options: ["Let’s run faster together.", "Let’s talk and share news sometime.", "Let’s finish our work quickly."],
        answer: "Let’s talk and share news sometime.",
        explanation: "“Catch up” means to talk with someone and share what has happened since you last met."
      }
    ]
  }
};


const dailyWords = [
 {word:"Resilient",level:"B1 INTERMEDIATE",pronunciation:"/rɪˈzɪliənt/ · adjective",definition:"Able to recover quickly after difficulties.",example:"“She stayed resilient during a challenging semester.”"},
 {word:"Articulate",level:"B2 UPPER-INTERMEDIATE",pronunciation:"/ɑːˈtɪkjələt/ · adjective",definition:"Able to express ideas clearly and effectively.",example:"“He is articulate when discussing complex topics.”"},
 {word:"Enhance",level:"B2 UPPER-INTERMEDIATE",pronunciation:"/ɪnˈhɑːns/ · verb",definition:"To improve the quality, value or strength of something.",example:"“Reading widely can enhance your vocabulary.”"},
 {word:"Convenient",level:"B1 INTERMEDIATE",pronunciation:"/kənˈviːniənt/ · adjective",definition:"Easy to use or suitable for your needs.",example:"“Online lessons are convenient for busy students.”"},
 {word:"Substantial",level:"B2 UPPER-INTERMEDIATE",pronunciation:"/səbˈstænʃəl/ · adjective",definition:"Large in amount, value or importance.",example:"“The project made substantial progress this month.”"},
 {word:"Acknowledge",level:"B2 UPPER-INTERMEDIATE",pronunciation:"/əkˈnɒlɪdʒ/ · verb",definition:"To accept or recognise that something is true or exists.",example:"“Good writers acknowledge different perspectives.”"}
];
const speakingTopics = [
 "Describe a skill you would like to learn.",
 "Talk about a person who has influenced your learning.",
 "Describe a place where you feel focused and productive.",
 "Talk about a book, podcast or video that taught you something.",
 "Describe a time you solved a difficult problem."
];
let wordIndex = 0;
let topicIndex = 0;
const WORDS_KEY = "learnverse-saved-words-v1";
function getSavedWords() { try { const value=JSON.parse(localStorage.getItem(WORDS_KEY)||"[]"); return Array.isArray(value)?value:[]; } catch { return []; } }
let savedWords = getSavedWords();
function renderWord() {
 const word=dailyWords[wordIndex];
 document.querySelector("#word-level").textContent=word.level;
 document.querySelector("#daily-word").textContent=word.word;
 document.querySelector("#word-pronunciation").textContent=word.pronunciation;
 document.querySelector("#word-definition").textContent=word.definition;
 document.querySelector("#word-example").textContent=word.example;
 const saved=savedWords.some(item=>item.word===word.word);
 document.querySelector("#save-word").textContent=saved?"✓ Saved to phrasebook":"＋ Save word";
 document.querySelector("#saved-count").textContent=savedWords.length+" words in your phrasebook";
}
function renderTopic() {
 document.querySelector("#speaking-topic").textContent=speakingTopics[topicIndex];
 document.querySelector("#speaking-ideas").hidden=true;
 document.querySelector("#show-ideas").textContent="Show speaking ideas";
 document.querySelector("#show-ideas").setAttribute("aria-expanded","false");
}

const pathGrid = document.querySelector("#path-grid");
const questionText = document.querySelector("#question-text");
const lessonExample = document.querySelector("#lesson-example");
const answerArea = document.querySelector("#answer-area");
const feedback = document.querySelector("#feedback");
const checkButton = document.querySelector("#check-answer");
const nextButton = document.querySelector("#next-question");
const questionCount = document.querySelector("#question-count");
const progressFill = document.querySelector("#progress-fill");
const exercisePath = document.querySelector("#exercise-path");
const exerciseType = document.querySelector("#exercise-type");

let activePath = "general";
let questionIndex = 0;
let selectedAnswer = "";
let hasAnswered = false;
let isComplete = false;
let correctInSet = 0;
const STORAGE_KEY = "learnverse-progress-v1";
let progress = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { answered: Number(saved.answered) || 0, correct: Number(saved.correct) || 0, completed: Number(saved.completed) || 0, paths: saved.paths && typeof saved.paths === "object" ? saved.paths : {} };
  } catch { return { answered: 0, correct: 0, completed: 0, paths: {} }; }
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (error) { console.warn("Learnverse could not save progress:", error); }
  renderDashboard();
}
function renderDashboard() {
  const answered = document.querySelector("#metric-answered");
  if (!answered) return;
  answered.textContent = progress.answered;
  document.querySelector("#metric-correct").textContent = progress.correct;
  document.querySelector("#metric-completed").textContent = progress.completed;
  const list = document.querySelector("#path-progress-list");
  list.innerHTML = Object.entries(paths).map(([id, path]) => {
    const item = progress.paths[id] || { answered: 0, correct: 0, completed: 0 };
    const accuracy = item.answered ? Math.round((item.correct / item.answered) * 100) : 0;
    return `<div class="path-progress-row"><div class="path-progress-name"><span>${escapeHtml(path.name)}</span><strong>${item.completed} sets</strong></div><div class="path-progress-track"><span style="width:${accuracy}%"></span></div><div class="path-progress-meta"><span>${item.answered} questions answered</span><span>${accuracy}% accuracy</span></div></div>`;
  }).join("");
}

function renderPathCards() {
  pathGrid.innerHTML = Object.entries(paths).map(([id, path]) => `
    <button class="path-card path-card-${path.className}" type="button" data-path="${id}" aria-pressed="${id === activePath}">
      <span class="path-card-top">
        <span class="path-icon" aria-hidden="true">${path.icon}</span>
        <span class="path-label">${path.label}</span>
      </span>
      <h3>${path.name}</h3>
      <p>${path.description}</p>
      <span class="path-card-footer"><span>${path.focus}</span><span aria-hidden="true">↗</span></span>
    </button>
  `).join("");

  pathGrid.querySelectorAll("[data-path]").forEach((button) => {
    button.addEventListener("click", () => selectPath(button.dataset.path));
  });
}

function selectPath(pathId) {
  activePath = pathId;
  questionIndex = 0;
  correctInSet = 0;
  renderPathCards();
  renderQuestion();
  document.querySelector("#practice-title").scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderQuestion() {
  const path = paths[activePath];
  const exercise = path.exercises[questionIndex];
  selectedAnswer = "";
  hasAnswered = false;
  exercisePath.textContent = path.name.toUpperCase();
  lessonExample.innerHTML = `
    <div class="lesson-example-top"><span>${path.exampleLabel.toUpperCase()}</span><span class="lesson-example-icon" aria-hidden="true">✳</span></div>
    <blockquote>${escapeHtml(path.example)}</blockquote>
    <p>${escapeHtml(path.exampleNote)}</p>
  `;
  exerciseType.textContent = exercise.type.toUpperCase();
  questionText.textContent = exercise.prompt;
  questionCount.textContent = `${String(questionIndex + 1).padStart(2, "0")} / ${String(path.exercises.length).padStart(2, "0")}`;
  progressFill.style.width = `${((questionIndex + 1) / path.exercises.length) * 100}%`;
  feedback.hidden = true;
  feedback.className = "feedback";
  checkButton.hidden = false;
  nextButton.hidden = true;

  if (exercise.options) {
    answerArea.innerHTML = `<div class="answer-options" role="group" aria-label="Choose your answer">${exercise.options.map((option, index) => `
      <button class="answer-option" type="button" aria-pressed="false" data-answer="${escapeAttribute(option)}">
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}
      </button>
    `).join("")}</div>`;
    answerArea.querySelectorAll(".answer-option").forEach((button) => {
      button.addEventListener("click", () => {
        if (hasAnswered) return;
        selectedAnswer = button.dataset.answer;
        answerArea.querySelectorAll(".answer-option").forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
      });
    });
  } else {
    answerArea.innerHTML = `<input class="answer-input" id="answer-input" type="text" autocomplete="off" placeholder="${escapeAttribute(exercise.placeholder)}" aria-label="Your answer">`;
    const input = answerArea.querySelector("input");
    input.addEventListener("input", () => { selectedAnswer = input.value.trim(); });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkAnswer();
    });
  }
}

function checkAnswer() {
  if (hasAnswered) return;
  const exercise = paths[activePath].exercises[questionIndex];
  const normalized = selectedAnswer.trim().toLocaleLowerCase();
  if (!normalized) {
    feedback.hidden = false;
    feedback.className = "feedback feedback-try-again";
    feedback.innerHTML = "<strong>Choose or enter an answer first.</strong>Take your time—your next step is right here.";
    return;
  }
  const acceptedAnswers = exercise.answers || [exercise.answer];
  const correct = acceptedAnswers.some((answer) => answer.toLocaleLowerCase() === normalized);
  hasAnswered = true;
  feedback.hidden = false;
  feedback.className = `feedback ${correct ? "feedback-correct" : "feedback-try-again"}`;
  feedback.innerHTML = `<strong>${correct ? "That’s right!" : "Not quite—here’s why."}</strong>${escapeHtml(exercise.explanation)}`;
  checkButton.hidden = true;
  nextButton.hidden = false;
  if (!correct && exercise.options) {
    answerArea.querySelectorAll(".answer-option").forEach((button) => {
      button.disabled = true;
      if (button.dataset.answer === exercise.answer) button.setAttribute("aria-pressed", "true");
    });
  } else if (exercise.options) {
    answerArea.querySelectorAll(".answer-option").forEach((button) => { button.disabled = true; });
  }
  const input = answerArea.querySelector("input");
  if (input) input.disabled = true;
}

function goToNextQuestion() {
  const path = paths[activePath];
  if (isComplete) {
    questionIndex = 0;
    correctInSet = 0;
    renderQuestion();
    nextButton.textContent = "Next question →";
    return;
  }
  if (questionIndex < path.exercises.length - 1) {
    questionIndex += 1;
    renderQuestion();
    return;
  }
  isComplete = true;
  progress.completed += 1;
  const pathProgress = progress.paths[activePath] || { answered: 0, correct: 0, completed: 0 };
  pathProgress.completed += 1;
  progress.paths[activePath] = pathProgress;
  saveProgress();
  questionCount.textContent = "DONE";
  progressFill.style.width = "100%";
  questionText.textContent = "You’ve completed this practice set!";
  answerArea.innerHTML = "";
  feedback.hidden = false;
  feedback.className = "feedback feedback-correct";
  feedback.innerHTML = `<strong>Well done! ${correctInSet} of ${path.exercises.length} correct.</strong>Your progress has been saved on this device. Review the explanations or start another round when you’re ready.`;
  checkButton.hidden = true;
  nextButton.hidden = false;
  nextButton.textContent = "Practice again →";
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", goToNextQuestion);
renderPathCards();
renderQuestion();
renderDashboard();
renderWord();
renderTopic();
document.querySelector("#save-word").addEventListener("click", () => {
  const word = dailyWords[wordIndex];
  const index = savedWords.findIndex(item => item.word === word.word);
  if (index >= 0) savedWords.splice(index, 1);
  else savedWords.push(word);
  try { localStorage.setItem(WORDS_KEY, JSON.stringify(savedWords)); } catch (error) { console.warn("Could not save phrasebook", error); }
  renderWord();
});
document.querySelector("#next-word").addEventListener("click", () => {
  wordIndex = (wordIndex + 1) % dailyWords.length;
  renderWord();
});
document.querySelector("#show-ideas").addEventListener("click", () => {
  const panel = document.querySelector("#speaking-ideas");
  panel.hidden = !panel.hidden;
  document.querySelector("#show-ideas").textContent = panel.hidden ? "Show speaking ideas" : "Hide speaking ideas";
  document.querySelector("#show-ideas").setAttribute("aria-expanded", String(!panel.hidden));
});
document.querySelector("#new-topic").addEventListener("click", () => {
  topicIndex = (topicIndex + 1) % speakingTopics.length;
  renderTopic();
});


const lessonLibrary = [
  {title:"Present simple for everyday routines",path:"general",level:"A1",skill:"Grammar",description:"Describe habits, daily schedules and facts with clear sentence patterns."},
  {title:"Asking questions politely",path:"general",level:"A2",skill:"Speaking",description:"Use polite question forms to ask for help, directions and information."},
  {title:"Past simple: regular and irregular verbs",path:"general",level:"A2",skill:"Grammar",description:"Talk about completed events and tell short stories about the past."},
  {title:"Building a clear academic paragraph",path:"academic",level:"B1",skill:"Writing",description:"Write a focused topic sentence, develop support and finish with unity."},
  {title:"Hedging language in academic writing",path:"academic",level:"B2",skill:"Writing",description:"Use cautious language to make claims that match the strength of evidence."},
  {title:"Comparing information in a report",path:"academic",level:"B2",skill:"Writing",description:"Compare trends and categories using precise, objective language."},
  {title:"Everyday phrasal verbs",path:"natural",level:"B1",skill:"Vocabulary",description:"Understand and use common phrasal verbs in familiar conversations."},
  {title:"Natural ways to agree and disagree",path:"natural",level:"B1",skill:"Speaking",description:"Respond tactfully and keep a conversation moving with natural expressions."},
  {title:"Idioms in context",path:"natural",level:"C1",skill:"Vocabulary",description:"Interpret figurative expressions and decide when they sound appropriate."}
];
function renderLessonLibrary() {
  const search = document.querySelector("#lesson-search");
  const pathFilter = document.querySelector("#lesson-path-filter");
  const levelFilter = document.querySelector("#lesson-level-filter");
  const grid = document.querySelector("#lesson-grid");
  if (!search || !pathFilter || !levelFilter || !grid) return;
  const query = search.value.trim().toLocaleLowerCase();
  const path = pathFilter.value;
  const level = levelFilter.value;
  const filtered = lessonLibrary.filter(lesson => {
    const searchable = [lesson.title, lesson.description, lesson.skill, lesson.level, lesson.path].join(" ").toLocaleLowerCase();
    return (!query || searchable.includes(query)) && (path === "all" || lesson.path === path) && (level === "all" || lesson.level === level);
  });
  grid.innerHTML = filtered.map(lesson => {
    const pathName = paths[lesson.path].name;
    return `<article class="lesson-card">
      <div class="lesson-card-meta"><span>${escapeHtml(pathName.toUpperCase())}</span><span>${escapeHtml(lesson.level)} · ${escapeHtml(lesson.skill.toUpperCase())}</span></div>
      <h3>${escapeHtml(lesson.title)}</h3>
      <p>${escapeHtml(lesson.description)}</p>
      <div class="lesson-card-footer"><span>${escapeHtml(lesson.level)} level</span><button class="lesson-start" type="button" data-lesson-path="${lesson.path}">Try practice ↗</button></div>
    </article>`;
  }).join("");
  document.querySelector("#lesson-result-count").textContent = `Showing ${filtered.length} of ${lessonLibrary.length} lessons`;
  document.querySelector("#lesson-empty").hidden = filtered.length !== 0;
  grid.querySelectorAll("[data-lesson-path]").forEach(button => {
    button.addEventListener("click", () => selectPath(button.dataset.lessonPath));
  });
}

document.querySelector("#lesson-search").addEventListener("input", renderLessonLibrary);
document.querySelector("#lesson-path-filter").addEventListener("change", renderLessonLibrary);
document.querySelector("#lesson-level-filter").addEventListener("change", renderLessonLibrary);
renderLessonLibrary();
