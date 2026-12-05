function sum(a: number, b: number): number {
    return a + b;
}

let uploadStatus: "loading" | "success" | "error" = "loading";
let textFormat: "cappercase" | "lowercase" | "capitalize" = "cappercase";

interface User {
    id: number;
    name: string;
    age: number;
    email: string;
    phone?: string;
}

interface Admin extends User {
    role: string;
    city: string;
}

function formatText(
    text: string,
    format: "cappercase" | "lowercase" | "capitalize"
): string {
    switch (format) {
        case "cappercase":
            return text.toUpperCase();
        case "lowercase":
            return text.toLowerCase();
        case "capitalize":
            return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        default:
            throw new Error("Invalid format");
    }
}

function removeSymbol(text: string, symbol: string): string {
    return text.replaceAll(symbol, "");
}

const users: User[] = [
    {
        id: 1,
        name: "Karina",
        age: 18,
        email: "karina@gmail.com"
    },
    {
        id: 2,
        name: "Sasha",
        age: 20,
        email: "sasha@gmail.com"
    },
    {
        id: 3,
        name: "Petya",
        age: 15,
        email: "petya@gmail.com"
    },
    {
        id: 4,
        name: "Masha",
        age: 25,
        email: "masha@gmail.com"
    }
];

const adultUsers: User[] = users.filter(user => user.age >= 18);