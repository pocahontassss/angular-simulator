//1) Создать функцию, которая принимает 2 числа и возвращает их сумму.

function sum (a:number, b:number): void{
  console.log(a+b)
}
sum(10, 12)



//2) Создать переменную uploadStatus, которая может быть только: "loading", "success", "error".

type uploadStatus = "loading" | "success" | "error"
let example: uploadStatus = "loading"


//3) Создать переменную textFormat, которая может быть только: 'uppercase', 'lowercase', 'capitalize'

let textFormat: 'uppercase' | 'lowercase' | 'capitalize'
textFormat = 'uppercase'


//4) Создать интерфейс, который описывает юзера. Поля на ваш выбор. Одно поле должно быть опциональным.

interface User  {
  name: string;
  age: number;
  city?: string;
}

let user: User = {
  name: "Alice",
  age: 27
}


//5) Создать интерфейс, который расширяется интерфейсом User с задания №6 и имеет свои дополнительные поля

interface User2 extends User{
  country: string;
}

let addParametr: User2 = {
  name: 'Gasan',
  age: 27,
  country: 'Russia',
}


//6) Создать функцию, которая принимает строку и вариант, 
// как именно форматировать строку (задание №5) и на основе этого возвращает форматированную строку.

function func (a: string, b: typeof textFormat  ){
  return `Эта ${a} формата ${b}`
}
console.log(func("строка", "lowercase" ))

//7) Создать функцию, которая принимает строку и символ, возвращает строку без переданного символа. (есть специальные методы для этого, гуглим)

function removeO (str: string, itme: string): string {
  return str.replaceAll(itme, "")
}
console.log(removeO("Хочу покушать", 'о'))


//8) Создать массив объектов на основе интерфейса с задания №6. Отфильтровать его по одному из параметров

const users: User[] = [
  {name: "Ivan", age: 12},
  {name: "Tolic", age: 77}
].filter(user => user.age > 15)
console.log(users)