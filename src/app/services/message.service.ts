import { Injectable } from '@angular/core';
import { IMessage } from '../../interfaces/message.interface';
import { MessageType } from '../../enums/message.enum';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  deleteMessage(id: number) {
    throw new Error('Method not implemented.');
  }
  getMessages(): any {
    throw new Error('Method not implemented.');
  }
  //private messages: IMessage[] = [];
  private messageSubject = new BehaviorSubject<IMessage[]>([]);
  readonly messages$ = this.messageSubject.asObservable();
  private id: number = 1;

 // public get messageArray(): readonly IMessage[] {
   // return this.messages$
  //}
  

  private addMessage(text: string, type: MessageType): void {
      const messsage: IMessage = {
        text: text,
        type: type,
        id: this. id++
      };

      //this.messages.unshift(messsage);
      
      const messages = this.messageSubject.getValue() // "info", "success", 'fail
      
    this.messageSubject.next([messsage, ...messages]);

      setTimeout(() => {
        this.closeMesage(messsage.id)
      },5000)
    }
 
    public showWarn(text: string): void{
      this.addMessage(text, MessageType.WARN)
    }
    public showError(text: string): void{
      this.addMessage(text, MessageType.ERROR)
    }
    public showSuccess(text: string): void{
      this.addMessage(text, MessageType.SUCCESS)
    }
    public showInfo(text: string): void{
      this.addMessage(text, MessageType.INFO)
    }


  addInfo(text: string, INFO: MessageType) {
    throw new Error('Method not implemented.');
  }

    public closeMesage(id: number): void {
      const messages = this.messageSubject.getValue();
    const uptadeMessages = messages.filter(message => id !== message.id)
    this.messageSubject.next(uptadeMessages)
    }
 }