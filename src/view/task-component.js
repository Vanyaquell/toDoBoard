import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';



function createTaskComponentTemplate(task) {
    return (
        `    <li id="${task.id}" class="task-card">${task.title}</li>`
    );
}


export default class TaskComponent extends AbstractComponent {

    constructor(task) {
        super()
        this.task = task;
        this.#afterCreateElement();
    }



    get template() {
        return createTaskComponentTemplate(this.task);
    }

    #afterCreateElement() {
        this.#makeTaskDraggable();
    }

    #makeTaskDraggable() {
        this.element.setAttribute('draggable', true);

        this.element.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', this.task.id);
        });

        this.element.addEventListener('drop', (event) => {
            localStorage.setItem('preferId', this.task.id);
        });
    }




}