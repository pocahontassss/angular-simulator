import './training';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet, NgClass } from '@angular/common';

import { Color } from '../enums/Color';
import { MessageType } from '../enums/message-type.enum';
import { Collection } from './collection';
import { MessageService } from './message.service';
import { StorageService } from './storage.service';
import { Message } from './message.interface';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly messageService: MessageService = inject(MessageService);
  private readonly storage: StorageService = inject(StorageService);
  
  public readonly MessageType: typeof MessageType = MessageType;

  public companyName: string = 'РУМТИБЕТ';
  public currentDate: Date = new Date();
  public clickCount: number = 0;
  public showDate: boolean = true;
  public selectedLocation: string = '';
  public selectedDate: string = '';
  public selectedParticipants: string = '';
  public liveInputValue: string = '';
  public isLoading: boolean = true;

  public get messages(): ReadonlyArray<Message> {
    return this.messageService.messages;
  }

  public features: Feature[] = [
    {
      icon: 'guide-icon',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'safety-icon',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'price-icon',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];

  constructor() {
    console.log('Red — основной?', this.isPrimaryColor(Color.Red));
    console.log('Yellow — основной?', this.isPrimaryColor(Color.Yellow));

    this.saveLastVisitDate();
    this.saveVisitCount();

    const strings: Collection<string> = new Collection<string>(['Привет', 'Мир']);
    console.log('Строки:', strings.getAll());
    strings.remove(0);
    console.log('После удаления:', strings.getAll());

    const numbers: Collection<number> = new Collection<number>([1, 2, 3]);
    console.log('Числа:', numbers.getAll());
    numbers.replace(0, 100);
    console.log('После замены:', numbers.getAll());

    setInterval((): void => {
      this.currentDate = new Date();
    }, 1000);

    setTimeout((): void => {
      this.isLoading = false;
    }, 2000);
  }

  public isPrimaryColor(color: Color): boolean {
    return [Color.Red, Color.Green, Color.Blue].includes(color);
  }

  public saveLastVisitDate(): void {
    this.storage.set('lastVisitDate', new Date().toISOString());
  }

  public saveVisitCount(): void {
    const current: number = this.storage.get<number>('visitCount') || 0;
    this.storage.set('visitCount', current + 1);
  }

  public increment(): void {
    this.clickCount++;
  }

  public decrement(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  public toggleWidget(): void {
    this.showDate = !this.showDate;
  }

  public addTestMessage(type: MessageType, title: string): void {
    this.messageService.addMessage(title, 'Message Content', type);
  }

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }
}