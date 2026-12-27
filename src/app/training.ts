//1. Интерфейсы
interface IUser {
  id: number;
  name: string;
  email: string;
  age?: number;
}

interface IAdmin extends IUser {
  role: 'admin' | 'moderator';
  permissions: string[];
}

//2. Переменные
type UploadStatus = 'loading' | 'success' | 'error';
let uploadStatus: UploadStatus = 'loading';

type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';
let textFormat: TextFormat = 'uppercase';

//3. Функции
function sum(a: number, b: number): number {
  return a + b;
}
function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      if (!text) return '';
      return text[0].toUpperCase() + text.slice(1).toLowerCase();
  }
}

function removeChar(str: string, char: string): string {
  return str.replaceAll(char, '');
}

//4. Массивы и методы массивов
const users: IUser[] = [
  { id: 1, name: 'Алексей', email: 'alexey@example.com', age: 25 },
  { id: 2, name: 'Мария', email: 'maria@example.com', age: 17 },
  { id: 3, name: 'Дмитрий', email: 'dmitry@example.com', age: 30 },
  { id: 4, name: 'Елена', email: 'elena@example.com' },
];

const adultUsers: IUser[] = users.filter((user) => (user.age ?? 0) >= 18);