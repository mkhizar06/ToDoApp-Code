const updateTodoContainer = document.querySelector(".update-todo");
const todoSearch = document.querySelector("#todo-search");
const addTodoToggle = document.querySelector("#add-todo-toggle");
const createTodoForm = document.querySelector("#create-todo-form");

if (todoSearch) {
  todoSearch.addEventListener("input", () => {
    const query = todoSearch.value.trim().toLowerCase();

    document.querySelectorAll(".todo").forEach((todo) => {
      const searchableText = `${todo.dataset.title ?? ""} ${todo.dataset.description ?? ""}`.toLowerCase();
      todo.hidden = !searchableText.includes(query);
    });
  });
}

if (addTodoToggle && createTodoForm) {
  addTodoToggle.addEventListener("click", () => {
    createTodoForm.hidden = !createTodoForm.hidden;
    addTodoToggle.setAttribute("aria-expanded", String(!createTodoForm.hidden));

    if (!createTodoForm.hidden) {
      createTodoForm.elements.title.focus();
    }
  });
}

function closeUpdateBox() {
  if (updateTodoContainer) {
    updateTodoContainer.style.display = "none";
  }
}

function updateTodo(todo) {
  if (!updateTodoContainer) return;

  const form = document.createElement("form");
  form.action = `/todo/${encodeURIComponent(todo.dataset.id ?? "")}`;
  form.method = "post";

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.name = "title";
  titleInput.value = todo.dataset.title ?? "";
  titleInput.required = true;

  const descriptionInput = document.createElement("textarea");
  descriptionInput.name = "description";
  descriptionInput.rows = 5;
  descriptionInput.cols = 40;
  descriptionInput.value = todo.dataset.description ?? "";

  const updateButton = document.createElement("button");
  updateButton.type = "submit";
  updateButton.textContent = "Update";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "Close";
  closeButton.addEventListener("click", closeUpdateBox);

  form.append(titleInput, descriptionInput, updateButton);
  updateTodoContainer.replaceChildren(form, closeButton);
  updateTodoContainer.style.display = "flex";
}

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
