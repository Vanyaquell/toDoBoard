import { createElement } from '../framework/render.js';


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


export default class FormAddTaskComponent {
    getTemplate() {
        return createFormAddTaskComponentTemplate();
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
}
