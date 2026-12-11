import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StorageService } from './services/storage.service';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageComponent } from './components/message/message.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MessageComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  public isLoading: boolean = true;

  constructor(private storageService: StorageService) {
    this.saveLastVisitDate();
    this.incrementVisitCount();
  }

  public ngOnInit(): void {
    this.startFakeLoader();
  }

  private startFakeLoader(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  private saveLastVisitDate(): void {
    const currentDate = new Date().toLocaleString();
    localStorage.setItem('lastVisitDate', currentDate);
  }

  private incrementVisitCount(): void {
    const currentCount = Number(localStorage.getItem('visitCount') || 0);
    localStorage.setItem('visitCount', String(currentCount + 1));
  }
}

