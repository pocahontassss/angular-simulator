import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {
  sumNumbers,
  uploadStatus,
  textFormat,
  formatText,
  removeSymbol,
  users,
  adultUsers
} from './training';

@Component({
  imports: [],
  selector: 'app-root',
  template: '',
})
export class App {
  protected readonly title = signal('my-first-project');

  // Задание 1
  result = sumNumbers(10, 20);

  // Задание 2
  uploadStatus = uploadStatus;

  // Задание 3
  textFormat = textFormat;

  // Задание 6
  upperText = formatText('hello world', 'uppercase');
  lowerText = formatText('HELLO WORLD', 'lowercase');
  capitalText = formatText('hello world', 'capitalize');

  // Задание 7
  changedText = removeSymbol('JavaScript', 'a');

  // Задание 8
  users = users;
  adultUsers = adultUsers;
}
