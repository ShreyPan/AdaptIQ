import { useMutation } from '@tanstack/react-query';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

const WELCOME_SESSION_KEY = 'adaptiq:hasSeenWelcome';

export function useLogin() {
  const login = useAuthStore((s) => s.login);

  return useMutation({
    mutationFn: (data) => api.post('/api/auth/login', data).then((r) => r.data),
    onSuccess: (data) => {
      sessionStorage.removeItem(WELCOME_SESSION_KEY);
      login(data);
    },
  });
}

export function useRegister() {
  const login = useAuthStore((s) => s.login);

  return useMutation({
    mutationFn: (data) => api.post('/api/auth/register', data).then((r) => r.data),
    onSuccess: (data) => {
      sessionStorage.removeItem(WELCOME_SESSION_KEY);
      login(data);
    },
  });
}

