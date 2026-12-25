import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private users = [];

  constructor() {
    this.fetchUsers();
  }

  private async fetchUsers(): Promise<any> {
    const url = "https://jsonplaceholder.typicode.com/users";
    const data = { username: "example" };

    try {
      const response = await fetch(url, {
        method: "GET", // или 'PUT'
        // body: JSON.stringify(data), // данные могут быть 'строкой' или {объектом}!
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      console.log("Успех:", json);
    } catch (error) {
      console.error("Ошибка:", error);
    }
  }
}
