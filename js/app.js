/* ============================================================
   LIFE DASHBOARD — app.js
   Challenges implemented:
     ✅ Light / Dark mode
     ✅ Custom name in greeting
     ✅ Change Pomodoro time
     ✅ Prevent duplicate tasks
     ✅ Sort tasks
   ============================================================ */

'use strict';

/* ── Utility: Local Storage helpers ── */
const storage = {
  get: (key, fallback = null) => {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? JSON.parse(val) : fallback;
    } catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* silent */ }
  },
};

/* ── Utility: Toast ── */
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ════════════════════════════════════════════════
   1. THEME — Light / Dark Mode  (Challenge ✅)
   ════════════════════════════════════════════════ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = themeToggle.querySelector('.theme-icon');
const html        = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  storage.set('theme', theme);
}

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on');
});

// Init theme
applyTheme(storage.get('theme', 'light'));


/* ════════════════════════════════════════════════
   2. GREETING — time, date, greeting, custom name
   ════════════════════════════════════════════════ */
const timeEl     = document.getElementById('timeDisplay');
const dateEl     = document.getElementById('dateDisplay');
const greetingEl = document.getElementById('greetingText');
const nameBtn    = document.getElementById('nameBtn');
const nameModal  = document.getElementById('nameModal');
const nameInput  = document.getElementById('nameInput');
const saveNameBtn   = document.getElementById('saveNameBtn');
const cancelNameBtn = document.getElementById('cancelNameBtn');

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];

function getGreeting(hour) {
  if (hour >= 5  && hour < 12) return '☀️ Good Morning';
  if (hour >= 12 && hour < 17) return '🌤️ Good Afternoon';
  if (hour >= 17 && hour < 21) return '🌆 Good Evening';
  return '🌙 Good Night';
}

function pad2(n) { return String(n).padStart(2, '0'); }

function updateClock() {
  const now  = new Date();
  const h    = now.getHours();
  const m    = now.getMinutes();
  const s    = now.getSeconds();
  const name = storage.get('userName', '');

  timeEl.textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
  dateEl.textContent = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

  const base = getGreeting(h);
  greetingEl.textContent = name ? `${base}, ${name}!` : `${base}!`;
}

setInterval(updateClock, 1000);
updateClock();

/* Custom name modal  (Challenge ✅) */
nameBtn.addEventListener('click', () => {
  nameInput.value = storage.get('userName', '');
  nameModal.classList.add('open');
  setTimeout(() => nameInput.focus(), 50);
});
cancelNameBtn.addEventListener('click', () => nameModal.classList.remove('open'));
nameModal.addEventListener('click', e => { if (e.target === nameModal) nameModal.classList.remove('open'); });

saveNameBtn.addEventListener('click', saveName);
nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') saveName(); });

function saveName() {
  const val = nameInput.value.trim();
  storage.set('userName', val);
  nameModal.classList.remove('open');
  updateClock();
  showToast(val ? `👋 Hello, ${val}!` : '👋 Name cleared');
}


/* ════════════════════════════════════════════════
   3. FOCUS TIMER (with custom duration  Challenge ✅)
   ════════════════════════════════════════════════ */
const timerDisplay    = document.getElementById('timerDisplay');
const timerModeLabel  = document.getElementById('timerModeLabel');
const startBtn        = document.getElementById('startBtn');
const stopBtn         = document.getElementById('stopBtn');
const resetBtn        = document.getElementById('resetBtn');
const customMinutes   = document.getElementById('customMinutes');
const setTimerBtn     = document.getElementById('setTimerBtn');

let totalSeconds   = storage.get('timerDuration', 25) * 60;
let remainingSeconds = totalSeconds;
let timerInterval  = null;
let isRunning      = false;

customMinutes.value = storage.get('timerDuration', 25);

function updateTimerDisplay() {
  const m = Math.floor(remainingSeconds / 60);
  const s = remainingSeconds % 60;
  timerDisplay.textContent = `${pad2(m)}:${pad2(s)}`;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerDisplay.classList.add('running');
  timerModeLabel.textContent = 'Focusing…';
  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      isRunning = false;
      timerDisplay.classList.remove('running');
      timerModeLabel.textContent = '🎉 Session done!';
      showToast('⏰ Focus session complete! Great work!');
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  timerDisplay.classList.remove('running');
  timerModeLabel.textContent = 'Paused';
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  timerDisplay.classList.remove('running');
  remainingSeconds = totalSeconds;
  timerModeLabel.textContent = 'Pomodoro';
  updateTimerDisplay();
}

setTimerBtn.addEventListener('click', () => {
  const mins = parseInt(customMinutes.value, 10);
  if (!mins || mins < 1 || mins > 120) {
    showToast('⚠️ Please enter a value between 1 and 120');
    return;
  }
  // Update totalSeconds FIRST, then reset
  totalSeconds     = mins * 60;
  remainingSeconds = totalSeconds;
  storage.set('timerDuration', mins);
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  timerDisplay.classList.remove('running');
  timerModeLabel.textContent = `${mins} min session`;
  updateTimerDisplay();
  showToast(`⏱️ Timer set to ${mins} minutes`);
});

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click',  stopTimer);
resetBtn.addEventListener('click', resetTimer);

updateTimerDisplay();


/* ════════════════════════════════════════════════
   4. TO-DO LIST
   Features: add, edit, mark done, delete,
             prevent duplicates (Challenge ✅),
             sort tasks (Challenge ✅)
   ════════════════════════════════════════════════ */
const taskInput   = document.getElementById('taskInput');
const addTaskBtn  = document.getElementById('addTaskBtn');
const taskList    = document.getElementById('taskList');
const emptyState  = document.getElementById('emptyState');
const taskCounter = document.getElementById('taskCounter');
const sortSelect  = document.getElementById('sortSelect');

let tasks = storage.get('tasks', []);
// Ensure every task has an id
tasks = tasks.map(t => ({ ...t, id: t.id || Date.now() + Math.random() }));

function saveTasks() { storage.set('tasks', tasks); }

function addTask() {
  const text = taskInput.value.trim();
  if (!text) { showToast('✏️ Please type a task first'); return; }

  // Prevent duplicate tasks (Challenge ✅)
  const duplicate = tasks.some(t => t.text.toLowerCase() === text.toLowerCase());
  if (duplicate) {
    showToast('⚠️ This task already exists!');
    taskInput.select();
    return;
  }

  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = '';
  taskInput.focus();
  saveTasks();
  renderTasks();
  showToast('✅ Task added');
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) { task.done = !task.done; saveTasks(); renderTasks(); }
}

function startEdit(id, currentText) {
  const item = document.querySelector(`.task-item[data-id="${id}"]`);
  if (!item) return;

  // Prevent opening a second edit if already editing
  if (item.querySelector('.task-edit-input')) return;

  const textEl = item.querySelector('.task-text');
  textEl.style.display = 'none';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = currentText;
  input.className = 'task-edit-input';
  item.insertBefore(input, item.querySelector('.task-actions'));
  input.focus();
  input.select();

  const actionsEl = item.querySelector('.task-actions');
  const editBtn = actionsEl.querySelector('.btn-edit');

  // Swap edit → save
  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn btn-save';
  saveBtn.textContent = '✓ Save';
  editBtn.replaceWith(saveBtn);

  function commitEdit() {
    const newText = input.value.trim();
    if (!newText) { showToast('⚠️ Task cannot be empty'); input.focus(); return; }

    // Prevent duplicate on edit (Challenge ✅) — compare as same type
    const duplicate = tasks.some(t => Number(t.id) !== Number(id) && t.text.toLowerCase() === newText.toLowerCase());
    if (duplicate) { showToast('⚠️ A task with that name already exists!'); input.select(); return; }

    const task = tasks.find(t => Number(t.id) === Number(id));
    if (task) { task.text = newText; saveTasks(); renderTasks(); showToast('✏️ Task updated'); }
  }

  saveBtn.addEventListener('click', commitEdit);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') commitEdit(); if (e.key === 'Escape') renderTasks(); });
}

function getSortedTasks() {
  const sorted = [...tasks];
  switch (sortSelect.value) {
    case 'az':    return sorted.sort((a, b) => a.text.localeCompare(b.text));
    case 'za':    return sorted.sort((a, b) => b.text.localeCompare(a.text));
    case 'done':  return sorted.sort((a, b) => Number(a.done) - Number(b.done));
    case 'undone':return sorted.sort((a, b) => Number(b.done) - Number(a.done));
    default:      return sorted;
  }
}

function renderTasks() {
  taskList.innerHTML = '';
  const sorted = getSortedTasks();
  const total  = tasks.length;
  const done   = tasks.filter(t => t.done).length;

  taskCounter.textContent = total === 0 ? '0 tasks' : `${done}/${total} done`;
  emptyState.classList.toggle('visible', total === 0);

  sorted.forEach(task => {
    const item = document.createElement('div');
    item.className = `task-item${task.done ? ' done' : ''}`;
    item.setAttribute('data-id', task.id);

    item.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} title="Mark as done" />
      <span class="task-text">${escapeHTML(task.text)}</span>
      <div class="task-actions">
        <button class="btn btn-edit">✏️ Edit</button>
        <button class="btn btn-danger">🗑 Delete</button>
      </div>
    `;

    item.querySelector('.task-checkbox').addEventListener('change', () => toggleTask(task.id));
    item.querySelector('.btn-edit').addEventListener('click', () => startEdit(task.id, task.text));
    item.querySelector('.btn-danger').addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(item);
  });
}

function escapeHTML(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
sortSelect.addEventListener('change', renderTasks);

renderTasks();


/* ════════════════════════════════════════════════
   5. QUICK LINKS
   ════════════════════════════════════════════════ */
const addLinkBtn  = document.getElementById('addLinkBtn');
const linkNameIn  = document.getElementById('linkName');
const linkUrlIn   = document.getElementById('linkUrl');
const linksGrid   = document.getElementById('linksGrid');

let links = storage.get('quickLinks', [
  { id: 1, name: 'Google',   url: 'https://google.com'   },
  { id: 2, name: 'YouTube',  url: 'https://youtube.com'  },
  { id: 3, name: 'GitHub',   url: 'https://github.com'   },
]);

function saveLinks() { storage.set('quickLinks', links); }

function getFavicon(url) {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?sz=32&domain=${host}`;
  } catch { return ''; }
}

function renderLinks() {
  linksGrid.innerHTML = '';
  links.forEach(link => {
    const chip = document.createElement('a');
    chip.className = 'link-chip';
    chip.href = link.url;
    chip.target = '_blank';
    chip.rel = 'noopener noreferrer';
    chip.title = link.url;

    const favicon = getFavicon(link.url);
    chip.innerHTML = `
      ${favicon ? `<img class="link-favicon" src="${favicon}" alt="" onerror="this.style.display='none'" />` : ''}
      <span class="link-chip-name">${escapeHTML(link.name)}</span>
      <button class="link-remove" data-id="${link.id}" title="Remove link" aria-label="Remove ${link.name}">✕</button>
    `;

    chip.querySelector('.link-remove').addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      removeLink(link.id);
    });

    linksGrid.appendChild(chip);
  });
}

function removeLink(id) {
  links = links.filter(l => l.id !== id);
  saveLinks();
  renderLinks();
  showToast('🔗 Link removed');
}

function addLink() {
  const name = linkNameIn.value.trim();
  const url  = linkUrlIn.value.trim();

  if (!name) { showToast('⚠️ Please enter a link name'); linkNameIn.focus(); return; }
  if (!url)  { showToast('⚠️ Please enter a URL');       linkUrlIn.focus();  return; }

  let fullUrl = url;
  if (!/^https?:\/\//i.test(fullUrl)) fullUrl = 'https://' + fullUrl;

  try { new URL(fullUrl); } catch {
    showToast('⚠️ Please enter a valid URL'); linkUrlIn.focus(); return;
  }

  links.push({ id: Date.now(), name, url: fullUrl });
  linkNameIn.value = '';
  linkUrlIn.value  = '';
  linkNameIn.focus();
  saveLinks();
  renderLinks();
  showToast(`🔗 "${name}" added`);
}

addLinkBtn.addEventListener('click', addLink);
linkNameIn.addEventListener('keydown', e => { if (e.key === 'Enter') linkUrlIn.focus(); });
linkUrlIn.addEventListener('keydown',  e => { if (e.key === 'Enter') addLink(); });

renderLinks();
