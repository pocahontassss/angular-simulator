import { Component } from '@angular/core';
import { sum, adultUsers, formatText, removeCharacter } from './training';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})

export class AppComponent {
  constructor() {
    console.log(sum(2, 2));
    console.log(adultUsers);
    console.log(formatText('приветсвую','capitalize'));
    console.log(removeCharacter('Проверка удаления букв', 'е'));
  }
}

