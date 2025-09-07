const KEY = 'todo-demo:v1';
/** @type {{ id: string, text: string, done: boolean }[]} */
let state = [];

const el = {
  form: document.getElementById('add-form'),
  input: document.getElementById('todo-input'),
  list: document.getElementById('todo-list'),
  total: document.getElementById('count-total'),
  done: document.getElementById('count-done'),
};

function uid() { return Math.random().toString(36).slice(2, 10); }
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
function load() {
  try { state = JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { state = []; }
}

function render() {
  el.list.innerHTML = '';
  for (const item of state) {
    const li = document.createElement('li');
    li.className = 'todo' + (item.done ? ' completed' : '');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = item.done;
    cb.addEventListener('change', () => toggle(item.id));

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = item.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';
    del.addEventListener('click', () => remove(item.id));

    li.append(cb, span, del);
    el.list.appendChild(li);
  }
  el.total.textContent = String(state.length);
  el.done.textContent = String(state.filter(x => x.done).length);
}

function add(text) {
  const t = text.trim();
  if (!t) return;
  state.unshift({ id: uid(), text: t, done: false });
  save();
  render();
}

function toggle(id) {
  const item = state.find(x => x.id === id);
  if (!item) return;
  item.done = !item.done;
  save();
  render();
}

function remove(id) {
  state = state.filter(x => x.id !== id);
  save();
  render();
}

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  add(el.input.value);
  el.input.value = '';
  el.input.focus();
});

load();
render();
