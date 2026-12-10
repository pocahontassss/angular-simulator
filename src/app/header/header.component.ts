import { Component, OnInit, OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MessageService } from '../services/message.service';
import { MessageType } from '../models/message-type';

@Component({
  selector: 'app-header',
  imports: [DatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  public companyName: string = 'РумТибет';
  public currentDate: Date = new Date();
  public count: number = 0;

  private timerId: any;

  constructor(public messageService: MessageService) {}

  public ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  public isTimerVisible: boolean = true;

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
  }

  public increment(): void {
    this.count++;
  }

  public decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  public toggleView(): void {
    this.isTimerVisible = !this.isTimerVisible;
  }

  public onConsultationClick(): void {
    this.messageService.addMessage('Заявка на консультацию отправлена!', MessageType.Success);
  }
}
