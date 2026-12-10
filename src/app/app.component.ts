import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Обязательно для [(ngModel)]
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { MessageType } from '../enums/MessageType';
import { StorageService } from './services/storage.service';
import { MessageService } from './services/message.service';


interface Tour {
  id: number;
  title: string;
}

interface ProgramFeature {
  icon: string;
  bgColor: string;
  title: string;
  description: string;
}

interface BlogPost {
  image: string;
  title: string;
  description: string;
  date: string;
}

interface PopularTour {
  image: string;
  rating: string;
  title: string;
  subtitle: string;
  price: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})


export class AppComponent implements OnInit, OnDestroy {
  // === 1. PUBLIC СВОЙСТВА ===
  public readonly MessageType = MessageType; 

  public companyName: string = 'РУМТИБЕТ';
    public blogPosts: BlogPost[] = [
    {
      image: 'images/blog-1.png',
      title: 'Красивая Италия, какая она в реальности?',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023'
    },
    {
      image: 'images/blog-2.png',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
      date: '01/04/2023'
    },
    {
      image: 'images/blog-3.png',
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023'
    },
    {
      image: 'images/blog-4.png',
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      date: '01/04/2023'
    }
  ];

      public popularTours: PopularTour[] = [
    {
      image: 'images/popular-1.png',
      rating: '4.9',
      title: 'Озеро возле гор',
      subtitle: 'романтическое приключение',
      price: '480 $'
    },
    {
      image: 'images/popular-2.png',
      rating: '4.5',
      title: 'Ночь в горах',
      subtitle: 'в компании друзей',
      price: '500 $'
    },
    {
      image: 'images/popular-3.png',
      rating: '5.0',
      title: 'Растяжка в горах',
      subtitle: 'для тех, кто заботится о себе',
      price: '230 $'
    }
   ];
  


  // Из ДЗ-17: Коллекции
  public locationsCollection = new Collection<string>(['Домбай', 'Алтай', 'Камчатка']);
  public toursCollection = new Collection<Tour>([
    { id: 1, title: 'Озеро в горах' },
    { id: 2, title: 'Ночь в горах' }
  ]);

  // Пункт 2: Двусторонняя привязка для формы поиска
  public selectedLocation: string = '';
  public selectedDate: string = '';
  public selectedParticipants: string = '';

  // Пункт 4: Таймер текущей даты и времени
  public currentDateTime: string = '';

  // Пункт 5: Счётчик кликов
  public clickCount: number = 0;

  // Пункт 6: Переключатель между таймером (true) и счётчиком (false)
  public showTimer: boolean = true;

  // Пункт 7: Live-input
  public liveText: string = '';

  // Пункт 8: Искусственная загрузка страницы
  public isLoading: boolean = true;

  // Пункт 1: Массив для @for
  public programFeatures: ProgramFeature[] = [
    {
      icon: 'images/icon-guide.png',
      bgColor: '#E5F6EE',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'images/icon-shield.png',
      bgColor: '#E3F0FB',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'images/icon-price.png',
      bgColor: '#FDF3D7',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];

  // === 2. PRIVATE СВОЙСТВА ===
  private timerId: ReturnType<typeof setInterval> | null = null;

  // === 3. КОНСТРУКТОР И МЕТОДЫ ЖИЗНЕННОГО ЦИКЛА ===
  constructor(
    private storageService: StorageService,
    public messageService: MessageService
  ) {
    this.saveLastVisitDate();
    this.incrementVisitCount();
  } 

  public ngOnInit(): void {
    this.startClock();
    this.startFakeLoader();
  }

  public ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  // === 4. PUBLIC МЕТОДЫ ===
  // Пункт 2: Проверка, заполнены ли все поля формы
  public isSearchFormInvalid(): boolean {
    return !this.selectedLocation || !this.selectedDate || !this.selectedParticipants;
  }

  // Пункт 5: Увеличение и уменьшение счётчика
  public incrementCounter(): void {
    this.clickCount++;
  }

  public decrementCounter(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  // Пункт 6: Переключение режима в шапке
  public toggleHeaderWidget(): void {
    this.showTimer = !this.showTimer;
  }

  // Из ДЗ-17: Проверка основного цвета
  public isPrimaryColor(color: Color): boolean {
    const primaryColors = [Color.Red, Color.Green, Color.Blue];
    return primaryColors.includes(color);
  }

  // === 5. PRIVATE МЕТОДЫ ===
  // Пункт 4: Запуск часов
  private startClock(): void {
    this.updateTime();
    this.timerId = setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  private updateTime(): void {
    this.currentDateTime = new Date().toLocaleString('ru-RU');
  }

  // Пункт 8: Искусственная загрузка 2 секунды
  private startFakeLoader(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  // Из ДЗ-17: Сохранение в localStorage
  private saveLastVisitDate(): void {
    const currentDate = new Date().toLocaleString();
    localStorage.setItem('lastVisitDate', currentDate);
  }

  private incrementVisitCount(): void {
    const currentCount = Number(localStorage.getItem('visitCount') || 0);
    localStorage.setItem('visitCount', String(currentCount + 1));
  }
}

