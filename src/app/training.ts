// 3. Создать функцию, которая принимает 2 числа и возвращает их сумму. Полностью типизировать параметры,
// значение, возвращаемое функцией.
function sum(num1: number, num2: number): number {
  return num1 + num2;
}
console.log(sum(10, 20))

// 4. Создать переменную uploadStatus, которая может быть только: "loading", "success", "error".
let uploadStatus: 'loading' | 'success' | 'error';

// 5. Создать переменную textFormat, которая может быть только: 'uppercase', 'lowercase', 'capitalize'".
let textFormat1: 'uppercase' | 'lowercase' | 'capitalize'  // можно так
// или так
type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';  // создаем собственный тип
let format: TextFormat;  // типизируем переменную

// 6. Создать интерфейс, который описывает юзера. Поля на ваш выбор. Одно поле должно быть опциональным.
interface IUser {
  id: number;
  name: string;
  age: number;
  city?: string;
}

// 7. Создать интерфейс, который расширяется интерфейсом User с задания №6 и имеет свои дополнительные поля
interface IUserRole extends IUser {
  profession: string;
  experience: number
}

// 8. Создать функцию, которая принимает строку и вариант, как именно форматировать строку (задание №5) и
// на основе этого возвращает форматированную строку.
function formatString(text: string, format: TextFormat): string {
  if (format === 'uppercase') {
    return text.toUpperCase();
  }
  else if (format === 'lowercase') {
    return text.toLowerCase();
  } else {
    return makeCapitalize(text);
  }
}


function makeCapitalize(text: string): string {
  const first = text.charAt(0);
  const continuation = text.slice(1);
  const firstUpperCase = first.toUpperCase();
  return firstUpperCase + continuation
}
console.log(formatString('hello', 'uppercase'));
console.log(formatString('hello', 'lowercase'));
console.log(formatString('hello', 'capitalize'));

// 9. Создать функцию, которая принимает строку и символ, возвращает строку без переданного символа.
// (есть специальные методы для этого, гуглим)
function removeSymbol(text: string, symbol: string): string {
  let deletedSymbol = text.replaceAll(symbol, "");
  return deletedSymbol;
}

console.log(removeSymbol('Обязательное поле*', '*'));

// 10. Создать массив объектов на основе интерфейса с задания №6. Отфильтровать его по одному из параметров

const users: IUser[] = [
  {
    id: 1,
    name: 'Иван',
    age: 20,
    city: 'Москва',
  },

  {
    id: 2,
    name: 'Сергей',
    age: 18,
    city: 'Москва',
  },

  {
    id: 3,
    name: 'Миша',
    age: 22,
  },

  {
    id: 4,
    name: 'Аня',
    age: 21,
    city: 'Москва',
  },
];
console.log(users);

const newUsers = users.filter(user => user.age >= 19);
console.log(newUsers);
