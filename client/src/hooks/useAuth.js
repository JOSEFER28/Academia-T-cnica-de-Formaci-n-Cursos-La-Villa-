import { useNavigate} from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import useAuthStore from "../store/useAuthStore";
import { login } from "../services/api/auth";


export function useAuth() {
  const { login: storeLogin, setError, setIsLoading } = useAuthStore();
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: login,
    onSuccess: async (data) => {
      try {
        
        
        const { token, user } = await data;

      

        storeLogin(user, token);

        // Redirigir al usuario a la página de inicio o dashboard
        navigate('/admin/courses');

        setIsLoading(false);

        
      } catch (error) {
        console.error('Error saving token or updating store:', error);

      }

      
    },

    onMutate: () => {

      
      setIsLoading(true)
      setError(null);
    },
    // Opcional: Manejo de errores global
    onError: (error) => {
      console.log('Error: ' + error)
      setIsLoading(false);
      
      if(error.status == 401) {
        setError('Usuario y/o contraseña incorrectos');
      }
    }
  });
}
