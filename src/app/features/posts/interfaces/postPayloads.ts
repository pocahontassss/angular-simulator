import { IPost } from './IPost';

export type PostCreatePayload = Omit<IPost,'id'>;
export type PostUpdatePayload = Pick<IPost,'title'|'tags'|'views'>;


