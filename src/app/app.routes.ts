import { Routes } from '@angular/router';
import { authGuard } from './features/auth/guard/auth.guard';
import { adminGuard } from './features/auth/guard/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../home-page/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'users',
    loadComponent: () =>
      import('../users-page/users-page.component').then(
        (m) => m.UsersPageComponent,
      ),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'posts',
    loadChildren: () =>
      import('./features/posts/posts.routes').then((m) => m.POSTS_ROUTES),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/components/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('../not-found-page/not-found-page.component').then(
        (m) => m.NotFoundPageComponent,
      ),
  },
];
