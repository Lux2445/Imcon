import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, {AxiosInstance, InternalAxiosRequestConfig} from 'axios';
import {API_BASE_URL} from '../config/api';

export interface RegisterResponse {
  message: string;
  userId: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    roles: string[];
    name?: string;
  };
}

export interface RefreshResponse {
  accessToken: string;
}

export type AuthError = {
  success: false;
  error: string;
};

export type AuthSuccess = {
  success: true;
  userId?: string;
  user?: LoginResponse['user'];
};

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const accessToken = await AsyncStorage.getItem('accessToken');
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  response => response,
  async (error: any) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const {data} = await api.post<RefreshResponse>('/auth/refresh', {
            refreshToken,
          });
          await AsyncStorage.setItem('accessToken', data.accessToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(originalRequest);
        } catch (refreshError: any) {
          await authService.logout();
          return Promise.reject(refreshError);
        }
      }
    }
    return Promise.reject(error);
  },
);

const authService = {
  async register(
    email: string,
    password: string,
    name?: string,
    gender?: string,
  ): Promise<AuthSuccess | AuthError> {
    try {
      console.log('🔧 === AuthService: НАЧАЛО REGISTER ===');
      console.log('🔧 Body для /auth/register:', {
        email,
        passwordLength: password.length,
        name,
        gender,
      });
      console.log('🔧 Config запроса:', {
        url: `${API_BASE_URL}/auth/register`,
        method: 'POST',
      });

      const response = await api.post<RegisterResponse>('/auth/register', {
        email,
        password,
        name,
        gender,
      });
      console.log(
        '🔧 УСПЕШНЫЙ ответ от register:',
        response.status,
        response.data,
      );

      return {success: true, userId: response.data.userId};
    } catch (error: any) {
      console.log('💥 === AuthService: ОШИБКА REGISTER (catch) ===');
      console.log('💥 Полный error объект:', error);
      console.log('💥 error.message:', error.message);
      console.log('💥 error.code:', error.code);
      if (error.response) {
        console.log('💥 HTTP response:', {
          status: error.response.status,
          statusText: error.response.statusText,
          data: error.response.data,
          headers: error.response.headers,
        });
      } else if (error.request) {
        console.log('💥 Нет ответа (network/CORS):', error.request);
      } else {
        console.log('💥 Другая ошибка:', error);
      }
      console.log('🏁 === КОНЕЦ REGISTER ===');

      const serverError =
        error.response?.data?.error ||
        error.message ||
        'Неизвестная ошибка сервера';
      return {success: false, error: serverError};
    }
  },

  async login(
    email: string,
    password: string,
  ): Promise<AuthSuccess | AuthError> {
    try {
      console.log('🔧 === AuthService: НАЧАЛО LOGIN ===');
      console.log('🔧 Body для /auth/login:', {
        email,
        passwordLength: password.length,
      });

      const response = await api.post<LoginResponse>('/auth/login', {
        email,
        password,
      });
      const {accessToken, refreshToken, user} = response.data;
      console.log('🔧 УСПЕШНЫЙ ответ от login:', response.status, {
        userId: user.id,
        roles: user.roles,
      });

      await AsyncStorage.setItem('accessToken', accessToken);
      await AsyncStorage.setItem('refreshToken', refreshToken);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      console.log('🏁 === КОНЕЦ LOGIN (токены сохранены) ===');

      return {success: true, user};
    } catch (error: any) {
      console.log('💥 === AuthService: ОШИБКА LOGIN ===', error);
      if (error.response) {
        console.log('💥 HTTP response:', {
          status: error.response.status,
          data: error.response.data,
        });
      }
      console.log('🏁 === КОНЕЦ LOGIN ===');

      return {
        success: false,
        error: error.response?.data?.error || 'Ошибка входа',
      };
    }
  },

  async updateProfile(
    data: Partial<{name: string; gender: string; workingHours: any}>,
  ): Promise<{success: boolean; user?: any; error?: string}> {
    try {
      console.log('🔧 === AuthService: НАЧАЛО UPDATE PROFILE ===');
      console.log('🔧 Body для /profile:', data);
      console.log('🔧 Config запроса:', {
        url: `${API_BASE_URL}/profile`,
        method: 'PUT',
      });

      const response = await api.put('/profile', data);
      console.log(
        '🔧 УСПЕШНЫЙ ответ от updateProfile:',
        response.status,
        response.data,
      );

      const currentUser = await this.getUser();
      if (currentUser) {
        const updatedUser = {...currentUser, ...response.data};
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        console.log('🔧 Локальный user обновлён:', updatedUser);
      }

      console.log('🏁 === КОНЕЦ UPDATE PROFILE (success) ===');
      return {success: true, user: response.data};
    } catch (error: any) {
      console.log('💥 === AuthService: ОШИБКА UPDATE PROFILE (catch) ===');
      console.log('💥 Полный error объект:', error);
      console.log('💥 error.message:', error.message);
      console.log('💥 error.code:', error.code);
      if (error.response) {
        console.log('💥 HTTP response:', {
          status: error.response.status,
          statusText: error.response.statusText,
          data: error.response.data,
          headers: error.response.headers,
        });
      } else if (error.request) {
        console.log('💥 Нет ответа (network/CORS):', error.request);
      } else {
        console.log('💥 Другая ошибка:', error);
      }
      console.log('🏁 === КОНЕЦ UPDATE PROFILE (error) ===');

      const serverError =
        error.response?.data?.error ||
        error.message ||
        'Неизвестная ошибка обновления';
      return {success: false, error: serverError};
    }
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
    await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
  },

  async isAuthenticated(): Promise<boolean> {
    const accessToken = await AsyncStorage.getItem('accessToken');
    const user = await AsyncStorage.getItem('user');
    return !!accessToken && !!user;
  },

  async getUser(): Promise<LoginResponse['user'] | null> {
    const user = await AsyncStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

export default authService;
