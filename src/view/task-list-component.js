import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';

function createTaskList(StatusType, StatusTitle) {
    return (`        
    <div class="${StatusType}-column">
    <div class="column-title ${StatusType}">${StatusTitle}</div>
    <ul class="items-list">
    <ul>`
    );
}

export default class TaskListComponent extends AbstractComponent {

    constructor(StatusType, StatusTitle, onTaskDrop) {
        super()
        this.status = StatusType;
        this.StatusTitle = StatusTitle;
        this.#setDropHandler(onTaskDrop);
    }

    get template() {
        return createTaskList(this.status, this.StatusTitle);
    }

    #setDropHandler(onTaskDrop) {
        const container = this.element;

        container.addEventListener('dragover', (event) => {
            event.preventDefault();
        });

        container.addEventListener('drop', (event) => {
            event.preventDefault();
            const taskId = event.dataTransfer.getData('text/plain');
            onTaskDrop(taskId, this.status, localStorage.getItem("preferId"));
        });
    }

    // Метод для получения контейнера задач
    getTaskContainer() {
        return this.getElement().querySelector('.items-list');
    }
}