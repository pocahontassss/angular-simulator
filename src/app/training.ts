interface IUser {
  name: string;
  age: number;
  email: string;
  phone?: number;
}

interface IAdmin extends IUser {
  surname: string;
  location: string;
}

type UploadStatus = 'loading'| 'success' | 'error';
type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';

let textFormat: TextFormat = 'uppercase';
let uploadStatus: UploadStatus = 'error';

const user: IUser = {
  name: 'Azamat',
  age: 40,
  email: 'azamat@gmail.com',
  phone: 1111111
};

const admin: IAdmin = {
  name: 'Azamat',
  age: 40,
  email: 'azamat@gmail.com',
  surname: 'Azamatov',
  location: 'Russia',
};

const users:IUser[] = [
  {
    name: 'Azamat',
    age: 40,
    email: 'azamat@gmail.com',
    phone: 1111111
  },
  {
    name: 'Ahmad',
    age: 17,
    email: 'Ahmad@gmail.com',
    phone: 222222
  },
  {
    name: 'Muhammad',
    age: 33,
    email: 'Muhammad@gmail.com',
    phone: 333333
  }
]

const adultUsers = users.filter(currentUser => currentUser.age > 18);

export function sum(a: number, b:number):number {
  return a + b
}

function formatText(text: string ,format: TextFormat): string {
  if(format === 'uppercase') {
    return text.toUpperCase();
  } else if(format === 'lowercase') {
    return text.toLowerCase();
  } else {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

function removeCharacter(text: string ,char: string): string {
  return text.replaceAll(char , '')
}