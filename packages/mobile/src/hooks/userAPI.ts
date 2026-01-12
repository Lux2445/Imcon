import {useState} from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Твой бэк

// Интерфейс ответа: data всегда есть (может быть undefined), error optional
interface ApiResponse<T> {
  data: T | undefined;
  error?: string;
}

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Фикс: token optional в конце (после data)
  const apiCall = async <T>(
    endpoint: string,
    method: 'GET' | 'POST',
    data?: any,
    token?: string,
  ): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        method,
        url: `${API_BASE_URL}${endpoint}`,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (token) {
        (config.headers as any).Authorization = `Bearer ${token}`;
      }

      if (data) {
        (config as any).data = data;
      }

      const response = await axios(config);
      return {data: response.data}; // Успех: data заполнено
    } catch (err: any) {
      const errMsg = err.response?.data?.error || 'Ошибка сервера';
      setError(errMsg);
      return {data: undefined, error: errMsg}; // Ошибка: data undefined
    } finally {
      setLoading(false);
    }
  };

  // Примеры вызовов (token в конце, optional deadline перед token? Нет, token в конце)
  const register = (email: string, password: string) =>
    apiCall<{message: string; userId: string}>(
      '/register',
      'POST',
      {email, password},
      // token не нужен для register
    );

  const login = (email: string, password: string) =>
    apiCall<{token: string; user: {id: string; roles: string[]}}>(
      '/login',
      'POST',
      {email, password},
      // token не нужен
    );

  const updateRoles = (userId: string, roles: string[], token: string) =>
    apiCall<{id: string; roles: string}>(
      '/update-roles',
      'POST',
      {userId, roles},
      token, // Token required здесь
    );

  const getOrders = (token: string) =>
    apiCall<{id: string; title: string}[]>('/orders', 'GET', undefined, token);

  const createOrder = (
    title: string,
    description: string,
    difficulty: number,
    expectedTime: number,
    token: string,
  ) =>
    apiCall<{id: string; title: string}>(
      '/orders',
      'POST',
      {title, description, difficulty, expectedTime},
      token,
    );

  const createApplication = (orderId: string, token: string) =>
    apiCall<{id: string}>('/applications', 'POST', {orderId}, token);

  const getFinanceGoals = (token: string) =>
    apiCall<{id: string; title: string}[]>(
      '/finance-goals',
      'GET',
      undefined,
      token,
    );

  const createFinanceGoal = (
    title: string,
    targetAmount: number,
    token: string,
    deadline?: string,
  ) =>
    apiCall<{id: string}>(
      '/finance-goals',
      'POST',
      {title, targetAmount, deadline},
      token,
    );

  return {
    loading,
    error,
    register,
    login,
    updateRoles,
    getOrders,
    createOrder,
    createApplication,
    getFinanceGoals,
    createFinanceGoal,
  };
};
