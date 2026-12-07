const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');
const completedCountEl = document.getElementById('completed-count');
const uncompletedCountEl = document.getElementById('uncompleted-count');

let tasks = [];

function updateCounters() {
  const completed = tasks.filter((task) => task.completed).length;
  completedCountEl.textContent = completed;
  uncompletedCountEl.textContent = tasks.length - completed;
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = `task-item ${task.completed ? 'completed' : ''}`;
  li.dataset.id = task.id;

  li.innerHTML = `
    <div class="task-left">
      <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
      <span class="task-text"></span>
    </div>
    <div class="task-actions">
      <button class="action-button delete-button">Delete</button>
      <button class="action-button edit-button">Edit</button>
    </div>
  `;

  li.querySelector('.task-text').textContent = task.text;

  return li;
}

function renderTasks() {
  taskList.innerHTML = '';
  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task));
  });

  taskList.appendChild(fragment);
  updateCounters();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false,
  });

  taskInput.value = '';
  renderTasks();
}

taskList.addEventListener('click', (e) => {
  const taskItem = e.target.closest('.task-item');
  if (!taskItem) return;

  const taskId = Number(taskItem.dataset.id);

  if (e.target.classList.contains('delete-button')) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
  }

  if (e.target.classList.contains('edit-button')) {
    const task = tasks.find((t) => t.id === taskId);
    const newText = prompt('Edit task:', task.text);

    if (newText?.trim()) {
      task.text = newText.trim();
      renderTasks();
    }
  }
});

taskList.addEventListener('change', (e) => {
  if (!e.target.classList.contains('task-checkbox')) return;

  const taskId = Number(e.target.closest('.task-item').dataset.id);
  const task = tasks.find((t) => t.id === taskId);

  if (task) {
    task.completed = e.target.checked;
    renderTasks();
  }
});

addButton.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

renderTasks();
