import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isAuthorized: (roles: UserRole[]) => boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  signup: async () => false,
  logout: async () => {},
  isAuthenticated: false,
  isAuthorized: () => false,
  isLoading: true,
});

export const useAuth = () => useContext(AuthContext);

// Map Supabase profile row → our User type
const mapProfile = (
  supabaseUser: { id: string; email?: string },
  profile: { name: string; role: 'athlete' | 'coach' | 'admin' | 'parent' } | null,
  childIds: string[] = []
): User => ({
  id: supabaseUser.id,
  name: profile?.name ?? supabaseUser.email?.split('@')[0] ?? 'User',
  email: supabaseUser.email ?? '',
  role: profile?.role ?? 'athlete',
  childIds: childIds.length > 0 ? childIds : undefined,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch profile from DB (+ child links if parent) and set user state
  const fetchAndSetUser = async (supabaseUser: { id: string; email?: string } | null) => {
    if (!supabaseUser) {
      setUser(null);
      return;
    }
    const { data: profile } = await supabase
      .from('profiles')
      .select('name, role')
      .eq('id', supabaseUser.id)
      .single();

    let childIds: string[] = [];
    if (profile?.role === 'parent') {
      const { data: links } = await supabase
        .from('parent_children')
        .select('athlete_id')
        .eq('parent_id', supabaseUser.id);
      childIds = links?.map(l => l.athlete_id) ?? [];
    }

    setUser(mapProfile(supabaseUser, profile, childIds));
  };

  useEffect(() => {
    // 1. Get existing session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchAndSetUser(session?.user ?? null).finally(() => setIsLoading(false));
    });

    // 2. Listen to all future auth changes (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      fetchAndSetUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return false;
    await fetchAndSetUser(data.user);
    return true;
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
    role: UserRole
  ): Promise<boolean> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role },          // passed to the trigger → profiles table
        emailRedirectTo: undefined,    // disable email confirmation for demo
      },
    });
    if (error || !data.user) return false;

    // Upsert profile in case the trigger hasn't run yet
    await supabase.from('profiles').upsert({
      id: data.user.id,
      name,
      role,
      email: data.user.email,
    });

    await fetchAndSetUser(data.user);
    return true;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAuthorized = (roles: UserRole[]) =>
    isAuthenticated && user ? roles.includes(user.role) : false;

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated,
      isAuthorized,
      isLoading,
    }}>
      {isLoading ? <LoadingScreen /> : children}
    </AuthContext.Provider>
  );
};

const LoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  </div>
);
