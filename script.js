const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const taskName = document.getElementById("mainTask").value;
  const taskDate = document.getElementById("taskDate").value;
  const taskTime = document.getElementById("taskTime").value;

  if (!taskName) return alert("Please enter a task");

  // Create list item
  const li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${taskName} ${taskDate ? '| ' + taskDate : ''} ${taskTime ? '@ ' + taskTime : ''}</span>
    <div class="task-buttons">
      <button class="complete">✓</button>
      <button class="edit">✎</button>
      <button class="delete">🗑️</button>
    </div>
  `;

  taskList.appendChild(li);

  // Clear inputs
  document.getElementById("mainTask").value = '';
  document.getElementById("taskDate").value = '';
  document.getElementById("taskTime").value = '';
});

// Task Buttons Functionality
taskList.addEventListener("click", (e) => {
  const target = e.target;
  const li = target.closest("li");

  if (target.classList.contains("complete")) {
    li.querySelector(".task-text").classList.toggle("completed");
  }

  if (target.classList.contains("edit")) {
    const newTask = prompt("Edit your task:", li.querySelector(".task-text").innerText);
    if (newTask) li.querySelector(".task-text").innerText = newTask;
  }

  if (target.classList.contains("delete")) {
    li.remove();
  }
});
