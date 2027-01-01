import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, finalize, Observable, of, tap } from 'rxjs';
import { UsersApiService } from './users-api.service';
import { User } from '../models/user';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  usersApiService = inject(UsersApiService)
  loaderService = inject(LoaderService)
  messageService = inject(MessageService)

   private usersSubject = new BehaviorSubject<User[]>([]);
   users$ = this.usersSubject.asObservable()

   setUsers(users: User[]) {
    this.usersSubject.next(users);
   }

   getUsers(): Observable<User[]> {
    return this.users$
   }

    loadUsers() : Observable<User[]> {
      //показываем лоадер
      this.loaderService.showLoader();

      //делаем запрос на список юзеров
          return this.usersApiService.getUsers().pipe(
          tap(users => {
            this.setUsers(users)
          }),
          catchError((error) => {
            console.error('error');
            this.messageService.showError("Не удалось загрузить список пользователей");

            this.setUsers([]);
            return of([]);
          }),
        finalize(() => {
          this.loaderService.hideLoader()
        })
      )
   }
}
