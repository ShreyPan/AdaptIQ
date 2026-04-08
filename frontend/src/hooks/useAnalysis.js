import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

export function useLatestAnalysis() {
  return useQuery({
    queryKey: ['analysis', 'latest'],
    queryFn: () => api.get('/api/analysis/latest').then((r) => r.data),
    retry: false,
  });
}

export function useAnalysisHistory() {
  return useQuery({
    queryKey: ['analysis', 'history'],
    queryFn: () => api.get('/api/analysis/history').then((r) => r.data),
  });
}

export function useStrengthTrends(exerciseName) {
  return useQuery({
    queryKey: ['analysis', 'trends', exerciseName],
    queryFn: () =>
      api
        .get(`/api/analysis/trends/${encodeURIComponent(exerciseName)}`)
        .then((r) => r.data),
    enabled: !!exerciseName,
  });
}

export function useTriggerAnalysis() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api.post('/api/analysis/trigger').then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['analysis'] });
    },
  });
}
