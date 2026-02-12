import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://api.convene.tech/v1',
});

api.interceptors.request.use((config) => {
    // In a real app, you'd get this from a cookie or secure storage
    const token = typeof window !== 'undefined' ? localStorage.getItem('convene_admin_token') : null;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
