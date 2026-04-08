import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

export function useActiveProgram() {
  return useQuery({
    queryKey: ['program', 'active'],
    queryFn: () => api.get('/api/programs/active').then((r) => r.data),
    retry: false,
  });
}

export function useProgramHistory() {
  return useQuery({
    queryKey: ['programs', 'history'],
    queryFn: () => api.get('/api/programs/history').then((r) => r.data),
  });
}

export function useCreateProgram() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post('/api/programs/', data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['program'] });
      qc.invalidateQueries({ queryKey: ['programs'] });
    },
  });
}

export function useRegenerateProgram() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (programId) =>
      api.put(`/api/programs/${programId}/regenerate`).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['program'] });
      qc.invalidateQueries({ queryKey: ['programs'] });
    },
  });
}
