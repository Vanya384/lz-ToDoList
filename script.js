const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');
const completedCount = document.getElementById('completed-count');
const uncompletedCount = document.getElementById('uncompleted-count');

let tasks = [];

function updateCounters() {
  let completed = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completed++;
    }
  }

  completedCount.textContent = completed;
  uncompletedCount.textContent = tasks.length - completed;
}

function renderTasks() {
  taskList.innerHTML = '';

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) {
      li.classList.add('completed');
    }

    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.onclick = function () {
      task.completed = checkbox.checked;
      renderTasks();
    };

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    const deleteButton = document.createElement('button');
    deleteButton.className = 'action-button delete-button';
    deleteButton.textContent = 'Delete';
    deleteButton.onclick = function () {
      tasks.splice(i, 1);
      renderTasks();
    };

    const editButton = document.createElement('button');
    editButton.className = 'action-button edit-button';
    editButton.textContent = 'Edit';
    editButton.onclick = function () {
      const newText = prompt('Edit task:', task.text);
      if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        renderTasks();
      }
    };

    actionsDiv.appendChild(deleteButton);
    actionsDiv.appendChild(editButton);

    li.appendChild(leftDiv);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);
  }

  updateCounters();
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') {
    return;
  }

  tasks.push({
    text: text,
    completed: false
  });

  taskInput.value = '';
  renderTasks();
}

addButton.onclick = addTask;

taskInput.onkeydown = function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
};

renderTasks();
