import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';



function createTrashButtonComponentTemplate() {
    return (
        `    <button type = "submit" class="empty-btn">
        Очистить
    </button>`
    );
}


export default class TrashButtonComponent extends AbstractComponent {

    #handleClick = null;

    constructor(onClick) {
        super();
        this.#handleClick = onClick;
        this.element.addEventListener('click', this.#clickHandler);
    }

    #clickHandler = (evt) => {
        evt.preventDefault();
        this.#handleClick();
    };

    get template() {
        return createTrashButtonComponentTemplate();
    }


}
