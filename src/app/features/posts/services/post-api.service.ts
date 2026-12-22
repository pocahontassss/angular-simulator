import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IPost } from '../interfaces/IPost';
import { IPostResponse } from '../interfaces/IPostResponse';
import {
  PostCreatePayload,
  PostUpdatePayload,
} from '../interfaces/postPayloads';

@Injectable({
  providedIn: 'root',
})
export class PostApiService {

  private http: HttpClient = inject(HttpClient);
  private postApiUrl: string = 'https://dummyjson.com/posts';

  getPostById(id: number): Observable<IPost> {
    return this.http.get<IPost>(`${ this.postApiUrl }/${ id }`);
  }

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    return this.http.get<IPostResponse>(this.postApiUrl, {
      params: { limit, skip },
    });
  }

  createPost(post: PostCreatePayload): Observable<IPost> {
    return this.http.post<IPost>(`${ this.postApiUrl }/add`, post);
  }

  updatePost(id: number, changes: PostUpdatePayload): Observable<IPost> {
    return this.http.patch<IPost>(`${ this.postApiUrl }/${ id }`, changes);
  }

  deletePost(id: number): Observable<IPost> {
    return this.http.delete<IPost>(`${ this.postApiUrl }/${ id }`);
  }

}
