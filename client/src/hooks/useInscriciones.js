import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api/base_api.js';
import { showAlert } from '../utils/Alerts.js';

// Helper para manejar errores
const handleError = (error) => {
  if (error.response) {
    throw new Error(error.response.data.message || 'Error del servidor');
  } else {
    throw new Error('Error de conexión');
  }
};

// Obtener todos los pagos
export const useGetInscripcionByStudent = (id) => {
 
  return useQuery({
    queryKey: ['inscripciones-student'],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/inscripciones/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};