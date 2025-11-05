const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

let todos = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  const newTodo = { text, done: false };
  todos.push(newTodo);
  input.value = "";

  renderTodos();
});

function renderTodos() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No Task yet 🙂!";
    list.appendChild(emptyMsg);
    return;
  }

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = todo.text;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = todo.done ? "🤩Done" : "⬜";
    doneBtn.title = todo.done ? "Mark as undone" : "Mark as done";
    doneBtn.addEventListener("click", () => toggleDone(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.title = "Delete this task";
    deleteBtn.addEventListener("click", () => deleteTodo(index));

    actions.appendChild(doneBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

function toggleDone(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}
