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
        this.task = task
    }



    get template() {
        return createTaskComponentTemplate(this.task);
    }


}