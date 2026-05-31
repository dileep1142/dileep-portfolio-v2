/* =========================
   ELEMENTS
========================= */

const taskForm =
document.getElementById("task-form");

const taskInput =
document.getElementById("task-input");

const taskList =
document.getElementById("task-list");

const filterButtons =
document.querySelectorAll(".task-filters .filter-btn");

/* =========================
   TASK STATE
========================= */

let tasks = getTasks();
let currentFilter = "all";

/* =========================
   INITIAL RENDER
========================= */

if(taskForm && taskInput && taskList){
  renderTasks();
}

/* =========================
   ADD TASK
========================= */

if(taskForm){

  taskForm.addEventListener(
    "submit",
    function(e){

      e.preventDefault();

      const taskText =
      taskInput.value.trim();

      if(taskText === "") return;

      const task = {
        id: Date.now(),
        text: taskText,
        completed: false
      };

      tasks.push(task);

      saveTasks(tasks);
      renderTasks();

      taskInput.value = "";

    }
  );

}

/* =========================
   FILTER BUTTONS
========================= */

if(filterButtons.length > 0){

  filterButtons.forEach(
    function(button){

      button.addEventListener(
        "click",
        function(){

          filterButtons.forEach(
            function(btn){
              btn.classList.remove("active");
            }
          );

          button.classList.add("active");

          currentFilter =
          button.dataset.filter;

          renderTasks();

        }
      );

    }
  );

}

/* =========================
   RENDER TASKS
========================= */

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if(currentFilter === "completed"){

    filteredTasks =
    tasks.filter(task => task.completed);

  }

  else if(currentFilter === "pending"){

    filteredTasks =
    tasks.filter(task => !task.completed);

  }

  if(filteredTasks.length === 0){

    taskList.innerHTML =
    `<p class="empty-message">No tasks found.</p>`;

  }

  else{

    filteredTasks.forEach(function(task){

      const taskDiv =
      document.createElement("div");

      taskDiv.classList.add("task-item");

      if(task.completed){
        taskDiv.classList.add("completed");
      }

      const taskText =
      document.createElement("span");

      taskText.textContent = task.text;

      const actions =
      document.createElement("div");

      actions.classList.add("task-actions");

      const completeBtn =
      document.createElement("button");

      completeBtn.textContent = task.completed ? "Undo" : "✓";
      completeBtn.classList.add("complete-btn");

      completeBtn.addEventListener(
        "click",
        function(){
          toggleTask(task.id);
        }
      );

      const editBtn =
      document.createElement("button");

      editBtn.textContent = "Edit";
      editBtn.classList.add("edit-btn");

      editBtn.addEventListener(
        "click",
        function(){
          editTask(task.id);
        }
      );

      const deleteBtn =
      document.createElement("button");

      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener(
        "click",
        function(){
          deleteTask(task.id);
        }
      );

      actions.appendChild(completeBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      taskDiv.appendChild(taskText);
      taskDiv.appendChild(actions);

      taskList.appendChild(taskDiv);

    });

  }

  updateStats();

  if(typeof updateChart === "function"){
    updateChart();
  }

}

/* =========================
   DELETE TASK
========================= */

function deleteTask(id){

  tasks = tasks.filter(
    task => task.id !== id
  );

  saveTasks(tasks);
  renderTasks();

}

/* =========================
   TOGGLE TASK
========================= */

function toggleTask(id){

  tasks = tasks.map(function(task){

    if(task.id === id){

      return {
        ...task,
        completed: !task.completed
      };

    }

    return task;

  });

  saveTasks(tasks);
  renderTasks();

}

/* =========================
   EDIT TASK
========================= */

function editTask(id){

  const task =
  tasks.find(function(t){
    return t.id === id;
  });

  if(!task) return;

  const updatedText =
  prompt("Edit your task:", task.text);

  if(!updatedText || updatedText.trim() === ""){
    return;
  }

  task.text = updatedText.trim();

  saveTasks(tasks);
  renderTasks();

}

/* =========================
   UPDATE STATS
========================= */

function updateStats(){

  const total = tasks.length;

  const completed =
  tasks.filter(function(task){
    return task.completed;
  }).length;

  const pending = total - completed;

  const totalTasks =
  document.getElementById("total-tasks");

  const completedTasks =
  document.getElementById("completed-tasks");

  const pendingTasks =
  document.getElementById("pending-tasks");

  if(totalTasks){
    totalTasks.textContent = total;
  }

  if(completedTasks){
    completedTasks.textContent = completed;
  }

  if(pendingTasks){
    pendingTasks.textContent = pending;
  }

}