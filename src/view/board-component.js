import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';

function createBoardComponent() {
    return (`
    <div class="board-columns"></div>`
    );
}

export default class BoardComponent extends AbstractComponent {
    get template() {
        return createBoardComponent();
    }

    // Добавляем метод для получения контейнера задач
    getTaskListContainer() {
        return this.getElement().querySelector('.task-list-container');
    }
}