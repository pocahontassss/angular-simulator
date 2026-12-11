import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MessageService } from '../../services/message.service';

interface NavLink {
  label: string;
  path: string;
  exact: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  public messageService = inject(MessageService);
  
  public navItems = [
    { label: 'Главная', path: '/', exact: true, isWide: true },
    { label: 'Пользователи', path: '/users', exact: false, isWide: false }
  ];

  // Пункт 4 ДЗ: массив навигации для @for
  public navLinks: NavLink[] = [
    { label: 'Главная', path: '/', exact: true },
    { label: 'Пользователи', path: '/users', exact: false }
  ];

  public companyName = 'РумТибет';
  public showTimer = true;
  public currentDateTime = '';
  public clickCount = 0;
  private timerId: any;

  ngOnInit(): void {
    this.updateDateTime();
    this.timerId = setInterval(() => this.updateDateTime(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  private updateDateTime(): void {
    this.currentDateTime = new Date().toLocaleString('ru-RU');
  }

  public toggleHeaderWidget(): void {
    this.showTimer = !this.showTimer;
  }

  public incrementCounter(): void {
    this.clickCount++;
  }

  public decrementCounter(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }
}

