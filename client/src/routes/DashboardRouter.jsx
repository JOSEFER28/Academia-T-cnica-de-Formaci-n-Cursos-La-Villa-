import { AdminDashboard, InstructorDashboard,StudentDashboard} from "../components/Layouts/DashboardRols"

import useAuthStore from '../store/useAuthStore';

import { Navigate } from "react-router-dom";


export default function DashboardRouter() {
  const { user, token } = useAuthStore();
 

  

 
  if (!user) return <Navigate to="/" />;

  switch (user.id_rol) {
    case 1:
      return <AdminDashboard />;
    case 2:
      return <InstructorDashboard />;
    case 3:
      return <StudentDashboard />;
    default:
      return <div>Rol no reconocido</div>;
  }
}
