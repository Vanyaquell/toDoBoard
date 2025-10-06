import BoardComponent from '../view/board-component.js';
import TaskListComponent from '../view/task-list-component.js';
import TaskComponent from '../view/task-component.js';
import { render, RenderPosition } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';

export default class TasksBoardPresenter {

    #boardTasks = [];
    #boardContainer = null;
    #tasksModel = null;

    #taskListComponent = null;



    constructor(boardContainer, tasksModel) {
        this.#boardContainer = boardContainer;
        this.#tasksModel = tasksModel;
    }
    init() {

        this.#boardTasks = [...this.#tasksModel.getTasks()];


        render(new BoardComponent(), this.#boardContainer);
        const taskListContainer = document.querySelector('.board-columns');
        for (let i = 0; i < Status.length; i++) {
            this.#taskListComponent = new TaskListComponent(Status[i], StatusLabel[Status[i]]);

            render(this.#taskListComponent, taskListContainer);
            const taskContainer = this.#taskListComponent.getElement().querySelector('.items-list');
            const taskList = this.#boardTasks.filter(task => task.status === Status[i])

            for (let j = 0; j < taskList.length; j++) {
                render(new TaskComponent(taskList[j]), taskContainer);
            }
        }
    }
}