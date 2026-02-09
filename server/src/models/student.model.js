import supabase from '../config/db.js';
import InscriptionModel from './inscripciones.model.js';

class StudentModel {
  // Obtener todos los estudiantes con información de usuario
  static async getAllStudents() {
    const { data, error } = await supabase
      .from('estudiantes')
      .select(`
        id,
        usuario_id,
        nivel_educativo,
        intereses,
        usuario:usuarios(*)
      `)

    if (error) throw error;
    return data;
  }

  // Obtener un estudiante por ID
  static async getStudentById(usuario_id) {
    const { data, error } = await supabase
      .from('estudiantes')
      .select(`
        id,
        usuario_id,
        nivel_educativo,
        intereses,
        usuario:usuarios(*)
      `)
      .eq('usuario_id', usuario_id)
      .single();

    if (error) throw error;
    return data;
  }

  // Crear un estudiante (y usuario asociado)
  static async createStudent(studentData) {

    

    const { data: exitsStudent } = await supabase
    .from('estudiantes')
    .select('id, usuario_id')
    .eq('usuario_id', studentData.usuario_id)
    .single()

    

    if(exitsStudent){
      await InscriptionModel.createInscripcion({
        curso_id: studentData.curso_id,
        estudiante_id: exitsStudent.id,
      })
      
      return exitsStudent
    }



    //Crear registro en tabla estudiantes
    const { data: newStudent, error } = await supabase
      .from('estudiantes')
      .insert({
        usuario_id: studentData.usuario_id,
        nivel_educativo: studentData.nivel_educativo,
        intereses: studentData.intereses
      })
      .select(`
        id,
        usuario_id,
        nivel_educativo,
        intereses,
        usuario:usuarios(*)
      `)
      .single();

      

      
      await InscriptionModel.createInscripcion({
        curso_id: studentData.curso_id,
        estudiante_id: newStudent.id,
      }) 

    if (error) {
      throw error;
    }

    return newStudent;
  }

  // Actualizar un estudiante
  static async updateStudent(id, updates) {
    // Actualizar información de usuario si está presente


    // Actualizar información de estudiante
    const { data, error } = await supabase
      .from('estudiantes')
      .update(updates)
      .eq('id', id)
      .select(`
        usuario_id,
        nivel_educativo,

        intereses,
        usuario:usuarios(*)
      `)
      .single();


    if (error) throw error;
    return data;
  }

  // Eliminar un estudiante
  static async deleteStudent(id) {
    // 1. Eliminar de tabla estudiantes
    const  {error: errorDeleteInscripcion } = await supabase
    .from('inscripciones')
    .delete()
    .eq('estudiante_id', id)

    if(errorDeleteInscripcion) throw errorDeleteInscripcion


    console.log(`Eliminando estudiante con ID: ${id}`);
    const { error: studentError } = await supabase
      .from('estudiantes')
      .delete()
      .eq('id', id);

   
    if (studentError) throw studentError;

   





    return true;
  }



}


export default StudentModel;