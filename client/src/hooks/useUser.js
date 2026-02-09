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

// Obtener todos los cursos
export const useGetUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/users');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un curso por ID
export const useGetUser = (id) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/users/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nuevo curso
export const useCreateUser = (id_rol) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (UserData) => {
      try {
        const response = await apiClient.post('/users', UserData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear un curso
      showAlert('error', 'Error al crear el usuario', error.message);
      console.error('Error al crear el usuario:', error.message);
    },
    onSuccess: () => {
      // Invalidar la caché de cursos para refrescar los datos
      if(id_rol && id_rol === 1){
        showAlert('success', 'Usuario creado', 'El Usuario se ha creado correctamente');
      }
      queryClient.invalidateQueries(['users']);
    }
  });
};

// Actualizar un curso
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      try {
        const response = await apiClient.put(`/users/${id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Usuario actualizado', 'El Usuario se ha actualizado correctamente');
      //queryClient.setQueriesData(['user', variables.id], data);
      queryClient.invalidateQueries(['users']);

    },
    onError: (error) => {
      console.log(`Error al actualizar el usuario: ${error.message}`);
      showAlert('error', 'Error al actualizar el usuario', error.message);
    }
  });
};

// Eliminar un curso
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning', 
          '¿Estás seguro?', 
          'Esta acción eliminará el usuario permanentemente. ¿Deseas continuar?').then(async (result) => {
          if (result.isConfirmed) {
            await apiClient.delete(`/users/${id}`);
            showAlert('success', 'Usuario eliminado', 'El Usuario se ha eliminado correctamente');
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
      queryClient.removeQueries(['user', id]);
      queryClient.invalidateQueries(['users']);
    }
  });
};

