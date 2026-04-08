import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

export function useExercises() {
  return useQuery({
    queryKey: ['exercises'],
    queryFn: () => api.get('/api/exercises').then((r) => r.data),
    staleTime: 10 * 60 * 1000, // 10 min — exercise catalog rarely changes
  });
}
