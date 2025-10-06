import HeaderComponent from './view/header-component.js';
import { render, RenderPosition } from './framework/render.js';
import FormAddTaskComponent from './view/create-task-panel-component.js';
import TasksBoardPresenter from './presenter/tasks-board-presenter.js';
import TasksModel from './model/task-model.js';
import TrashButtonComponent from './view/trash-button-component.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.wrapper');
const boardContainer = document.querySelector('.wrapper');
const tasksModel = new TasksModel();
const tasksBoardPresenter = new TasksBoardPresenter(boardContainer, tasksModel,);



render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);
render(new FormAddTaskComponent(), formContainer);

tasksBoardPresenter.init();

const trashButtonContainer = document.querySelector('.trash-column');

render(new TrashButtonComponent(), trashButtonContainer, RenderPosition.BEFOREEND);