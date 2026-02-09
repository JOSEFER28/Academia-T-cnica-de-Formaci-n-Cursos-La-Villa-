import supabase from '../config/db.js'

class Materia  {
  static async getAll() {
    const { data, error } = await supabase
      .from('materias')
      .select('*')
      .order('nombre', { ascending: true });

    if (error) throw error;
    return data;
  }

  static async getById(id) {
    const { data, error } = await supabase
      .from('materias')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async create(materiaData) {
    const { data, error } = await supabase
      .from('materias')
      .insert(materiaData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async update(id, materiaData) {
    const { data, error } = await supabase
      .from('materias')
      .update(materiaData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async delete(id) {
    const { error } = await supabase
      .from('materias')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }

  static async getByCursoId(cursoId) {
    const { data, error } = await supabase
      .from('materias')
      .select('*, curso:cursos(nombre)')
      .eq('id_curso', cursoId)
      .order('lapso', { ascending: true });

    if (error) throw error;
    return data;
  }
};

export default Materia;