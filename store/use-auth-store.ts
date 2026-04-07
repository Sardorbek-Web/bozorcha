import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserRole = "user" | "admin";

type User = {
  phone: string;
  password: string;
  role: UserRole;
  telegramId?: string;
  fullName?: string;
  username?: string;
  photoUrl?: string;
};

type AuthStore = {
  user: User | null;
  login: (phone: string, password: string) => boolean;
  register: (phone: string, password: string) => boolean;
  loginWithTelegram: (payload: {
    telegramId: string;
    fullName?: string;
    username?: string;
    photoUrl?: string;
    role?: UserRole;
  }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,

      login: (phone, password) => {
        const current = get().user;

        if (
          current &&
          current.phone === phone &&
          current.password === password
        ) {
          set({ user: current });
          return true;
        }

        if (phone === "admin" && password === "admin123") {
          set({
            user: {
              phone: "admin",
              password: "admin123",
              role: "admin",
            },
          });
          return true;
        }

        return false;
      },

      register: (phone, password) => {
        const user = { phone, password, role: "user" as const };
        set({ user });
        return true;
      },

      loginWithTelegram: ({
        telegramId,
        fullName,
        username,
        photoUrl,
        role = "user",
      }) => {
        set({
          user: {
            phone: "",
            password: "",
            role,
            telegramId,
            fullName,
            username,
            photoUrl,
          },
        });
      },

      logout: () => {
        set({ user: null });
      },
    }),
    {
      name: "bozorcha-auth",
    }
  )
);