# Pistachio




Come one, come all to the greatest framework of them all!
Pistachio is here to help speed up your frontend development by doing all the dirty work for you!

## Components

The life and blood of the Pistachio framework, letting you define custom elements with their own behaviour.

Defining a component looks something like this:

```js
//Define an html template for your component to use
const layout =
`<div>
    <p>Mm salted pistachios in my mouth</p>
</div>
`

//Define variables and functions for your component
const state = 
{
    text: "h",
    
    talk_now_say_some_stuff(){
        alert(this.text)
    }
}

const RandomComponent = new Pistachio.createElement(layout, state)
```

&nbsp;

To use your component you must instance it:

```js
//Instancing the component
const instance = RandomComponent.create()
//Adding it to the document
document.getElementById("h").appendChild(instance.element)

//Using the component
instance.text = "hi world hiii hewooo is mee hii hewoo hiii!" 
instance.talk_now_say_some_stuff()
```
The instanced component is an object following the template of the state passed when defining the component.

In this state a new value called "element" is added, containing a reference to the html element created for this instance.

NOTE: Your template must have only one top-level element to act as the root of the component. Your template can't be something like:
```html
<p>I am top level element</p>
<p>No i am top level element!!!!</p>
```

## Nesting components
If you need a component to contain other components, you can do that by using the \<component\> tag in the template. You need to pass any components you would like to use as an object in the 3d input of the createElement function

```js
const listLayout =
`<ul>
    <li>Pistachios</li>
</ul>
`
const ListComponent = new Pistachio.createElement(listLayout)

const pageLayout =
`
<div>
    <h1>My Epic Website</h1>
    <p>Hello guys, this is my list of my favourite nuts:</p>
    <component type="nutlist"/>
</div>
`
const pageComponents = {
    nutlist: ListComponent
}
const PageComponent = new Pistachio.createElement(listLayout, {}, pageComponents)
```

## Custom attributes
There are a few custom attributes you can add to elements in your components html template to make it more POWERFUL!!

When instancing the component, pistachio will not render these attributes to the html, keeping your page looking nice and clean!

### `p-shell`
`p-shell` will bind an element with a variable in the state. Whenever the variable changes, it will also change the innerHTML of the element with the variables value.
Example:
```js
const layout =
`
<p p-shell="textman">Some text</p>
`

const state = 
{
    textman: "h",
}

const RandomComponent = new Pistachio.createElement(layout, state)

const instance = RandomComponent.create()
document.getElementById("h").appendChild(instance.element)

// the element will now look like - <p>h</p>

instance.textman = "Mayo"

// the element will now look like - <p>Mayo</p>
```

### p-crack
p-crack is similar to p-shell, but it works the other way around. Connecting it to an input will change the variable to match the value of the input.

Example:
```js
const layout =
`
<input type="text" p-crack="textwoman"></input>
`
const state = 
{
    textwoman: "h"
}

const RandomComponent = new Pistachio.createElement(layout, state)

const instance = RandomComponent.create()
document.getElementById("h").appendChild(instance.element)

console.log(instance.textwoman) // h
//the user now types "Mayo" in the input box
console.log(instance.textwoman) // Mayo
```

### `p-bag`
`p-bag` will store a reference to this element inside the state.

Example:

```js
const layout =
`
<div>
    <p>These are my favorite types of rocks:</p> 
    <div p-bag="rock_container"></div>
</div>
`
const state = {
    createRock(){
        const rock = document.createElement("p")
        rock.innerHTML = "limestone"
        this.rock_container.appendChild(rock)
    }
}

const RandomComponent = new Pistachio.createElement(layout, state)

const instance = RandomComponent.create()
document.getElementById("h").appendChild(instance.element)

/*
instance looks like -
<div>
    <p>These are my favourite type of rocks:</p> 
    <div></div>
</div>
*/

instance.createRock()

/*
instance looks like -
<div>
    <p>These are my favourite type of rocks:</p> 
    <div>
        <p>limestone</p>
    </div>
</div>
*/
```
### `@p-event`
you can bind a function from the components state to any event by using `@p-event`.

An example with the "dblclick" event:
```js
const layout =
`
<div>
    <p @p-dblclick="beHappy">I want to be clicked, but only twice in rapid succession!</p> 
</div>
`
const state = {
    beHappy(){
        alert("Yay i was clicked twice in rapid succession!")
    }
}

const RandomComponent = new Pistachio.createElement(layout, state)

const instance = RandomComponent.create()
document.getElementById("h").appendChild(instance.element)

/*
When double-clicking the <p>, an alert would pop up
*/
```

## Routing
Routing is the heart of the modern web SPA, and our routing system allows the creation of routes for dynamic rendering of components based on URL path.

Creating routes can be performed in several ways.
Here is an example (yeah it works kinda the same as the Vue router, despite the fact that we are mounting root inside of creating routes):
```js
import Pistachio from '../framework/pistachio.js'
import todoPageComponent from '../yourPage.js' // an example of your component

const router = new Pistachio.Router() // initializing router

const page = todoPageComponent.create() // creating a component

router.createRoutes(
    { root: '#root', route: '/', component: page.element } // here, we have created a route on /index URL, rendered our component inside element with ID of 'root'
    { root: '.todoapp', route: '/', component: page.element } // different scenario where we are rendering component inside of element with the class 'todoapp'
)

// starting the router to render either '/' (index, by default) route, or a different path to route
router.start()
```

In order to navigate between the pages - you can utilize our 'p-click' event with binding to navigation method.
Here's how it can be achieved, on a very simplified example:
```js
import router from '../index.js' // make sure to import router
const layout = {
    // your layout...
    attrs: {
        "@p-click": "navigateToSomeInterestingPage"
    }
}

const state = {
    navigateToSomeInterestingPage(){
        router.navigate('/not-a-scam')
    }
}

```


---
And thats it! We would appreciate donations to help keep this project alive, please contact any of the authors and send us your money.

(for legal reasons, this is a joke).