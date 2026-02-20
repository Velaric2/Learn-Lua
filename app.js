const LESSONS = [
  {
    id: 'l1',
    level: 'Beginner',
    title: 'Hello Lua + Variables',
    xp: 20,
    concepts: ['print()', 'numbers vs strings', 'local variables'],
    challenge: 'Create a short “About Me” script that prints your name, age, and favorite game using variables.'
  },
  {
    id: 'l2',
    level: 'Beginner',
    title: 'Decisions with if/else',
    xp: 25,
    concepts: ['booleans', 'comparison operators', 'if / elseif / else'],
    challenge: 'Build a “weather helper” that suggests what to wear based on temperature.'
  },
  {
    id: 'l3',
    level: 'Adventurer',
    title: 'Loops & Repetition',
    xp: 30,
    concepts: ['for loops', 'while loops', 'break'],
    challenge: 'Make a countdown timer from 10 to 1 and print “Go!” at the end.'
  },
  {
    id: 'l4',
    level: 'Adventurer',
    title: 'Tables: Lua Superpower',
    xp: 35,
    concepts: ['array-like tables', 'key-value tables', 'iterating with ipairs/pairs'],
    challenge: 'Create an inventory table and print each item with quantity.'
  },
  {
    id: 'l5',
    level: 'Builder',
    title: 'Functions & Reuse',
    xp: 40,
    concepts: ['declaring functions', 'parameters', 'return values'],
    challenge: 'Write a function that calculates score bonus based on streak count.'
  },
  {
    id: 'l6',
    level: 'Builder',
    title: 'Mini-Project: Text RPG Engine',
    xp: 50,
    concepts: ['state management', 'tables + functions', 'branching narrative'],
    challenge: 'Design a tiny text RPG with at least 3 choices and 2 endings.'
  },
  {
    id: 'l7',
    level: 'Advanced',
    title: 'Modules & Code Organization',
    xp: 45,
    concepts: ['require', 'module patterns', 'separation of concerns'],
    challenge: 'Split utility functions into a module and call them from main.lua.'
  },
  {
    id: 'l8',
    level: 'Master',
    title: 'Metatables & OOP Patterns',
    xp: 60,
    concepts: ['__index', 'constructors', 'method syntax :'],
    challenge: 'Create a Player “class” with health, attack(), and heal() methods.'
  }
];

const RANKS = [
  { name: 'Lua Novice', minXP: 0 },
  { name: 'Script Explorer', minXP: 60 },
  { name: 'Table Tactician', minXP: 130 },
  { name: 'Function Architect', minXP: 220 },
  { name: 'Lua Mastermind', minXP: 320 }
];

const ACHIEVEMENTS = [
  { id: 'first', label: 'First Steps: Complete 1 lesson', check: (done) => done >= 1 },
  { id: 'five', label: 'Momentum: Complete 5 lessons', check: (done) => done >= 5 },
  { id: 'all', label: 'Legend: Complete all lessons', check: (done) => done === LESSONS.length },
  { id: 'xp200', label: 'Grinder: Earn 200 XP', check: (_, xp) => xp >= 200 }
];

const STORAGE_KEY = 'luaQuestProgress';

const state = loadState();
const lessonContainer = document.getElementById('lessonContainer');
const template = document.getElementById('lessonTemplate');
const xpValue = document.getElementById('xpValue');
const rankValue = document.getElementById('rankValue');
const completedValue = document.getElementById('completedValue');
const xpProgress = document.getElementById('xpProgress');
const achievementList = document.getElementById('achievementList');

document.getElementById('resetProgress').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
});

renderLessons();
renderDashboard();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { completedLessons: [] };
  try {
    const parsed = JSON.parse(saved);
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : []
    };
  } catch {
    return { completedLessons: [] };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderLessons() {
  lessonContainer.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const done = state.completedLessons.includes(lesson.id);

    node.querySelector('.tag').textContent = lesson.level;
    node.querySelector('h3').textContent = lesson.title;
    node.querySelector('.xp').textContent = `+${lesson.xp} XP`;
    node.querySelector('.description').textContent = `This stage introduces ${lesson.concepts[0]} and builds practical confidence through guided practice.`;
    node.querySelector('.challenge').textContent = lesson.challenge;

    const list = node.querySelector('.concepts');
    lesson.concepts.forEach((concept) => {
      const li = document.createElement('li');
      li.textContent = concept;
      list.append(li);
    });

    const btn = node.querySelector('.complete-btn');
    btn.disabled = done;
    btn.textContent = done ? 'Completed ✅' : 'Complete Lesson';
    btn.addEventListener('click', () => completeLesson(lesson.id));

    lessonContainer.append(node);
  });
}

function completeLesson(lessonId) {
  if (state.completedLessons.includes(lessonId)) return;
  state.completedLessons.push(lessonId);
  saveState();
  renderLessons();
  renderDashboard();
}

function getXP() {
  return LESSONS
    .filter((lesson) => state.completedLessons.includes(lesson.id))
    .reduce((sum, lesson) => sum + lesson.xp, 0);
}

function getRank(xp) {
  return [...RANKS].reverse().find((rank) => xp >= rank.minXP) || RANKS[0];
}

function renderDashboard() {
  const xp = getXP();
  const done = state.completedLessons.length;
  const rank = getRank(xp);
  const nextRank = RANKS.find((r) => r.minXP > rank.minXP);

  xpValue.textContent = xp.toString();
  rankValue.textContent = rank.name;
  completedValue.textContent = `${done} / ${LESSONS.length}`;

  if (nextRank) {
    const segment = nextRank.minXP - rank.minXP;
    xpProgress.max = segment;
    xpProgress.value = Math.max(0, xp - rank.minXP);
  } else {
    xpProgress.max = 1;
    xpProgress.value = 1;
  }

  achievementList.innerHTML = '';
  ACHIEVEMENTS.forEach((achievement) => {
    const unlocked = achievement.check(done, xp);
    const item = document.createElement('li');
    item.className = unlocked ? 'unlocked' : '';
    item.textContent = `${unlocked ? '🏆' : '🔒'} ${achievement.label}`;
    achievementList.append(item);
  });
}
