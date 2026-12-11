import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = "РУМТИБЕТ";

  constructor(){
    this.saveLastVisit();
    this.saveVisitCount();
    const numberCollection = new Collection <number> ([1, 2, 3, 4, 5])
    numberCollection.replaceItem(3,26)
    console.log(numberCollection.getAllElements())

const stringCollection = new Collection<string> (['1', '2', '3' , '4' , '5'])
  }

  isPrimaryColor(color: Color):boolean {
    return (color === Color.Blue || color === Color.Green || color === Color.Red)
  }

  saveLastVisit(): void {
    const currenDate = new Date();
    localStorage.setItem("last-visit", currenDate.toISOString())
  }

  saveVisitCount():void {
    const savedVisitCount  = localStorage.getItem("visit-count")
    let count = 0
    if(savedVisitCount){
      count = Number(savedVisitCount) + 1;
    } else {
      count++;
    }
    localStorage.setItem("visit-count", String(count));
  }
}
