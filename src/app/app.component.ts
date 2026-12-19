import { Component, inject } from '@angular/core';
import { StorageService } from './services/storage.service';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import {
  RouterOutlet,
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
  Event as RouterEvent,
} from '@angular/router';
import { MessageComponent } from '../message/message.component';
import { LoaderComponent } from '../loader/loader.component';
import { ThemeService } from './services/theme.service';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FooterComponent,
    HeaderComponent,
    MessageComponent,
    LoaderComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {

  private themeService: ThemeService = inject(ThemeService);
  private storageService: StorageService = inject(StorageService);
  private router: Router = inject(Router);
  private loaderService: LoaderService = inject(LoaderService);

  constructor() {
    this.storageService.setItem('lastVisit', new Date());
    const visitCount: number =
      this.storageService.getItem<number>('visitCount');
    const count: number = Number(visitCount) || 0;
    this.storageService.setItem('visitCount', count + 1);
    this.router.events.subscribe((event: RouterEvent) => {
      if (event instanceof NavigationStart) {
        this.loaderService.showLoader();
      }
      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.loaderService.hideLoader();
      }
    });
  }

}
