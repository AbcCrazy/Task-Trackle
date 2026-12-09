const templateTask = document.querySelector("#taskTemplate");
const taskArea = document.getElementById("taskArea");
const newTaskButton = document.getElementById("newTaskButton");
const newTaskNameField = document.getElementById("newTaskNameField");
const clearTasksButton = document.getElementById("clearTasksButton");

newTaskButton.addEventListener("click", function() {
    const content = newTaskNameField.value
    if (content.trim() === "") {
        alert("Field cannot be left empty")
        return
    }
    newTask(content);
    newTaskNameField.value = ""
    appendToTasks(content);
    console.log(localStorage.getItem("tasks"))
});

function newTask(name) {
const clone = templateTask.content.cloneNode(true);
clone.querySelector(".taskTitle").textContent = name;
taskArea.appendChild(clone);
};

function appendToTasks(newTask) {
    const savedTask = localStorage.getItem("tasks");
    const tasks = savedTask ? JSON.parse(savedTask) : [];
    
    tasks.push(newTask)

    localStorage.setItem("tasks", JSON.stringify(tasks))
}

const loadedTasks = localStorage.getItem("tasks");

for (const task of JSON.parse(loadedTasks) || []) {
    newTask(task)
}

clearTasksButton.addEventListener("click", function() {
    localStorage.setItem("tasks", "[]");
    const taskElements = taskArea.querySelectorAll('.task')
    console.log(taskElements)
    for (const taskElement of taskElements) {
        taskElement.remove()
    };
});

taskArea.addEventListener("click", function(event) {
    const deleteButton = event.target.closest(".deleteTaskButton");
    if (deleteButton) {
        deleteButton.closest(".task").remove();
    };
});