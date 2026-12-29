import { Component, inject } from '@angular/core';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-message',
  imports: [ AsyncPipe, NgTemplateOutlet],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  [x: string]: any;
  private readonly messageService = inject(MessageService)
  message$ = this.messageService.messages$

  onClose(id: number): void {
    this.messageService.closeMesage(id)
  }
}
