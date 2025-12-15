let time = 25 * 60; // 25 minutes
let timerInterval;

/* ---------------- TO DO LIST WITH LOCAL STORAGE ---------------- */

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks on page load
window.addEventListener("load", loadTasks);

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task.text, task.completed));
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTask(taskText, false);
  saveTasks();
  taskInput.value = "";
}

function createTask(text, completed) {
  const li = document.createElement("li");

  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <span onclick="completeTask(this)">${text}</span>
    <button class="delete" onclick="deleteTask(this)">Delete</button>
  `;

  taskList.appendChild(li);
}

function completeTask(task) {
  task.parentElement.classList.toggle("completed");
  saveTasks();
}

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}

/* ---------------- TIMER (UNCHANGED) ---------------- */

function updateTimer() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  time = 25 * 60;
  updateTimer();
}

updateTimer();

/* ---------------- NOTES AUTO-SAVE (UNCHANGED) ---------------- */

const noteBox = document.getElementById("noteBox");

noteBox.value = localStorage.getItem("notes") || "";

noteBox.addEventListener("input", () => {
  localStorage.setItem("notes", noteBox.value);
});
