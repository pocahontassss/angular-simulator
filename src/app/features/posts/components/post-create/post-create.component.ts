import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { PostCreatePayload } from '../../interfaces/postPayloads';
import { Router } from '@angular/router';
import { PostService } from '../../services/post.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-post-create',
  imports: [ReactiveFormsModule, ButtonModule, TextareaModule, InputTextModule],
  templateUrl: './post-create.component.html',
  styleUrl: './post-create.component.scss',
})
export class PostCreateComponent {

  private postService: PostService = inject(PostService);
  private router: Router = inject(Router);

  defaultUserId: number = 1;

  createPost(): void {
    const payload: PostCreatePayload = {
      ...this.createForm.getRawValue(),
      userId: this.defaultUserId,
    };
    this.postService.createPost(payload).subscribe(() => {
      this.router.navigate(['/posts']);
    });
  }

  createForm: FormGroup = new FormGroup({
    title: new FormControl('', Validators.required),
    body: new FormControl('', Validators.required),
  });

}
