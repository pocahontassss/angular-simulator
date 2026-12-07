import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РУМТИБЕТ';

  constructor() {
    // --- Задание 2: Проверка Enum ---
    console.log('Красный основной?', this.isPrimaryColor(Color.Red));
    console.log('Желтый основной?', this.isPrimaryColor(Color.Yellow));

    // --- Задание 3: Сохранение даты последнего захода ---
    this.saveLastVisitDate();

    // --- Задание 4: Счётчик количества заходов ---
    this.trackVisitCount();

    // --- Задание 5: Работа с классом Collection ---
    const mountains = new Collection<string>(['Эверест', 'Эльбрус', 'Казбек']);
    console.log('1. Все горы:', mountains.getAll());
    mountains.replace(1, 'Алтай');
    console.log('Горы после замены:', mountains.getAll());

    const prices = new Collection<number>([1500, 2500]);
    console.log('2. Все цены:', prices.getAll());
    prices.remove(0);
    console.log('Цены после удаления первой:', prices.getAll());
  }

  // Задание 2: Проверка основного цвета
  isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  // Задание 3: Сохранить дату захода в localStorage
  saveLastVisitDate(): void {
    const now = new Date().toLocaleString('ru-RU');
    localStorage.setItem('lastVisitDate', now);
    console.log('Дата последнего захода сохранена:', now);
  }

  // Задание 4: Увеличить и сохранить количество заходов в localStorage
  trackVisitCount(): void {
    const currentCount = Number(localStorage.getItem('visitCount')) || 0;
    const newCount = currentCount + 1;
    localStorage.setItem('visitCount', newCount.toString());
    console.log('Количество заходов на страницу:', newCount);
  }
}