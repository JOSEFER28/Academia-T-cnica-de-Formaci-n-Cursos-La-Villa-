
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const PrivateRoute = ({ children }) => {
  const { token, user } = useAuthStore();

  const location = useLocation()

   const isHydrated = useAuthStore.persist?.hasHydrated?.();
  if (!isHydrated) return <div>Cargando...</div>; // o un spinner

   if (!token) return <Navigate to="/login" replace />;

   if( user.id_rol === 1 && !location.pathname.startsWith('/admin')) {
    return <Navigate to="/admin" replace />;
  }

  // Solo redirige si NO está en /profesor/
  if (user.id_rol === 2 && !location.pathname.startsWith('/profesor')) {
    return <Navigate to="/profesor/" replace />;
  }

  if (user.id_rol === 3 && !location.pathname.startsWith('/estudiante')) {
    return <Navigate to="/estudiante" replace />;
  } 



 

  
 

  return children;
};

export default PrivateRoute;
