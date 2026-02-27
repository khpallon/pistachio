import Pistachio from '../../framework/pistachio.js'

import inputFieldComponent from './inputField.js';
import todoFooterComponent from './todoFooter.js';
import todoListComponent from './todoList.js';


/* const layout = {
    tag: "div",
    attrs: {
        "id": "todoPage",
        "p-bag": "div"
    },
    children: [
        {
            tag: "component",
            attrs: {
                type: "inputField",
                "p-bag": "inputField",
            }
        },
        {
            tag: "component",
            attrs: {
                type: "todoList",
                "p-bag": "todoList"
            }
        },
        {
            tag: "component",
            attrs: {
                type: "todoFooter",
                "p-bag": "todoFooter"
            }
        }
    ]
} */
const layout = `
<div id="todoPage" p-bag="div">
    <component type="inputField" p-bag="inputField"/>
    <component type="todoList" p-bag="todoList"/>
    <component type="todoFooter" p-bag="todoFooter"/>
</div>
`

const state = {
    bottomHidden: false,
    _init(){
        this.inputField.todoList = this.todoList
        this.todoList.todoPage = this
        this.todoList.todoFooter = this.todoFooter
        this.todoFooter.todoList = this.todoList
        this.hideBottom()
    },
    showBottom(){
        this.todoList.element.style.display = "block"
        this.todoFooter.element.style.display = "block"
        this.bottomHidden = false
    },
    hideBottom(){
        this.todoList.element.style.display = "none"
        this.todoFooter.element.style.display = "none"
        this.bottomHidden = true
    }
}

const components = {
    inputField: inputFieldComponent,
    todoList: todoListComponent,
    todoFooter: todoFooterComponent,
}

const todoPageComponent = new Pistachio.createElement(layout, state, components)

export default todoPageComponent