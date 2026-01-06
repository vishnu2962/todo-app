const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  const buttonDiv = document.createElement("div");
  buttonDiv.className = "buttons";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.className = "done";
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.className = "edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit task", span.textContent);
    if (newText && newText.trim() !== "") {
      span.textContent = newText;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "delete";
  deleteBtn.onclick = () => {
    li.remove();
  };

  buttonDiv.append(completeBtn, editBtn, deleteBtn);
  li.append(span, buttonDiv);
  taskList.appendChild(li);

  taskInput.value = "";
}
