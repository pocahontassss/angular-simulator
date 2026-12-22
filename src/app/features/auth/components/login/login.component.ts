import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from '../../../../services/message.service';
import { ILoginPayload } from '../../interfaces/ILoginPayload';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputTextModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {

  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private messageService: MessageService = inject(MessageService);

  loginForm = new FormGroup<{
    username: FormControl<string>;
    password: FormControl<string>;
  }>({
    username: new FormControl<string>('', {
      nonNullable: true,
      validators: Validators.required,
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: Validators.required,
    }),
  });

  onSubmit(): void {
    const payload: ILoginPayload = this.loginForm.getRawValue();
    this.authService.login(payload).subscribe({
      next: (): void => {
        this.router.navigate(['/']);
      },
      error: (error: HttpErrorResponse): void => {
        if (error.status < 500) {
          this.messageService.showError('Неверный логин или пароль');
        }
      },
    });
  }

}
