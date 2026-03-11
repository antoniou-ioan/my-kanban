
let todo = [
    {id:1, desc: "eat", deadline: "10/3/2026"},
    {id:2, desc: "sleep", deadline: "10/3/2026"},
    {id:3, desc: "code", deadline: "10/3/2026"}
];
let doing = [];
let done = [];

function removeTaskFromList(task, list) {
    let index = list.indexOf(task);
   
    let temp1 = list.slice(0, index);
    let temp2 = list.slice(index + 1, list.length);
    let newList = temp1.concat(temp2);

    return newList;
}

function TodoToDoing(task) {
    todo = removeTaskFromList(task, todo);
    doing.push(task)
    render();
}

function DoingToDone(task) {
    doing = removeTaskFromList(task, doing);
    done.push(task);
    render();
}

function AddTask(task, list) {
    list.push(task);
    render();
}


const todoList = document.getElementById("todo-list");
const doingList = document.getElementById("doing-list");
const doneList = document.getElementById("done-list");




function render() {
    // todo-list
    todoList.innerHTML = "";
    let todoFragment = document.createDocumentFragment();
    todo.forEach(task => {
        let taskParagraph = document.createElement("p");
        let taskButton = document.createElement("button");
        taskButton.innerText = "move to doing"
        let buttonFunction = `TodoToDoing("${task}")`;
        taskButton.setAttribute("onclick", buttonFunction)
        taskParagraph.innerText = task.desc;
        taskParagraph.appendChild(taskButton);
        todoFragment.appendChild(taskParagraph)
    })
    todoList.appendChild(todoFragment);
    
    //doing-list
    doingList.innerHTML = "";
    let doingFragment = document.createDocumentFragment();
    doing.forEach(task => {
        let taskParagraph = document.createElement("p");
        let taskButton = document.createElement("button");
        taskButton.innerText = "move to done"
        let buttonFunction = `DoingToDone("${task}")`;
        taskButton.setAttribute("onclick", buttonFunction)
        taskParagraph.innerText = task.desc;
        taskParagraph.appendChild(taskButton);
        doingFragment.appendChild(taskParagraph)
    })
    doingList.appendChild(doingFragment);

    // done-list
    doneList.innerHTML = "";
    let doneFragment = document.createDocumentFragment();
    done.forEach(task => {
        let taskParagraph = document.createElement("p");
        let taskButton = document.createElement("button");
        taskButton.innerText = "delete"
        let buttonFunction = `removeTask("${task}")`;
        taskButton.setAttribute("onclick", buttonFunction)
        taskButton.classList.add("deleteBtn");
        taskParagraph.innerText = task.desc;
        taskParagraph.appendChild(taskButton);
        doneFragment.appendChild(taskParagraph)
    // doneList.innerHTML += "<p>" + task + "<button class=\"deleteBtn\" onclick=removeTask(\""+ task +"\",done)>delete</button></p>"
    })
    doneList.appendChild(doneFragment);
}

function removeTask(task){
    done = removeTaskFromList(task, done)
    render()
}


function enter(){
    console.log("test")
}


function addTaskBtn(){
    const input = document.getElementById("input");
    AddTask(input.value, todo)
    input.value = ""
    
}

render();
