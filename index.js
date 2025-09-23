// need to create a variable for each input
let taskName = document.getElementById("taskName");
let category = document.getElementById("category");
let deadline = document.getElementById("deadline");
let taskStatus = document.getElementById("taskStatus");

let addTaskButton = document.getElementById("addTaskButton");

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
   
    const selectCategory = taskStatus.cloneNode(true);
    
    // add event listener here?
    selectCategory.addEventListener("click", function (event) {
   
        listItem.itemCategory = event.target.value;
      
    } );

    listItem.appendChild(selectCategory);

    // add task to array list
    masterTaskList.push(listItem);

    // call display function
    displayListFunc (masterTaskList)


});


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

        // update status of item if overdue
        if (dateInPast( item.itemDeadline , today) == true) {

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