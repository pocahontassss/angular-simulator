export class Collection<T> {
  private items: T[] = [];

  constructor(initialItems: T[] | Set<T> = []) {
    if (initialItems instanceof Set) {
      this.items = Array.from(initialItems);
    } else {
      this.items = [...initialItems];
    }
  }

  getAll(): T[] {
    return this.items;
  }

  getItem(index: number): T | undefined {
    return this.items[index];
  }

  clear(): void {
    this.items = [];
  }

  remove(index: number): void {
    this.items.splice(index, 1);
  }

  replace(index: number, newItem: T): void {
    if (index >= 0 && index < this.items.length) {
      this.items[index] = newItem;
    }
  }
}