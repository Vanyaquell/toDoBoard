import HeaderComponent from './view/header-component.js';
import { render, RenderPosition } from './framework/render.js';
import FormAddTaskComponent from './view/create-task-panel-component.js';
import TasksBoardPresenter from './presenter/tasks-board-presenter.js';
import TasksModel from './model/task-model.js';
import TrashButtonComponent from './view/trash-button-component.js';
import TasksApiService from './tasks-api-service.js';


const END_POINT = 'https://690b89db6ad3beba00f56394.mockapi.io'
const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.wrapper');
const boardContainer = document.querySelector('.wrapper');
const tasksModel = new TasksModel({
    tasksApiService: new TasksApiService(END_POINT)
});
const trashbutton = new TrashButtonComponent(handleClearButton);
const tasksBoardPresenter = new TasksBoardPresenter(boardContainer, tasksModel, trashbutton);

const formAddTaskComponent = new FormAddTaskComponent(
    handleNewTaskButtonClick
);

function handleNewTaskButtonClick() {
    tasksBoardPresenter.createTask();
}


function handleClearButton() {
    tasksBoardPresenter.removeTask();
}

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);
render(formAddTaskComponent, formContainer);

tasksBoardPresenter.init();

