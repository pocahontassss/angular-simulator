import { Injectable, signal } from '@angular/core';
import { MessageType } from '../../enums/MessageType';
import { Message } from '../../interfaces/message';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly list = signal<Message[]>([]);
  public readonly messages = this.list.asReadonly();
  private nextId: number = 1;

  public addMessage(text: string, type: MessageType): void {
    const id: number = this.nextId++;
    this.list.update((items) => [{ id, text, type }, ...items]);
    setTimeout(() => this.closeMessage(id), 5000);
  }

  public closeMessage(id: number): void {
    this.list.update((items) => items.filter((item) => item.id !== id));
  }
}
