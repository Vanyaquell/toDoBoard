import { createElement } from '../framework/render.js';
import { AbstractComponent } from '../framework/view/abstract-component.js';



function createPlugComponentTemplate() {
    return (
        `    <li class="plug-card">Перетащите карточку</li>`
    );
}


export default class PlugComponent extends AbstractComponent {
    get template() {
        return createPlugComponentTemplate();
    }



}