let todoList = [];
// displayItems();
let inputElement = document.querySelector("#inputBox");
let todoItems = document.querySelector("div");

function addTodo() {
    let todoItem = inputElement.value;
    todoList.push(todoItem);
    inputElement.value = "";
    displayItems();
}

function displayItems() {
    let newHtml = "";
    for (let item of todoList) {
        newHtml += `<div>
      <span>${item}</span> 
      <button>Delete</button>
      </div>`;
    }
    todoItems.innerHTML = newHtml;

}