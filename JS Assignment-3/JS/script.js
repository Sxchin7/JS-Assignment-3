let addTaskBtn = document.getElementById("addTaskBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
addTaskBtn.addEventListener("click", function () {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    let span = document.createElement("span");
    span.innerText = taskText;

    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.addEventListener("click", function () {
        taskList.removeChild(li);
    });
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
    taskInput.value = "";
});
