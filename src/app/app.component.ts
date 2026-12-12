import { Component, inject } from '@angular/core';
import "./training";
import { Colors } from "../enums/Color";
import "./collection";
import { FormsModule } from '@angular/forms';
import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { MessageType } from '../enums/MessageType';
import { MessageService } from './message.service';
import { LocalStorageService } from './local-storage.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgTemplateOutlet, TitleCasePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName = 'РУМТИБЕТ';
  isBasicColor(color: Colors): boolean {
  return color === Colors.RED || color === Colors.GREEN || color === Colors.BLUE
  }
  
    constructor() {
      this.saveLastVisit();
      this.saveVisitPage();
      setInterval(() => {
      this.currentDate = new Date();
      }, 1000);
      setTimeout(() => {  // для 8 задания 
      this.isLoading = false;
      }, 2000);
    }

  offers = [
  {
    title: 'Опытный гид',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    image: '/images/group_favicon.svg',
  },
  {
    title: 'Безопасный поход',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    image: '/images/safety_favicon.svg',
  },
  {
    title: 'Лояльные цены',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    image: '/images/price_favicon.svg',
  },
  ];
  
  popularDestinations = [
    {
      title: 'Озеро возле гор',
      subtitle: 'романтическое приключение',
      price: 480,
      rating: '4.9',
      image: '/images/lake.png'
    },
    {
      title: 'Ночь в горах',
      subtitle: 'в компании друзей',
      price: 500,
      rating: '4.5',
      image: '/images/night.png'
    },
    {
      title: 'Растяжка в горах',
      subtitle: 'для тех, кто заботится о себе',
      price: 230,
      rating: '5.0',
      image: '/images/rock.png'
    },
  ];
  
  posts = [
  {
    title: 'Красивая Италия, какая она в реальности?',
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    date: '01/04/2023',
    image: '/images/italy.png',
  },
  {
    title: 'Долой сомнения! Весь мир открыт для вас!',
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих условий активизации...',
    date: '01/04/2023',
    image: '/images/plane.png',
  },
  {
    title: 'Как подготовиться к путешествию в одиночку?',
    text: 'Для современного мира базовый вектор развития предполагает.',
    date: '01/04/2023',
    image: '/images/street.png',
  },
  {
    title: 'Индия ... летим?',
    text: 'Для современного мира базовый.',
    date: '01/04/2023',
    image: '/images/india.png',
  },
];


  selectedLocation = '';
  selectedDate = '';
  selectedParticipants = '';

  currentDate = new Date();

  clickCount = 0;  // Счетчик кликов
  addCount(): void {
  this.clickCount++;
  }

  removeCount(): void {
  if (this.clickCount > 0) {
    this.clickCount--;
  }
  }
  
  showTimer = true; //таймер

  toggleDisplay(): void {
  this.showTimer = !this.showTimer;
  }
  
  liveText = ''; //Лайв текст 

  isLoading = true;

  protected readonly messageService = inject(MessageService);
  protected readonly MessageType = MessageType;

  protected showMessage(type: MessageType): void {
    this.messageService.addMessage('Message Content', type);
  }

  private readonly storage = inject(LocalStorageService);
  saveLastVisit(): void {
    this.storage.setItem<string>('saveLastVisit', new Date().toISOString());
  }

  saveVisitPage(): void {
    const numberVisit = this.storage.getItem<number>('visit') ?? 0;
    this.storage.setItem<number>('visit', numberVisit + 1);
  }
  }