interface IUser {
  id: number;
  name: string;
  email: string;
  age: number;
  phone?: string;
}

interface IAdmin extends IUser {
  accessLevel: number;
  position: string;
  permissions?: string[];
}

type UploadStatus = "loading" | "success" | "error";
type TextFormat = "uppercase" | "lowercase" | "capitalize";

let uploadStatus: UploadStatus = "loading";
let textFormat: TextFormat = "uppercase";

const users: IUser[] = [
  {
    id: 1,
    name: "Алиса",
    email: "alice@mail.com",
    age: 25,
    phone: "+79990001122",
  },
  {
    id: 2,
    name: "Алексей",
    email: "alex@mail.com",
    age: 21,
    phone: "+79990001122",
  },
  {
    id: 3,
    name: "Вадим",
    email: "vadim@mail.com",
    age: 17,
    phone: "",
  },
  {
    id: 4,
    name: "Марина",
    email: "marina@mail.com",
    age: 18,
    phone: "+79990001444",
  },
];

export const adultUsers = users.filter((user) => {
  return user.age >= 18;
});

export function sum(a: number, b: number): number {
  return a + b;
}

export function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case "uppercase":
      return text.toUpperCase();
    case "lowercase":
      return text.toLowerCase();
    case "capitalize":
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

export function removeCharacter(text: string, char: string): string {
  return text.split(char).join("");
}