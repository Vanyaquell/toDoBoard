import BoardComponent from '../view/board-component.js';
import TaskListComponent from '../view/task-list-component.js';
import TaskComponent from '../view/task-component.js';
import { render, RenderPosition } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';
import PlugComponent from '../view/plug-component.js';


export default class TasksBoardPresenter {

    #boardTasks = [];
    #boardContainer = null;
    #tasksModel = null;
    #trashButton = null;

    #taskListComponent = null;
    #renderTask(taskList, taskContainer) {
        for (let j = 0; j < taskList.length; j++) {
            render(new TaskComponent(taskList[j]), taskContainer);
        }
    }


    constructor(boardContainer, tasksModel, trashButton) {
        this.#boardContainer = boardContainer;
        this.#tasksModel = tasksModel;
        this.#trashButton = trashButton;
    }
    init() {

        this.#boardTasks = [...this.#tasksModel.tasks];


        render(new BoardComponent(), this.#boardContainer);
        const taskListContainer = document.querySelector('.board-columns');
        this.#renderTasksList(taskListContainer)

    }
    #renderTasksList(taskListContainer) {
        for (let i = 0; i < Status.length; i++) {
            this.#taskListComponent = new TaskListComponent(Status[i], StatusLabel[Status[i]]);

            render(this.#taskListComponent, taskListContainer);
            const taskContainer = this.#taskListComponent.element.querySelector('.items-list');
            const taskList = this.#boardTasks.filter(task => task.status === Status[i])
            if (taskList.length === 0) {
                this.#renderPlug(taskContainer)
            }
            else { this.#renderTask(taskList, taskContainer) }

            if (Status[i] === 'trash') {
                this.#renderTrashButton(taskContainer)
            }
        }
    }
    #renderTrashButton(taskContainer) {
        render(this.#trashButton, taskContainer, RenderPosition.BEFOREEND)
    }
    #renderPlug(taskContainer) {
        render(new PlugComponent(), taskContainer)
    }
}