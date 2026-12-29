import { Component, OnInit } from '@angular/core';
import { Color } from '../../../enums/Color';
import { Collection } from '../.././Collection';
import { IServe } from '../../../interfaces/IService';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import { IDirection } from '../../../interfaces/IDirection';
import { ITravelBlog } from '../../../interfaces/ITravelBlog';
import { MessageService } from '../../services/message.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { IMessage } from '../../../interfaces/message.interface';
import { MessageType } from '../../../enums/message.enum';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {

public location: string = '';
public date: string ='';
public participants: string = '';


public currentDate: Date = new Date();


public count: number = 0;

public isElementVisible: boolean = false;


public inputValue: string = '';


private isDisabled: boolean = false 

public message: IMessage[] = []


increment():void {
  console.log("1");
} 


constructor(public messagesService: MessageService, 
  public localStorageService: LocalStorageService) {
  
  this.saveLastVisitDate();
  this.incremenVisitCount();

  const  locations = new Collection<string>(["Горный Алтай","Хибины","Ергаки"]);
  console.log('все локации -->', locations.getAll());
  console.log('вторая локация', locations.getItem(1));
  locations.replaceItem(0, 'Северный Кавказ');
  locations.removeItem(2);
  console.log('После замены -->', locations.getAll());
  locations.clear();

  const tours = new Collection<{ id: number; price: number}> ([
    {id: 1, price: 2280},
    {id: 2, price: 3350}
  ])

  console.log('все наши туры -->', tours.getAll());
  tours.replaceItem(0, {id: 1, price: 99900});
  console.log('Обновленный тур! -->', tours.getAll())

}


ngOnInit(): void {
  setInterval(() => {
    this.currentDate = new Date();
  }, 1000);
}


public incrementCount(): void {
  this.count++;
}

public decrementCount(): void {
  if (this.count > 0) this.count--;
}

public toggleElementVisibility(): void {
  this.isElementVisible = !this.isElementVisible;
}

public isPrimaryColor(color: Color):boolean {
  if (color === Color.Red || color === Color.Blue || color === Color.Green) {
    return true
  }
  return false
}

saveLastVisitDate(): void {
  const now = new Date().toLocaleString();
  this.localStorageService.setItem('lastVisitDate', now )
}
incremenVisitCount():void {
  const savedCount = localStorage.getItem('visitCount');
  const currentCount = savedCount ? Number(savedCount) + 1 : 1 ;
  localStorage.setItem('visitCount', currentCount.toString())
}

services: IServe[] = [
    {
    id: 1,
    icon:'/images/people_img.png',
    title: 'Опытный гид',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
},
  {
    id: 2,
    icon:'/images/shield.png',
    title: 'Безопасный поход',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
},
  {
    id: 3,
    icon: '/images/price.png',
    title: 'Лояльные цены',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
}
]
directions: IDirection[] = [
  {
    id: 1,
    name: 'Озеро возле гор',
    description: 'романтическое приключение',
    rating: 4.9,
    price: 480,
    image: '/images/lake-near-the-mountains.jpg'
  },
  {
    id: 2,
    name: 'Ночь в горах',
    description: 'в компании друзей',
    rating: 4.5,
    price: 500,
    image: '/images/night-in-the-mountains.jpg'
  },
  {
    id: 3,
    name: 'Растяжка в горах',
    description: 'для тех, кто забоится о себе',
    rating: 5.0,
    price: 230,
    image: '/images/stretching-in-the-mountains.jpg'
  }
]

blogs: ITravelBlog[] = [
  {
    id: 1,
    title: 'Красивая Италия, какая она в реальности?',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/city-scenery.jpg'
  },
  {
    id: 2,
    title: 'Долой сомнения! Весь мир открыт для вас!',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/airplane-photo.jpg'
  },
  {
    id: 3,
    title: 'Как подготовиться к путешествию в одиночку? ',
    description: 'Для современного мира базовый вектор развития предполагает.',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/street-photo.jpg'
  },
  {
    id: 4,
    title: 'Индия ... летим?',
    description: 'Для современного мира базовый.', 
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/India-photo.jpg'
  }
]

  showInfo(): void {
    this.messagesService.showInfo('Программа тура обвновлена');
  }

  showSuccess(): void {
    this.messagesService.showSuccess ('Стоимость отправлена на почту');
  }

  showWarning(): void {
    this.messagesService.showWarn('Внимание! Проверьте направления');
  }

  showError(): void {
    this.messagesService.showError('Ошибка при отправке материалов');
  }

  onClose(id: number): void {
    this.messagesService.closeMesage(id);
  }
}
