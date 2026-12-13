import { inject, Injectable } from '@angular/core';
import { PostApiService } from './post-api.service';
import { MessageService } from '../../../services/message.service';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { IPostResponse } from '../interfaces/IPostResponse';
import { IPost } from '../interfaces/IPost';
import { PostCreatePayload, PostUpdatePayload } from '../interfaces/postPayloads';

@Injectable({
  providedIn: 'root',
})
export class PostService {

  private postApiService: PostApiService = inject(PostApiService);
  private messageService: MessageService = inject(MessageService);

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    return this.postApiService.getPosts(limit, skip)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return this.handleError(error, 'Не удалось загрузить список постов');
        }),
      );
  }

  getPostById(id: number): Observable<IPost> {
    return this.postApiService.getPostById(id)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return this.handleError(error, 'Не удалось загрузить пост');
        }),
      );
  }

  createPost(post: PostCreatePayload): Observable<IPost> {
    return this.postApiService.createPost(post)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return this.handleError(error, 'Не удалось создать пост');
        }),
      );
  }

  updatePost(id: number, changes: PostUpdatePayload): Observable<IPost> {
    return this.postApiService.updatePost(id, changes)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return this.handleError(error, 'Не удалось сохранить изменения');
        }),
      );
  }

  deletePost(id: number): Observable<IPost> {
    return this.postApiService.deletePost(id)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return this.handleError(error, 'Не удалось удалить пост');
        }),
      );
  }

  private handleError(error: HttpErrorResponse, message: string): Observable<never> {
    if (error.status < 500) {
      this.messageService.showError(message);
    }
    return throwError(() => error);
  }

}
