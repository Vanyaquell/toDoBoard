import { createElement } from '../framework/render.js';

function createTaskList(StatusType, StatusTitle) {
    return (`        
    <div class="${StatusType}-column">
    <div class="column-title ${StatusType}">${StatusTitle}</div>
    <ul class="items-list">
    <ul>`
    );
}

export default class TaskListComponent {

    constructor(StatusType, StatusTitle) {
        this.StatusType = StatusType;
        this.StatusTitle = StatusTitle;
    }
    getTemplate() {
        return createTaskList(this.StatusType, this.StatusTitle);
    }

    getElement() {
        if (!this.element) {
            this.element = createElement(this.getTemplate());
        }
        return this.element;
    }

    removeElement() {
        this.element = null;
    }

    // Метод для получения контейнера задач
    getTaskContainer() {
        return this.getElement().querySelector('.items-list');
    }
}