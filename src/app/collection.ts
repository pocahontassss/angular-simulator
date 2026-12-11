 export class Collection <T> {
   private items: T[];

   constructor(items: T[]){
    this.items = [...items];
   }
  getAllElements(): T[] {
return this.items
  }

  getItem(index: number): T {
    return this.items[index];
  }

  clear(): void{
    this.items = [];
}

removeItem(index: number): void{
  if(index >= 0 && index < this.items.length)
  this.items.splice(index, 1)
}

replaceItem( index: number, item: T): void{
  if(index >= 0 && index < this.items.length){
    this.items[index] = item
  }
}
}