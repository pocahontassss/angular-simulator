import { Component } from '@angular/core';

@Component({
  selector: 'app-programs',
  templateUrl: './programs.component.html',
  styleUrl: './programs.component.scss',
})
export class ProgramsComponent {
  public features = [
    {
      id: 1,
      icon: '/group16.svg',
      title: 'Опытный гид',
      desc: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответсвующих условий активизации.',
    },
    {
      id: 2,
      icon: '/group17.svg',
      title: 'Безопасный поход',
      desc: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответсвующих условий активизации.',
    },
    {
      id: 3,
      icon: '/group18.svg',
      title: 'Лояльные цены',
      desc: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответсвующих условий активизации.',
    },
  ];
}
