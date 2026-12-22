import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
} from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { IPost } from '../../interfaces/IPost';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { PostUpdatePayload } from '../../interfaces/postPayloads';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-post-edit-dialog',
  imports: [
    DialogModule,
    ReactiveFormsModule,
    ButtonModule,
    TextareaModule,
    InputTextModule,
  ],
  templateUrl: './post-edit-dialog.component.html',
  styleUrl: './post-edit-dialog.component.scss',
})
export class PostEditDialogComponent implements OnChanges {

  @Input() isVisible: boolean = false;
  @Input() post: IPost | null = null;
  @Output() closed: EventEmitter<void> = new EventEmitter<void>();
  @Output() saved: EventEmitter<PostUpdatePayload> =
    new EventEmitter<PostUpdatePayload>();

  editForm: FormGroup = new FormGroup({
    title: new FormControl(''),
    body: new FormControl(''),
  });

  ngOnChanges(): void {
    if (this.post) {
      this.editForm.patchValue({
        title: this.post.title,
        body: this.post.body,
      });
    }
  }

  savePost(): void {
    this.saved.emit(this.editForm.getRawValue());
  }

  closeDialog(): void {
    this.closed.emit();
  }

}
