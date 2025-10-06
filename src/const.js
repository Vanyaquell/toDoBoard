const Status = ['backlog', 'processing', 'done', 'trash'];

const StatusLabel = {
    [Status[0]]: 'Бэклог',
    [Status[1]]: 'В процессе',
    [Status[2]]: 'Готово',
    [Status[3]]: 'Корзина',

}

export { Status, StatusLabel };