const updateTodoContainer = document.querySelector(".update-todo");
const todoSearch = document.querySelector("#todo-search");
const addTodoToggle = document.querySelector("#add-todo-toggle");
const cancelCreateBtn = document.querySelector("#cancel-create-btn");
const createTodoForm = document.querySelector("#create-todo-form");
const emptyState = document.querySelector("#empty-state");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

// Theme initialization
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeIcon) {
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

const savedTheme = localStorage.getItem("todo-theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("todo-theme", next);
    applyTheme(next);
  });
}

// Search filtering
if (todoSearch) {
  todoSearch.addEventListener("input", () => {
    const query = todoSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    document.querySelectorAll(".todo").forEach((todo) => {
      const searchableText = `${todo.dataset.title ?? ""} ${todo.dataset.description ?? ""}`.toLowerCase();
      const matches = searchableText.includes(query);
      todo.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  });
}

// Toggle create form
function setCreateFormOpen(isOpen) {
  if (!createTodoForm || !addTodoToggle) return;
  createTodoForm.hidden = !isOpen;
  addTodoToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    createTodoForm.elements.title.focus();
  }
}

if (addTodoToggle && createTodoForm) {
  addTodoToggle.addEventListener("click", () => {
    setCreateFormOpen(createTodoForm.hidden);
  });
}

if (cancelCreateBtn) {
  cancelCreateBtn.addEventListener("click", () => {
    setCreateFormOpen(false);
    createTodoForm?.reset();
  });
}

// Update modal
function closeUpdateBox() {
  if (updateTodoContainer) {
    updateTodoContainer.style.display = "none";
  }
}

function updateTodo(todo) {
  if (!updateTodoContainer || !todo) return;

  const form = document.createElement("form");
  form.action = `/todo/${encodeURIComponent(todo.dataset.id ?? "")}`;
  form.method = "post";

  const heading = document.createElement("h3");
  heading.className = "modal-title";
  heading.textContent = "Edit Task";

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.name = "title";
  titleInput.value = todo.dataset.title ?? "";
  titleInput.placeholder = "Task title";
  titleInput.required = true;

  const descriptionInput = document.createElement("textarea");
  descriptionInput.name = "description";
  descriptionInput.rows = 4;
  descriptionInput.placeholder = "Task description (optional)";
  descriptionInput.value = todo.dataset.description ?? "";

  const actions = document.createElement("div");
  actions.className = "modal-actions";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "btn btn-ghost";
  closeButton.textContent = "Cancel";
  closeButton.addEventListener("click", closeUpdateBox);

  const updateButton = document.createElement("button");
  updateButton.type = "submit";
  updateButton.className = "btn btn-primary";
  updateButton.textContent = "Save Changes";

  actions.append(closeButton, updateButton);
  form.append(heading, titleInput, descriptionInput, actions);
  updateTodoContainer.replaceChildren(form);
  updateTodoContainer.style.display = "flex";
  titleInput.focus();
}

if (updateTodoContainer) {
  updateTodoContainer.addEventListener("click", (event) => {
    if (event.target === updateTodoContainer) {
      closeUpdateBox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeUpdateBox();
  }
});

document.querySelectorAll(".edit-todo").forEach((button) => {
  button.addEventListener("click", () => updateTodo(button.closest(".todo")));
});

window.removeTodo = async function removeTodo(id) {
  const response = await fetch(`/todo/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (response.ok) {
    window.location.reload();
  } else {
    alert("Could not remove todo");
  }
};
