import axios from 'axios';
import { useToast } from '@/composables/useToast';

const toast = useToast();

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.response.use(
    (response) => response,
    (error) => {

        const message =
            error?.response?.data?.message ||
            'Unexpected error';

        toast.triggerToast(
            'Error',
            message,
            'error'
        );

        return Promise.reject(error);
    }
);

export default api;