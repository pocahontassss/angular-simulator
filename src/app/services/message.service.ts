import { Injectable } from '@angular/core';
import { MessageType } from '../../enums/MessageType';

export interface Message {
  id: number;
  title: MessageType;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private messages: Message[] = [];
  private nextId: number = 1;

  public getMessages(): Message[] {
    return this.messages;
  }

  public addMessage(text: string, title: MessageType = MessageType.Info): void {
    const id = this.nextId++;
    const newMessage: Message = { id, title, text };

    // Новое сообщение всегда добавляется первым сверху
    this.messages.unshift(newMessage);

    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
      this.closeMessage(id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter((msg) => msg.id !== id);
  }
}
