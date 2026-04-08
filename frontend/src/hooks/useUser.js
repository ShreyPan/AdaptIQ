import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

export function useUser() {
  return useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => api.get('/api/users/me').then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => api.put('/api/users/me/info', data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] });
    },
  });
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: (data) => api.put('/api/users/me/password', data),
  });
}

export function useUpdateDetailedProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (profile) => api.put('/api/users/me/profile', profile).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] });
    },
  });
}
