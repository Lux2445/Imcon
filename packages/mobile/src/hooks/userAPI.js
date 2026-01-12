import { useState } from 'react';
import axios from 'axios';
const API_BASE_URL = 'http://localhost:3000'; // Твой бэк
export const useApi = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    // Фикс: token optional в конце (после data)
    const apiCall = async (endpoint, method, data, token) => {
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
                config.headers.Authorization = `Bearer ${token}`;
            }
            if (data) {
                config.data = data;
            }
            const response = await axios(config);
            return { data: response.data }; // Успех: data заполнено
        }
        catch (err) {
            const errMsg = err.response?.data?.error || 'Ошибка сервера';
            setError(errMsg);
            return { data: undefined, error: errMsg }; // Ошибка: data undefined
        }
        finally {
            setLoading(false);
        }
    };
    // Примеры вызовов (token в конце, optional deadline перед token? Нет, token в конце)
    const register = (email, password) => apiCall('/register', 'POST', { email, password });
    const login = (email, password) => apiCall('/login', 'POST', { email, password });
    const updateRoles = (userId, roles, token) => apiCall('/update-roles', 'POST', { userId, roles }, token);
    const getOrders = (token) => apiCall('/orders', 'GET', undefined, token);
    const createOrder = (title, description, difficulty, expectedTime, token) => apiCall('/orders', 'POST', { title, description, difficulty, expectedTime }, token);
    const createApplication = (orderId, token) => apiCall('/applications', 'POST', { orderId }, token);
    const getFinanceGoals = (token) => apiCall('/finance-goals', 'GET', undefined, token);
    const createFinanceGoal = (title, targetAmount, token, deadline) => apiCall('/finance-goals', 'POST', { title, targetAmount, deadline }, token);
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
