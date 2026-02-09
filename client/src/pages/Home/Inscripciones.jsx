import { Link } from 'react-router-dom'
// components/InscripcionForm.jsx
import useInscripcionForm from '../../hooks/useInscripcionForm';
import { useCreateUser } from '../../hooks/useUser';
import { useGetCourseByStatus } from '../../hooks/useCourse';
import { useNavigate } from 'react-router-dom';
import useInscripcionStore from '../../store/useInscripcionStore';

const InscripcionForm = () => {
  const navegate = useNavigate();
  const { data: courses, isLoading, isError } = useGetCourseByStatus();
  const { mutate: createUser } = useCreateUser();
  const { setCourse, setUserInscripcion } = useInscripcionStore();
  
  const formik = useInscripcionForm({
    onSubmit: (values) => {
      const { curso_id, ...newUser} = values;
      
      createUser({ id_rol: 3, ...newUser }, {

        onSuccess: (data) => {
          
          setCourse(curso_id);

          setUserInscripcion(data.id);

          formik.resetForm();

          navegate('/inscripcion-estudiante');
        },

        onError: (error) => {
          formik.setSubmitting(false);

        }

      }
      );
    }
  });

  if (isLoading) return <div className=''>Cargando cursos...</div>;
  if (isError) return <div>Error al cargar los cursos</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Botón para ir al inicio */}
      <div className="absolute top-6 left-6 sm:w-full">
        <Link
          to="/"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors"
        >
          <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6m-6 0v6m0-6H7m6 0H7"></path>
          </svg>
          Ir al inicio
        </Link>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Formulario de Inscripción
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={formik.handleSubmit}>
            {/* Campo Curso */}
            <div>
              <label htmlFor="curso_id" className="block text-sm font-medium text-gray-700">
                Cursos Disponibles
              </label>
              <div className="mt-1">
                <select
                  id="curso_id"
                  name="curso_id"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.curso_id}
                  className={`block w-full px-3 py-2 border ${formik.errors.curso_id && formik.touched.curso_id
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                >
                  <option value="">Selecciona un curso</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.nombre}
                    </option>
                  ))}
                </select>
                {formik.errors.curso_id && formik.touched.curso_id && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.curso_id}</p>
                )}
              </div>
            </div>
            {/* Campo Nombre */}
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                Nombre Completo
              </label>
              <div className="mt-1">
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.nombre}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.nombre && formik.touched.nombre
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.nombre && formik.touched.nombre && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.nombre}</p>
                )}
              </div>
            </div>

            {/* Campo Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Correo Electrónico
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.email && formik.touched.email
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.email && formik.touched.email && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.email}</p>
                )}
              </div>
            </div>

            {/* Campo Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.password && formik.touched.password
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.password && formik.touched.password && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.password}</p>
                )}
              </div>
            </div>

            {/* Campo Fecha de Nacimiento */}
            <div>
              <label htmlFor="fecha_nacimiento" className="block text-sm font-medium text-gray-700">
                Fecha de Nacimiento
              </label>
              <div className="mt-1">
                <input
                  id="fecha_nacimiento"
                  name="fecha_nacimiento"
                  type="date"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.fecha_nacimiento}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.fecha_nacimiento && formik.touched.fecha_nacimiento
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.fecha_nacimiento && formik.touched.fecha_nacimiento && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.fecha_nacimiento}</p>
                )}
              </div>
            </div>

            {/* Campo Dirección */}
            <div>
              <label htmlFor="direccion" className="block text-sm font-medium text-gray-700">
                Dirección
              </label>
              <div className="mt-1">
                <input
                  id="direccion"
                  name="direccion"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.direccion}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.direccion && formik.touched.direccion
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.direccion && formik.touched.direccion && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.direccion}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">
                Telefono
              </label>
              <div className="mt-1">
                <input
                  id="telefono"
                  name="telefono"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.telefono}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.telefono && formik.touched.telefono
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.telefono && formik.touched.telefono && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.telefono}</p>
                )}
              </div>
            </div>

            {/* Campo Cédula */}
            <div>
              <label htmlFor="cedula" className="block text-sm font-medium text-gray-700">
                Cédula
              </label>
              <div className="mt-1">
                <input
                  id="cedula"
                  name="cedula"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.cedula}
                  className={`appearance-none block w-full px-3 py-2 border ${formik.errors.cedula && formik.touched.cedula
                      ? 'border-red-300'
                      : 'border-gray-300'
                    } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                />
                {formik.errors.cedula && formik.touched.cedula && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.cedula}</p>
                )}
              </div>
            </div>

            {/* Botón de Envío */}
            <div>
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formik.isSubmitting ? 'Registrando...' : 'Registrarse'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InscripcionForm;