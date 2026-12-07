// ==========================================
// 1. ТИПЫ И ИНТЕРФЕЙСЫ (с префиксом "I")
// ==========================================

// Типы для заданий №4 и №5
type UploadStatus = 'loading' | 'success' | 'error';
type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';

// Задание №6: Интерфейс пользователя (одно поле опциональное — age?)
export interface IUser {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Задание №7: Расширяем интерфейс IUser дополнительными полями
export interface IAdminUser extends IUser {
  role: string;
  permissions: string[];
}

// ==========================================
// 2. ПЕРЕМЕННЫЕ
// ==========================================

// Задание №4
export const uploadStatus: UploadStatus = 'loading';

// Задание №5
export const textFormat: TextFormat = 'capitalize';

// ==========================================
// 3. ФУНКЦИИ
// ==========================================

// Задание №3: Сумма двух чисел с полной типизацией
export function sumNumbers(a: number, b: number): number {
  return a + b;
}

// Задание №8: Форматирование строки на основе типа TextFormat
export function formatString(str: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return str.toUpperCase();
    case 'lowercase':
      return str.toLowerCase();
    case 'capitalize':
      if (!str) return '';
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
}

// Задание №9: Удаление переданного символа из строки (используем метод .replaceAll())
export function removeCharFromString(str: string, charToRemove: string): string {
  return str.replaceAll(charToRemove, '');
}

// ==========================================
// 4. МАССИВ ОБЪЕКТОВ И ФИЛЬТРАЦИЯ (Задание №10)
// ==========================================

export const users: IUser[] = [
  { id: 1, name: 'Айнагул', email: 'ainagul@example.com', age: 25 },
  { id: 2, name: 'Алексей', email: 'alex@example.com', age: 17 },
  { id: 3, name: 'Мээрим', email: 'meerim@example.com', age: 30 },
  { id: 4, name: 'Дмитрий', email: 'dmitry@example.com' }, // без age (опциональное поле)
];

// Фильтруем пользователей старше 18 лет
export const adultUsers: IUser[] = users.filter((user) => (user.age ?? 0) >= 18);

// ==========================================
// ПРОВЕРКА В КОНСОЛИ (чтобы увидеть результат при подключении)
// ==========================================
console.log('3. Сумма (5 + 7):', sumNumbers(5, 7));
console.log('4. Статус загрузки:', uploadStatus);
console.log('5. Формат текста:', textFormat);
console.log('8. Форматирование:', formatString('пРиВеТ анГуЛаР', textFormat));
console.log('9. Без символа "а":', removeCharFromString('банан и ананас', 'а'));
console.log('10. Отфильтрованные пользователи (18+):', adultUsers);
