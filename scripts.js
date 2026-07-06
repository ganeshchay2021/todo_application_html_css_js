// DOM Elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("item-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyTodo = document.querySelector(".empty-todo");
const dateElement = document.getElementById("date");
const filters = document.querySelectorAll(".filter");

let todos = [];
let currentFilter = "All";

addTaskBtn.addEventListener("click", function () {
    addTodo(taskInput.value);
});

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo(taskInput.value);
    }
});

// Fixed: Removed parentheses so it passes the reference instead of executing immediately
clearCompletedBtn.addEventListener("click", clearCompleted);

function addTodo(text) {
    if (text.trim() === "") return;

    const todo = {
        id: Date.now(),
        todo: text,
        isCompleted: false
    };

    todos.push(todo);
    saveTodos();
    renderTodo();
    taskInput.value = "";
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
    updateCountTodo();
    chechEmptyState();
}

function updateCountTodo() {
    let unCompletedTodoes = todos.filter((e) => !e.isCompleted);
    itemsLeft.textContent = `${unCompletedTodoes.length} item${unCompletedTodoes.length !== 1 ? "s" : ""} left`;
}

function chechEmptyState() {
    const filteredTodos = todosFilter(currentFilter);

    if (filteredTodos.length === 0) {
        emptyTodo.classList.remove("hidden");
    } else {
        emptyTodo.classList.add("hidden");
    }
}

function todosFilter(text) {
    if (text === "Active") {
        return todos.filter((e) => !e.isCompleted);
    } else if (text === "Completed") {
        return todos.filter((e) => e.isCompleted);
    } else {
        return todos;
    }
}

function renderTodo() {
    todosList.innerHTML = "";

    const filteredTodos = todosFilter(currentFilter);

    filteredTodos.forEach((todo) => {
        const todoItem = document.createElement("li");
        todoItem.classList.add("todo-item");
        
        // Fixed: changed todo.completed to todo.isCompleted
        if (todo.isCompleted) todoItem.classList.add("completed");

        const checkboxContainer = document.createElement("label");
        checkboxContainer.classList.add("checkbox-container");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo-checkbox");
        
        // Fixed: changed todo.completed to todo.isCompleted
        checkbox.checked = todo.isCompleted;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const checkmark = document.createElement("span");
        checkmark.classList.add("checkmark");

        checkboxContainer.appendChild(checkbox);
        checkboxContainer.appendChild(checkmark);

        const todoText = document.createElement("span");
        todoText.classList.add("todo-item-text");
        todoText.textContent = todo.todo;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        todoItem.appendChild(checkboxContainer);
        todoItem.appendChild(todoText);
        todoItem.appendChild(deleteBtn);

        todosList.appendChild(todoItem);
    });
}

function clearCompleted() {
    todos = todos.filter((todo) => !todo.isCompleted);
    saveTodos();
    renderTodo(); // Fixed: changed from renderTodos()
}

function toggleTodo(id) {
    todos = todos.map((todo) => {
        if (todo.id === id) {
            // Fixed: Corrected property capitalization to match isCompleted
            return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo; // Fixed: Ensuring non-matching items are safely returned
    });
    saveTodos();
    renderTodo();
}

function deleteTodo(id) {
    todos = todos.filter((e) => e.id !== id);
    saveTodos();
    renderTodo();
}

function loadTodos() {
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    }

    renderTodo();
}

filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        setActiveFilter(filter.getAttribute("data-filter"));
    });
});

function setActiveFilter(filter) {
    currentFilter = filter;

    filters.forEach((item) => {
        if (item.getAttribute("data-filter") === filter) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    renderTodo(); // Fixed: changed from renderTodos()
    chechEmptyState();
}

window.addEventListener("DOMContentLoaded", () => {
    loadTodos();
    updateCountTodo();
    chechEmptyState();
    renderTodo();
});