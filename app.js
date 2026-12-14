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
const ACTIVITY_KEY = "learnverse-activity-v1";
function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function getActivity() {
  try {
    const value = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
let activityDays = getActivity();
function recordLearningActivity() {
  activityDays[localDateKey()] = (Number(activityDays[localDateKey()]) || 0) + 1;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 60);
  const cutoffKey = localDateKey(cutoff);
  activityDays = Object.fromEntries(Object.entries(activityDays).filter(([day]) => day >= cutoffKey));
  try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activityDays)); } catch (error) { console.warn("Could not save learning activity:", error); }
}
function getCurrentStreak() {
  const today = new Date();
  const todayKey = localDateKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const start = activityDays[todayKey] ? today : yesterday;
  if (!activityDays[localDateKey(start)]) return 0;
  let streak = 0;
  const cursor = new Date(start);
  while (activityDays[localDateKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
function renderDashboard() {
  const answered = document.querySelector("#metric-answered");
  if (!answered) return;
  const accuracy = progress.answered ? Math.round((progress.correct / progress.answered) * 100) : 0;
  const streak = getCurrentStreak();
  const lessonCount = completedLessons.length;
  answered.textContent = progress.answered;
  document.querySelector("#metric-accuracy").textContent = accuracy + "%";
  document.querySelector("#metric-lessons").textContent = lessonCount;
  document.querySelector("#metric-completed").textContent = progress.completed;
  document.querySelector("#metric-streak").textContent = streak;
  document.querySelector("#streak-message").textContent = streak === 0 ? "Your next chapter starts with one small session." : streak === 1 ? "A lovely start. Come back tomorrow to keep it growing." : "You’ve shown up " + streak + " days in a row. Keep the rhythm!";
  const week = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    const key = localDateKey(date);
    week.push({ key, label: date.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2), count: Number(activityDays[key]) || 0, today: offset === 0 });
  }
  const maxActivity = Math.max(1, ...week.map(day => day.count));
  document.querySelector("#weekly-chart").innerHTML = week.map(day => `<div class="week-day" aria-label="${day.label}: ${day.count} learning activities"><div class="week-bar-wrap"><span class="week-bar ${day.today ? "is-today" : ""}" style="height:${day.count ? Math.max(12, (day.count / maxActivity) * 100) : 5}%"></span></div><span class="week-day-label">${day.label}</span><span class="week-day-count">${day.count || "·"}</span></div>`).join("");
  const activeDays = week.filter(day => day.count > 0).length;
  document.querySelector("#weekly-total").textContent = activeDays + (activeDays === 1 ? " active day" : " active days");
  const achievements = [
    { icon: "🌱", title: "First steps", detail: "Answer your first question", earned: progress.answered >= 1 },
    { icon: "📚", title: "Lesson explorer", detail: "Complete 1 lesson", earned: lessonCount >= 1 },
    { icon: "🔥", title: "On a roll", detail: "Build a 3-day streak", earned: streak >= 3 },
    { icon: "🎯", title: "Focused learner", detail: "Answer 10 questions", earned: progress.answered >= 10 },
    { icon: "🏆", title: "Path pioneer", detail: "Complete 3 practice sets", earned: progress.completed >= 3 }
  ];
  const earnedCount = achievements.filter(item => item.earned).length;
  document.querySelector("#achievement-count").textContent = earnedCount + " / " + achievements.length;
  document.querySelector("#achievement-list").innerHTML = achievements.map(item => `<div class="achievement-item ${item.earned ? "is-earned" : ""}"><span class="achievement-icon">${item.icon}</span><span class="achievement-copy"><strong>${item.title}</strong><small>${item.detail}</small></span><span class="achievement-status">${item.earned ? "✓" : "·"}</span></div>`).join("");
  const list = document.querySelector("#path-progress-list");
  list.innerHTML = Object.entries(paths).map(([id, path]) => {
    const item = progress.paths[id] || { answered: 0, correct: 0, completed: 0 };
    const pathAccuracy = item.answered ? Math.round((item.correct / item.answered) * 100) : 0;
    return `<div class="path-progress-row"><div class="path-progress-name"><span>${escapeHtml(path.name)}</span><strong>${item.completed} sets</strong></div><div class="path-progress-track"><span style="width:${pathAccuracy}%"></span></div><div class="path-progress-meta"><span>${item.answered} questions answered</span><span>${pathAccuracy}% accuracy</span></div></div>`;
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
  progress.answered += 1;
  if (correct) progress.correct += 1;
  const pathStats = progress.paths[activePath] || { answered: 0, correct: 0, completed: 0 };
  pathStats.answered += 1;
  if (correct) pathStats.correct += 1;
  progress.paths[activePath] = pathStats;
  recordLearningActivity();
  saveProgress();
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
const lessonDetails = [{"title":"Present simple for everyday routines","objective":"Describe habits, routines and facts using the present simple.","explanation":"Use the base form of most verbs with I, you, we and they. Add -s or -es with he, she and it. For negatives, use do not / does not + base verb. For questions, use Do / Does + subject + base verb.","examples":["I study English every evening.","She works at a university.","Do they take the bus?","He doesn't drink coffee."],"question":"Choose the correct sentence.","options":["She study every day.","She studies every day.","She studying every day."],"answer":1,"feedback":"With he, she or it, add -s or -es to the verb in the present simple."},{"title":"Asking questions politely","objective":"Make polite requests and questions in everyday situations.","explanation":"Could you…? and Would you mind…? make requests sound more considerate. Use Could you + base verb. Use Would you mind + verb-ing.","examples":["Could you help me with this form?","Would you mind opening the window?","Could you tell me where the station is?"],"question":"Which request is the most polite?","options":["Give me your pen.","Could you lend me your pen, please?","You lend pen?"],"answer":1,"feedback":"Could you…? softens a request and please adds a friendly, polite tone."},{"title":"Past simple: regular and irregular verbs","objective":"Talk about completed events in the past.","explanation":"Use the past simple for finished actions at a past time. Regular verbs usually take -ed. Irregular verbs change form, such as go → went and see → saw. In negatives and questions, use did + base verb.","examples":["We visited our grandparents yesterday.","I went to the library last night.","Did you finish the assignment?","She didn't see the message."],"question":"Complete the sentence: Yesterday, I ___ to class.","options":["go","went","gone"],"answer":1,"feedback":"Went is the past simple form of go. After did or didn't, use the base form go."},{"title":"Building a clear academic paragraph","objective":"Organise one main idea with explanation and supporting evidence.","explanation":"A focused academic paragraph usually begins with a topic sentence. Follow it with explanation and evidence, then connect the details back to the main idea. Keep one central point per paragraph.","examples":["Topic sentence: Regular reading can support vocabulary development.","Explanation: It exposes learners to words in meaningful contexts.","Evidence: Learners meet words repeatedly across different texts.","Link: This repeated exposure can strengthen word knowledge."],"question":"Which sentence is the strongest topic sentence?","options":["There are many books in the world.","Regular feedback can improve students' writing development.","I like writing and my teacher is nice."],"answer":1,"feedback":"A strong topic sentence introduces one clear, focused idea that the rest of the paragraph can develop."},{"title":"Hedging language in academic writing","objective":"Express claims cautiously when evidence is limited or uncertain.","explanation":"Hedging avoids making claims stronger than the evidence allows. Common forms include may, might, appears to, suggests and is likely to. Choose a level of caution that matches your evidence.","examples":["The findings suggest that sleep may influence memory.","This approach appears to improve participation.","The results might be explained by several factors."],"question":"Which sentence uses appropriate academic hedging?","options":["This proves that every student learns in the same way.","The results suggest that the strategy may be useful.","This is definitely true for all people."],"answer":1,"feedback":"Suggest and may signal a measured interpretation rather than an absolute claim."},{"title":"Comparing information in a report","objective":"Describe similarities and differences accurately in a short report.","explanation":"Use comparative forms to compare two items: higher than, lower than, more common than. Use whereas or while to contrast information. Support comparisons with the figures or details provided.","examples":["Online enrolment was higher than campus enrolment.","Group A increased, whereas Group B remained stable.","Both groups showed a similar pattern."],"question":"Choose the best connector: Sales rose in May, ___ production remained stable.","options":["whereas","because","therefore"],"answer":0,"feedback":"Whereas introduces a contrast between two pieces of information."},{"title":"Everyday phrasal verbs","objective":"Understand common verb + particle combinations in context.","explanation":"A phrasal verb combines a verb with an adverb or preposition. Its meaning may differ from the main verb alone. Learn it in a sentence and notice whether the object can go between the verb and particle.","examples":["I need to find out what time the shop closes.","Please turn off the lights.","We ran into an old friend yesterday."],"question":"What does “find out” mean?","options":["Discover or learn information","Lose something","Leave a place"],"answer":0,"feedback":"Find out means to discover information or learn a fact."},{"title":"Natural ways to agree and disagree","objective":"Respond to opinions politely and keep a conversation moving.","explanation":"To agree, try I see what you mean or That's a good point. To disagree softly, use I’m not sure I agree or I see it a little differently. Add a reason to make your response constructive.","examples":["I completely agree with that idea.","That's a good point, especially because…","I see it a little differently. I think…"],"question":"Which response disagrees politely?","options":["That's nonsense.","I see your point, but I have a different view.","You're completely wrong."],"answer":1,"feedback":"I see your point acknowledges the other person's idea before presenting a different view."},{"title":"Idioms in context","objective":"Interpret figurative expressions and recognise suitable contexts.","explanation":"Idioms have meanings that are not always predictable from their individual words. Context helps you interpret them. Some idioms are informal, so consider the audience and situation before using them.","examples":["“Once in a blue moon” means very rarely.","“On the same page” means sharing the same understanding.","“A piece of cake” means very easy."],"question":"If someone says the task was “a piece of cake”, what do they mean?","options":["It was delicious.","It was very easy.","It took a long time."],"answer":1,"feedback":"A piece of cake is an informal idiom meaning something is very easy."}];
const LESSONS_COMPLETED_KEY = "learnverse-completed-lessons-v1";
function getCompletedLessons() { try { const saved = JSON.parse(localStorage.getItem(LESSONS_COMPLETED_KEY) || "[]"); return Array.isArray(saved) ? saved : []; } catch { return []; } }
let completedLessons = getCompletedLessons();
function openLesson(title) {
  const lesson = lessonDetails.find(item => item.title === title);
  if (!lesson) return;
  const view = document.querySelector("#lesson-view");
  const content = document.querySelector("#lesson-detail-content");
  content.innerHTML = `<div class="lesson-card-meta"><span>LESSON · ${escapeHtml(paths[lessonLibrary.find(item => item.title === title).path].name.toUpperCase())}</span><span>STEP-BY-STEP LEARNING</span></div>
    <h2 id="lesson-view-title">${escapeHtml(lesson.title)}</h2>
    <p class="lesson-objective"><strong>Learning objective:</strong> ${escapeHtml(lesson.objective)}</p>
    <h3>Understand the idea</h3><p class="lesson-explanation">${escapeHtml(lesson.explanation)}</p>
    <h3>Examples in context</h3><ul class="lesson-example-list">${lesson.examples.map(example => `<li>${escapeHtml(example)}</li>`).join("")}</ul>
    <div class="lesson-check"><h3>Check your understanding</h3><p>${escapeHtml(lesson.question)}</p><div class="lesson-answers" role="group" aria-label="Lesson answer options">${lesson.options.map((option,index)=>`<button class="lesson-answer" type="button" data-lesson-answer="${index}" aria-pressed="false">${String.fromCharCode(65+index)}. ${escapeHtml(option)}</button>`).join("")}</div><div class="lesson-feedback" id="lesson-feedback" role="status" aria-live="polite" hidden></div><button class="lesson-complete" id="lesson-complete" type="button" disabled>Complete lesson</button></div>`;
  view.hidden = false;
  view.scrollIntoView({behavior:"smooth",block:"start"});
  content.querySelectorAll("[data-lesson-answer]").forEach(button=>button.addEventListener("click",()=>{
    const feedback=document.querySelector("#lesson-feedback");
    const correct=Number(button.dataset.lessonAnswer)===lesson.answer;
    content.querySelectorAll("[data-lesson-answer]").forEach(option=>{option.disabled=true;if(Number(option.dataset.lessonAnswer)===lesson.answer)option.setAttribute("aria-pressed","true");});
    feedback.hidden=false;
    feedback.textContent=correct ? "Correct! "+lesson.feedback : "Not quite. "+lesson.feedback;
    document.querySelector("#lesson-complete").disabled=!correct;
  }));
  document.querySelector("#lesson-complete").addEventListener("click",()=>{
    if(!completedLessons.includes(title)) completedLessons.push(title);
    recordLearningActivity();
    renderDashboard();
    try { localStorage.setItem(LESSONS_COMPLETED_KEY,JSON.stringify(completedLessons)); } catch(error) { console.warn("Could not save lesson completion",error); }
    document.querySelector("#lesson-complete").textContent="✓ Lesson completed";
    document.querySelector("#lesson-complete").disabled=true;
    renderLessonLibrary();
  });
}
function closeLesson() { document.querySelector("#lesson-view").hidden=true; }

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
      <div class="lesson-card-footer"><span>${escapeHtml(lesson.level)} level</span><button class="lesson-start" type="button" data-lesson-title="${escapeAttribute(lesson.title)}">${completedLessons.includes(lesson.title) ? "Review lesson ↗" : "Open lesson ↗"}</button></div>
    </article>`;
  }).join("");
  document.querySelector("#lesson-result-count").textContent = `Showing ${filtered.length} of ${lessonLibrary.length} lessons`;
  document.querySelector("#lesson-empty").hidden = filtered.length !== 0;
  grid.querySelectorAll("[data-lesson-title]").forEach(button => {
    button.addEventListener("click", () => openLesson(button.dataset.lessonTitle));
  });
}

document.querySelector("#lesson-search").addEventListener("input", renderLessonLibrary);
document.querySelector("#lesson-path-filter").addEventListener("change", renderLessonLibrary);
document.querySelector("#lesson-level-filter").addEventListener("change", renderLessonLibrary);
renderLessonLibrary();

document.querySelector("#lesson-close").addEventListener("click", closeLesson);
document.addEventListener("keydown", event => { if(event.key==="Escape") closeLesson(); });
