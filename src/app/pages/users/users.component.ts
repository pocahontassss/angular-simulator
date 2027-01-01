import { Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { AsyncPipe } from '@angular/common';


@Component({
  selector: 'app-users',
  imports: [ AsyncPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit{
  private usersSevice = inject(UsersService);

  users$ = this.usersSevice.getUsers();
  ngOnInit(): void{
    this.usersSevice.loadUsers().subscribe()
  }
}
