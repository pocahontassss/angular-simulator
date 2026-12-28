
import './training';
import { Component, OnInit, OnDestroy  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { Collection } from '../collection';


@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
    public readonly companyName: string = 'РУМТИБЕТ';
  public isDisabled: boolean = false;

  public lastVisit = '';
  public visitCount = 0;

  public readonly destinations = new Collection<string>(['Египет', 'Турция.', 'Дубай']);
  public readonly prices = new Collection<number>([500, 700, 900]);

  public readonly advantages = [
    {
      title: 'Опытный гид',
      description: 'Профессиональный гид поможет организовать интересное путешествие.'
    },
    {
      title: 'Безопасный поход',
      description: 'Продуманный маршрут и внимание к безопасности.'
    },
    {
      title: 'Дополнительные цены',
      description: 'Дополнительные возможности для комфортного путешествия.'
    }
  ];
  public readonly popularPlaces = [
    { title: 'Название 1', image: '/для 4 блока сайта 1.png' },
    { title: 'Название 2', image: '/для 4 блока сайта 2.png' },
    { title: 'Название 3', image: '/для 4 блока сайта 3.png' },
  ];
    public readonly blogCards = [
    { id: 1, title: 'Красивая Италия, какая она в реальности?', text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.' },
    { id: 2, title: 'Долой сомнения! Весь мир открыт для вас!', text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...' },
    { id: 3, title: 'Как подготовиться к путешествию в одиночку?', text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.' },
    { id: 4, title: ' Индия ... летим?', text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.' },
  ];
  public tourName = '';
  public tourDate = '';
  public tourParticipants = '';
  public tourLocation = '';
  public liveText = '';

  public isLoading: boolean = true;
  public currentDate = new Date();
  public clickCount = 0;
  public showClock = true;


  private intervalId?: ReturnType<typeof setInterval>;
public constructor() {
  this.saveLastVisit();
  this.saveVisitCount();
}


  public ngOnInit(): void {
    this.intervalId =setInterval(() => {
      this.currentDate = new Date();
    }, 1000);

    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  public ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  public increaseCount(): void {
    this.clickCount++;
  }

  public decreaseCount(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  public toggleDisplay(): void {
    this.showClock = !this.showClock;
  }

  public isPrimaryColor(color: Color): boolean {
    return [Color.Red, Color.Green, Color.Blue].includes(color);
  }

   private saveLastVisit(): void {
    this.lastVisit = localStorage.getItem('lastVisit') || 'Первое посещение';
    localStorage.setItem('lastVisit', new Date().toLocaleString());
  }

  private saveVisitCount(): void {
    this.visitCount = Number(localStorage.getItem('visitCount') || 0) + 1;
    localStorage.setItem('visitCount', String(this.visitCount));
  }
}

