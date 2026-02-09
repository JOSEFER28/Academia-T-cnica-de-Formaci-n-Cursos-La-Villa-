import supabase from '../config/db.js';

class ProfessorModel {
  // Obtener todos los profesores con información de usuario
  static async getAllProfessors() {
    const { data, error } = await supabase
      .from('profesores')
      .select(`
        usuario_id,
        especialidad,
        experiencia,
        titulo_academico,
        usuario:usuarios(*)
      `);
    
    if (error) throw error;
    return data;
  }

  // Obtener un profesor por ID
  static async getProfessorById(id) {
    const { data, error } = await supabase
      .from('profesores')
      .select(`
        usuario_id,
        especialidad,
   
        experiencia,
        titulo_academico,
        usuario:usuarios(*)
      `)
      .eq('usuario_id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  // Crear un nuevo profesor (y usuario asociado)
  static async createProfessor(professorData) {
    
    

    // Luego creamos el registro de profesor
    const { data, error } = await supabase
      .from('profesores')
      .insert({
        usuario_id: professorData.usuario_id,
        especialidad: professorData.especialidad,
       
        experiencia: professorData.experiencia,
        titulo_academico: professorData.titulo_academico
      })
      .select(`
        usuario_id,
        especialidad,
     
        experiencia,
        titulo_academico,
        usuario:usuarios(*)
      `)
      .single();


      if(err) return [];
    
    

    return data;
  }

  // Actualizar un profesor
  static async updateProfessor(id, updates) {
    

    // Actualizar información de profesor
    if (updates) {
      const { data, error } = await supabase
        .from('profesores')
        .update(updates)
        .eq('usuario_id', id)
        .select(`
          usuario_id,
          especialidad,
    
          experiencia,
          titulo_academico,
          usuario:usuarios(*)
        `)
        .single();
      
      if (error) throw error;
      return data;
    }

    // Si solo se actualizó userData, devolver el profesor actualizado
    return await this.getProfessorById(id);
  }

  // Eliminar un profesor
  static async deleteProfessor(id) {
    // Primero eliminamos el registro de profesor
    const { error: professorError } = await supabase
      .from('profesores')
      .delete()
      .eq('usuario_id', id);
    
    if (professorError) throw professorError;

    
    return true;
  }

  // Obtener cursos asignados a un profesor
  static async getProfessorCourses(professorId) {
    const { data, error } = await supabase
      .from('cursos')
      .select('*, materias(*)')
      .eq('profesor_id', professorId);
    
    if (error) throw error;
    return data;
  }
}

export default ProfessorModel;