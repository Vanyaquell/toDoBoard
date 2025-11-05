const Status = ['backlog', 'processing', 'done', 'trash'];

const StatusLabel = {
    [Status[0]]: 'Бэклог',
    [Status[1]]: 'В процессе',
    [Status[2]]: 'Готово',
    [Status[3]]: 'Корзина',

}

const UserAction = {
    UPDATE_TASK: 'UPDATE_TASK',
    ADD_TASK: 'ADD_TASK',
    DELETE_TASK: 'DELETE_TASK',
};

const UpdateType = {
    PATCH: 'PATCH',
    MINOR: 'MINOR',
    MAJOR: 'MAJOR',
    INIT: 'INIT'
};

export { Status, StatusLabel, UserAction, UpdateType };