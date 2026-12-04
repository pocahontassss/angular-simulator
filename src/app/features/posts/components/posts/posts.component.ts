import { Component, inject, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { IPost } from '../../interfaces/IPost';
import { TableModule } from 'primeng/table';
import { IPostResponse } from '../../interfaces/IPostResponse';

@Component({
  selector: 'app-posts',
  imports: [TableModule],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent implements OnInit{

  private postService: PostService = inject(PostService);
  posts: IPost[] = [];

  ngOnInit(): void {
    this.loadPosts(10, 0);
  }

  loadPosts(limit: number, skip: number) {
    this.postService.getPosts(limit, skip)
      .subscribe((response: IPostResponse)=> {
        this.posts = response.posts;
      });
  }

}
