import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Color } from '../enums/Color';
import { Collection } from './collection';

interface Tour {
  id: number;
  title: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // или .css, в зависимости от настроек проекта
})
export class AppComponent {
  // Пункт 1: Свойство для интерполяции названия компании
  companyName: string = 'РУМТИБЕТ';

  // Пункт 5: Коллекции с двумя разными источниками данных
  locationsCollection = new Collection<string>(['Домбай', 'Алтай', 'Камчатка']);
  toursCollection = new Collection<Tour>([
    { id: 1, title: 'Озеро в горах' },
    { id: 2, title: 'Ночь в горах' }
  ]);

  constructor() {
    // Вызываем методы сохранения в localStorage при инициализации
    this.saveLastVisitDate();
    this.incrementVisitCount();

    // Пример проверки работы методов (можно посмотреть в консоли браузера)
    console.log('Является ли Red основным?', this.isPrimaryColor(Color.Red));
    console.log('Все локации:', this.locationsCollection.getAll());
    console.log('Первый тур:', this.toursCollection.getItem(0));
  }

  // Пункт 2: Проверка на основной цвет (RGB)
  isPrimaryColor(color: Color): boolean {
    const primaryColors = [Color.Red, Color.Green, Color.Blue];
    return primaryColors.includes(color);
  }

  // Пункт 3: Сохранение даты последнего захода
  saveLastVisitDate(): void {
    const currentDate = new Date().toLocaleString();
    localStorage.setItem('lastVisitDate', currentDate);
  }

  // Пункт 4: Сохранение количества заходов на страницу
  incrementVisitCount(): void {
    const currentCount = Number(localStorage.getItem('visitCount') || 0);
    localStorage.setItem('visitCount', String(currentCount + 1));
  }
}
