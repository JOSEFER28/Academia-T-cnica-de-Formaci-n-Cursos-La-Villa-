import supabase from '../config/db.js';

class CourseModel {
  // Obtener todos los cursos
  static async getAllCourses() {
    const { data, error } = await supabase
      .from('cursos')
      .select('*, profesores:profesores(usuario_id, usuarios(*))');
      
    
    if (error) throw error;
    return data;
  }

  // Obtener un curso por ID
  static async getCourseById(id) {
    const { data, error } = await supabase
      .from('cursos')
      .select('*, profesores:profesores(usuario_id, usuarios(*))')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  // Crear un nuevo curso
  static async createCourse(courseData) {
    const { data: newCourse, error } = await supabase
      .from('cursos')
      .insert(courseData)
      .select()
      .single();
    if (error) throw error.message;

   


    return newCourse;
  }

  // Actualizar un curso
  static async updateCourse(id, updates) {
    const { data, error } = await supabase
      .from('cursos')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Eliminar un curso
  static async deleteCourse(id) {

    const { error: errorDeletePago } = await supabase
    .from('pagos')
    .delete()
    .eq('curso_id', id)

    if(errorDeletePago) throw errorDeletePago


    const { error: errorDeleteMateria } = await supabase
    .from('materias')
    .delete()
    .eq('id_curso', id)

    if(errorDeleteMateria) throw errorDeleteMateria

    const { error: errorDeleteInscripcion } = await supabase
    .from('inscripciones')
    .delete()
    .eq('curso_id', id);

    if(errorDeleteInscripcion) throw errorDeleteInscripcion

    const { error } = await supabase
      .from('cursos')
      .delete()
      .eq('id', id);

      console.log(error)
    
    if (error) throw error;
    return true;
  }

  // Obtener estudiantes inscritos en un curso
  static async getCourseStudents(courseId) {
    const { data, error } = await supabase
      .from('inscripciones')
      .select('*, estudiantes:estudiantes(usuario_id, usuarios(*))')
      .eq('curso_id', courseId);
    
    if (error) throw error;
    return data;
  }

  // Obtener sesiones de un curso
  static async getCourseSessions(courseId) {
    const { data, error } = await supabase
      .from('sesiones')
      .select('*')
      .eq('curso_id', courseId)
      .order('fecha', { ascending: true });
    
    if (error) throw error;
    return data;
  }

  static async getCourseByProfesorId(id) {
    try {
      const { data, error } = await supabase
        .from('cursos')
        .select(`
          id,
          nombre,
          descripcion,
          
          materias: materias(id, nombre, contenido, lapso)
        `)
        .eq('profesor_id', id)
        .order('nombre', { ascending: true });
        

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching course by ID with details:', error);
      throw error;
    }
  }

  static async getCourseByStudentId(id) {
    try {
      const { data, error } = await supabase
        .from('inscripciones')
        .select(`
          cursos: cursos(id, nombre, descripcion, fecha_inicio, fecha_fin),
          estudiantes: estudiantes(usuario_id, usuarios(*))
        `)
        .eq('estudiante_id', id)
        .order('cursos.nombre', { ascending: true });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching courses by student ID:', error);
      throw error;
    }
  }

  static async getCourseByStatus(){
    const { data, error } = await supabase
      .from('cursos')
      .select('id, nombre')
      .eq('estado', 'planificado');

      if(error) {
        throw new Error(`Error fetching courses by status: ${error.message}`);
      }
    return data;
  }

}

export default CourseModel;