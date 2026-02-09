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

// Obtener todos los profesores
export const useGetProfesors = () => {
  return useQuery({
    queryKey: ['profesors'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/profesors');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un profesores por ID
export const useGetProfesor = (id) => {
  return useQuery({
    queryKey: ['profesor', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/profesors/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nuevo profesor
export const useCreateProfesor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ProfesorData) => {
      try {
        const response = await apiClient.post('/profesors', ProfesorData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear un profesor
      console.error('Error al crear al profesor:', error.message);
    },
    onSuccess: () => {
      // Invalidar la caché de profesoress para refrescar los datos
      showAlert('success', 'Profesor creado', 'El Profesor se ha creado correctamente');
      queryClient.invalidateQueries(['profesors']);
    }
  });
};

// Actualizar un profesor
export const useUpdateProfesor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ usuario_id, ...updates }) => {
      try {
        const response = await apiClient.put(`/profesors/${usuario_id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Profesor actualizado', 'El Profesor se ha actualizado correctamente');
      //queryClient.setQueriesData(['user', variables.id], data);
      queryClient.invalidateQueries(['users']);

    },
    onError: (error) => {
      console.log(`Error al actualizar el profesor: ${error.message}`);
      showAlert('error', 'Error al actualizar el Profesor', error.message);
    }
  });
};

// Eliminar un profesor
export const useDeleteProfesor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning', 
          '¿Estás seguro?', 
          'Esta acción eliminará el profesor permanentemente. ¿Deseas continuar?').then(async (result) => {
          if (result.isConfirmed) {
            await apiClient.delete(`/profesors/${id}`);
            showAlert('success', 'Profesor eliminado', 'El Profesor se ha eliminado correctamente');
            return id;
          } else {
            throw new Error('Eliminación cancelada por el usuario');
          }})
        
          
          
        
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (id) => {
      // Eliminar de la caché individual y actualizar la lista
      queryClient.removeQueries(['profesor', id]);
      queryClient.invalidateQueries(['profesors']);
    }
  });
};
