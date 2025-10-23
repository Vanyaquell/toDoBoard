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

    constructor(StatusType, StatusTitle) {
        super()
        this.StatusType = StatusType;
        this.StatusTitle = StatusTitle;
    }
    get template() {
        return createTaskList(this.StatusType, this.StatusTitle);
    }


    // Метод для получения контейнера задач
    getTaskContainer() {
        return this.getElement().querySelector('.items-list');
    }
}