import { Injectable } from '@angular/core';
import { IMessage } from '../models/message';
import { MessageType } from '../models/message-type';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: IMessage[] = [];
  private nextId: number = 1;
  public getMessages(): IMessage[] {
    return this.messages;
  }

  public addMessage(text: string, type: MessageType): void {
    const newMessage: IMessage = {
      id: this.nextId++,
      text: text,
      type: type,
    };

    this.messages.unshift(newMessage);

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter((msg) => msg.id !== id);
  }
}
