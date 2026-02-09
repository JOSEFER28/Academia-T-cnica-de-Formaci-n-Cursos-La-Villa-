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

// Obtener todos los estudiantes
export const useGetStudents = () => {
  return useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/students');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un profesores por ID
export const useGetStudent = (id) => {
  return useQuery({
    queryKey: ['student', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/students/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nuevo estudiante
export const useCreateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (StudentData) => {

      try {
        const response = await apiClient.post('/students', StudentData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear un estudiante
      console.error('Error al crear al estudiante:', error.message);
    },
    onSuccess: () => {
      // Invalidar la caché de cursos para refrescar los datos

      showAlert('success', 'Estudiante creado', 'El Estudiante se ha creado correctamente');

      queryClient.invalidateQueries(['students']);
    }
  });
};

// Actualizar un estudiante
export const useUpdateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ usuario_id, ...updates }) => {
      try {
        const response = await apiClient.put(`/students/${usuario_id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Estudiante actualizado', 'El Estudiante se ha actualizado correctamente');
      //queryClient.setQueriesData(['student', variables.id], data);
      queryClient.invalidateQueries(['students']);

    },
    onError: (error) => {
      console.log(`Error al actualizar el estudiante: ${error.message}`);
      showAlert('error', 'Error al actualizar el estudiante', error.message);
    }
  });
};

// Eliminar un estudiante
export const useDeleteStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning',
          '¿Estás seguro?',
          'Esta acción eliminará el estudiante permanentemente. ¿Deseas continuar?').then(async (result) => {
            if (result.isConfirmed) {
              await apiClient.delete(`/students/${id}`);
              showAlert('success', 'Estudiante eliminado', 'El Estudiante se ha eliminado correctamente');
              return id;
            }
          })




      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (id) => {
      // Eliminar de la caché individual y actualizar la lista
      queryClient.removeQueries(['student', id]);
      queryClient.invalidateQueries(['students']);
    }
  });
};