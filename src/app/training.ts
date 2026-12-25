// 1. ИНТЕРФЕЙСЫ

// Задание 4. Интерфейс пользователя
export interface IUser {
  id: number;
  name: string;
  email: string;
  age: number;
  city?: string;
}

// Задание 5. Интерфейс студента
export interface IStudent extends IUser {
  course: string;
  isActive: boolean;
}


// 2. ПЕРЕМЕННЫЕ

// Задание 2. Статус загрузки
export let uploadStatus: "loading" | "success" | "error" = "loading";

// Задание 3. Формат текста
export let textFormat: "uppercase" | "lowercase" | "capitalize" = "uppercase";


// 3. ФУНКЦИИ

// Задание 1. Сложение двух чисел
export function sumNumbers(a: number, b: number): number {
  return a + b;
}

// Задание 6. Форматирование строки
export function formatText(
  text: string,
  format: "uppercase" | "lowercase" | "capitalize"
): string {

  if (format === "uppercase") {
    return text.toUpperCase();
  }

  if (format === "lowercase") {
    return text.toLowerCase();
  }

  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// Задание 7. Удаление символа из строки
export function removeSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, "");
}


// 4. МАССИВ ОБЪЕКТОВ

// Задание 8. Массив пользователей
export const users: IUser[] = [
  {
    id: 1,
    name: "Александр",
    email: "alex@gmail.com",
    age: 25,
    city: "Москва"
  },
  {
    id: 2,
    name: "Мария",
    email: "maria@gmail.com",
    age: 17
  },
  {
    id: 3,
    name: "Иван",
    email: "ivan@gmail.com",
    age: 30,
    city: "Казань"
  },
  {
    id: 4,
    name: "Елена",
    email: "elena@gmail.com",
    age: 16
  }
];

// Фильтруем пользователей старше 18 лет
export const adultUsers: IUser[] = users.filter((user: IUser): boolean => {
  return user.age >= 18;
});
