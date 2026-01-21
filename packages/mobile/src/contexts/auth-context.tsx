import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import authService, {AuthSuccess, AuthError} from '../services/auth-service';
import {LoginResponse} from '../services/auth-service'; // Импорт типов

interface AuthContextType {
  user: LoginResponse['user'] | null;
  login: (email: string, password: string) => Promise<AuthSuccess | AuthError>;
  register: (
    email: string,
    password: string,
    name?: string,
    gender?: string,
  ) => Promise<AuthSuccess | AuthError>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const [user, setUser] = useState<LoginResponse['user'] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async (): Promise<void> => {
      const isAuth = await authService.isAuthenticated();
      if (isAuth) {
        const currentUser = await authService.getUser();
        setUser(currentUser);
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (
    email: string,
    password: string,
  ): Promise<AuthSuccess | AuthError> => {
    const result = await authService.login(email, password);
    if (result.success && result.user) {
      // Фикс: Проверка на result.user (не undefined)
      setUser(result.user);
    }
    return result;
  };

  const register = async (
    email: string,
    password: string,
    name?: string,
    gender?: string,
  ): Promise<AuthSuccess | AuthError> => {
    return authService.register(email, password, name, gender);
  };

  const logout = async (): Promise<void> => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{user, login, register, logout, loading}}>
      {children}
    </AuthContext.Provider>
  );
};
