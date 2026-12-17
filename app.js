const STORAGE_KEY = 'little-list.tasks.v1';
const form = document.querySelector('#task-form');
const input = document.querySelector('#new-task');
const list = document.querySelector('#tasks');
const empty = document.querySelector('#empty');
const count = document.querySelector('#count');
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(task => task && typeof task.id === 'string' && typeof task.text === 'string' && typeof task.done === 'boolean');
} catch { tasks = []; }
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function button(label, action, task, title = label) {
  const el = document.createElement('button'); el.type = 'button'; el.textContent = label; el.title = title;
  el.addEventListener('click', () => action(task)); return el;
}
function render() {
  list.replaceChildren();
  for (const task of tasks) {
    const row = document.createElement('li'); row.className = `task${task.done ? ' done' : ''}`;
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = task.done; checkbox.setAttribute('aria-label', `${task.done ? 'Reopen' : 'Complete'} ${task.text}`);
    checkbox.addEventListener('change', () => { task.done = checkbox.checked; save(); render(); });
    const text = document.createElement('span'); text.className = 'task-text'; text.textContent = task.text;
    const actions = document.createElement('div'); actions.className = 'actions';
    actions.append(button('Edit', item => { const updated = prompt('Edit task', item.text); if (updated?.trim()) { item.text = updated.trim(); save(); render(); } }, task));
    actions.append(button('Delete', item => { tasks = tasks.filter(entry => entry.id !== item.id); save(); render(); }, task));
    row.append(checkbox, text, actions); list.append(row);
  }
  empty.hidden = tasks.length > 0;
  const open = tasks.filter(task => !task.done).length;
  count.textContent = `${open} open · ${tasks.length} total`;
}
form.addEventListener('submit', event => { event.preventDefault(); const text = input.value.trim(); if (!text) return; tasks.push({ id: crypto.randomUUID(), text, done: false }); input.value = ''; save(); render(); input.focus(); });
render();
