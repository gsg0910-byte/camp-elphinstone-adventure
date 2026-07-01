
const lessons = [
  {
    "day": 1,
    "title": "Ferry & Arrival",
    "location": "Horseshoe Bay Ferry to Langdale, then YMCA Camp Elphinstone",
    "badge": "Friend Maker",
    "character": "Emily",
    "icon": "⛴️",
    "campyMission": "Meet your first camp leader. Listen, say your name, and start the adventure with a brave hello!",
    "story": "Welcome to Camp Elphinstone! We took the ferry to Langdale. Now we are here by Howe Sound. What's your name?",
    "vocabulary": [
      "ferry",
      "cabin",
      "counselor",
      "backpack",
      "welcome"
    ],
    "eddiePhrases": [
      "Hi, my name is Eddie.",
      "I'm from Taiwan.",
      "I'm nine years old.",
      "Nice to meet you.",
      "I'm excited for camp."
    ],
    "waynePhrases": [
      "Hi!",
      "I'm Wayne.",
      "Taiwan.",
      "I'm six.",
      "I'm excited."
    ],
    "quiz": {
      "question": "What do you say when someone asks 'What's your name?'",
      "options": [
        "My name is Eddie.",
        "I want water.",
        "Paddle left."
      ],
      "correct": "My name is Eddie."
    },
    "miniGame": {
      "type": "sequence",
      "prompt": "Tap the ferry, backpack, and cabin in the correct order.",
      "sequence": [
        "ferry",
        "backpack",
        "cabin"
      ],
      "choices": [
        "ferry",
        "cabin",
        "backpack",
        "counselor"
      ]
    },
    "speakChallenge": {
      "Eddie": "Hi, my name is Eddie. I'm from Taiwan.",
      "Wayne": "Hi! I'm Wayne."
    },
    "brotherMission": "Eddie asks 'What's your name?' Wayne answers 'I'm Wayne.' Then switch roles.",
    "familyChallenge": "Parent acts as Emily. Kids practice greeting and saying their names."
  },
  {
    "day": 2,
    "title": "Cabin & Camp Life",
    "location": "Cabin, dining hall, morning meeting area",
    "badge": "Camp Explorer",
    "character": "Campy",
    "icon": "🏕️",
    "campyMission": "Find the important camp places. Practice asking for help and lining up like a ready camper.",
    "story": "Good morning, campers! Today we learn camp rules, find the cabin, and go to the dining hall.",
    "vocabulary": [
      "cabin",
      "dining hall",
      "counselor",
      "schedule",
      "line up"
    ],
    "eddiePhrases": [
      "Where is my cabin?",
      "Who is my counselor?",
      "What time is lunch?",
      "I need my backpack.",
      "I can line up."
    ],
    "waynePhrases": [
      "My cabin?",
      "Lunch?",
      "My bag?",
      "Line up.",
      "Help, please."
    ],
    "quiz": {
      "question": "Where do campers eat lunch?",
      "options": [
        "Dining hall",
        "Archery range",
        "Ferry"
      ],
      "correct": "Dining hall"
    },
    "miniGame": {
      "type": "find",
      "prompt": "Match camp places: cabin, dining hall, bathroom, meeting area.",
      "targets": [
        "cabin",
        "dining hall",
        "bathroom",
        "meeting area"
      ],
      "choices": [
        "cabin",
        "forest",
        "dining hall",
        "bathroom",
        "canoe",
        "meeting area"
      ]
    },
    "speakChallenge": {
      "Eddie": "Where is my cabin?",
      "Wayne": "My cabin?"
    },
    "brotherMission": "One child says 'Line up!' and the other follows. Switch roles.",
    "familyChallenge": "Parent says 'Come here,' 'Wait,' and 'Line up.' Kids respond with actions."
  },
  {
    "day": 3,
    "title": "Canoe Dock",
    "location": "Howe Sound canoe dock",
    "badge": "Canoe Explorer",
    "character": "Mike",
    "icon": "🛶",
    "campyMission": "Put on your life jacket, grab a paddle, and guide the canoe across Howe Sound.",
    "story": "Today we go canoeing and kayaking on Howe Sound. Put on your life jacket and hold your paddle.",
    "vocabulary": [
      "canoe",
      "kayak",
      "paddle",
      "life jacket",
      "dock"
    ],
    "eddiePhrases": [
      "I have my life jacket.",
      "Can I try kayaking?",
      "Paddle left.",
      "Paddle right.",
      "This is fun!"
    ],
    "waynePhrases": [
      "Paddle!",
      "Left!",
      "Right!",
      "Life jacket.",
      "Fun!"
    ],
    "quiz": {
      "question": "What do you wear before canoeing?",
      "options": [
        "Life jacket",
        "Backpack",
        "Marshmallow"
      ],
      "correct": "Life jacket"
    },
    "miniGame": {
      "type": "canoe",
      "prompt": "Use LEFT and RIGHT to paddle across Howe Sound."
    },
    "speakChallenge": {
      "Eddie": "I have my life jacket. Can I try kayaking?",
      "Wayne": "Life jacket. Paddle!"
    },
    "brotherMission": "Eddie says 'Paddle left!' Wayne moves left. Eddie says 'Paddle right!' Wayne moves right. Switch roles.",
    "familyChallenge": "Parent becomes Mike and gives paddle directions."
  },
  {
    "day": 4,
    "title": "Beach & Forest Trail",
    "location": "Beach, rocky shoreline, forest trail",
    "badge": "Nature Detective",
    "character": "Sophie",
    "icon": "🏖️",
    "campyMission": "Search the shoreline like a nature detective. Say what you found before you tap it.",
    "story": "Let's go beach combing! Look at the shells, rocks, crabs, and driftwood. Then we walk on the forest trail.",
    "vocabulary": [
      "shell",
      "crab",
      "rock",
      "driftwood",
      "trail"
    ],
    "eddiePhrases": [
      "I found a shell.",
      "What did you find?",
      "This is beautiful.",
      "Can I keep it?",
      "Stay on the trail."
    ],
    "waynePhrases": [
      "Look!",
      "Shell!",
      "Crab!",
      "I found it.",
      "Wow!"
    ],
    "quiz": {
      "question": "What can you find on the beach?",
      "options": [
        "A shell",
        "A bow",
        "A dining hall"
      ],
      "correct": "A shell"
    },
    "miniGame": {
      "type": "find",
      "prompt": "Find shell, crab, and driftwood.",
      "targets": [
        "shell",
        "crab",
        "driftwood"
      ],
      "choices": [
        "shell",
        "crab",
        "rock",
        "driftwood",
        "backpack"
      ]
    },
    "speakChallenge": {
      "Eddie": "I found a shell. What did you find?",
      "Wayne": "Shell! I found it."
    },
    "brotherMission": "Hide three small items at home. One child says 'I found a ___.'",
    "familyChallenge": "Family plays 'I found a shell / rock / crab' using objects or drawings."
  },
  {
    "day": 5,
    "title": "SUP & Sailing",
    "location": "Paddle board area and sailing area",
    "badge": "Ocean Adventurer",
    "character": "Mike",
    "icon": "⛵",
    "campyMission": "Stand tall, keep your balance, and use ocean words before the big splash.",
    "story": "Today we try stand up paddle boarding and sailing. Stand up, keep your balance, and feel the wind.",
    "vocabulary": [
      "paddle board",
      "sailboat",
      "balance",
      "wind",
      "ocean"
    ],
    "eddiePhrases": [
      "I can keep my balance.",
      "The wind is strong.",
      "Can I try sailing?",
      "I'm ready.",
      "I fell in the water!"
    ],
    "waynePhrases": [
      "Stand up.",
      "Balance.",
      "Wind.",
      "I'm ready.",
      "Splash!"
    ],
    "quiz": {
      "question": "What do you need for stand up paddle boarding?",
      "options": [
        "Balance",
        "Marshmallow",
        "Arrow"
      ],
      "correct": "Balance"
    },
    "miniGame": {
      "type": "balance",
      "prompt": "Click Balance to keep the meter centered."
    },
    "speakChallenge": {
      "Eddie": "I can keep my balance. I'm ready.",
      "Wayne": "Balance! I'm ready."
    },
    "brotherMission": "One child says 'Stand up!' and 'Balance!' The other acts it out.",
    "familyChallenge": "Pretend the floor is a paddle board. Practice 'Stand up,' 'Balance,' and 'Splash!'"
  },
  {
    "day": 6,
    "title": "Archery Range",
    "location": "Archery range and camp games area",
    "badge": "Archery Rookie",
    "character": "Mike",
    "icon": "🎯",
    "campyMission": "Become the coach. Say ready, aim, shoot, then try for the target.",
    "story": "Welcome to archery! Take a bow and arrow. Ready, aim, shoot!",
    "vocabulary": [
      "bow",
      "arrow",
      "target",
      "aim",
      "shoot"
    ],
    "eddiePhrases": [
      "Can I try archery?",
      "I need a bow and arrow.",
      "Ready, aim, shoot!",
      "I hit the target.",
      "Good game!"
    ],
    "waynePhrases": [
      "Ready.",
      "Aim.",
      "Shoot.",
      "Target.",
      "Wow!"
    ],
    "quiz": {
      "question": "What do you shoot in archery?",
      "options": [
        "Arrow",
        "Paddle",
        "Shell"
      ],
      "correct": "Arrow"
    },
    "miniGame": {
      "type": "archery",
      "prompt": "Shoot three arrows and add your score."
    },
    "speakChallenge": {
      "Eddie": "Ready, aim, shoot! I hit the target.",
      "Wayne": "Ready. Aim. Shoot."
    },
    "brotherMission": "One child is coach and says 'Ready, aim, shoot!' The other acts.",
    "familyChallenge": "Use hands to pretend bow and arrow. Practice the archery words."
  },
  {
    "day": 7,
    "title": "Campfire Circle",
    "location": "Shoreline campfire circle",
    "badge": "Camp Ready",
    "character": "Emily",
    "icon": "🔥",
    "campyMission": "Share your favorite camp memory, build a s'more, and unlock the Camp Ready certificate.",
    "story": "Tonight is campfire night. We sing songs, make s'mores, and talk about our favorite activities.",
    "vocabulary": [
      "campfire",
      "marshmallow",
      "s'mores",
      "song",
      "goodbye"
    ],
    "eddiePhrases": [
      "I like the campfire.",
      "Can I have a marshmallow?",
      "My favorite activity was kayaking.",
      "Today was fun.",
      "See you tomorrow!"
    ],
    "waynePhrases": [
      "Fire!",
      "Marshmallow, please.",
      "Yummy!",
      "I like it.",
      "Bye!"
    ],
    "quiz": {
      "question": "What do campers make at campfire night?",
      "options": [
        "S'mores",
        "A kayak",
        "A backpack"
      ],
      "correct": "S'mores"
    },
    "miniGame": {
      "type": "sequence",
      "prompt": "Build a s'more by clicking cracker, chocolate, marshmallow, cracker.",
      "sequence": [
        "cracker",
        "chocolate",
        "marshmallow",
        "cracker"
      ],
      "choices": [
        "cracker",
        "chocolate",
        "marshmallow",
        "song"
      ]
    },
    "speakChallenge": {
      "Eddie": "My favorite activity was kayaking. Today was fun.",
      "Wayne": "I like it. Yummy!"
    },
    "brotherMission": "Each child says one favorite activity: 'I liked canoeing,' 'I liked archery,' or 'I liked campfire.'",
    "familyChallenge": "Family sits together and each person says 'I liked ___.'"
  }
];
const translations = {
  "ferry": "渡輪",
  "cabin": "小木屋 / 營舍",
  "counselor": "營隊輔導員",
  "backpack": "背包",
  "welcome": "歡迎",
  "dining hall": "餐廳 / 飯堂",
  "schedule": "行程表",
  "line up": "排隊",
  "bathroom": "洗手間",
  "meeting area": "集合區",
  "forest": "森林",
  "canoe": "獨木舟",
  "kayak": "皮划艇",
  "paddle": "槳",
  "life jacket": "救生衣",
  "dock": "碼頭",
  "shell": "貝殼",
  "crab": "螃蟹",
  "rock": "石頭",
  "driftwood": "漂流木",
  "trail": "步道",
  "paddle board": "立式划槳板",
  "sailboat": "帆船",
  "balance": "平衡",
  "wind": "風",
  "ocean": "海洋",
  "bow": "弓",
  "arrow": "箭",
  "target": "靶心",
  "aim": "瞄準",
  "shoot": "射擊",
  "campfire": "營火",
  "marshmallow": "棉花糖",
  "s'mores": "夾心棉花糖餅",
  "song": "歌曲",
  "goodbye": "再見",
  "cracker": "餅乾",
  "chocolate": "巧克力",
  "LEFT": "左邊",
  "RIGHT": "右邊"
};
const icons = {
  "ferry": "⛴️",
  "cabin": "🏕️",
  "counselor": "👩‍🏫",
  "backpack": "🎒",
  "welcome": "👋",
  "dining hall": "🍽️",
  "schedule": "🗓️",
  "line up": "🚶",
  "bathroom": "🚻",
  "meeting area": "📣",
  "forest": "🌲",
  "canoe": "🛶",
  "kayak": "🚣",
  "paddle": "🛶",
  "life jacket": "🦺",
  "dock": "🪵",
  "shell": "🐚",
  "crab": "🦀",
  "rock": "🪨",
  "driftwood": "🪵",
  "trail": "🥾",
  "paddle board": "🏄",
  "sailboat": "⛵",
  "balance": "⚖️",
  "wind": "💨",
  "ocean": "🌊",
  "bow": "🏹",
  "arrow": "➶",
  "target": "🎯",
  "aim": "👀",
  "shoot": "✨",
  "campfire": "🔥",
  "marshmallow": "☁️",
  "s'mores": "🍫",
  "song": "🎵",
  "goodbye": "👋",
  "cracker": "🟫",
  "chocolate": "🍫",
  "LEFT": "⬅️",
  "RIGHT": "➡️"
};
const state = { selectedChild: localStorage.getItem("selectedChild") || "Eddie", currentLesson: null };
const screens = { home: homeScreen, map: mapScreen, lesson: lessonScreen, badge: badgeScreen, certificate: certificateScreen };
let preferredEnglishVoice = null;

function refreshPreferredVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en"));
  const preferredNames = ["aria", "jenny", "guy", "samantha", "google us english", "google uk english", "microsoft", "natural"];
  preferredEnglishVoice = voices.find((voice) => preferredNames.some((name) => voice.name.toLowerCase().includes(name))) || voices[0] || null;
}

if ("speechSynthesis" in window) {
  refreshPreferredVoice();
  speechSynthesis.onvoiceschanged = refreshPreferredVoice;
}

function getSpeechStyle(text, options = {}) {
  const role = options.role || (state.currentLesson ? state.currentLesson.character : "");
  const isShortPractice = text.length < 26;
  const childStyle = state.selectedChild === "Wayne" ? { rate: isShortPractice ? 0.74 : 0.78, pitch: 1.08 } : { rate: isShortPractice ? 0.82 : 0.88, pitch: 1 };
  if (role === "Emily") return { rate: childStyle.rate, pitch: Math.min(childStyle.pitch + 0.06, 1.18) };
  if (role === "Mike") return { rate: Math.max(childStyle.rate - 0.03, 0.72), pitch: Math.max(childStyle.pitch - 0.08, 0.88) };
  if (role === "Campy") return { rate: Math.max(childStyle.rate - 0.02, 0.72), pitch: Math.min(childStyle.pitch + 0.1, 1.2) };
  return childStyle;
}

function splitSpeechText(text) {
  return text.replace(/([.!?])\s+/g, "$1|").split("|").map((part) => part.trim()).filter(Boolean);
}

function speak(text, options = {}) {
  if (!("speechSynthesis" in window)) { alert("Speech is not available in this browser."); return; }
  refreshPreferredVoice();
  speechSynthesis.cancel();
  const parts = options.noPause ? [text] : splitSpeechText(text);
  const style = getSpeechStyle(text, options);
  let index = 0;
  function speakNextPart() {
    if (index >= parts.length) return;
    const utterance = new SpeechSynthesisUtterance(parts[index]);
    utterance.lang = "en-US";
    utterance.rate = style.rate;
    utterance.pitch = style.pitch;
    if (preferredEnglishVoice) utterance.voice = preferredEnglishVoice;
    utterance.onend = () => { index += 1; if (index < parts.length) setTimeout(speakNextPart, options.pauseMs || 420); };
    speechSynthesis.speak(utterance);
  }
  speakNextPart();
}

function getCompletedDays(child = state.selectedChild) {
  try { return JSON.parse(localStorage.getItem("completedDays_" + child)) || []; } catch { return []; }
}

function setCompletedDays(days, child = state.selectedChild) {
  localStorage.setItem("completedDays_" + child, JSON.stringify([...new Set(days)].sort((a, b) => a - b)));
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
}

function showSparkle(message) {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.textContent = message;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1200);
}

function popElement(element) {
  if (!element) return;
  element.classList.remove("pop");
  void element.offsetWidth;
  element.classList.add("pop");
}

function setCampyMood(message) {
  if (!window.campyMoodText) return;
  campyMoodText.textContent = message;
  popElement(campyMoodText);
}

function setSelectedChild(child) {
  state.selectedChild = child;
  localStorage.setItem("selectedChild", child);
  updateChildButtons();
  renderHomeProgress();
  if (screens.map.classList.contains("active")) renderMap();
  if (screens.lesson.classList.contains("active") && state.currentLesson) renderLesson(state.currentLesson.day);
}

function updateChildButtons() {
  document.querySelectorAll(".child-button").forEach((button) => button.classList.toggle("active", button.dataset.child === state.selectedChild));
}

function renderHomeProgress() {
  const done = getCompletedDays();
  selectedChildLabel.textContent = state.selectedChild + "'s camp trail";
  progressFill.style.width = Math.round(done.length / lessons.length * 100) + "%";
  progressText.textContent = done.length + " of " + lessons.length + " days complete";
}

function renderMap() {
  const done = getCompletedDays();
  mapCamperName.textContent = state.selectedChild + "'s adventure";
  certificateButton.style.display = done.includes(7) ? "inline-flex" : "none";
  mapCards.innerHTML = "";
  lessons.forEach((lesson) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "day-card " + (done.includes(lesson.day) ? "completed" : "");
    card.innerHTML = (done.includes(lesson.day) ? '<span class="check">✓</span>' : "") + '<span class="day-icon">' + lesson.icon + '</span><strong>Day ' + lesson.day + ': ' + lesson.title + '</strong><span>' + lesson.location + '</span>';
    card.onclick = () => renderLesson(lesson.day);
    mapCards.appendChild(card);
  });
}

function renderLesson(day) {
  const lesson = lessons.find((item) => item.day === day);
  state.currentLesson = lesson;
  const phrases = state.selectedChild === "Eddie" ? lesson.eddiePhrases : lesson.waynePhrases;
  lessonDay.textContent = "Day " + lesson.day;
  lessonTitle.textContent = lesson.title;
  lessonLocation.textContent = lesson.location;
  lessonBadge.textContent = "Badge: " + lesson.badge;
  lessonCharacter.textContent = lesson.character;
  campyMissionText.textContent = lesson.campyMission;
  campyMoodText.textContent = "Try a word, then flip it for Chinese if you need help.";
  storyText.textContent = '"' + lesson.story + '"';
  modeLabel.textContent = state.selectedChild === "Eddie" ? "Explorer Mode" : "Junior Camper Mode";
  storyListenButton.onclick = () => speak(lesson.story, { role: lesson.character, pauseMs: 520 });
  renderVocabulary(lesson.vocabulary);
  renderPhrases(phrases);
  renderQuiz(lesson);
  renderMiniGame(lesson);
  renderChallenges(lesson);
  showScreen("lesson");
}

function listenButton(text) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "listen-button inline-listen";
  button.textContent = "Listen";
  button.onclick = () => speak(text);
  return button;
}

function renderVocabulary(words) {
  vocabularyList.innerHTML = "";
  words.forEach((word) => {
    const card = document.createElement("div");
    card.className = "word-card";
    card.innerHTML = '<span class="word-icon">' + (icons[word] || "⭐") + '</span><span class="word-main">' + word + '</span><span class="word-meaning">' + (translations[word] || "中文提示") + '</span><div class="word-actions"><button class="tiny-button" type="button">Listen</button><button class="tiny-button" type="button">中文</button></div>';
    const buttons = card.querySelectorAll("button");
    buttons[0].onclick = () => { speak(word, { noPause: true }); setCampyMood("Good listening! Now say: " + word); popElement(card); };
    buttons[1].onclick = () => { card.classList.toggle("show-translation"); setCampyMood(card.classList.contains("show-translation") ? word + " means " + (translations[word] || "中文提示") : "English first. You can peek again anytime."); popElement(card); };
    vocabularyList.appendChild(card);
  });
}

function renderPhrases(phrases) {
  phraseList.innerHTML = "";
  phrases.forEach((phrase) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "phrase-card";
    button.innerHTML = '<span>' + phrase + '</span><span>Listen</span>';
    button.onclick = () => { speak(phrase); setCampyMood("Repeat after the voice. Nice and brave!"); popElement(button); };
    phraseList.appendChild(button);
  });
}

function renderQuiz(lesson) {
  quizQuestion.textContent = lesson.quiz.question;
  quizResult.textContent = "";
  quizOptions.innerHTML = "";
  lesson.quiz.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = option;
    button.onclick = () => {
      document.querySelectorAll(".option-button").forEach((item) => item.classList.remove("correct", "wrong"));
      speak(option);
      if (option === lesson.quiz.correct) {
        button.classList.add("correct");
        quizResult.textContent = "Correct! Great camp English!";
        setCampyMood("Yes! " + state.selectedChild + " got it!");
        showSparkle("Correct!");
        setTimeout(() => speak("Correct! Great camp English!"), 500);
      } else {
        button.classList.add("wrong");
        quizResult.textContent = "Try again. You can do it!";
        setCampyMood("Almost. Listen once more and try again.");
        setTimeout(() => speak("Try again. You can do it!"), 500);
      }
      popElement(button);
    };
    quizOptions.appendChild(button);
  });
}

function renderChallenges(lesson) {
  const challenge = lesson.speakChallenge[state.selectedChild];
  speakChallengeText.textContent = challenge;
  speakChallengeButton.onclick = () => { speak(challenge, { pauseMs: 480 }); setCampyMood("Now say it with camp confidence!"); };
  brotherMissionText.innerHTML = "";
  brotherMissionText.append(lesson.brotherMission, " ");
  brotherMissionText.appendChild(listenButton(lesson.brotherMission));
  familyChallengeText.innerHTML = "";
  familyChallengeText.append(lesson.familyChallenge, " ");
  familyChallengeText.appendChild(listenButton(lesson.familyChallenge));
}

function renderMiniGame(lesson) {
  miniGamePrompt.textContent = lesson.miniGame.prompt;
  miniGameResult.textContent = "";
  miniGameArea.innerHTML = "";
  if (lesson.miniGame.type === "sequence") sequenceGame(lesson);
  if (lesson.miniGame.type === "find") findGame(lesson);
  if (lesson.miniGame.type === "canoe") canoeGame();
  if (lesson.miniGame.type === "balance") balanceGame();
  if (lesson.miniGame.type === "archery") archeryGame();
}

function gameButton(label, fn) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "game-button";
  button.textContent = (icons[label] || label) + " " + label;
  button.onclick = fn;
  return button;
}

function sequenceGame(lesson) {
  let step = 0;
  lesson.miniGame.choices.forEach((choice) => miniGameArea.appendChild(gameButton(choice, (event) => {
    const button = event.currentTarget;
    if (choice === lesson.miniGame.sequence[step]) {
      button.classList.add("good");
      speak(choice);
      step += 1;
      setCampyMood("Good step! Next one...");
      if (step === lesson.miniGame.sequence.length) {
        const message = lesson.day === 7 ? "Yummy!" : "Great! You arrived at camp!";
        miniGameResult.textContent = message;
        setCampyMood("Mission complete!");
        showSparkle(message);
        speak(message);
      }
    } else {
      button.classList.add("bad");
      miniGameResult.textContent = "Oops! Try the next camp step.";
      setCampyMood("Check the order and try again.");
      speak("Try again.");
      setTimeout(() => button.classList.remove("bad"), 500);
    }
    popElement(button);
  })));
}

function findGame(lesson) {
  const found = new Set();
  lesson.miniGame.choices.forEach((choice) => miniGameArea.appendChild(gameButton(choice, (event) => {
    const button = event.currentTarget;
    if (lesson.miniGame.targets.includes(choice)) {
      found.add(choice);
      button.classList.add("good");
      setCampyMood("Nature detective found: " + choice + "!");
      speak("I found " + choice + ".");
      if (found.size === lesson.miniGame.targets.length) {
        miniGameResult.textContent = "You found them all!";
        setCampyMood("You found them all!");
        showSparkle("All found!");
        speak("You found them all!");
      }
    } else {
      button.classList.add("bad");
      miniGameResult.textContent = "That is not on the mission list.";
      setCampyMood("That one is extra. Find the mission items.");
      speak("Try again.");
      setTimeout(() => button.classList.remove("bad"), 500);
    }
    popElement(button);
  })));
}

function canoeGame() {
  let clicks = 0;
  const track = document.createElement("div");
  track.className = "boat-track";
  track.innerHTML = '<span id="boat" class="boat">🛶</span>';
  miniGameArea.appendChild(track);
  ["LEFT", "RIGHT"].forEach((direction) => miniGameArea.appendChild(gameButton(direction, () => {
    clicks += 1;
    boat.style.transform = "translateX(" + Math.min(clicks * 12, 72) + "%) rotate(" + (direction === "LEFT" ? -5 : 5) + "deg)";
    speak("Paddle " + direction.toLowerCase() + ".");
    miniGameResult.textContent = Math.max(6 - clicks, 0) + " paddles to go";
    setCampyMood("Paddle " + direction.toLowerCase() + "!");
    if (clicks >= 6) { miniGameResult.textContent = "You crossed Howe Sound safely!"; setCampyMood("Safe crossing! Canoe team wins!"); showSparkle("Safe crossing!"); speak("You crossed Howe Sound safely!"); }
  })));
}

function balanceGame() {
  let balance = 50, moves = 0;
  const meter = document.createElement("div");
  meter.className = "meter-shell";
  meter.innerHTML = '<span id="meterPointer" class="meter-pointer"></span>';
  miniGameArea.appendChild(meter);
  miniGameArea.appendChild(gameButton("balance", () => {
    moves += 1;
    balance += Math.random() > .5 ? 13 : -13;
    balance = Math.max(5, Math.min(95, balance));
    meterPointer.style.left = balance + "%";
    if (balance < 25 || balance > 75) { miniGameResult.textContent = "Splash! Try again!"; setCampyMood("Splash! Stand up and try again."); speak("Splash! Try again!"); balance = 50; moves = 0; setTimeout(() => meterPointer.style.left = "50%", 500); }
    else if (moves >= 5) { miniGameResult.textContent = "Great balance!"; setCampyMood("Ocean Adventurer balance unlocked!"); showSparkle("Great balance!"); speak("Great balance!"); }
    else { miniGameResult.textContent = "Keep your balance!"; setCampyMood("Steady... steady..."); speak("Balance."); }
  }));
}

function archeryGame() {
  let shots = 0, total = 0;
  const target = document.createElement("div");
  target.className = "target";
  target.textContent = "Target";
  miniGameArea.appendChild(target);
  miniGameArea.appendChild(gameButton("shoot", () => {
    if (shots >= 3) return;
    const scores = [5, 10, 25], score = scores[Math.floor(Math.random() * scores.length)];
    shots += 1;
    total += score;
    const label = score === 25 ? "Bull's eye" : score + " points";
    miniGameResult.textContent = "Shot " + shots + ": " + label + ". Total: " + total;
    setCampyMood(label + "! Say: Ready, aim, shoot!");
    speak(label);
    if (shots === 3) { miniGameResult.textContent = "Three shots! Total score: " + total; setCampyMood("Good game! Score " + total + "!"); showSparkle("Score " + total); speak("Total score " + total + ". Good game!"); }
  }));
}

function completeCurrentDay() {
  if (!state.currentLesson) return;
  const done = getCompletedDays();
  if (!done.includes(state.currentLesson.day)) { done.push(state.currentLesson.day); setCompletedDays(done); }
  unlockedBadge.textContent = "Badge: " + state.currentLesson.badge;
  badgeMessage.textContent = state.selectedChild + " completed Day " + state.currentLesson.day + ": " + state.currentLesson.title + ".";
  showSparkle("Badge unlocked!");
  showScreen("badge");
}

function renderCertificate() {
  const done = getCompletedDays();
  if (!done.includes(7)) { alert("Complete Day 7 to unlock the certificate."); return; }
  certificateTitle.textContent = state.selectedChild + " is Camp Ready!";
  certificateBadges.textContent = lessons.map((lesson) => "Badge: " + lesson.badge).join(" | ");
  showScreen("certificate");
}

document.querySelectorAll(".child-button").forEach((button) => button.addEventListener("click", () => setSelectedChild(button.dataset.child)));
startButton.onclick = () => { renderMap(); showScreen("map"); };
backHomeButton.onclick = () => { renderHomeProgress(); showScreen("home"); };
backMapButton.onclick = () => { renderMap(); showScreen("map"); };
badgeMapButton.onclick = () => { renderMap(); showScreen("map"); };
certificateMapButton.onclick = () => { renderMap(); showScreen("map"); };
certificateButton.onclick = renderCertificate;
completeDayButton.onclick = completeCurrentDay;
updateChildButtons();
renderHomeProgress();
