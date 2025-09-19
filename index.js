// need to create a variable for each input
let taskName = document.getElementById("taskName");
let category = document.getElementById("category");
let deadline = document.getElementById("deadline");
let taskStatus = document.getElementById("taskStatus");

let addTaskButton = document.getElementById("addTaskButton");

let taskList = document.getElementById("taskList");

// task list array
const masterTaskList = [];

// add task button functionality
addTaskButton.addEventListener("click", function () {
    let taskText = taskName.value;
    let taskCategory = category.value;
    let taskDeadline = deadline.value;
    let taskState = taskStatus.value;

    // see what these variables are
    console.log(taskCategory);
    console.log(taskDeadline);
    console.log(taskState);

    if (taskText ==="") {
        alert("Enter a task name");
        return;
    }

    else if (taskCategory === "Categories") {
        alert("Select a category");
        return;
    }

    else if (taskDeadline === "") {
        alert("Select a deadline");
        return;
    }

    else if (taskState === "Status") {
        alert("Select a status");
        return;
    }

    let listItem = document.createElement("li");

    // start adding attributes to listItem
    listItem.itemName = taskText;
    listItem.itemCategory = taskCategory;
    listItem.itemDeadline = taskDeadline;
    listItem.itemStatus = taskState;
    console.log(listItem.itemCategory);

    listItem.innerText = `Task name: ${listItem.itemName}
    Task category: ${listItem.itemCategory}
    Task deadline (YYYY-MM-DD): ${listItem.itemDeadline}
    Task Status: ${listItem.itemStatus}
    \n`;

    taskList.appendChild(listItem);

    // create a delete button
    let newDeleteButtonId = 'deleteButton_' + taskText;
    let newDeleteButton = document.createElement("BUTTON");
    newDeleteButton.textContent = "Delete Item";
    newDeleteButton.setAttribute("id", newDeleteButtonId);

    // add event listener here?
    newDeleteButton.addEventListener("click", function () {
        // let deletionElement = document.getElementById("newDeleteButtonId");
        taskList.removeChild(listItem);

    } );

    // append delete button to list item
    listItem.appendChild(newDeleteButton);

    // create an update menu

    const selectCategory = category.cloneNode(true);
    
    // add event listener here?
    selectCategory.addEventListener("click", function (event) {
        // console.dir(event);
        // console.log(`event.value = ${event.target.value}`)
        listItem.itemCategory = event.target.value;

    } );

    listItem.appendChild(selectCategory);

    // add task to array list
    masterTaskList.push(listItem);
    // console.dir(listItem);
    // console.log(masterTaskList);



});