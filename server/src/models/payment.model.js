import supabase from '../config/db.js';

class PaymentModel {
  static async getAll() {
    const { data, error } = await supabase
      .from('pagos')
      .select('*, usuario:usuarios(*)')
      .order('fecha', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async getById(id) {
    const { data, error } = await supabase
      .from('pagos')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async create(pagoData) {
    const { data, error } = await supabase
      .from('pagos')
      .insert(pagoData)
      .select();

      
    
    if (error) throw error;
    return data[0];
  }

  static async update(id, pagoData) {
    const { data, error } = await supabase
      .from('pagos')
      .update(pagoData)
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return data[0];
  }

  static async delete(id) {
    const { error } = await supabase
      .from('pagos')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }

  static async getByUsuario(id_usuario) {
    const { data, error } = await supabase
      .from('pagos')
      .select('*')
      .eq('id_estudiante', id_usuario);
    
    if (error) throw error;
    return data;
  }
}

export default PaymentModel;