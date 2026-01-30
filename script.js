let taskList = document.getElementById("taskList");

function addTask() {
  let taskText = document.getElementById("task").value;
  let date = document.getElementById("date").value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `${taskText} (Due: ${date})`;

  let doneBtn = document.createElement("button");
  doneBtn.innerText = "Done";
  doneBtn.onclick = function () {
    li.classList.toggle("completed");
  };

  li.appendChild(doneBtn);
  taskList.appendChild(li);

  document.getElementById("task").value = "";
  document.getElementById("date").value = "";
}
