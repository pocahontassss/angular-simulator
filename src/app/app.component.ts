import './training';
import { Component } from '@angular/core';
import {Color} from '../enums/Color'
import {Collection} from './collection';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
   companyName: string = "РУМТИБЕТ"; 

    isPrimaryColor(color: Color): boolean {
  return Object.values(Color).includes(color);
}

saveLastVisitDate(): void {
  const currentDate = new Date().toISOString();
  localStorage.setItem('lastVisitDate', currentDate);
}
saveVisitCount(): void {
  const currentCount = localStorage.getItem('visitCount');
  const count = currentCount ? parseInt(currentCount, 10) : 0;
  localStorage.setItem('visitCount', (count + 1).toString());
}
constructor() {
  this.saveLastVisitDate();
  this.saveVisitCount();

  console.log('--- ПРОВЕРКА КОЛЛЕКЦИИ ---');
  
  const stringCollection = new Collection<string>(['Яблоко', 'Банан', 'Апельсин']);
  console.log('Строки (все):', stringCollection.getAll());
  console.log('Строка по индексу 1:', stringCollection.getItem(1));
  
  stringCollection.replace(1, 'Киви');
  console.log('После замены:', stringCollection.getAll());
  
  stringCollection.remove(0);
  console.log('После удаления:', stringCollection.getAll());

  const numberCollection = new Collection<number>([10, 20, 30]);
  console.log('Числа (все):', numberCollection.getAll());
  
  numberCollection.clear();
  console.log('После очистки:', numberCollection.getAll());
}
}