import { tasks } from '../mock/task.js';
import { generateID } from '../utils.js';

export default class TasksModel {
    #boardtasks = tasks;
    #observers = [];

    get tasks() {
        return this.#boardtasks;
    }

    getTasksByStatus(status) {
        return this.#boardtasks.filter(task => task.status === status);
    }

    addTask(title) {
        const newTask = {
            title,
            status: 'backlog',
            id: generateID(),

        };
        this.#boardtasks.push(newTask);
        this._notifyObservers();
        return newTask;
    }

    addObserver(observer) {
        this.#observers.push(observer);
    }

    removeObserver(observer) {
        this.#observers = this.#observers.filter((obs) => obs !== observer);
    }

    _notifyObservers() {
        this.#observers.forEach((observer) => observer());
    }

    removeTask(trashTasks) {
        const idsTrash = new Set(trashTasks.map(item => item.id));
        this.#boardtasks = this.tasks.filter(item => !idsTrash.has(item.id));
        this._notifyObservers();
    }

    updateTaskStatus(taskId, newStatus, preferId) {
        const task = this.#boardtasks.find(task => task.id === taskId);
        this.#boardtasks = this.#boardtasks.filter(task => task.id !== taskId);
        if (task) {
            const currentTaskId = this.#boardtasks.findIndex(task => task.id === preferId);
            this.#boardtasks.splice(currentTaskId, 0, task);
            task.status = newStatus;
            this._notifyObservers();
        }
    }


}