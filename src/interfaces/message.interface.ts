import { MessageType } from "../enums/message.enum";

export interface IMessage {
    text: string;
    type: MessageType;
    id: number
}

const message: IMessage = {
    text: 'message 1',
    type: MessageType.INFO,
    id: 1
}