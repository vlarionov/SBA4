// need to create a variable for each input
let taskName = document.getElementById("taskName");
let category = document.getElementById("category");
let deadline = document.getElementById("deadline");
let taskStatus = document.getElementById("taskStatus");

let addTaskButton = document.getElementById("addTaskButton");

let taskList = document.getElementById("taskList");

// variables for filter
let filteredTaskList = document.getElementById("filteredTaskList");
let taskCategoryFilter = document.getElementById("taskCategoryFilter");
let taskStatusFilter = document.getElementById("taskStatusFilter");
let filterTasksCategoryButton = document.getElementById("filterTasksCategoryButton");
let filterTasksStatusButton = document.getElementById("filterTasksStatusButton");
let clearFilterButton = document.getElementById("clearFilterButton");

// master task list
const masterTaskList = [];

// filtered task list array
const displayTaskList = [];

// date variables
var today = new Date();
var dd = String(today.getDate()).padStart(2, '0');
var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
var yyyy = today.getFullYear();

today = yyyy + '-' + mm + '-' + dd  ;

// check if date has passed function
var dateInPast = function(firstDate, secondDate) {
  if (firstDate < secondDate ) {
    return true;
  }

  return false;
};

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

    // let listItem = document.createElement("li");
    //let listItem = {};
    let listItem = document.createElement("div");

    // start adding attributes to listItem
    listItem.itemName = taskText;
    listItem.itemCategory = taskCategory;
    listItem.itemDeadline = taskDeadline;
    listItem.itemStatus = taskState;
    // console.log(listItem.itemCategory);

    // can skip this part entirely
    listItem.innerText = `Task name: ${listItem.itemName}
    Task category: ${listItem.itemCategory}
    Task deadline (YYYY-MM-DD): ${listItem.itemDeadline}
    Task Status: ${listItem.itemStatus}
    \n`;

    // don't need this
    // taskList.appendChild(listItem);

    // create a delete button
    // don't need this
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

    // const selectCategory = category.cloneNode(true);
    const selectCategory = taskStatus.cloneNode(true);
    
    // add event listener here?
    selectCategory.addEventListener("click", function (event) {
        // console.dir(event);
        // console.log(`event.value = ${event.target.value}`)
        // this updates the value but does not change the inner text!!
        // need to refactor code to display differently
        listItem.itemCategory = event.target.value;
        console.log(listItem.itemCategory);
        console.log(listItem.innerText);
        
        // this does not work
        // update inner text for display
        // listItem.innerText = `Task name: ${listItem.itemName}
        // Task category: ${listItem.itemCategory}
        // Task deadline (YYYY-MM-DD): ${listItem.itemDeadline}
        // Task Status: ${listItem.itemStatus}
        // \n`;

    } );

    listItem.appendChild(selectCategory);

    // add task to array list
    masterTaskList.push(listItem);
    // console.dir(listItem);
    // console.log(masterTaskList);
    taskList.appendChild(listItem);

    // call display function
    displayListFunc (masterTaskList)


});

// Display task function 

// what I need to do is create an array filled with items that fit the filter
// and then appaend the array elements as children to the ul object??
//   actually forget the above part, dont append children to the ul object,
//   just print directly from the array

// just have the code run here
// let rowItem = document.createElement("tr");
// let rowElement = document.createElement("td");
// rowElement.innerText = "TEST";
// rowItem.appendChild(rowElement);

// rowElement = document.createElement("td");
// rowElement.innerText = "TEST2";
// rowItem.appendChild(rowElement);

// rowElement = document.createElement("td");
// rowElement.innerText = "TEST3";
// rowItem.appendChild(rowElement);

// rowElement = document.createElement("td");
// rowElement.innerText = "TEST4";
// rowItem.appendChild(rowElement);

// filteredTaskList.appendChild(rowItem);

// getting attributes from object
function createRow (listItem, rowItem) {
    let rowElement = document.createElement("td");
    rowElement.innerText = listItem.itemName;
    rowItem.appendChild(rowElement);

    rowElement = document.createElement("td");
    rowElement.innerText = listItem.itemCategory;
    rowItem.appendChild(rowElement);

    rowElement = document.createElement("td");
    rowElement.innerText = listItem.itemDeadline;
    rowItem.appendChild(rowElement);

    rowElement = document.createElement("td");
    rowElement.innerText = listItem.itemStatus;
    //--------------------------------------
    // const selectCategory = category.cloneNode(true);
    const selectCategory = taskStatus.cloneNode(true);
    
    // add event listener here?
    selectCategory.addEventListener("click", function (event) {
        // console.dir(event);
        // console.log(`event.value = ${event.target.value}`)
        // this updates the value but does not change the inner text!!
        // need to refactor code to display differently
        // listItem.itemCategory = event.target.value;
        // console.log(listItem.itemCategory);
        // console.log(listItem.innerText);
        
        if (event.target.value != "Status") {
            listItem.itemStatus = event.target.value;
            // call display function
            displayListFunc (masterTaskList);
        }

    } );
    //--------------------------------------
    rowElement.appendChild(selectCategory);


    rowItem.appendChild(rowElement);
}

// display function 
function displayListFunc (displayTaskList) {
    // clear table 
    while (filteredTaskList.childNodes.length > 2) {
        filteredTaskList.removeChild(filteredTaskList.lastChild);
        }

    // populate table
    for (let item of displayTaskList) {
        // add item to table
        let rowItem = document.createElement("tr");

        // console.log(item.itemDeadline)
        // console.log(today)
        // update status of item if overdue
        if (dateInPast( item.itemDeadline , today) == true) {
            // console.log('date has passed')
            // console.log(item.itemDeadline)
            // console.log(today)
            item.itemStatus = "Overdue";
        }

        createRow (item, rowItem)

        filteredTaskList.appendChild(rowItem);
    }
}

// filtering functions 
filterTasksCategoryButton.addEventListener("click", function () {

    let taskFilterCategory = taskCategoryFilter.value;
    // console.log(taskFilterCategory)
    if (taskFilterCategory =="Categories") {
        alert("Enter a category filter");
        return;
    }

    // clear filtered array

    // displayTaskList = [];
    displayTaskList.length = 0;

    // populate filtered array
    for (let item of masterTaskList) {
        // console.log(item.itemCategory);
        // console.log(`item = ${item}`)
        if ( item.itemCategory == taskFilterCategory) {
            displayTaskList.push(item);
        }
    }

    // append array to table
    displayListFunc(displayTaskList);
}) ; 

filterTasksStatusButton.addEventListener("click", function () {

    let taskFilterStatus = taskStatusFilter.value;
    // console.log(taskFilterCategory)
    if (taskFilterStatus =="Status") {
        alert("Enter a status filter");
        return;
    }

    // clear filtered array

    // displayTaskList = [];
    displayTaskList.length = 0;

    // populate filtered array
    for (let item of masterTaskList) {
        // console.log(item.itemCategory);
        // console.log(`item = ${item}`)
        if ( item.itemStatus == taskFilterStatus) {
            displayTaskList.push(item);
        }
    }

    // append array to table
    displayListFunc(displayTaskList);
}) ; 

// clear filter

clearFilterButton.addEventListener("click", function () { 
    displayListFunc (masterTaskList);
});