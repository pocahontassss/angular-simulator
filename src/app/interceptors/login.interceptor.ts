import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const loginInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime: number = performance.now();
  return next(req).pipe(
    tap({
      error: (error: HttpErrorResponse) => {
        const duration: number = Math.round(performance.now() - startTime);
        console.error(`${ req.method } ${ req.url } ${ error.status } ${ duration }ms`);
      },
    }),
  );
};
