import Pistachio from '../../framework/pistachio.js'

 /* {
    tag: "header",
    attrs: { class: "header" },
    children: [ {
            tag: "h1",
            value: "todos"
        },{
            tag: "input",
            attrs: { type: "text", class: "new-todo", "p-crack": "todoValue", placeholder: "What needs to be done?", "@p-keyup": "handleEnter" }
        },
    ]
} */

const layout = `
<header class="header">
    <h1>todos</h1>
    <input type="text" class="new-todo" p-crack="todoValue" placeholder="What needs to be done?" @p-keyup="handleEnter"></input>
</header>`

const state = {
    todoValue: '',
    todoList : null,
    handleEnter(event) {
        if (event.key === "Enter" && this.todoValue.trim() !== "") {
            this.todoList.createTodo(this.todoValue.trim())
            this.todoValue = ''
            event.target.value = ''
        }
    }
}

const inputFieldComponent = new Pistachio.createElement(layout, state)
console.log(inputFieldComponent.layout)

export default inputFieldComponent
