import { createElement } from '../framework/render.js';

function createBoardComponent() {
    return (`
    <div class="board-columns"></div>`
    );
}

export default class BoardComponent {
    getTemplate() {
        return createBoardComponent();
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

    // Добавляем метод для получения контейнера задач
    getTaskListContainer() {
        return this.getElement().querySelector('.task-list-container');
    }
}