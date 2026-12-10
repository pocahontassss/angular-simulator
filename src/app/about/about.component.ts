import { Component } from '@angular/core';
import { MessageService } from '../services/message.service';
import { MessageType } from '../models/message-type';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  constructor(public messageService: MessageService) {}

  public onDetailsClick(event: Event): void {
    event.preventDefault();
    this.messageService.addMessage('Программа тура скоро появится', MessageType.Warn);
  }
}
