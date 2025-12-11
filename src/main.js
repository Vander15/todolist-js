const STORAGE_KEY = "todo_dark_v2";

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const empty = document.getElementById("empty");
const filterBtns = document.querySelectorAll(".filterBtn");
const clearAllBtn = document.getElementById("clearAll");

// TEMA
const themeToggle = document.getElementById("themeToggle");
const sun = document.getElementById("sun");
const cloudContainer = document.getElementById("cloudContainer");
const particleContainer = document.getElementById("particleContainer");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  todoList.innerHTML = "";

  const filtered = todos.filter(t => {
    if (currentFilter === "all") return true;
    if (currentFilter === "active") return !t.done;
    if (currentFilter === "done") return t.done;
  });

  empty.hidden = filtered.length > 0;

  filtered.forEach(t => {
    const li = document.createElement("li");
    li.className = "todo" + (t.done ? " done" : "");
    li.dataset.id = t.id;

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", () => toggleDone(t.id));

    const span = document.createElement("div");
    span.className = "text";
    span.textContent = t.text;
    span.addEventListener("dblclick", () => startEdit(t.id, span));

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(t.id, span));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => removeTodo(t.id));

    actions.append(editBtn, delBtn);
    li.append(cb, span, actions);
    todoList.appendChild(li);
  });
}

function addTodo(text) {
  if (!text.trim()) return;

  todos.unshift({
    id: Date.now().toString(),
    text: text.trim(),
    done: false
  });

  save();
  render();
}

function removeTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
  render();
}

function toggleDone(id) {
  todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
  save();
  render();
}

function startEdit(id, spanEl) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;

  const input = document.createElement("input");
  input.type = "text";
  input.value = todo.text;
  input.className = "editInput";

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") finishEdit();
    if (e.key === "Escape") render();
  });

  input.addEventListener("blur", finishEdit);

  spanEl.replaceWith(input);
  input.focus();

  function finishEdit() {
    const v = input.value.trim();
    if (v) {
      todos = todos.map(t => t.id === id ? { ...t, text: v } : t);
      save();
    }
    render();
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearAllBtn.addEventListener("click", () => {
  if (confirm("Yakin hapus semua tugas?")) {
    todos = [];
    save();
    render();
  }
});

addBtn.addEventListener("click", () => {
  addTodo(taskInput.value);
  taskInput.value = "";
});

taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    addTodo(taskInput.value);
    taskInput.value = "";
  }
});

render();

/* === PARTICLE GALAXY === */
for (let i = 0; i < 40; i++) {
  const star = document.createElement("span");

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 120 + "%";
  star.style.animationDuration = 8 + Math.random() * 20 + "s";
  star.style.opacity = 0.3 + Math.random();

  particleContainer.appendChild(star);
}

/* === MODE TERANG / GELAP === */
themeToggle.addEventListener("click", () => { 
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "🌙 Mode Gelap";
    sun.style.display = "block";
    particleContainer.style.display = "none";
    generateClouds();
  } else {
    themeToggle.textContent = "☀️ Mode Terang";
    sun.style.display = "none";
    cloudContainer.innerHTML = "";
    particleContainer.style.display = "block";
  }
});

/* === GENERATE AWAN === */
function generateClouds() {
  cloudContainer.innerHTML = "";
  for (let i = 0; i < 6; i++) {
    const cloud = document.createElement("div");
    cloud.classList.add("cloud");

    const size = Math.random() * 120 + 80;
    const top = Math.random() * 40 + 10;
    const left = -200 - Math.random() * 500;
    const duration = Math.random() * 20 + 25;

    cloud.style.setProperty("--size", size + "px");
    cloud.style.setProperty("--top", top + "vh");
    cloud.style.setProperty("--left", left + "px");
    cloud.style.setProperty("--duration", duration + "s");

    cloudContainer.appendChild(cloud);
  }
}

// Pastikan posisi awal GELAP
sun.style.display = "none";
cloudContainer.innerHTML = "";
