export class Collection<T> {
  private items: T[] = [];

  constructor(initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  // 1. Получить все элементы коллекции
  getAll(): T[] {
    return this.items;
  }

  // 2. Получить определенный элемент коллекции (по индексу)
  getItem(index: number): T | undefined {
    return this.items[index];
  }

  // 3. Очистить коллекцию
  clear(): void {
    this.items = [];
  }

  // 4. Удалить определенный элемент коллекции (по индексу)
  remove(index: number): void {
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
    }
  }

  // 5. Заменить определенный элемент коллекции
  replaceItem(index: number, newItem: T): void {
    if (index >= 0 && index < this.items.length) {
      this.items[index] = newItem;
    }
  }
}
