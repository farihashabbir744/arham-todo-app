const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompletedBtn = document.getElementById("clearCompleted");

let tasks = [];
let currentFilter = "all";
const tasksRef = window.database.ref("tasks");

function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span contenteditable="false">${task.text}</span>
      </div>
      <div class="actions">
        <button class="edit">✏</button>
        <button class="delete">🗑</button>
      </div>
    `;

    const checkbox = li.querySelector("input");
    checkbox.addEventListener("change", () => {
      tasksRef.child(task.id).update({ completed: !task.completed });
    });

    li.querySelector(".delete").addEventListener("click", () => {
      tasksRef.child(task.id).remove();
    });

    li.querySelector(".edit").addEventListener("click", () => {
      const span = li.querySelector("span");
      span.contentEditable = true;
      span.focus();
      span.addEventListener("blur", () => {
        span.contentEditable = false;
        const nextText = span.textContent.trim();
        if (!nextText) {
          span.textContent = task.text;
          return;
        }
        tasksRef.child(task.id).update({ text: nextText });
      });
    });

    taskList.appendChild(li);
  });

  const activeTasks = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${activeTasks} task${activeTasks !== 1 ? "s" : ""} left`;
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasksRef.push({ text, completed: false });
  taskInput.value = "";
}



clearCompletedBtn.addEventListener("click", () => {
  tasks
    .filter(task => task.completed)
    .forEach(task => tasksRef.child(task.id).remove());
});

tasksRef.on("value", snapshot => {
  const nextTasks = [];
  snapshot.forEach(child => {
    const value = child.val() || {};
    nextTasks.push({
      id: child.key,
      text: value.text || "",
      completed: Boolean(value.completed)
    });
  });
  tasks = nextTasks;
  renderTasks();
});
