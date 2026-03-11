const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const value = todoInput.value.trim();
    if (value === '') return;

    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `
        <span>${value}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector('.delete-btn').addEventListener('click', function() {
        todoList.removeChild(li);
    });

    todoList.appendChild(li);
    todoInput.value = '';
    todoInput.focus();
}
