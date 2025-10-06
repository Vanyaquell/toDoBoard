import { createElement } from '../framework/render.js';


function createTrashButtonComponentTemplate() {
    return (
        `    <button class="empty-btn">
        Очистить
    </button>`
    );
}


export default class TrashButtonComponent {
    getTemplate() {
        return createTrashButtonComponentTemplate();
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
