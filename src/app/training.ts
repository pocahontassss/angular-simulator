export interface IUser {
    id: number;
    name: string;
    email: string;
    age?: number;
}
const user1: IUser = { id: 1, name: 'Анна', email: 'anna@mail.ru', age: 20 };
const user2: IUser = { id: 2, name: 'Иван', email: 'ivan@mail.ru' };
console.log(user1, user2);


export interface IStudent extends IUser {
    group: string;
    course: number;
}
const student: IStudent = {
    id: 1,
    name: 'Анна',
    email: 'anna@mail.ru',
    group: 'ГП-111',
    course: 2,
}
console.log(student);



export let uploadStatus: 'загрузка' | 'успех' | 'ошибка';
uploadStatus = 'успех';
console.log(uploadStatus);


export let textFormat: 'прописная' | 'строчная' | 'заглавная';
textFormat = 'строчная';
console.log(textFormat);


export const users: IUser[] = [
    { id: 1, name: 'Анна', email: 'anna@mail.ru', age: 20 },
    { id: 2, name: 'Иван', email: 'ivan@mail.ru', age: 17 },
    { id: 3, name: 'Мария', email: 'maria@mail.ru', age: 45},
    { id: 4, name: 'Пётр', email: 'petr@mail.ru', age: 25 },
];
const adults = users.filter((user) => user.age === 45);
console.log(adults);



export function sum(a: number, b: number): number {
    return a + b;
}
console.log(sum(1, 5));

export type TextFormat = 'прописная' | 'строчная' | 'заглавная';
export function formatText (text: string, format: TextFormat): string {
    if (format === 'прописная') {
        return text.toUpperCase()
    } else if (
        format === 'строчная') {
        return text.toLowerCase()
    } else {
        return text[0].toUpperCase() + text.slice(1).toLowerCase();
    }
}
console.log(formatText("аНгУЛЯР", "прописная"));
console.log(formatText("аНгУЛЯР", "строчная"));
console.log(formatText("аНгУЛЯР", "заглавная"));

