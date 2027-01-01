import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public setItem<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  publicgetItem<T>(key: string): T | null {
   const value = localStorage.getItem(key);

   if(value === null) return null;

   return JSON.parse(value)
  }

  public removeitem(key: string): void {
    localStorage.removeItem(key)
  }
  
  public clear(): void {
    localStorage.clear();
  }
}
