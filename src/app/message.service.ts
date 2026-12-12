import { Injectable } from '@angular/core';
import { MessageType } from '../enums/MessageType';
import { Message } from '../interfaces/message.interface';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly _messages: Message[] = [];
  private nextId = 1;

  get messages(): readonly Message[] {
    return this._messages;
  }

  addMessage(text: string, type: MessageType): void {
    const id = this.nextId++;
    this._messages.unshift({ id, text, type });
    setTimeout(() => this.closeMessage(id), 5000);
  }

  closeMessage(id: number): void {
    const index = this._messages.findIndex((message) => message.id === id);
    if (index !== -1) {
      this._messages.splice(index, 1);
    }
  }
}