import supabase from '../config/supabaseClient.js';

class UserModel {
  // Obtener todos los usuarios (con información de rol extendido si aplica)
  static async getAllUsers() {
    const { data, error } = await supabase
      .from('usuarios')
      .select(`
        id,
        nombre,
        email,
        telefono,
        rol,
        estado,
        fecha_registro,
        foto_url,
        profesores:profesores(especialidad, titulo_academico),
        estudiantes:estudiantes(nivel_educativo)
      `)
      .order('fecha_registro', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  // Obtener un usuario por ID
  static async getUserById(id) {
    const { data, error } = await supabase
      .from('usuarios')
      .select(`
        id,
        nombre,
        email,
        telefono,
        rol,
        estado,
        fecha_registro,
        foto_url,
        direccion,
        fecha_nacimiento,
        profesores:profesores(especialidad, biografia, experiencia, titulo_academico),
        estudiantes:estudiantes(nivel_educativo, institucion, intereses)
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  // Crear un nuevo usuario (con registro de autenticación)
  static async createUser(userData) {
    // Registrar en Auth de Supabase
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: userData.email,
      password: userData.password,
      email_confirm: true, // Omitir confirmación por email en desarrollo
      user_metadata: {
        nombre: userData.nombre,
        telefono: userData.telefono
      }
    });

    if (authError) throw authError;

    // Crear registro en tabla usuarios
    const { data, error } = await supabase
      .from('usuarios')
      .insert({
        id: authData.user.id,
        nombre: userData.nombre,
        email: userData.email,
        telefono: userData.telefono,
        rol: userData.rol || 'estudiante',
        estado: userData.estado !== undefined ? userData.estado : true,
        foto_url: userData.foto_url,
        direccion: userData.direccion,
        fecha_nacimiento: userData.fecha_nacimiento
      })
      .select()
      .single();
    
    if (error) {
      // Revertir creación en Auth si falla
      await supabase.auth.admin.deleteUser(authData.user.id);
      throw error;
    }

    return data;
  }

  // Actualizar un usuario
  static async updateUser(id, updates) {
    // Actualizar en tabla usuarios
    const { data, error } = await supabase
      .from('usuarios')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;

    // Si se actualiza email, actualizar también en Auth
    if (updates.email) {
      const { error: authError } = await supabase.auth.admin.updateUserById(id, {
        email: updates.email
      });
      
      if (authError) throw authError;
    }

    return data;
  }

  // Cambiar estado de un usuario (activar/desactivar)
  static async toggleUserStatus(id, status) {
    const { data, error } = await supabase
      .from('usuarios')
      .update({ estado: status })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Eliminar un usuario
  static async deleteUser(id) {
    // Primero eliminar de la tabla usuarios
    const { error } = await supabase
      .from('usuarios')
      .delete()
      .eq('id', id);
    
    if (error) throw error;

    // Luego eliminar de Auth
    const { error: authError } = await supabase.auth.admin.deleteUser(id);
    
    if (authError) throw authError;

    return true;
  }

  // Buscar usuarios por criterios
  static async searchUsers(criteria) {
    let query = supabase
      .from('usuarios')
      .select(`
        id,
        nombre,
        email,
        telefono,
        rol,
        estado,
        fecha_registro
      `);

    if (criteria.nombre) {
      query = query.ilike('nombre', `%${criteria.nombre}%`);
    }

    if (criteria.email) {
      query = query.ilike('email', `%${criteria.email}%`);
    }

    if (criteria.rol) {
      query = query.eq('rol', criteria.rol);
    }

    if (criteria.estado !== undefined) {
      query = query.eq('estado', criteria.estado);
    }

    const { data, error } = await query;
    
    if (error) throw error;
    return data;
  }
}

export default UserModel;