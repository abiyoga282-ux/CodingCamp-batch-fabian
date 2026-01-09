const form = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("deleteAll");

let todos = [];

// render todo list
function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos.filter(todo => {
    if (filter.value === "completed") return todo.completed;
    if (filter.value === "pending") return !todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `
      <tr>
        <td colspan="4" class="p-4 text-slate-400">No task found</td>
      </tr>`;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    todoList.innerHTML += `
      <tr class="border-b border-slate-700">
        <td class="p-2">${todo.text}</td>
        <td class="p-2">${todo.date}</td>
        <td class="p-2 ${todo.completed ? 'status-done' : 'status-pending'}">
          ${todo.completed ? 'Done' : 'Pending'}
        </td>
        <td class="p-2">
          <button onclick="toggleTodo(${index})"
            class="bg-green-500 px-2 py-1 rounded text-xs
                   hover:bg-green-600 transition">
            ✓
          </button>
          <button onclick="deleteTodo(${index})"
            class="bg-red-500 px-2 py-1 rounded text-xs ml-1
                   hover:bg-red-600 transition">
            ✕
          </button>
        </td>
      </tr>
    `;
  });
}

// add todo
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (todoInput.value === "" || dateInput.value === "") {
    alert("Please fill all fields!");
    return;
  }

  todos.push({
    text: todoInput.value,
    date: dateInput.value,
    completed: false
  });

  todoInput.value = "";
  dateInput.value = "";
  renderTodos();
});

// toggle status
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// delete one
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// delete all
deleteAll.addEventListener("click", () => {
  todos = [];
  renderTodos();
});

// filter
filter.addEventListener("change", renderTodos);