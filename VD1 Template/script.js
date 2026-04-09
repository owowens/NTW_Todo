
const taskInput = document.getElementById('taskInput')
const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => e.key === "Enter" && addTask());

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    if (!taskInput.value.trim()) return;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: taskInput.value, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    loadTasks();
}

function loadTasks() {
    taskList.innerHTML = "";
    JSON.parse(localStorage.getItem("tasks"))?.forEach((task, i) => {
        let item = document.createElement("div");
        item.innerHTML = `<span class="${task.completed ? 'completed' : ''}" onclick="toggleTask(${i})">${task.text}</span> 
                          <button onclick="deleteTask(${i})">Xóa</button>`;
        taskList.appendChild(item);
    });
}

function toggleTask(i) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks[i].completed = !tasks[i].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

function deleteTask(i) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}
