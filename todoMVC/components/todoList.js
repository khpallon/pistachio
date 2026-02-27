import Pistachio from '../../framework/pistachio.js'

import todoItem from './todoItem.js';


/*
{
    tag: "main",
    attrs: {
        "class": "main"
    },
    children: [
        {
            tag: "ul",
            attrs: {
                class : "todo-list",
                id: "todo-list",
                "p-bag": "listContainer"
            }
        }
    ]
}
*/
const layout = `
<main class="main">
    <div class="toggle-all-container">
        <input type="checkbox" id="toggle-all-input" class="toggle-all" @p-click="toggleAll" />
        <label class="toggle-all-label" for="toggle-all-input"> Toggle All Input </label>
    </div>
    <ul class="todo-list" id="todo-list" p-bag="listContainer"></ul>
</main>
`

const state = {
    todos: [],
    currentFilter: 'all',
    _init() {
        const updateFromHash = (filter) => {
            const filters = ['all', 'active', 'completed']
            const hash = filter || window.location.hash.replace('#/', '')
            this.currentFilter = filters.includes(hash) ? hash : 'all'
            this.renderTodos()
        }
        window.addEventListener('hashchange', () => updateFromHash())
        updateFromHash()
    },
    createTodo(value){
        let item = todoItem.create()
        item.todoList = this
        item.value = value
        this.todos.push(item)
        this.renderTodos()
    },
    deleteTodo(item){
        this.todos = this.todos.filter(function(i) {
            return i !== item
        })
        item.element.remove()
        this.renderTodos()
    },
    renderTodos() {
        this.listContainer.innerHTML = ''
        let activeCount = 0

        const filteredTodos = this.todos.filter(todo => {
            if(!todo.checked){
                activeCount++
            }
            switch (this.currentFilter) {
                case 'active':
                    return !todo.checked
                case 'completed':
                    return todo.checked
                default:
                    return true
            }
        })
        filteredTodos.forEach(todo => {
            this.listContainer.appendChild(todo.element)
        })
        if(this.todoFooter){
            this.todoFooter.count = activeCount
            if(activeCount < this.todos.length){
                this.todoFooter.clearButton.style.display = "inline"
            }else{
                this.todoFooter.clearButton.style.display = "none"
            }
        }
        if(this.todoPage){

            if(this.todos.length == 0 && !this.todoPage.bottomHidden){
                this.todoPage.hideBottom()
            }else if (this.todos.length != 0 && this.todoPage.bottomHidden){
                this.todoPage.showBottom()
            }
        }
    },
    clearCompleted(){
        const filteredTodos = this.todos.filter(todo => {
            return todo.checked
        })
        filteredTodos.forEach(todo => {
            this.deleteTodo(todo)
        })
    },
    toggleAll(){
        let filteredTodos = this.todos.filter(todo => {
            return todo.checked
        })
        if(filteredTodos.length !== this.todos.length){
            filteredTodos = this.todos.filter(todo => {
                return !todo.checked
            })
        }
        filteredTodos.forEach(todo => {
            todo.stateChange()
        })
    }
}


const todoListComponent = new Pistachio.createElement(layout, state)

export default todoListComponent