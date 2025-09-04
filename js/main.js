const form = document.querySelector(".form"); // форма
const taskInput = document.querySelector("#taskInput"); // ввод данных
const TasksList = document.querySelector(".todo-tasks-list"); // список задач

// const Tasks = [];
form.addEventListener("submit", addTask);
TasksList.addEventListener("click", deleteTask);
TasksList.addEventListener("click", doneTasks);

function addTask(event) {
  event.preventDefault();

  const taskInputText = taskInput.value; // получем текст из формы

  let taskHTML = `
                      <li class="todo-tasks-list-item">
                        <p class="list-item-text">
                          ${taskInputText}
                        </p>
                        <div class="list-item-buttons">
                          <button class="list-item-button" id="done">
                            <img src="./img/Check.svg" alt="отметить задачу" class="button-img">
                          </button>
                          <button class="list-item-button" id="delete">
                            <img src="./img/delete.svg" alt="удалить задачу" class="button-img">
                          </button>
                        </div>
                      </li>
                    `;

  TasksList.insertAdjacentHTML("afterbegin", taskHTML);

  taskInput.value = "";
  taskInput.focus();

  if (TasksList.children.length > 1) {
    document.querySelector("#todo-empty").classList.add("none");
  }
}

function deleteTask(event) {
  if (event.target.id !== "delete") {
    return;
  }

  const parentNode = event.target.closest(".todo-tasks-list-item"); // выбираем всю карточку
  parentNode.remove(); // удаляем карточку

  if (TasksList.children.length <= 1) {
    document.querySelector("#todo-empty").classList.remove("none");
  }
}

function doneTasks(event) {
  if (event.target.id !== "done") {
    return;
  }

  const parentNode = event.target.closest(".todo-tasks-list-item");
  parentNode.querySelector(".list-item-text").classList.toggle("done");
}
