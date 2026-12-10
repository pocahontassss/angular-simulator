import { MessageType } from './message-type';

export interface IMessage {
   id: number;
   text: string;
   type: MessageType;
}
