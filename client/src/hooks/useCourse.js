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
export const useGetCourses = () => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/courses');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
};

// Obtener un curso por ID
export const useGetCourse = (id) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/courses/${id}`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!id // Solo se ejecuta si hay un ID
  });
};

// Crear un nuevo curso
export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseData) => {
      try {
        const response = await apiClient.post('/courses', courseData);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },

    onError: (error) => {
      // Manejo de errores al crear un curso
      showAlert('error', 'Error al crear el curso', error.message);
      console.error('Error al crear el curso:', error.message);
    },
    onSuccess: () => {
      // Invalidar la caché de cursos para refrescar los datos
      showAlert('success', 'Curso creado', 'El curso se ha creado correctamente');
      queryClient.invalidateQueries(['courses']);
    }
  });
};

// Actualizar un curso
export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      try {
        const response = await apiClient.put(`/courses/${id}`, updates);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (data, variables) => {
      // Actualizar la caché individual y la lista
      showAlert('success', 'Curso actualizado', 'El curso se ha actualizado correctamente');
      queryClient.setQueryData(['course', variables.id], data);
      queryClient.invalidateQueries(['courses']);

    },
    onError: (error) => {
      console.log(`Error al actualizar el curso: ${error.message}`);
      showAlert('error', 'Error al actualizar el curso', error.message);
    }
  });
};

// Eliminar un curso
export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      try {
        await showAlert('warning', '¿Estás seguro?', 
          'Esta acción eliminará el curso permanentemente. ¿Deseas continuar?')
          .then(async (result) => {
          if (result.isConfirmed) {
        
          await apiClient.delete(`/courses/${id}`);
          return id;
          } else {
            throw new Error('Eliminación cancelada por el usuario');
          }
        });
        showAlert('success', 'Curso eliminado', 'El curso se ha eliminado correctamente');  
        
      } catch (error) {
        handleError(error);
      }
    },
    onSuccess: (id) => {
      // Eliminar de la caché individual y actualizar la lista
      queryClient.removeQueries(['course', id]);
      queryClient.invalidateQueries(['courses']);
    }
  });
};

// Obtener estudiantes de un curso
export const useGetCourseStudents = (courseId) => {
  return useQuery({
    queryKey: ['courseStudents', courseId],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/courses/${courseId}/students`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!courseId
  });
};

// Obtener sesiones de un curso
export const useGetCourseSessions = (courseId) => {
  return useQuery({
    queryKey: ['courseSessions', courseId],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/courses/${courseId}/sessions`);
        return response.data;
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!courseId
  });
};

export const useGetCourseByProfesorId = (profesorId) => {
  return useQuery({
    queryKey: ['coursesByProfesor', profesorId],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/courses/profesor/${profesorId}`);
        
        return response.data; // Asegúrate de retornar esto
      } catch (error) {
        handleError(error);
      }
    },
    enabled: !!profesorId
  });
}

export const useGetCourseByStatus = () => {
  return useQuery({
    queryKey: ['coursesByStatus'],
    queryFn: async () => {
      try {
        const response = await apiClient.get('/courses/status');
        return response.data;
      } catch (error) {
        handleError(error);
      }
    }
  });
}