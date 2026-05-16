import { create } from "zustand";

export type UserRole = "admin" | "sales";

export interface AuthUser {
  _id?: string;
  id?: string;
  name?: string;
  email: string;
  role: UserRole;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  setSession: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const TOKEN_KEY = "token";
const USER_KEY = "user";
const ROLE_KEY = "role";

const parseStoredUser = (): AuthUser | null => {
  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    const user = JSON.parse(storedUser) as AuthUser;
    return user?.email && user?.role ? user : null;
  } catch {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ROLE_KEY);
    return null;
  }
};

const initialToken = localStorage.getItem(TOKEN_KEY);
const initialUser = parseStoredUser();

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  user: initialUser,
  isAuthenticated: Boolean(initialToken && initialUser),
  isAdmin: initialUser?.role === "admin",

  setSession: (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(ROLE_KEY, user.role);

    set({
      token,
      user,
      isAuthenticated: true,
      isAdmin: user.role === "admin",
    });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ROLE_KEY);

    set({
      token: null,
      user: null,
      isAuthenticated: false,
      isAdmin: false,
    });
  },
}));
