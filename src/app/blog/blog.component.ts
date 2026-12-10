import { Component } from '@angular/core';
import { MessageService } from '../services/message.service';
import { MessageType } from '../models/message-type';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss',
})
export class BlogComponent {

  constructor(public messageService: MessageService) {}

  public onMoreArticlesClick(): void {
    this.messageService.addMessage('Больше материалов пока нет', MessageType.Error);
  }
}