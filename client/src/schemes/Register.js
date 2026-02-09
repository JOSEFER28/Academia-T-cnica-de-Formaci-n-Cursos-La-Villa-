import * as Yup from 'yup';

// Esquema de validación con Yup
const validationSchema = Yup.object().shape({
    firstName: Yup.string()
        .required('El nombre es requerido')
        .min(2, 'El nombre debe tener al menos 2 caracteres'),
    lastName: Yup.string()
        .required('El apellido es requerido')
        .min(2, 'El apellido debe tener al menos 2 caracteres'),
    email: Yup.string()
        .email('Ingresa un email válido')
        .required('El email es requerido'),
    password: Yup.string()
        .required('La contraseña es requerida')
        .min(8, 'La contraseña debe tener al menos 8 caracteres')
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
            'Debe contener al menos una mayúscula, una minúscula, un número y un carácter especial'
        ),
    confirmPassword: Yup.string()
        .required('Confirma tu contraseña')
        .oneOf([Yup.ref('password'), null], 'Las contraseñas deben coincidir'),
    acceptTerms: Yup.boolean()
        .oneOf([true], 'Debes aceptar los términos y condiciones')
        .required('Debes aceptar los términos y condiciones')
});

export default validationSchema;