import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  Observable,
  of,
  switchMap,
  tap,
} from 'rxjs';
import { IAuthUser } from '../interfaces/IAuthUser';
import { ILoginPayload } from '../interfaces/ILoginPayload';
import { IAuth } from '../interfaces/IAuth';
import { Router } from '@angular/router';
import { ITokens } from '../interfaces/ITokens';
import { UserRole } from '../user-role.enum';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private http: HttpClient = inject(HttpClient);
  private router: Router = inject(Router);
  private authApiUrl: string = 'https://dummyjson.com/auth';
  private accessTokenKey: string = 'access-token';
  private refreshTokenKey: string = 'refresh-token';
  private currentUserSubject: BehaviorSubject<IAuthUser | null> =
    new BehaviorSubject<IAuthUser | null>(null);

  currentUser$: Observable<IAuthUser | null> =
    this.currentUserSubject.asObservable();

  login(payload: ILoginPayload): Observable<IAuthUser> {
    return this.http.post<IAuth>(`${ this.authApiUrl }/login`, payload).pipe(
      tap((response: IAuth): void => {
        localStorage.setItem(this.accessTokenKey, response.accessToken);
        localStorage.setItem(this.refreshTokenKey, response.refreshToken);
      }),
      switchMap((): Observable<IAuthUser> => {
        return this.loadCurrentUser();
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  refresh(): Observable<ITokens> {
    return this.http
      .post<ITokens>(`${ this.authApiUrl }/refresh`, {
        refreshToken: this.getRefreshToken(),
      })
      .pipe(
        tap((tokens: ITokens): void => {
          localStorage.setItem(this.accessTokenKey, tokens.accessToken);
          localStorage.setItem(this.refreshTokenKey, tokens.refreshToken);
        }),
      );
  }

  isAuthorized(): boolean {
    return this.currentUserSubject.value !== null;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === UserRole.ADMIN;
  }

  loadCurrentUser(): Observable<IAuthUser> {
    return this.http.get<IAuthUser>(`${ this.authApiUrl }/me`).pipe(
      tap((user: IAuthUser): void => {
        this.currentUserSubject.next(user);
      }),
    );
  }

  restoreSession(): Observable<IAuthUser | null> {
    const accessToken: string | null = this.getAccessToken();
    if (accessToken === null) {
      return of(null);
    }
    return this.loadCurrentUser().pipe(
      catchError((): Observable<null> => {
        return of(null);
      }),
    );
  }

}
