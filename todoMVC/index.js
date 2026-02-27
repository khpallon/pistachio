import Pistachio from '../framework/pistachio.js'
import todoPageComponent from './components/todoPage.js';

const router = new Pistachio.Router

const page = todoPageComponent.create()

router.createRoutes(
    { root: '#root', route: '/', component: page.element},
    { root: '#root', route: '/active', component: page.element},
    { root: '#root', route: '/completed', component: page.element},
)

router.start()

export default router