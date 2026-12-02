import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../header/header.component';
@Component({
  selector: 'app-hero',
  imports: [HeaderComponent, FormsModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  public location = '';
  public date = '';
  public participants = '';

}
