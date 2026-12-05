import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private cle = 'theme';
  theme: 'light' | 'dark' = 'light';

  constructor() {
    const sauvegarde = localStorage.getItem(this.cle);
    this.appliquer(sauvegarde === 'dark' ? 'dark' : 'light');
  }

  appliquer(theme: 'light' | 'dark'): void {
    this.theme = theme;
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem(this.cle, theme);
  }

  basculer(): void {
    this.appliquer(this.theme === 'dark' ? 'light' : 'dark');
  }

  estSombre(): boolean {
    return this.theme === 'dark';
  }
}