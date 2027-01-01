export class Collection<T> {
  constructor(private items: T[]) {}

  getAll(): T[] {
    return this.items;
  }

  getItem(index: number): T | undefined {
    return this.items[index];
  }

  clear(): void {
    this.items = [];
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }

  replaceItem(index: number, item: T): void {
    this.items[index] = item;
  }
}
