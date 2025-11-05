import BoardComponent from '../view/board-component.js';
import TaskListComponent from '../view/task-list-component.js';
import TaskComponent from '../view/task-component.js';
import { render, RenderPosition } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';
import PlugComponent from '../view/plug-component.js';
import { UserAction } from '../const.js';
import LoadingViewComponent from '../view/LoadingViewComponent.js';


export default class TasksBoardPresenter {

    #boardContainer = null;
    #tasksModel = null;
    #trashButton = null;
    #tasksBoardComponent = new BoardComponent();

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
        this.#tasksModel.addObserver(this.#handleModelChange.bind(this));
    }

    get tasks() {
        return this.#tasksModel.tasks;
    }


    async createTask() {
        const taskTitle = document.querySelector('.task-field').value.trim();
        if (!taskTitle) {
            return;
        }
        try {
            await this.#tasksModel.addTask(taskTitle);
            document.querySelector('.task-field').value = '';
        } catch (err) {
            console.error('Ошибка при создании задачи:', err);
        }
    }

    async init() {
        const loadingComponent = new LoadingViewComponent();
        render(loadingComponent, this.#boardContainer);
        await this.#tasksModel.init();
        loadingComponent.element.remove();

        this.#clearBoard();
        this.#renderBoard();

    }

    #renderBoard() {
        render(this.#tasksBoardComponent, this.#boardContainer);
        const taskListContainer = document.querySelector('.board-columns');
        this.#renderTasksList(taskListContainer)
    }

    #renderTasksList(taskListContainer) {
        for (let i = 0; i < Status.length; i++) {
            this.#taskListComponent = new TaskListComponent(Status[i], StatusLabel[Status[i]], this.#handleTaskDrop.bind(this));
            render(this.#taskListComponent, taskListContainer);
            const taskContainer = this.#taskListComponent.element.querySelector('.items-list');
            const taskList = this.tasks.filter(task => task.status === Status[i])
            if (taskList.length === 0) {
                this.#renderPlug(taskContainer)
            }
            else { this.#renderTask(taskList, taskContainer) }

            if (Status[i] === 'trash') {
                this.#renderTrashButton(taskContainer)
            }
        }
    }

    async #handleTaskDrop(taskId, newStatus, preferId) {
        try {
            await this.#tasksModel.updateTaskStatus(taskId, newStatus, preferId);
        }
        catch (err) {
            console.error("Ошибка при обновлении статуса", err)
        }
    }

    #renderTrashButton(taskContainer) {
        render(this.#trashButton, taskContainer, RenderPosition.BEFOREEND)
    }
    #renderPlug(taskContainer) {
        render(new PlugComponent(), taskContainer)
    }


    #clearBoard() {
        this.#tasksBoardComponent.element.innerHTML = ''
    }

    #handleModelChange(event, payload) {
        switch (event) {
            case UserAction.ADD_TASK:
            case UserAction.UPDATE_TASK:
            case UserAction.DELETE_TASK:
                this.#clearBoard();
                this.#renderBoard();
                this.#clearButtonOff();
                break;
        }
    }

    async removeTask() {
        try {
            await this.#tasksModel.clearBasketTasks();
        } catch (err) {
            console.error('Ошибка при очистке корзины:', err);
        }
    }

    #clearButtonOff() {
        const TasksInTrash = this.tasks.filter(task => task.status === 'trash');
        if (TasksInTrash.length === 0) {
            this.#trashButton.element.disabled = true;
            this.#trashButton.element.style.cursor = 'default';
        }
        else {
            this.#trashButton.element.disabled = false;
            this.#trashButton.element.style.cursor = 'pointer';
        }
    }

}