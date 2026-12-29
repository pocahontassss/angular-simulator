import { Component, inject } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';
import { LoaderService } from '../../services/loader.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-loader',
  imports: [ AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  loaderService = inject(LoaderService)
  loader$ = this.loaderService.loader$;
  subscription: Subscription;

  constructor() {
    this.subscription = this.loader$.subscribe(loading => {
      document.body.style.overflow = loading ? 'hidden' : '';
    })
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
