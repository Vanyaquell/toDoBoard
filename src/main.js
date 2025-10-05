import HeaderComponent from './view/header-component.js';
import { render, RenderPosition } from './framework/render.js';
import FormAddTaskComponent from './view/create-task-panel-component.js';
import BoardComponent from './view/board-component.js';
import TaskListComponent from './view/task-list-component.js';
import TaskComponent from './view/task-component.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.wrapper');
const boardContainer = document.querySelector('.wrapper');

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);
render(new FormAddTaskComponent(), formContainer);


render(new BoardComponent(), boardContainer);
const taskListContainer = document.querySelector('.board-columns');
for (let i = 0; i < 4; i++) {
    const taskListComponent = new TaskListComponent();

    render(taskListComponent, taskListContainer);

    const taskContainer = taskListComponent.getElement().querySelector('.items-list');

    for (let j = 0; j < 4; j++) {
        render(new TaskComponent(), taskContainer);
    }
}

