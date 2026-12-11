import { IPost } from './IPost';

export type PostCreatePayload = Pick<IPost, 'title' | 'body' | 'userId'>;
export type PostUpdatePayload = Pick<IPost, 'title' | 'body'>;


