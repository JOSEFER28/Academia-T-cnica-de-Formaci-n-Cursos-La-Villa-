import { useFormik } from 'formik';
import validationSchema from "../schemes/Login.js"
import { useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth.js';


export default function useLogin() {
    const navegate = useNavigate()
    const { mutate: SubmitLogin } = useAuth()
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            rememberMe: false,
            rol: 3
        },
        validationSchema,
        onSubmit: (values) => {
            SubmitLogin({
                email: values.email,
                password: values.password,
                id_rol : values.rol
            })
            

        }
    });

    return { formik }
}