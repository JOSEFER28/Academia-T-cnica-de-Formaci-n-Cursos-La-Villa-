import * as Yup from 'yup';
// Esquema de validación con Yup
const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Ingresa un email válido')
    .required('El email es requerido'),
  password: Yup.string()
    .required('La contraseña es requerida')
    .min(8, 'La contraseña debe tener al menos 8 caracteres'),
  rememberMe: Yup.boolean()
});


export default validationSchema;