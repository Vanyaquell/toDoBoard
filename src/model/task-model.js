import { tasks } from '../mock/task.js';
import Observable from '../framework/observable.js';
import { generateID } from '../utils.js';
import { UserAction } from '../const.js'
import { UpdateType } from '../const.js'

export default class TasksModel extends Observable {
    #observers = [];
    #tasksApiService = null;
    #boardtasks = [];

    constructor({ tasksApiService }) {
        super();
        this.#tasksApiService = tasksApiService;

        this.#tasksApiService.tasks.then((tasks) => {
            console.log(tasks);
        });
    }

    async init() {
        try {
            const tasks = await this.#tasksApiService.tasks;
            this.#boardtasks = tasks;
        } catch (err) {
            this.#boardtasks = [];
        }
        this._notify(UpdateType.INIT);
    }


    get tasks() {
        return this.#boardtasks;
    }

    getTasksByStatus(status) {
        return this.#boardtasks.filter(task => task.status === status);
    }

    async addTask(title) {
        const newTask = {
            title,
            status: 'backlog',
            id: generateID(),

        };
        try {
            const createdTask = await this.#tasksApiService.addTask(newTask);
            this.#boardtasks.push(createdTask);
            this._notify(UserAction.ADD_TASK, createdTask);
            return createdTask;
        } catch (err) {
            console.error('Ошибка при добавлении задачи на сервер:', err);
            throw err;
        }
    }

    removeTask(trashTasks) {
        const idsTrash = new Set(trashTasks.map(item => item.id));
        this.#boardtasks = this.tasks.filter(item => !idsTrash.has(item.id));
        this._notifyObservers();
    }

    async clearBasketTasks() {
        const basketTasks = this.#boardtasks.filter(task => task.status === 'trash');

        try {
            for (const task of basketTasks) {
                await this.#tasksApiService.deleteTask(task.id);
            }
            this.#boardtasks = this.#boardtasks.filter(task => task.status !== 'trash');
            this._notify(UserAction.DELETE_TASK, { status: 'trash' });
        } catch (err) {
            console.error('Ошибка при удалении задач из корзины на сервере:', err);
            throw err;
        }
    }

    hasBasketTasks() {
        return this.#boardtasks.some(task => task.status === 'trash');
    }

    async updateTaskStatus(taskId, newStatus, preferId) {
        const task = this.#boardtasks.find(task => task.id === taskId);
        this.#boardtasks = this.#boardtasks.filter(task => task.id !== taskId);
        if (task) {
            const previousStatus = task.status;
            const currentTaskId = this.#boardtasks.findIndex(task => task.id === preferId);
            this.#boardtasks.splice(currentTaskId, 0, task);
            task.status = newStatus;
            try {
                const updatedTask = await this.#tasksApiService.updateTask(task);
                Object.assign(task, updatedTask);
                this._notify(UserAction.UPDATE_TASK, task);
            } catch (err) {
                console.error('Ошибка при обновлении статуса задачи на сервер:', err);
                task.status = previousStatus;
                throw err;
            }
        }
    }


}