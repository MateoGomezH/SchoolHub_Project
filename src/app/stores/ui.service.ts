import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiService {
  theme = signal<'light'|'dark'>('light');
  announcement = signal<string | null>('Bienvenido a SchoolHub');

  toggleTheme = () => this.theme.update(t => t === 'light' ? 'dark' : 'light');
  isDark = computed(() => this.theme() === 'dark');
}
