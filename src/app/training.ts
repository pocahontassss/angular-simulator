interface IUser {
  name: string;
  surname: string;
  age: number;
  email?: string;
}

interface IDeveloper extends IUser {
  skills: string[];
  experience: number;
}

const developer: IDeveloper = {
  name: "Amina",
  surname: "Aliyeva",
  age: 25,
  skills: ["HTML", "CSS", "JavaScript"],
  experience: 2,
};

const user: IUser = {
  name: "Amina",
  surname: "Aliyeva",
  age: 25,
};

//статус для загрузки
let uploadStatus: "loading" | "success" | "error" = "loading";

uploadStatus = "success";

console.log(uploadStatus);

let textFormat: "uppercase" | "lowercase" | "capitalize" = "uppercase";

console.log(textFormat);

function sum(a: number, b: number): number {
      return a + b;
}

console.log(sum(5,3));


function formatText(
  text: string,
  format: "uppercase" | "lowercase" | "capitalize"
): string {
  switch (format) {
    case "uppercase":
      return text.toUpperCase();

    case "lowercase":
      return text.toLowerCase();

    case "capitalize":
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

console.log(formatText("amina", "uppercase"));
console.log(formatText("AMINA", "lowercase"));
console.log(formatText("amina", "capitalize"));

function removeCharacter(text: string, character: string): string {
  return text.split(character).join("");
}

console.log(removeCharacter("banana", "a"));

const users: IUser[] = [
  {
    name: "Amina",
    surname: "Aliyeva",
    age: 25,
  },
  {
    name: "Dana",
    surname: "Ivanova",
    age: 17,
  },
  {
    name: "Aruzhan",
    surname: "Sadykova",
    age: 30,
  },
];

const adults = users.filter((user) => user.age >= 18);

console.log(adults);