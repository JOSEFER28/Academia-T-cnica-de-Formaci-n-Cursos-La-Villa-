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
export const useGetPayments = () => {
  return useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/payments');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un pago por ID
export const useGetPayment = (id) => {
  return useQuery({
    queryKey: ['payment', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/payments/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nuevo pago
export const useCreatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (paymentData) => {
      try {
        const response = await apiClient.post('/payments', paymentData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear un pago
      showAlert('error', 'Error al registrar el pago', error.message);
      console.error('Error al registrar el pago:', error.message);
    },
    onSuccess: () => {
        showAlert('success', 'Pago registrado', 'El Pago se ha registrado correctamente');
      // Invalidar la caché de cursos para refresca correctamente');
      queryClient.invalidateQueries(['payments']);
    }
  });
};

// Actualizar un pago
export const useUpdatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      try {
        const response = await apiClient.put(`/payments/${id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Pago actualizado', 'El Pago se ha actualizado correctamente');
      //queryClient.setQueriesData(['user', variables.id], data);
      queryClient.invalidateQueries(['payments']);

    },
    onError: (error) => {
      console.log(`Error al actualizar el pago: ${error.message}`);
      showAlert('error', 'Error al actualizar el pago', error.message);
    }
  });
};

//Eliminar Pago
export const useDeletePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning', 
          '¿Estás seguro?', 
          'Esta acción eliminará el pago permanentemente. ¿Deseas continuar?').then(async (result) => {
          if (result.isConfirmed) {
            await apiClient.delete(`/payments/${id}`);
            showAlert('success', 'Pago eliminado', 'El Pago se ha eliminado correctamente');
            return id;
          }})
        
          
          
        
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (id) => {
      // Eliminar de la caché individual y actualizar la lista
      //queryClient.removeQueries(['payment', id]);
      queryClient.invalidateQueries(['payments']);
    }
  });
};


// Obtener todos los pagos por estudiante
export const useGetPaymentsByUser = (id) => {
  return useQuery({
    queryKey: ['payments-by-user'],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/payments/usuario/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};