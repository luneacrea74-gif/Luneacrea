import type { ReactNode } from 'react';
import { createContext, useContext, useState, useEffect } from 'react';
import type { AuthContextType, User, LoginCredentials, RegisterData } from '../types/auth';

// Simuler l'API Supabase (à remplacer par l'import réel)
const LOCAL_STORAGE_KEY = 'luneacrea_user';

const mockSupabaseAuth = {
  signIn: async (email: string, _password: string): Promise<User> => {
    // Récupérer l'utilisateur existant du localStorage ou créer un défaut
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Simulation - remplacer par l'appel Supabase réel
    return new Promise((resolve) => {
      setTimeout(() => {
        const user: User = {
          id: '1',
          email,
          firstName: 'Marie',
          lastName: 'Dupont',
          role: 'client',
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(user));
        resolve(user);
      }, 1000);
    });
  },
  signUp: async (data: RegisterData): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user: User = {
          id: 'user_' + Date.now(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role, // Respecte le rôle choisi (client ou pro)
          companyName: data.companyName,
          siret: data.siret,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        // IMPORTANT: Sauvegarder dans localStorage
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(user));
        resolve(user);
      }, 1000);
    });
  },
  signOut: async (): Promise<void> => {
    return new Promise((resolve) => {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setTimeout(resolve, 500);
    });
  },
  getUser: async (): Promise<User | null> => {
    // Vérifier le localStorage
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const user = await mockSupabaseAuth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const user = await mockSupabaseAuth.signIn(credentials.email, credentials.password);
      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      const user = await mockSupabaseAuth.signUp(data);
      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await mockSupabaseAuth.signOut();
      setUser(null);
      localStorage.removeItem('user');
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data, updatedAt: new Date() };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
