
interface IUser {
  name: string;
  age: number;
  city?: string;
}

interface IAdmin extends IUser {
  role: string;
  isAdmin: boolean;
}

let uploadStatus: "loading" | "success" | "error" = "loading";

let textFormat: "uppercase" | "lowercase" | "capitalize" = "capitalize";

export function sum(a: number, b: number): number {
  return a + b;
}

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

    default:
      return text;
  }
}

function removeSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, "");
}

const users: IUser[] = [
  { name: "Аня", age: 15 },
  { name: "Маша", age: 20 },
  { name: "Петя", age: 17 },
  { name: "Саша", age: 25 }
];

const adults = users.filter(user => user.age >= 18);