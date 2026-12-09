// ===== 1. ESTADO: la lista de tareas vive en este array =====
// Cada tarea es un objeto: { id, text, done }
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ===== 2. ELEMENTOS DEL HTML =====
const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear");

// ===== 3. FUNCIONES =====
function save() {
  // localStorage guarda los datos en el navegador aunque cierres la página
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(text) {
  tasks.push({ id: Date.now(), text, done: false });
  save(); render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  task.done = !task.done;
  save(); render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save(); render();
}

function render() {
  // 1) Aplicar el filtro activo
  const visible = tasks.filter(t =>
    currentFilter === "all" ? true : currentFilter === "done" ? t.done : !t.done
  );

  // 2) Pintar la lista (textContent evita que se inyecte HTML malicioso)
  list.innerHTML = "";
  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No hay tareas aquí.";
    list.appendChild(empty);
  }
  visible.forEach(task => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.textContent = task.text;

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Borrar tarea");
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(check, span, del);
    list.appendChild(li);
  });

  // 3) Contador
  const pending = tasks.filter(t => !t.done).length;
  counter.textContent = pending === 1 ? "1 pendiente" : pending + " pendientes";
}

// ===== 4. EVENTOS =====
form.addEventListener("submit", e => {
  e.preventDefault();               // evita que la página se recargue
  const text = input.value.trim();
  if (text) addTask(text);
  input.value = "";
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save(); render();
});

render(); // pintar al cargar la página
