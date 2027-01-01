import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  
 public companyName: string = "Р У М Т И Б Е Т"
  public routes: {title: string; path: string; fragment?: string } [] = [
    {
      title: 'Главная',
      path: '/',
    },
    {
      title: 'Про гида',
      path: '/',
      fragment : 'gid'
    },
    
    {
      title: 'Программа тура',
      path: '/',
      fragment : 'program'
    },
    
    {
      title: 'Стоимость',
      path: '/',
      fragment : 'price'
    },
    {
      title: 'Блог',
      path: '/',
      fragment : 'blog'
    },
    {
      title: 'Контакты',
      path: '/',
      fragment : 'contacs'
    },
    
    
    {
      title: 'Пользователь',
      path: '/users'
    }
  ] 
}
