import { Component } from '@angular/core';
import { sum } from './training'

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor() {
    console.log(sum(5,5));
  }
}
