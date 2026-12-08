const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');
const completedCount = document.getElementById('completed-count');
const uncompletedCount = document.getElementById('uncompleted-count');

let tasks = [];

function closeAllEditing() {
  let hasChanges = false;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].isEditing) {
      tasks[i].isEditing = false;
      hasChanges = true;
    }
  }
  return hasChanges;
}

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

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    if (task.isEditing) {
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'edit-input';
      editInput.value = task.text;

      const saveButton = document.createElement('button');
      saveButton.className = 'action-button save-button';
      saveButton.textContent = 'Save';

      const cancelButton = document.createElement('button');
      cancelButton.className = 'action-button cancel-button';
      cancelButton.textContent = 'Cancel';

      function saveEdit() {
        const newText = editInput.value.trim();
        if (newText !== '') {
          task.text = newText;
          task.isEditing = false;
          renderTasks();
        }
      }

      saveButton.onclick = function (event) {
        event.stopPropagation();
        saveEdit();
      };

      cancelButton.onclick = function (event) {
        event.stopPropagation();
        task.isEditing = false;
        renderTasks();
      };

      editInput.onclick = function (event) {
        event.stopPropagation();
      };

      editInput.onkeydown = function (event) {
        if (event.key === 'Enter') {
          saveEdit();
        } else if (event.key === 'Escape') {
          task.isEditing = false;
          renderTasks();
        }
      };

      leftDiv.appendChild(editInput);
      actionsDiv.appendChild(saveButton);
      actionsDiv.appendChild(cancelButton);

      setTimeout(() => editInput.focus(), 0);
    } else {
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      checkbox.onclick = function (event) {
        event.stopPropagation();
        closeAllEditing();
        task.completed = checkbox.checked;
        renderTasks();
      };

      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;

      leftDiv.appendChild(checkbox);
      leftDiv.appendChild(span);

      const deleteButton = document.createElement('button');
      deleteButton.className = 'action-button delete-button';
      deleteButton.textContent = 'Delete';
      deleteButton.onclick = function (event) {
        event.stopPropagation();
        closeAllEditing();
        tasks.splice(i, 1);
        renderTasks();
      };

      const editButton = document.createElement('button');
      editButton.className = 'action-button edit-button';
      editButton.textContent = 'Edit';
      editButton.onclick = function (event) {
        event.stopPropagation();
        closeAllEditing();
        task.isEditing = true;
        renderTasks();
      };

      actionsDiv.appendChild(deleteButton);
      actionsDiv.appendChild(editButton);
    }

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

  closeAllEditing();

  tasks.push({
    text: text,
    completed: false,
    isEditing: false
  });

  taskInput.value = '';
  renderTasks();
}

addButton.onclick = function (event) {
  event.stopPropagation();
  addTask();
};

taskInput.onkeydown = function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
};

taskInput.onfocus = function () {
  if (closeAllEditing()) {
    renderTasks();
  }
};

document.addEventListener('click', function () {
  if (closeAllEditing()) {
    renderTasks();
  }
});

renderTasks();
