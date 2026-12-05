import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IPost } from '../../interfaces/IPost';

@Component({
  selector: 'app-post-detail',
  imports: [RouterLink],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.scss',
})
export class PostDetailComponent {

  private route: ActivatedRoute = inject(ActivatedRoute);
  post: IPost = this.route.snapshot.data['post'];

}
