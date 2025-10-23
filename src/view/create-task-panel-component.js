import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';



function createFormAddTaskComponentTemplate() {
    return (
        `<form class="create-task-panel">
        <h2>Новая задача</h2>
        <div class="input-container">
            <label>
                <input type="text" class="task-field" name="task-title" placeholder="Название задачи..." required />
            </label>
            <button type="submit" class="create-btn">
                Добавить
            </button>
        </div>
    </form>`
    );
}


export default class FormAddTaskComponent extends AbstractComponent {
    #handleClick = null;

    constructor(onClick) {
        super();
        this.#handleClick = onClick;
        this.element.addEventListener('submit', this.#clickHandler);
    }

    get template() {
        return createFormAddTaskComponentTemplate();
    }

    #clickHandler = (evt) => {
        evt.preventDefault();
        this.#handleClick();
    };



}
