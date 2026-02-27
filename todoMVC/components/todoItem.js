import Pistachio from '../../framework/pistachio.js'

/*

{
    tag: "li",
    attrs: {
        "class": "todo-item",
        "p-bag": "li"
    },
    children: [
        {
            tag: "div",
            attrs: {
                class : "view",
                "p-bag": "view",
            },
            children: [
                {
                    tag: "input",
                    attrs: {
                        class: "toggle",
                        type: "checkbox",
                        "p-crack": "checked",
                        "@p-click": "stateChange"
                    }
                },
                {
                    tag: "label",
                    attrs: {
                        "p-shell": "value",
                        "@p-dblclick": "edit"
                    }
                },
                {
                    tag: "button",
                    attrs: {
                        class: "destroy",
                        "@p-click": "die"
                    }
                }
            ]
        },
        {
            tag: "div",
            attrs: {
                class: "input-container",
                style: "display:none;",
                "p-bag": "input_container"
            },
            children: [
                {
                    tag: "input",
                    attrs: {
                        class: "edit",
                        type: "text",
                        "p-crack": "value",
                        "p-bag": "input",
                        "@p-focusout": "stopEdit",
                        "@p-keyup": "handleEnter"
                    }
                }
            ]
        }
    ]
}

*/
const layout = `
<li class="todo-item" p-bag="li">
    <div class="view" p-bag="view">
        <input class="toggle" type="checkbox" p-crack="checked" @p-click="stateChange" p-bag="checkbox"/>
        <label p-shell="value" @p-dblclick="edit"></label>
        <button class="destroy" @p-click="die"></button>
    </div>
        <div class="input-container" style="display:none;" p-bag="input_ontainer">
        <input class="edit" type="text" p-crack="value" p-bag="input" @p-focusout="stopEdit" @p-keyup="handleEnter"/>
    </div>
</li>`

const state = {
    value: "",
    checked: false,
    edit(){
        this.view.style.display = "none"
        this.input_container.style.display = "block"
        this.input.value = this.value
        this.input.focus()
    },
    stateChange() {
        this.checked = !this.checked
        this.checkbox.checked = this.checked
        this.li.className = this.checked? "completed" : ""
        this.todoList.renderTodos()
        
    },
    stopEdit(){
        this.view.style.display = "block"
        this.input_container.style.display = "none"
    },

    handleEnter(event) {
        if (event.key === "Enter" && this.value.trim() !== "") {
            this.stopEdit()
        }
    },

    die() {
        console.log(this.todoList)
        this.todoList.deleteTodo(this)
    }
}

const todoItemComponent = new Pistachio.createElement(layout, state)

export default todoItemComponent