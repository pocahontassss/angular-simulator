import { DOCUMENT, Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ColorMode } from '../../enums/ColorMode';
import { Theme } from '../../enums/Theme';
import { StorageService } from '../services/storage.service';
import { PrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import Aura from '@primeuix/themes/aura';

export interface IThemeState {
  theme: Theme;
  colorMode: ColorMode;
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private themeStateStorageKey: string = 'theme-state';

  private defaultThemeState: IThemeState = {
    theme: Theme.AURA,
    colorMode: ColorMode.LIGHT,
  };

  private themePresets: Record<Theme, typeof Aura> = {
    [Theme.AURA]: Aura,
    [Theme.NORA]: Nora,
    [Theme.LARA]: Lara,
  };

  private primeng: PrimeNG = inject(PrimeNG);
  private document: Document = inject(DOCUMENT);
  private themeStorage: StorageService = inject(StorageService);
  private themeStateSubject: BehaviorSubject<IThemeState> =
    new BehaviorSubject<IThemeState>(this.getStoredThemeState());

  themeState$: Observable<IThemeState> = this.themeStateSubject.asObservable();

  constructor() {
    this.themeState$.subscribe((state: IThemeState) => {
      this.document.documentElement.setAttribute('data-theme', state.theme);
      this.document.documentElement.setAttribute(
        'data-color-mode',
        state.colorMode,
      );
      this.primeng.theme.set({
        preset: this.themePresets[state.theme],
        options: { darkModeSelector: '[data-color-mode="dark"]' },
      });
    });
  }

  private getStoredThemeState(): IThemeState {
    try {
      const storedState: IThemeState | null =
        this.themeStorage.getItem<IThemeState | null>(this.themeStateStorageKey);
      if (!storedState) {
        return this.defaultThemeState;
      }
      const isThemeValid: boolean = Object.values(Theme).includes(
        storedState.theme,
      );
      const isColorModeValid: boolean = Object.values(ColorMode).includes(
        storedState.colorMode,
      );
      if (!isThemeValid || !isColorModeValid) {
        return this.defaultThemeState;
      }
      return storedState;
    } catch {
      return this.defaultThemeState;
    }
  }

  private updateThemeState(newState: IThemeState): void {
    this.themeStateSubject.next(newState);
    this.themeStorage.setItem<IThemeState>(this.themeStateStorageKey, newState);
  }

  setTheme(theme: Theme): void {
    const currentState: IThemeState = this.themeStateSubject.getValue();
    const newState: IThemeState = { ...currentState, theme: theme };
    this.updateThemeState(newState);
  }

  setColorMode(colorMode: ColorMode): void {
    const currentState: IThemeState = this.themeStateSubject.getValue();
    const newState: IThemeState = { ...currentState, colorMode: colorMode };
    this.updateThemeState(newState);
  }

  toggleColorMode(): void {
    const currentState: IThemeState = this.themeStateSubject.getValue();
    const nextColorMode: ColorMode =
      currentState.colorMode === ColorMode.DARK
        ? ColorMode.LIGHT
        : ColorMode.DARK;
    this.setColorMode(nextColorMode);
  }

}
