import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { IPost } from '../interfaces/IPost';
import { PostService } from '../services/post.service';

export const postResolver: ResolveFn<IPost> = (
  route: ActivatedRouteSnapshot,
) => {
  const postService: PostService = inject(PostService);
  const id: number = Number(route.paramMap.get('id'));
  return postService.getPostById(id);
};
