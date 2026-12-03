
import { Component } from '@angular/core';
import { sum, formatText } from './training';
import { Color } from '../enums/Color';
import { Collection } from '../collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // 16-я домашка
  result = sum(5, 10);
  message = formatText('hello', 'uppercase');

  // 17-я домашка
  title = 'РумТибет';

  namesCollection = new Collection<string>([
    'Аиша',
    'Амина',
    'Фатима'
  ]);

  numbersCollection = new Collection<number>([
    10,
    20,
    30
  ]);

  testCollections(): void {
    console.log(this.namesCollection.getAll());
    console.log(this.namesCollection.getItem(0));

    console.log(this.numbersCollection.getAll());
    console.log(this.numbersCollection.getItem(1));

    this.namesCollection.replaceItem(0, 'Мария');
    this.numbersCollection.deleteItem(0);

    console.log(this.namesCollection.getAll());
    console.log(this.numbersCollection.getAll());

    this.namesCollection.clear();
    this.numbersCollection.clear();
  }

  constructor() {
    this.saveLastVisitDate();
    this.saveVisitCount();
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.Red ||
      color === Color.Green ||
      color === Color.Blue;
  }

  saveLastVisitDate(): void {
    localStorage.setItem('lastVisitDate', new Date().toISOString());
  }

  saveVisitCount(): void {
    const count = Number(localStorage.getItem('visitCount')) || 0;
    localStorage.setItem('visitCount', String(count + 1));
  }
}
