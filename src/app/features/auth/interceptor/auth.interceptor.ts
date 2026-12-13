import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { ITokens } from '../interfaces/ITokens';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const authService: AuthService = inject(AuthService);
  const accessToken: string | null = authService.getAccessToken();
  if (accessToken === null) {
    return next(req);
  }
  const clonedReq: HttpRequest<unknown> = req.clone({
    setHeaders: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return next(clonedReq)
    .pipe(
      catchError((error: HttpErrorResponse): Observable<HttpEvent<unknown>> => {
        const unauthorizedStatus: number = 401;
        const refreshUrlPart: string = '/auth/refresh';
        const loginUrlPart: string = '/auth/login';
        if (error.status === unauthorizedStatus && !req.url.includes(refreshUrlPart) && !req.url.includes(loginUrlPart)) {
          return authService.refresh()
            .pipe(
              catchError((refreshError: HttpErrorResponse): Observable<never> => {
                authService.logout();
                return throwError(() => refreshError);
              }),
              switchMap((tokens: ITokens): Observable<HttpEvent<unknown>> => {
                const retryReq: HttpRequest<unknown> = req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${tokens.accessToken}`
                  }
                });
                return next(retryReq);
              }),
            );
        }
        return throwError(() => error);
      }),
    );
};
