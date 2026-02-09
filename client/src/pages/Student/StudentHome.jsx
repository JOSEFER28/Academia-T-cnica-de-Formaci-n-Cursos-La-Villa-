import useAuthStore from "../../store/useAuthStore"
import { useGetStudent } from "../../hooks/useStudent"
import { useGetInscripcionByStudent } from "../../hooks/useInscriciones"

const StudentHome = () => {
    const { user } = useAuthStore();
    const { data: student, isLoading: loadingStudent } = useGetStudent(user?.id)
    const { data: studentData, isLoading: loadingData } = useGetInscripcionByStudent(student?.id)

    const courses = studentData?.map(s => s.curso)

    if (loadingData || loadingStudent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white rounded-lg shadow p-8 flex flex-col items-center">
                    <svg className="animate-spin h-8 w-8 text-indigo-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                    </svg>
                    <p className="text-indigo-700 text-lg font-semibold">Cargando tu información...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Header */}
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-indigo-700">Mi Panel de Estudiante</h1>
                <p className="text-xl text-gray-600 mt-2">Hola, bienvenid@ <span className="font-semibold text-indigo-600">{user?.nombre}</span></p>
            </header>

            {/* Resumen de cursos */}
            <section className="mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold text-gray-800">Mis Cursos</h2>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                        {courses?.length || 0} cursos inscritos
                    </span>
                </div>

                {courses && courses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                <div className="h-40 bg-indigo-500 flex items-center justify-center">
                                    <span className="text-white text-xl font-bold">Imagen del Curso</span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{course.nombre}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">{course.descripcion}</p>
                                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition-colors duration-300">
                                        Continuar aprendiendo
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <p className="text-gray-500 mb-4">No estás inscrito en ningún curso todavía</p>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-300">
                            Explorar cursos disponibles
                        </button>
                    </div>
                )}
            </section>

           

            {/* Mensaje motivacional */}
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-indigo-700">
                            ¡Sigue así! Cada lección que completas te acerca más a tus metas de aprendizaje.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StudentHome;