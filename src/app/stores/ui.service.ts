import { Injectable, computed, effect, signal } from '@angular/core';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'schoolhub-theme';

@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly themeSignal = signal<Theme>('light');
  private hasExplicitPreference = false;
  private prefersDarkQuery: MediaQueryList | null = null;
  private readonly handlePrefersDarkChange = (event: MediaQueryListEvent) => {
    if (!this.hasExplicitPreference) {
      this.themeSignal.set(event.matches ? 'dark' : 'light');
    }
  };

  announcement = signal<string | null>('Bienvenido a SchoolHub');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Theme | null;

      if (saved === 'light' || saved === 'dark') {
        this.themeSignal.set(saved);
        this.hasExplicitPreference = true;
      } else {
        this.prefersDarkQuery = typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-color-scheme: dark)')
          : null;

        if (this.prefersDarkQuery?.matches) {
          this.themeSignal.set('dark');
        }

        if (this.prefersDarkQuery?.addEventListener) {
          this.prefersDarkQuery.addEventListener('change', this.handlePrefersDarkChange);
        } else {
          this.prefersDarkQuery?.addListener?.(this.handlePrefersDarkChange);
        }
      }
    }

    effect(() => {
      const mode = this.themeSignal();

      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = mode;
        if (document.body) {
          document.body.dataset.theme = mode;
        }
      }

      if (typeof window !== 'undefined') {
        if (this.hasExplicitPreference) {
          window.localStorage.setItem(STORAGE_KEY, mode);
        } else {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      }
    });
  }

  toggleTheme = () => {
    this.hasExplicitPreference = true;
    this.themeSignal.update(t => (t === 'light' ? 'dark' : 'light'));
  };

  isDark = computed(() => this.themeSignal() === 'dark');
  theme = computed(() => this.themeSignal());
}
