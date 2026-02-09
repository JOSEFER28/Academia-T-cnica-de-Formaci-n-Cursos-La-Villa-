import { useNavigate } from "react-router-dom";
import { useCreateStudent } from '../../hooks/useStudent';
import useInscripcionStore from '../../store/useInscripcionStore';
import useEstudianteForm from '../../hooks/useStudentForm';


const InscripcionEstudiante = () => {
    const { userInscripcion, course } = useInscripcionStore();
    const { mutate: createEstudiante, isLoading } = useCreateStudent();
    const navigate = useNavigate();



    const formik = useEstudianteForm({
        initialValues: { nivel_educativo: '', intereses: '' },
        onSubmit: (values) => {
            if (userInscripcion == null || course == null) {
                alert('No se ha seleccionado un curso o usuario para la inscripción.');
                navigate('/inscripciones');
            }
            createEstudiante({
                ...values,
                usuario_id: userInscripcion,
                curso_id: course
            }, {
                onSuccess: () => {

                    formik.resetForm()
                    formik.setSubmitting(false);
                    navigate('/login');

                },
                onError: (error) => {
                    console.error('Error al crear estudiante:', error);
                    alert('Ocurrió un error al finalizar la inscripción. Inténtalo de nuevo más tarde.');
                    formik.setSubmitting(false);
                }
            }

            )
        },
    });

    if (userInscripcion == null || course == null) {

        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Finalizar Inscripción
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Completa tus datos académicos para finalizar el proceso
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form onSubmit={formik.handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="nivel_educativo" className="block text-sm font-medium text-gray-700">
                                Nivel académico
                            </label>
                            <div className="mt-1">
                                <input
                                    id="nivel_educativo"
                                    name="nivel_educativo"
                                    type="text"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.nivel_educativo}
                                    className={`appearance-none block w-full px-3 py-2 border ${formik.errors.nivel_educativo && formik.touched.nivel_educativo ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                                />
                                {formik.errors.nivel_educativo && formik.touched.nivel_educativo && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.nivel_educativo}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="intereses" className="block text-sm font-medium text-gray-700">
                                Intereses
                            </label>
                            <div className="mt-1">
                                <input
                                    id="intereses"
                                    name="intereses"
                                    type="text"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.intereses}
                                    className={`appearance-none block w-full px-3 py-2 border ${formik.errors.intereses && formik.touched.intereses ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                                />
                                {formik.errors.intereses && formik.touched.intereses && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.intereses}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={formik.isSubmitting || isLoading}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {formik.isSubmitting || isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Procesando...
                                    </>
                                ) : 'Finalizar inscripción'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default InscripcionEstudiante;