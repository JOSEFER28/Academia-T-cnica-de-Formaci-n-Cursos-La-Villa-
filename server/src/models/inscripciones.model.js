import supabase from '../config/db.js';

class InscripcionesModel {
  static async getInscripciones() {
    const { data, error } = await supabase
      .from('inscripciones')
      .select('*');

    if (error) {
      throw new Error(`Error fetching inscripciones: ${error.message}`);
    }
    return data;
  }

  static async createInscripcion(inscripcionData) {
    const { data, error } = await supabase
      .from('inscripciones')
      .insert(inscripcionData);

    if (error) {
      throw new Error(`Error creating inscripcion: ${error.message}`);
    }
    return data;
  }

  static async deleteInscripcion(id) {
    const { data, error } = await supabase
      .from('inscripciones')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Error deleting inscripcion: ${error.message}`);
    }
    return data;
  }

  static async getInscripcionByStudentId(studentId) {
    const { data: dataStudent, error } = await supabase
    .from('inscripciones')
    .select('*, estudiante:estudiantes(*), curso:cursos(*)')
    .eq('estudiante_id', studentId)
  

    if(error) throw new Error(`Error fetching inscripciones: ${error.message}`)

    return dataStudent
  }
}

export default InscripcionesModel;