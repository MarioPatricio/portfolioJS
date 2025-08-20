console.log("olá, JS está funcionando.");

let formID = document.getElementById("form");
let inputId = document.getElementById("input");
let listId = document.getElementById("list");

formID.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("I'm calling the function!");
    console.log(inputId.value);
    const listItem = document.createElement("li");
    listItem.innerText = inputId.value;
    listId.appendChild(listItem);
    inputId.value = "";
});