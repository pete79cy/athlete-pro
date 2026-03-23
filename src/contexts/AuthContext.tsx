import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types';
import { mockUsers } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAuthorized: (roles: UserRole[]) => boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  signup: async () => false,
  logout: () => {},
  isAuthenticated: false,
  isAuthorized: () => false,
  isLoading: true,
});

export const useAuth = () => useContext(AuthContext);

const loadSavedUser = (): User | null => {
  try {
    const saved = localStorage.getItem('authUser');
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem('authUser');
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(loadSavedUser);
  const [isLoading] = useState<boolean>(false);

  const login = async (email: string, _password: string): Promise<boolean> => {
    const matchedUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (matchedUser) {
      setUser(matchedUser);
      localStorage.setItem('authUser', JSON.stringify(matchedUser));
      return true;
    }
    // Allow any email/password combo — create a new athlete user
    const newUser: User = {
      id: crypto.randomUUID(),
      name: email.split('@')[0],
      email,
      role: 'athlete',
    };
    setUser(newUser);
    localStorage.setItem('authUser', JSON.stringify(newUser));
    return true;
  };

  const signup = async (email: string, _password: string, name: string, role: UserRole): Promise<boolean> => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
    };
    setUser(newUser);
    localStorage.setItem('authUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  const isAuthenticated = !!user;

  const isAuthorized = (roles: UserRole[]) => {
    return isAuthenticated && user ? roles.includes(user.role) : false;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated,
      isAuthorized,
      isLoading
    }}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};
