import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { useCartStore } from './cartStore';
import { useWishlistStore } from './wishlistStore';

const handleAuthChange = (oldId: string | null, newId: string | null) => {
  useCartStore.getState().syncUser(oldId, newId);
  useWishlistStore.getState().syncUser(oldId, newId);
};

const MOCK_USER: User = {
  id: 'u1',
  name: 'Afsha Shamreen',
  email: 'afsha@wiftycharms.in',
  mobile: '+91 7541852649',
  joinedAt: new Date().toISOString().split('T')[0],
  addresses: [
    {
      id: 'addr1',
      label: 'Home',
      name: 'Afsha Shamreen',
      mobile: '+91 7541852649',
      line1: 'Qabai',
      city: 'Darbhanga',
      state: 'Bihar',
      pincode: '846004',
      isDefault: true,
    },
  ],
};

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithOTP: (mobile: string, otp: string) => Promise<boolean>;
  signup: (name: string, email: string, mobile: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      login: async (email, _password) => {
        await new Promise((r) => setTimeout(r, 1000));
        const oldId = get().user?.id || null;
        const isAfsha = email.toLowerCase() === 'afsha@wiftycharms.in';
        set({
          user: isAfsha ? MOCK_USER : { ...MOCK_USER, id: 'u' + Date.now(), name: email.split('@')[0], email, joinedAt: new Date().toISOString().split('T')[0], addresses: [] },
          isLoggedIn: true
        });
        handleAuthChange(oldId, get().user?.id || null);
        return true;
      },
      loginWithOTP: async (mobile, _otp) => {
        await new Promise((r) => setTimeout(r, 1000));
        const oldId = get().user?.id || null;
        const isAfsha = mobile === '+91 7541852649';
        set({
          user: isAfsha ? MOCK_USER : { ...MOCK_USER, id: 'u' + Date.now(), name: 'User', mobile, joinedAt: new Date().toISOString().split('T')[0], addresses: [] },
          isLoggedIn: true
        });
        handleAuthChange(oldId, get().user?.id || null);
        return true;
      },
      signup: async (name, email, mobile, _password) => {
        await new Promise((r) => setTimeout(r, 1200));
        const oldId = get().user?.id || null;
        const isAfsha = email.toLowerCase() === 'afsha@wiftycharms.in';
        set({
          user: isAfsha ? MOCK_USER : { ...MOCK_USER, id: 'u' + Date.now(), name, email, mobile, joinedAt: new Date().toISOString().split('T')[0], addresses: [] },
          isLoggedIn: true
        });
        handleAuthChange(oldId, get().user?.id || null);
        return true;
      },
      logout: () => {
        const oldId = get().user?.id || null;
        set({ user: null, isLoggedIn: false });
        handleAuthChange(oldId, null);
      },
    }),
    { name: 'wifty-auth-v2' }
  )
);
