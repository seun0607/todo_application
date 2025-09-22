// Default schedules
const schedules = {
  morning: [
    "Wake Up",
    "Pray",
    "Brush Teeth",
    "Bath",
    "Cook",
    "Eat",
    "Get Dressed",
    "Head Out"
  ],
  weekend: [
    "Sleep In",
    "Brunch",
    "Do Laundry",
    "Go Shopping",
    "Hang Out with Friends",
    "Watch a Movie",
    "Plan Next Week"
  ]
};

const todoList = document.getElementById("todo-list");
const scheduleSelect = document.getElementById("schedule-select");
const newTaskInput = document.getElementById("new-task");
const addTaskBtn = document.getElementById("add-task");
const resetBtn = document.getElementById("reset");

// Render tasks
function renderTasks(scheduleName) {
  todoList.innerHTML = "";
  schedules[scheduleName].forEach((task, index) => {
    const li = document.createElement("li");

    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = task;

    // Edit task on double click
    span.addEventListener("dblclick", () => {
      const input = document.createElement("input");
      input.type = "text";
      input.value = task;
      span.replaceWith(input);
      input.focus();

      input.addEventListener("blur", () => {
        schedules[scheduleName][index] = input.value;
        renderTasks(scheduleName);
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          input.blur();
        }
      });
    });

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        li.classList.add("checked");
      } else {
        li.classList.remove("checked");
      }
    });

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(span);

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.addEventListener("click", () => {
      schedules[scheduleName].splice(index, 1);
      renderTasks(scheduleName);
    });

    li.appendChild(taskDiv);
    li.appendChild(delBtn);

    todoList.appendChild(li);
  });
}

// Add new task
addTaskBtn.addEventListener("click", () => {
  const value = newTaskInput.value.trim();
  const scheduleName = scheduleSelect.value;
  if (value) {
    schedules[scheduleName].push(value);
    newTaskInput.value = "";
    renderTasks(scheduleName);
  }
});

// Reset checklist
resetBtn.addEventListener("click", () => {
  const checkboxes = document.querySelectorAll("#todo-list input[type='checkbox']");
  checkboxes.forEach(cb => {
    cb.checked = false;
    cb.parentElement.parentElement.classList.remove("checked");
  });
});

// Switch schedule
scheduleSelect.addEventListener("change", () => {
  renderTasks(scheduleSelect.value);
});

// Initial render
renderTasks(scheduleSelect.value);