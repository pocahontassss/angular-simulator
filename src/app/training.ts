// Интерфейсы

interface IUser {
  id: number;
  name: string;
  age: number;
  email?: string;
}

interface IDeveloper extends IUser {
  programmingLanguage: string;
  experience: number;
}

// Типы

type TextFormat = "uppercase" | "lowercase" | "capitalize";

// Переменные и массивы

let uploadStatus: "loading" | "success" | "error" = "loading";

let textFormat: TextFormat = "uppercase";

const users: IUser[] = [
  { id: 1, name: "Anna", age: 25 },
  { id: 2, name: "Ivan", age: 17 },
  { id: 3, name: "Maria", age: 30 }
];

// Функции

function sum(a: number, b: number): number {
  return a + b;
}

function formatText(text: string, format: TextFormat): string {
  if (format === "uppercase") {
    return text.toUpperCase();
  } else if (format === "lowercase") {
    return text.toLowerCase();
  } else {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}

function removeSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, "");
}

// Фильтрация

const adultUsers = users.filter(user => user.age >= 18);

// Вывод результатов

console.log(sum(5, 3));

console.log(formatText("hello", "uppercase"));
console.log(formatText("HELLO", "lowercase"));
console.log(formatText("hello", "capitalize"));

console.log(removeSymbol("banana", "a"));

console.log(adultUsers);