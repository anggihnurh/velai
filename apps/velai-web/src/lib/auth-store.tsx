import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserType {
  id: number;
  firstname: string;
  lastname: string;
  username: string;
}

export interface AuthStore {
  isAuthenticated: boolean;
  user: UserType | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (data: any) => void;
  updateTokens: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,
      login: (data) => {
        set({
          user: data.athlete,
          isAuthenticated: true,
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
        });
      },
      updateTokens: (accessToken, refreshToken) => {
        set({
          accessToken,
          refreshToken,
        });
      },
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          accessToken: null,
          refreshToken: null,
        });
      },
    }),
    { name: 'auth-storage' }
  )
);
