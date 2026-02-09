// hooks/useInscripcionForm.js
import { useFormik } from 'formik';
import validationSchema from '../schemes/inscripcion';

const useInscripcionForm = ({ onSubmit }) => {
  

  // Configuración de Formik
  const formik = useFormik({
    initialValues: {
      curso_id: '',
      nombre: '',
      email: '',
      password: '',
      fecha_nacimiento: '',
      direccion: '',
      cedula: '',
      telefono: ''
    },
    validationSchema,
    onSubmit, // Asegúrate de pasar la función onSubmit desde el componente que lo usa
    
  });

  return formik;
};

export default useInscripcionForm;