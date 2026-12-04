import { Routes } from '@angular/router';

export const POSTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/posts/posts.component').then((m)=> m.PostsComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./components/post-create/post-create.component').then((m)=> m.PostCreateComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./components/post-detail/post-detail.component').then((m)=> m.PostDetailComponent),
  },
];

