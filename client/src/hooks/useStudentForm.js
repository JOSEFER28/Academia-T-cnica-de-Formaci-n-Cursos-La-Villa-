import { useFormik } from 'formik';
import validationSchema from '../schemes/inscripcion_v2';

const useEstudianteForm = ({ initialValues = { nivel_educativo: '', intereses: '' }, onSubmit }) => {
  return useFormik({
    initialValues,
    validationSchema,
    onSubmit,
    validateOnBlur: true,
    validateOnChange: true,
  });
};

export default useEstudianteForm;