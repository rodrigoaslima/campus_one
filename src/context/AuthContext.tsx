import { createContext, PropsWithChildren, useMemo, useState } from 'react';

import type { User } from '../types/models';

type LoginPayload = {
  credential: string;
  password: string;
};

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login: ({ credential }: LoginPayload) => {
        const firstChunk = credential.split('@')[0].trim();
        const cleanedName = firstChunk || 'Aluno';

        setUser({
          credential,
          name: cleanedName.charAt(0).toUpperCase() + cleanedName.slice(1),
        });
      },
      logout: () => setUser(null),
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
