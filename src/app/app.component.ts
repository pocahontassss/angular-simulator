import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection'; // Импортируем наш класс

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РУМТИБЕТ';

  constructor() {
    // Демонстрация Задания №5:

    // 1-й источник данных: Коллекция строк (названия гор)
    const mountains = new Collection<string>(['Эверест', 'Эльбрус', 'Казбек']);
    console.log('1. Все горы:', mountains.getAll());
    mountains.replace(1, 'Алтай');
    console.log('Горы после замены:', mountains.getAll());

    // 2-й источник данных: Коллекция чисел (цены туров)
    const prices = new Collection<number>([50000, 75000, 120000]);
    console.log('2. Все цены:', prices.getAll());
    prices.remove(0);
    console.log('Цены после удаления первой:', prices.getAll());
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }
}
