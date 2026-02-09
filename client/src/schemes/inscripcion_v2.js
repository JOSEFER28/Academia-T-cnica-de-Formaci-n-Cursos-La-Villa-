import * as Yup from 'yup'

const validationSchema = Yup.object().shape({
    nivel_educativo : Yup.string()
    .required("El nivel academico es requerido"),
    intereses: Yup.string()
    .required("Los intereses son requeridos")
})


export default validationSchema