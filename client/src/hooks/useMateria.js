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

// Obtener todas las materias
export const useGetMaterias = () => {
  return useQuery({
    queryKey: ['materias'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/materias');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un materias por ID
export const useGetMateria = (id) => {
  return useQuery({
    queryKey: ['materia', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/materias/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nueva Materia
export const useCreateMateria = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (MateriaData) => {
      try {
        const response = await apiClient.post('/materias', MateriaData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear la materia
      console.error('Error al crear la materia:', error.message);
      showAlert('error', 'Error al crear la materia', error.message);
    },
    onSuccess: () => {
      // Invalidar la caché de materias para refrescar los datos
      showAlert('success', 'materia creada', 'La materia se ha creado correctamente');
      queryClient.invalidateQueries(['materias']);
    }
  });
};

// Actualizar una materia
export const useUpdateMateria = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      try {
        const response = await apiClient.put(`/materias/${id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Materia actualizada', 'La materia se ha actualizado correctamente');
      //queryClient.setQueriesData(['materia', variables.id], data);
      queryClient.invalidateQueries(['materias']);

    },
    onError: (error) => {
      console.log(`Error al actualizar la materia: ${error.message}`);
      showAlert('error', 'Error al actualizar la materia', error.message);
    }
  });
};

// Eliminar una materia
export const useDeleteMateria = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning', 
          '¿Estás seguro?', 
          'Esta acción eliminará la materia permanentemente. ¿Deseas continuar?').then(async (result) => {
          if (result.isConfirmed) {
            await apiClient.delete(`/materias/${id}`);
            showAlert('success', 'Materia eliminada', 'La materia se ha eliminado correctamente');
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
      queryClient.removeQueries(['materia', id]);
      queryClient.invalidateQueries(['materias']);
    }
  });
};