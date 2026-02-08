import { Task } from "./interface";
import { createTaskCard, getTimeCreated } from "./card.js";
let taskForm = document.getElementById("taskForm") as HTMLFormElement;
let taskDate = document.querySelector("input[type=date]") as HTMLInputElement;
let taskTitle = document.querySelector("input[type=text]") as HTMLInputElement;
let selectPriority = document.querySelector("select") as HTMLSelectElement;
let taskTextArea = document.querySelector("textarea") as HTMLTextAreaElement;
let cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
let saveBtn = document.getElementById("saveBtn") as HTMLButtonElement;
let btnClose = document.getElementById("btnClose") as HTMLButtonElement;
let charCount = document.getElementById("char-count") as HTMLElement;
const taskCompleted = document.getElementById("tasks-completed") as HTMLElement;
const taskTodo = document.getElementById("tasks-todo") as HTMLElement;
const taskInProgress = document.getElementById("tasks-in-progress",) as HTMLElement;
let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");
let taskInProgressCount = document.getElementById("taskInProgressCount",) as HTMLElement;
let taskCompleteCount = document.getElementById( "taskCompleteCount",) as HTMLElement;
let taskTodoCount = document.getElementById("taskTodoCount") as HTMLElement;
let dateError = document.getElementById("date-error") as HTMLElement;
let titleError = document.getElementById("title-error") as HTMLElement;



declare var bootstrap: any;
const bootstrapModal = new bootstrap.Modal(
  document.getElementById("taskModal"),
);
let editIndex: number | null = null;
//create
saveBtn.addEventListener("click", () => {
  const title = taskTitle.value.trim();
  if (title.length < 3) {
    titleError.classList.remove("d-none");
    taskTitle.classList.add("is-invalid");
    return;
  }
  if (taskDate.value && !isTodayOrFuture(taskDate.value)) {
    dateError.classList.remove("d-none");
    taskDate.classList.add("is-invalid");
    return;
  }
  const description = taskTextArea.value.trim();
  const priority = selectPriority.value as Task["priority"];
  const dueDate = taskDate.value;
  if (editIndex === null) {
    const newTask: Task = {
      id: generateId(),
      title,
      priority,
      status: "todo",
      createdAt: Date.now(),
      ...(description && { description }),
      ...(dueDate && { dueDate }),
    };
    console.log(newTask);
    tasks.push(newTask);
    console.log(tasks);
  } else {
    const task = tasks[editIndex];
    task!.title = title;
    task!.description = description || undefined;
    task!.priority = priority;
    task!.dueDate = dueDate || undefined;
  }

  displayCr();
  bootstrapModal.hide();
  clearInputs();
  renderCard();
});


function renderCard() {
  const emptyState = `<div class="empty-state text-center text-slate-100 fw-semibold">
                                <i class="fa-regular fa-folder-open fs-1 mb-2 opacity-50"></i>
                                <p class="mb-0 ">No tasks yet</p>
                                <small>Click + to add one</small>
                            </div>`;
  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress");
  const completedTasks = tasks.filter((t) => t.status === "completed");

  taskTodo.innerHTML = todoTasks.length
    ? todoTasks.map(createTaskCard).join("")
    : emptyState;
  taskInProgress.innerHTML = inProgressTasks.length
    ? inProgressTasks.map(createTaskCard).join("")
    : emptyState;
  taskCompleted.innerHTML = completedTasks.length
    ? completedTasks.map(createTaskCard).join("")
    : emptyState;

  updateColumnCount();
  attachCardEvents();
}
cancelBtn.addEventListener("click", () => {
  bootstrapModal.hide();
  clearInputs();
});
btnClose.addEventListener("click", () => {
  clearInputs();
});

function clearInputs() {
  taskTitle.value = "";
  taskTextArea.value = "";
  selectPriority.value = "Medium";
  taskDate.value = "";
  editIndex = null;
  titleError.classList.add("d-none");
  taskTitle.classList.remove("is-invalid");
  charCount.textContent = "0/500";
}
function generateId(): string {
  const userIds = tasks.map((t) => parseInt(t.id.slice(1)));
  let newId = 1;
  while (userIds.includes(newId)) {
    newId++;
  }

  return `#${newId.toString().padStart(3, "0")}`;
}
function displayCr() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function attachCardEvents() {
  //delete
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskId = (e.currentTarget as HTMLButtonElement).dataset.id;
      console.log(taskId);

      tasks = tasks.filter((t) => t.id !== taskId);
      displayCr();
      renderCard();
    });
  });
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskId = (e.currentTarget as HTMLButtonElement).dataset.id;
      editIndex = tasks.findIndex((t) => t.id === taskId);
      const task = tasks[editIndex];
      console.log(task);
      taskTitle.value = task!.title;
      taskTextArea.value = task!.description || "";
      taskDate.value = task!.dueDate || "";
      selectPriority.value = task!.priority;
      charCount.textContent = `${task!.description?.length || 0}/500`;
      bootstrapModal.show();
    });
  });

  //status btn
  document.querySelectorAll(".status-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskBtn = e.currentTarget as HTMLButtonElement;
      const task = tasks.find((t) => t.id === taskBtn.dataset.id)!;
      task.status = taskBtn.dataset.status as Task["status"];
      displayCr();
      renderCard();
    });
  });
}

function updateColumnCount() {
  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "in-progress",
  ).length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  taskTodoCount.textContent = `${todoCount} tasks`;
  taskCompleteCount.textContent = `${completedCount} tasks`;
  taskInProgressCount.textContent = `${inProgressCount} tasks`;
}

taskTitle.addEventListener("input", () => {
  if (taskTitle.value.trim().length >= 3) {
    titleError.classList.add("d-none");
    taskTitle.classList.remove("is-invalid");
  }
});
taskDate.addEventListener("change", () => {
  if (taskDate.value && isTodayOrFuture(taskDate.value)) {
    dateError.classList.add("d-none");
    taskDate.classList.remove("is-invalid");
  }
});
taskTextArea.addEventListener("input", (e) => {
  charCount.textContent = `${(e.currentTarget as HTMLTextAreaElement).value.length} / 500`;
});
function isTodayOrFuture(dateString: string): boolean {
  const today = new Date();
  const selected = new Date(dateString);
  selected.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return selected.getTime() >= today.getTime();
}
function startTimer() {
  setInterval(() =>{
    document.querySelectorAll<HTMLElement>(".time").forEach((el) =>{
      const createdAt = Number(el.dataset.created);
      el.textContent = getTimeCreated(createdAt);
    });
  }, 50000);
}
renderCard();
startTimer();
