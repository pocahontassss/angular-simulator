import { Injectable } from '@angular/core';
import { Message } from '../../interfaces/message';
import { MessageType } from '../../enums/MessageType';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: Message[] = [];
  private nextId: number = 1;

  public addMessage(text: string, type: MessageType): void {
    const message: Message = {
      id: this.nextId++,
      text: text,
      type: type,
    };

    this.messages.unshift(message);
    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }
  public getMessages(): readonly Message[] {
    return this.messages;
  }
  public closeMessage(id: number): void {
    this.messages = this.messages.filter((message) => message.id !== id);
  }
}
