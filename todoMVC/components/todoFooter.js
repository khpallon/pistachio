import Pistachio from '../../framework/pistachio.js'

import router from '../index.js'

 /* {
    tag: "footer",
    attrs: {
        "class": "footer"
    },
    children: [
        {
            tag: "span",
            attrs: {
                class : "todo-count",
            },
            children: [
                {
                    tag: "strong",
                    attrs:{
                        "p-shell": "count"
                    }
                },
                {
                    tag: "strong",
                    attrs:{
                        "p-shell": "leftString"
                    }
                }
            ]
        },
        {
            tag: "ul",
            attrs: {
                class: "filters"
            },
            children: [
                {
                    tag: "li",
                    children: [
                        {
                            tag: "a",
                            attrs: {
                                "@p-click": "navigate",
                                "filter": "all" 
                            },
                            children: [
                                "All"
                            ]
                        }
                    ]
                },
                {
                    tag: "li",
                    children: [
                        {
                            tag: "a",
                            attrs: {
                                "@p-click": "navigate",
                                "filter": "active"
                            },
                            children: [
                                "Active"
                            ]
                        }
                    ]
                },
                {
                    tag: "li",
                    children: [
                        {
                            tag: "a",
                            attrs: {
                                "@p-click": "navigate",
                                "filter": "completed"
                            },
                            children: [
                                "Completed"
                            ]
                        },

                    ]
                }
            ]
        },
        {
            tag:"button",
            attrs:{
                class:"clear-completed",
                "p-bag":"clearButton",
                "@p-click":"clearCompleted"
            },
            children: [
                "Clear Completed"
            ]
        }
    ]
} */

const layout = `<footer class="footer">
    <span class="todo-count">
        <strong p-shell="count"></strong>
        <strong p-shell="leftString"></strong>
    </span>
    <ul class="filters">
        <li><a @p-click="navigate" filter="all">All</a></li>
        <li><a @p-click="navigate" filter="active">Active</a></li>
        <li><a @p-click="navigate" filter="completed">Completed</a></li>
    </ul>
    <button class="clear-completed" p-bag="clearButton" @p-click="clearCompleted">Clear Completed</button>
    </footer>`





const state = {
    count:0,
    leftString: " items left",
    navigate(event) {
        const filter = event.target.getAttribute('filter')
        const path = filter === 'all' ? '/' : `/${filter}`
        router.navigate(path)
    },
    clearCompleted(){
        this.todoList.clearCompleted()
    }
}

const todoFooterComponent = new Pistachio.createElement(layout, state)

export default todoFooterComponent