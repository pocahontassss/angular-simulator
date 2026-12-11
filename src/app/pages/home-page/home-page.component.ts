import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../services/message.service';
import { Collection } from '../../collection';
import { Color } from '../../../enums/Color';

interface BlogPost {
  image: string;
  title: string;
  description: string;
  date: string;
}

interface Tour {
  id: number;
  title: string;
}

interface PopularTour {
  image: string;
  rating: string;
  title: string;
  subtitle: string;
  price: string;
}

interface ProgramFeature {
  icon: string;
  bgColor: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  public messageService = inject(MessageService);

  // Коллекции для формы поиска
  public locationsCollection = new Collection<string>(['Домбай', 'Алтай', 'Камчатка']);
  public toursCollection = new Collection<Tour>([
    { id: 1, title: 'Озеро в горах' },
    { id: 2, title: 'Ночь в горах' }
  ]);

  // Поля формы поиска и live-input
  public selectedLocation: string = '';
  public selectedDate: string = '';
  public selectedParticipants: string = '';
  public liveText: string = '';

  // Массив для @for в блоке программ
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

  public isSearchFormInvalid(): boolean {
    return !this.selectedLocation || !this.selectedDate || !this.selectedParticipants;
  }

  public isPrimaryColor(color: Color): boolean {
    const primaryColors = [Color.Red, Color.Green, Color.Blue];
    return primaryColors.includes(color);
  }
}
