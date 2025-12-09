const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
const todoForm = document.getElementById('todo-form')
const todoInput = document.getElementById('todo-input')

function updateCounts() {
  const todos = list.getElementsByClassName(classNames.TODO_ITEM)
  const uncheckedTodos = list.querySelectorAll(`.${classNames.TODO_CHECKBOX}:not(:checked)`)
  itemCountSpan.textContent = todos.length
  uncheckedCountSpan.textContent = uncheckedTodos.length
}

function newTodo(todoText) {
  if (todoText) {
    const todoItem = document.createElement('li')
    todoItem.className = classNames.TODO_ITEM
    
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.className = classNames.TODO_CHECKBOX
    checkbox.addEventListener('change', updateCounts)
    
    const textSpan = document.createElement('span')
    textSpan.className = classNames.TODO_TEXT
    textSpan.textContent = todoText
    
    const deleteButton = document.createElement('button')
    deleteButton.className = classNames.TODO_DELETE
    deleteButton.textContent = 'Delete'
    deleteButton.addEventListener('click', () => {
      todoItem.remove()
      updateCounts()
    })
    
    todoItem.appendChild(checkbox)
    todoItem.appendChild(textSpan)
    todoItem.appendChild(deleteButton)
    
    list.appendChild(todoItem)
    
    updateCounts()
  }
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const todoText = todoInput.value.trim()
  if (todoText) {
    newTodo(todoText)
    todoInput.value = ''
  }
})