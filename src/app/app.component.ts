import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { FormsModule } from '@angular/forms';
import { MessageType } from '../enums/MessageType';
import { MessageService } from './services/message.service';
import { NgTemplateOutlet } from '@angular/common';
import { LocalStorageService } from './services/local-storage.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected companyName: string = 'РумТибет';
  protected currentDate: Date = new Date();
  protected counter: number = 0;
  protected showDate: boolean = true;
  protected liveText: string = '';
  protected isLoading: boolean = true;
  protected location: string = '';
  protected tourDate: string = '';
  protected participants: string = '';
  protected blogPosts = [
    {
      id: 1,
      image: '/blog-italy.png',
      title: 'Красивая Италия, какая она в реальности?',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
    },
    {
      id: 2,
      image: '/blog-flight.png',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
    },
    {
      id: 3,
      image: '/blog-solo.png',
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023',
    },
    {
      id: 4,
      image: '/blog-india.png',
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      date: '01/04/2023',
    },
  ];
  protected benefits = [
    {
      title: 'Опытный гид',
      icon: '/offer-guide.svg',
      iconClass: 'guide-icon',
    },
    {
      title: 'Безопасный поход',
      icon: '/offer-safety.svg',
      iconClass: 'safety-icon',
    },
    {
      title: 'Лояльные цены',
      icon: '/offer-price.svg',
      iconClass: 'price-icon',
    },
  ];
  protected popularTours = [
    {
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      price: 480,
      rating: '4.9',
      image: '/popular-lake.png',
    },
    {
      title: 'Ночь в горах',
      description: 'в компании друзей',
      price: 500,
      rating: '4.5',
      image: '/popular-night.png',
    },
    {
      title: 'Растяжка в горах',
      description: 'для тех, кто заботится о себе',
      price: 230,
      rating: '5.0',
      image: '/popular-rock.png',
    },
  ];
  protected galleryPhotos = [
    { id: 1, image: '/gallery-balloons.png', alt: 'Воздушные шары', wide: true },
    { id: 2, image: '/gallery-map.png', alt: 'Карта и фотоаппарат', wide: false },
    { id: 3, image: '/gallery-dubai.png', alt: 'Дубай', wide: false },
    { id: 4, image: '/gallery-beach.png', alt: 'Пляж', wide: false },
    { id: 5, image: '/gallery-canyon.png', alt: 'Каньон', wide: true },
    { id: 6, image: '/gallery-notebook.png', alt: 'Блокнот', wide: false },
  ];
  protected footerServices = [
    'Прогулки в горы летом',
    'Зимние походы в горы',
    'Посещение храмов в горах',
    'Экстремальные виды туризма',
    'Походы в джунглях Амазонии',
    'Поездка в Африку',
  ];

  protected footerTravelInfo = [
    'Как собрать в долгий поход?',
    'Жизненно важные предметы для похода',
    'Медицинская страховка, гарантии безопасности',
    'Если вы врач — загляните сюда',
  ];

  protected footerSocials = [
    { image: '/footer-telegram.svg', alt: 'Telegram' },
    { image: '/footer-vk.svg', alt: 'ВКонтакте' },
    { image: '/footer-pinterest.svg', alt: 'Pinterest' },
    { image: '/footer-skype.svg', alt: 'Skype' },
  ];
  protected readonly MessageType = MessageType;
  constructor(
    protected readonly messageService: MessageService,
    private readonly localStorageService: LocalStorageService,
  ) {
    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Yellow));

    this.saveLastVisit();
    this.saveVisitCount();
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
    const numbers = new Collection<number>([10, 20, 30]);
    const colors = new Collection<string>(['red', 'green', 'blue']);

    console.log(numbers.getAll());
    console.log(colors.getAll());

    console.log(numbers.getItem(1));
    console.log(colors.getItem(2));

    numbers.removeItem(1);
    colors.removeItem(0);

    console.log(numbers.getAll());
    console.log(colors.getAll());

    numbers.replaceItem(0, 100);
    colors.replaceItem(1, 'yellow');

    console.log(numbers.getAll());
    console.log(colors.getAll());

    numbers.clear();
    colors.clear();

    console.log(numbers.getAll());
    console.log(colors.getAll());
  }

  private isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  private saveLastVisit(): void {
    const date = new Date().toISOString();
    this.localStorageService.setItem('lastVisit', date);
  }

  private saveVisitCount(): void {
    const count = this.localStorageService.getItem<number>('visitCount') ?? 0;

    this.localStorageService.setItem('visitCount', count + 1);
  }

  protected increment(): void {
    this.counter++;
  }

  protected decrement(): void {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  protected toggleDisplay(): void {
    this.showDate = !this.showDate;
  }
}
