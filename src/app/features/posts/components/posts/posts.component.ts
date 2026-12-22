import { Component, inject } from '@angular/core';
import { PostService } from '../../services/post.service';
import { IPost } from '../../interfaces/IPost';
import { TableModule, TableLazyLoadEvent } from 'primeng/table';
import { IPostResponse } from '../../interfaces/IPostResponse';
import { finalize } from 'rxjs';
import { SkeletonModule } from 'primeng/skeleton';
import { Router, RouterLink } from '@angular/router';
import { ContextMenuModule } from 'primeng/contextmenu';
import { MenuItem } from 'primeng/api';
import { PostEditDialogComponent } from '../post-edit-dialog/post-edit-dialog.component';
import { PostUpdatePayload } from '../../interfaces/postPayloads';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-posts',
  imports: [
    TableModule,
    SkeletonModule,
    ContextMenuModule,
    PostEditDialogComponent,
    RouterLink,
    ButtonModule,
  ],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent {

  private postService: PostService = inject(PostService);
  private router: Router = inject(Router);

  posts: IPost[] = [];
  totalRecords: number = 0;
  isLoading: boolean = true;
  skeletonRows: (number | IPost)[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  rowsPerPageOptions: number[] = [10, 20, 50];
  selectedPost: IPost | null = null;
  editingPost: IPost | null = null;
  isEditDialogVisible: boolean = false;
  menuItems: MenuItem[] = [
    {
      label: 'View',
      command: () => {
        if (this.selectedPost) {
          this.openPost(this.selectedPost.id);
        }
      },
    },
    {
      label: 'Edit',
      command: () => {
        if (this.selectedPost) {
          this.openEditDialog();
        }
      },
    },
    {
      label: 'Delete',
      command: () => {
        if (this.selectedPost) {
          this.deletePost(this.selectedPost.id);
        }
      },
    },
  ];

  onLazyLoad(event: TableLazyLoadEvent): void {
    const limit: number = event.rows ?? 10;
    const skip: number = event.first ?? 0;
    this.loadPosts(limit, skip);
  }

  openPost(id: number): void {
    this.router.navigate(['/posts', id]);
  }

  openEditDialog(): void {
    this.editingPost = this.selectedPost;
    this.isEditDialogVisible = true;
  }

  closeEditDialog(): void {
    this.isEditDialogVisible = false;
  }

  deletePost(id: number): void {
    this.postService.deletePost(id).subscribe(() => {
      this.posts = this.posts.filter((post: IPost) => {
        return post.id !== id;
      });
    });
  }

  updatePost(payload: PostUpdatePayload): void {
    if (this.editingPost) {
      this.postService
        .updatePost(this.editingPost.id, payload)
        .subscribe((updatedPost: IPost) => {
          this.posts = this.posts.map((post: IPost) =>
            post.id === updatedPost.id ? updatedPost : post,
          );
          this.closeEditDialog();
        });
    }
  }

  loadPosts(limit: number, skip: number) {
    this.isLoading = true;
    this.postService
      .getPosts(limit, skip)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        }),
      )
      .subscribe((response: IPostResponse) => {
        this.posts = response.posts;
        this.totalRecords = response.total;
      });
  }

}
