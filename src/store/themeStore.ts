import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme } from '../types';

interface ThemeStore {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'light',
      toggle: () =>
        set((s) => {
          const next = s.theme === 'light' ? 'dark' : 'light';
          document.body.classList.toggle('dark', next === 'dark');
          return { theme: next };
        }),
      setTheme: (t) => {
        document.body.classList.toggle('dark', t === 'dark');
        set({ theme: t });
      },
    }),
    { name: 'wifty-theme' }
  )
);
