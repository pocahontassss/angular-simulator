import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { ProgramsComponent } from './programs/programs.component';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/color';
import { Collection } from '../collection';
import { sum, formatText, filteredUsers, usersWithEmails, usersStartingWithM } from './training';
import { DestinationsComponent } from './destinations/destinations.component';
import { BlogComponent } from './blog/blog.component';

import { MessageService } from './services/message.service';
import { LocalStorageService } from './services/local-storage.service';
import { MessageType } from './models/message-type';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    AboutComponent,
    ProgramsComponent,
    HeroComponent,
    FormsModule,
    DestinationsComponent,
    BlogComponent,
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  public isLoading: boolean = true;
  public liveText: string = '';
  public myResult = sum(15, 25);
  public testUpper = formatText('привет, мир', 'uppercase');
  public testCapitalize = formatText('пРИВЕТ, мИР', 'capitalize');
  public myFilteredUsers = filteredUsers;
  public myUsersWithEmails = usersWithEmails;
  public myUsersStartingWithM = usersStartingWithM;

  public MessageType = MessageType;

  constructor(
    public messageService: MessageService,
    private localStorageService: LocalStorageService,
  ) {
    this.saveLastVisit();
    this.saveVisitCount();
    console.log('Красный основной:', this.isPrimaryColor(Color.Red));
    console.log('Жёлтый основной:', this.isPrimaryColor(Color.Yellow));

    const numberCollection = new Collection<number>();
    numberCollection.add(10);
    numberCollection.add(20);
    numberCollection.add(30);

    console.log('числа', numberCollection.getAll());
    numberCollection.remove(1);
    console.log('После удаления:', numberCollection.getAll());
    console.log('Первый элемент чисел:', numberCollection.getItem(0));

    const stringCollection = new Collection<string>();
    console.log('Первый элемент строк:', stringCollection.getItem(0));

    stringCollection.add('Привет');
    stringCollection.add('Ангуляр');
    console.log('Первый элемент строк:', stringCollection.getItem(0));
    stringCollection.replace(0, 'Пока');
    console.log('Строки:', stringCollection.getAll());
    stringCollection.clear();
    console.log('После очистки:', stringCollection.getAll());
  }

  public ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  public isPrimaryColor(color: Color): boolean {
    if (color === Color.Red || color === Color.Green || color === Color.Blue) {
      return true;
    }
    return false;
  }

  private saveLastVisit(): void {
    const now = new Date();
    this.localStorageService.setItem('lastVisitDate', now.toString());
  }

  private saveVisitCount(): void {
    const savedCount = this.localStorageService.getItem<string>('visitCount');

    if (savedCount) {
      const newCount = Number(savedCount) + 1;
      this.localStorageService.setItem('visitCount', newCount.toString());
    } else {
      this.localStorageService.setItem('visitCount', '1');
    }
  }
}
