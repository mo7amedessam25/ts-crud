import { createTaskCard } from "./card";
let taskForm = document.getElementById("taskForm");
let taskTitle = document.querySelector("input[type=text]");
let taskDate = document.querySelector("input[type=date]");
let taskTextArea = document.querySelector("textarea");
let selectpriority = document.querySelector("select");
let cancelBtn = document.getElementById("cancelBtn");
let saveBtn = document.getElementById("saveBtn");
const taskTodo = document.getElementById("tasks-todo");
const taskKompleted = document.getElementById("tasks-completed");
const taskInProgress = document.getElementById("tasks-in-progress");
let tasks = [];
saveBtn.addEventListener('click', () => {
    // console.log(taskForm);
    // console.log(taskTitle.value);
    // console.log(taskDate.value);
    // console.log(taskTextArea.value);
    // console.log(selectpriority.value);
    const title = taskTitle.value.trim();
    if (!title)
        return alert("Task title required");
    const description = taskTextArea.value.trim();
    const priority = selectpriority.value;
    const dueDate = taskDate.value;
    const newTask = {
        id: "2",
        title,
        priority,
        status: "todo",
        createdAt: 4,
        ...(description && { description }),
        ...(dueDate && { dueDate }),
    };
    console.log(newTask);
    tasks.push(newTask);
    console.log(tasks);
    displaycard();
});
function displaycard() {
    let cartona = '';
    for (let i = 0; i < tasks.length; i++) {
        cartona += createTaskCard(tasks[i]);
    }
    taskTodo.innerHTML = cartona;
}
//# sourceMappingURL=main.js.map