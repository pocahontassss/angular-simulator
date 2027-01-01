import { MessageType } from '../enums/MessageType';

export interface Message {
  id: number;
  text: string;
  type: MessageType;
}
