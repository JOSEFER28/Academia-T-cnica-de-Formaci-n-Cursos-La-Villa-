import * as Yup from 'yup'

// Esquema de validación con Yup
  const validationSchema = Yup.object().shape({
    curso_id: Yup.string()
      .required('El curso es obligatorio'),
    nombre: Yup.string()
      .required('El nombre es obligatorio')
      .min(3, 'El nombre debe tener al menos 3 caracteres'),
    email: Yup.string()
      .email('Ingrese un email válido')
      .required('El email es obligatorio'),
    password: Yup.string()
      .required('La contraseña es obligatoria')
      .min(8, 'La contraseña debe tener al menos 8 caracteres'),
    fecha_nacimiento: Yup.date()
      .required('La fecha de nacimiento es obligatoria')
      .max(new Date(), 'La fecha no puede ser futura'),
    direccion: Yup.string()
      .required('La dirección es obligatoria')
      .min(10, 'La dirección debe tener al menos 10 caracteres'),
    cedula: Yup.string()
      .required('La cédula es obligatoria')
      .matches(/^[0-9]+$/, 'La cédula solo debe contener números'),
    telefono: Yup.string()
      .required('El teléfono es obligatorio')
      .min(10, 'El teléfono debe tener al menos 10 dígitos')
  });


export default validationSchema;