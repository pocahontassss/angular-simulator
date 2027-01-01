import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageService } from './services/message.service';
import { Component } from '@angular/core';
import { MessageComponent } from './components/message/message.component';
import { LoaderComponent } from './components/loader/loader.component';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MessageComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',   
})
export class AppComponent {
  
  constructor(
    public messageService: MessageService,
    private loaderService: LoaderService
  ) {}
  public onClose(id: number): void {
    this.messageService.deleteMessage(id);
  }
 }