import React, { useState } from 'react';
import { useFormik } from 'formik';
import validationSchema from '../schemes/Register';


export default function useRegister () {
    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
            acceptTerms: false
        },
        validationSchema,
        onSubmit: (values) => {
            console.log('Formulario enviado:', values);
            // Aquí iría la lógica para enviar los datos al servidor
            alert(values)
        }
    });


    return { formik }
    

}