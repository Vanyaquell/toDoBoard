import { createElement } from '../framework/render.js';

function createTaskList() {
    return (`        
    <div class="pending-column">
    <div class="column-title pending">Бэклог</div>
    <ul class="items-list">
    <ul>`
    );
}

export default class TaskListComponent {
    getTemplate() {
        return createTaskList();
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