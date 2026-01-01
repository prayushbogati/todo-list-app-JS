const addBtn = document.querySelector('.addBtn');
const clearBtn = document.querySelector('.clearBtn');
const listItems = document.querySelector('.listItems');

const createTodos = (taskText = "") => {
    const existingInputs = document.querySelectorAll('.listItems input[type="text"]');

    for (const input of existingInputs) {
        if (input.value.trim() === "") {
            alert("fill the current task first!");
            input.focus();
            return;
        }
    }

    const todoItem = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";

    const inputText = document.createElement('input');
    inputText.type = "text";
    inputText.placeholder = "enter task";
    inputText.value = taskText;

    const delBtn = document.createElement('button');
    delBtn.type = "button";
    delBtn.textContent = "X";

    todoItem.append(checkbox, inputText, delBtn);

    // to save checked/unchecked in localStorage
    checkbox.addEventListener('change', () => {
        inputText.classList.toggle('strike');
        saveToLocalStorage();
    })

    // to save todos to localStorage 
    inputText.addEventListener('change', () => {
        inputText.placeholder = inputText.value;
        saveToLocalStorage();
    })
    
    // to un-focus the input field when enter's pressed
    inputText.addEventListener('keydown', (e) => {
        if (e.key === "Enter") {
            inputText.blur();
        }
    })

    // to delete a todo and also from localStorage
    delBtn.addEventListener('click', () => {
        listItems.removeChild(todoItem);
        saveToLocalStorage();
    })

    listItems.appendChild(todoItem);
}


// function to save to localStorage
const saveToLocalStorage = () => {
    const todos = [];
    const todoItems = document.querySelectorAll('.listItems li');

    todoItems.forEach(item => {
        const taskText = item.querySelector("input[type='text']");
        const isChecked = item.querySelector("input[type='checkbox']");
        todos.push({ text: taskText.value, checked: isChecked.checked })

        localStorage.setItem("tasks", JSON.stringify(todos));
    })
}

// clear all todos
clearBtn.addEventListener('click', () => {
    const confirmClear = window.confirm("Are you sure to clear all items?");
    if (confirmClear) {
        listItems.innerHTML = "";
    }
    else {
        window.alert("Clear action canceled.");
    }
})

const loadItems = () => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task) => {
        createTodos(task.text);
        if (task.checked) {
            const lastItem = listItems.lastElementChild;
            lastItem.querySelector("input[type='checkbox']").checked = true;
            lastItem.querySelector("input[type='text']").classList.add("strike");
        }
    })
}

addBtn.addEventListener('click', () => {
    createTodos();
});

loadItems();