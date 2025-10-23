import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';



function createTrashButtonComponentTemplate() {
    return (
        `    <button class="empty-btn">
        Очистить
    </button>`
    );
}


export default class TrashButtonComponent extends AbstractComponent {
    get template() {
        return createTrashButtonComponentTemplate();
    }


}
