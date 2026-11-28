let taskInput = document.getElementById("task-input");            
let addButton = document.getElementById("add-button");            
let taskList = document.getElementById("task-list");              
let completedCount = document.getElementById("completed-count");   
let uncompletedCount = document.getElementById("uncompleted-count"); 

let tasks = [];

function upCounters() {
    let completed = tasks.filter(task => task.completed).length;
    let uncompleted = tasks.length - completed; //количество невыполненных равняется результату разницы всех и выполненных
    completedCount.textContent = completed;
    uncompletedCount.textContent = uncompleted;
}

function doTask() {
  taskList.innerHTML = ""; //чтобы задачи не дублировались освобождаем весь список
  tasks.forEach(task => { //для каждой задачи из массива создаем свою разметку
    li = document.createElement("li"); //даем тег
    li.className = `task-item ${task.completed ? "completed" : ""}`; //класс
    ///////////
    leftDiv = document.createElement("div");
    leftDiv.className = "task-left";
    //
    checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed; //делаем или убираем галочку
    checkbox.addEventListener("click", () => statusTask(task.id)); //при клике на чекбокс меняем статус галочки
    //
    span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text; //текст задачи
    //
    leftDiv.appendChild(checkbox); //закидываем все в левый блок
    leftDiv.appendChild(span);
    ///////
    rightDiv = document.createElement("div"); 
    rightDiv.className = "task-actions";  
    //
    deleteButton = document.createElement("button");
    deleteButton.className = "action-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));//при клике удаляем задачу по id
    //
    editButton = document.createElement("button");
    editButton.className = "action-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editTask(task.id));//при клике редактируем задачу под id
    //
    rightDiv.appendChild(deleteButton); //обе кнопки закидываем в правый блок
    rightDiv.appendChild(editButton);
    ////
    li.appendChild(leftDiv);//левый и правый блок соединяем в один элемент
    li.appendChild(rightDiv);
    //////
    taskList.appendChild(li);//добавляем полученную строку(задачу) в общий список
  });

  upCounters();//соответсвенно меняем счётчики 
}

function addTask() {
  text = taskInput.value; 

  if (text === "") { // Если поле пустое, прерываем функцию
    return;
  }

  newTask = {
    id: Date.now(),   // уникальный id
    text: text,       // Текст задачи
    completed: false  
  };

  tasks.push(newTask);//добавляем задачу
  taskInput.value = "";//очищаем поле ввода после добавления задачи в список
  doTask();
}

function statusTask(id) {

    tasks = tasks.map(task =>//находим задачу с нужным айди и меняем ее статус
        task.id === id ? { ...task, completed: !task.completed } : task
    );
  doTask();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id); //оставляем в списке только те задачи,id которых не совпали с заданным
    doTask();
}

function editTask(id) {
    task = tasks.find(t => t.id === id);

    if (!task) {//если задача не найдена
        return;
    }

    taskInput.value = task.text; 
    taskInput.focus();//сразу открываем поле для работы с текстом задачи
    deleteTask(id);//удаляем старую запись из списка
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {//по нажатию кнопки enter задача вводится в список
  if (e.key === "Enter") {
    addTask();
  }
});
