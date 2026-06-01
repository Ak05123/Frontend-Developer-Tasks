// ── State ──────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// ── DOM refs ────────────────────────────────────────────
const taskInput  = document.getElementById('taskInput');
const addBtn     = document.getElementById('addBtn');
const taskList   = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearBtn   = document.getElementById('clearBtn');
const leftCount  = document.getElementById('leftCount');
const footer     = document.getElementById('footer');

// ── Date ────────────────────────────────────────────────
document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// ── Save to localStorage ────────────────────────────────
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ── Render ──────────────────────────────────────────────
function render() {
  const filtered = tasks.filter(t => {
    if (currentFilter === 'active')    return !t.done;
    if (currentFilter === 'completed') return  t.done;
    return true;
  });

  taskList.innerHTML = '';

  if (filtered.length === 0) {
    taskList.innerHTML = `
      <li class="empty-state">
        <span>${currentFilter === 'completed' ? '🎉' : '📋'}</span>
        ${currentFilter === 'completed' ? 'No completed tasks yet.' : 'No tasks here. Add one!'}
      </li>`;
  } else {
    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = `task-item${task.done ? ' completed' : ''}`;
      li.dataset.id = task.id;
      li.innerHTML = `
        <div class="check-box" data-id="${task.id}" title="Toggle complete"></div>
        <span class="task-text">${escapeHTML(task.text)}</span>
        <button class="delete-btn" data-id="${task.id}" title="Delete">✕</button>`;
      taskList.appendChild(li);
    });
  }

  // Footer
  const activeCount = tasks.filter(t => !t.done).length;
  const hasCompleted = tasks.some(t => t.done);
  footer.style.display = tasks.length ? 'flex' : 'none';
  leftCount.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} left`;
  clearBtn.style.display = hasCompleted ? 'inline' : 'none';
}

// ── Add task ────────────────────────────────────────────
function addTask() {
  const text = taskInput.value.trim();
  if (!text) { taskInput.focus(); return; }
  tasks.unshift({ id: Date.now(), text, done: false });
  taskInput.value = '';
  save();
  render();
  taskInput.focus();
}

// ── Toggle complete ─────────────────────────────────────
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) { task.done = !task.done; save(); render(); }
}

// ── Delete task ─────────────────────────────────────────
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

// ── Clear completed ─────────────────────────────────────
clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

// ── Filter buttons ──────────────────────────────────────
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// ── Event delegation on list ────────────────────────────
taskList.addEventListener('click', e => {
  const id = Number(e.target.dataset.id);
  if (!id) return;
  if (e.target.classList.contains('check-box')) toggleTask(id);
  if (e.target.classList.contains('delete-btn')) deleteTask(id);
});

// ── Add on Enter ────────────────────────────────────────
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
addBtn.addEventListener('click', addTask);

// ── XSS guard ───────────────────────────────────────────
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ── Init ────────────────────────────────────────────────
render();
