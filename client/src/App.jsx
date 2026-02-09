import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterForm from './components/auth/RegisterForm.jsx'
import LoginForm from './components/auth/LoginForm.jsx'
import PrivateRoute from './routes/PrivateRoute';
import DashboardLayout from './components/Layouts/DashboardLayout.jsx';
import ReactQueryProvider from "./providers/ProviderReactQuery.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Courses from "./pages/admin/Courses.jsx";
import Users from "./pages/admin/Users.jsx";
import Payments from "./pages/admin/Payments.jsx";
import Students from "./pages/admin/Students.jsx";
import Profesors from "./pages/admin/Profesors.jsx";
import PageProfesor from "./pages/Profesor/PageProfesor.jsx";
import PageProfesorMaterias from "./pages/Profesor/PageProfesorMaterias.jsx";
import Home from "./pages/Home/Home.jsx";
import InscripcionForm from "./pages/Home/Inscripciones.jsx";
import InscripcionEstudiante from "./pages/Home/InscripcionEstudiante.jsx";
import { menuItemsAdmin, menuItemsProfesor, menuItemsStudent } from "./components/Layouts/Items.jsx"; 
import StudentHome from "./pages/Student/StudentHome.jsx";
import PaymentsStudent from "./pages/Student/Payments.jsx";


function App() {

  
    return (
      <ReactQueryProvider>
        <BrowserRouter>
      
        <Routes>
          <Route path="/login" element={<LoginForm />} />

          <Route path="/" element={<Home />} />

          <Route path="/inscripciones" element={<InscripcionForm/>}/>

          <Route path="/inscripcion-estudiante" element={<InscripcionEstudiante/>}/>


          <Route path="/estudiante" element={
            <PrivateRoute>
              <DashboardLayout menuItems={menuItemsStudent}/>
           
            </PrivateRoute>
          } >

            <Route index element={<StudentHome/>}/>

            <Route path="payments" element={<PaymentsStudent/>}/>

            </Route>

         
          <Route path="/registrar" element={<RegisterForm />} />

          <Route path="/admin" element={
          <PrivateRoute>
            <DashboardLayout menuItems={menuItemsAdmin} />
          </PrivateRoute>
            
          }>
          <Route index element={<Courses/>} />
         
          <Route path="courses" element={<Courses />} />
          <Route path="users" element={<Users />} />
          <Route path="payments" element={<Payments/>} />
  
          <Route path="students" element={<Students />} />

          <Route path="profesors" element={<Profesors />} />
        </Route>

        <Route path="/profesor" element={
          <PrivateRoute>
          <DashboardLayout menuItems={menuItemsProfesor} />
          </PrivateRoute>
        }>

          <Route index element={<PageProfesor/>}/>

          <Route path="materias" element={<PageProfesorMaterias />} />

          

        </Route>
       
         
        
  
         
        </Routes>
      </BrowserRouter>
      </ReactQueryProvider>
    );
    
}

export default App
