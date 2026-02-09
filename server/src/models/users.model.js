import supabase from '../config/db.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../config/jwt.js';

class UserModel {
  static async create({ name, email, password, id_rol }) {
    try {
      // Verificar si el usuario ya existe
      const { data: existingUser, error: existingError } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .single();

      if (existingUser) {
        throw new Error('El usuario ya existe');
      }

      // Hashear la contraseña
      const hashedPassword = await bcrypt.hash(password, 10);



      // Crear el nuevo usuario
      const { data, error } = await supabase
        .from('usuarios')
        .insert([{ nombre: name, email, password_hash: hashedPassword, id_rol }])
        .select()
        .single();

      if (error) throw error;

      // Generar token JWT
      const token = generateToken(data.id);

      return { user: data, token };
    } catch (error) {
      throw error;
    }
  }

  static async findByCredentials(email, password) {
    try {
      // Buscar usuario por email
      const { data: user, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .single();


      if (error || !user) {
        throw new Error('Credenciales inválidas');
      }

      // Verificar contraseña
      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        throw new Error('Password incorrecto');
      }

      // Generar token JWT
      const token = generateToken(user.id);

      return { token, user };
    } catch (error) {
      throw error;
    }
  }

  static async findById(userId) {
    try {
      const { data: user, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !user) {
        throw new Error('Usuario no encontrado');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  // Obtener todos los usuarios (con información de rol extendido si aplica)
  static async getAllUsers() {
    const { data, error } = await supabase
      .from('usuarios')
      .select(`
          id,
          nombre,
          email,
          telefono,
          id_rol,
          estado,
          fecha_registro,
          fecha_nacimiento,
          direccion,
          cedula,
          password_hash,
          foto_url,
          profesor:profesores(especialidad, titulo_academico),
          estudiante:estudiantes(nivel_educativo)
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
          id_rol,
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
    try {
      const { data: existingUser, error: existingError } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', userData.email)
        .single();

      if (existingUser) {
        throw new Error('El usuario ya existe');
      }

      // Hashear la contraseña
      const hashedPassword = await bcrypt.hash(userData.password, 10);


      // Crear registro en tabla usuarios
      const { data, error } = await supabase
        .from('usuarios')
        .insert({
          nombre: userData.nombre,
          email: userData.email,
          password_hash: hashedPassword, // Asegúrate de hashear la contraseña antes de pasarla
          telefono: userData.telefono,
          id_rol: userData.id_rol || 3,
          estado: userData.estado !== undefined ? userData.estado : true,
          foto_url: userData.foto_url,
          direccion: userData.direccion,
          fecha_nacimiento: userData.fecha_nacimiento,
          cedula: userData.cedula
        })
        .select()
        .single();

      if (error) {

        throw error;
      }

      return data;
    } catch (error) {
      throw error;
      
    }
  }

  // Actualizar un usuario
  static async updateUser(id, updates) {
    try {
      // Actualizar en tabla usuarios
      const { data, error } = await supabase
        .from('usuarios')
        .update(updates)
        .eq('id', id)
        .select()
        .single();


      if (error) throw error;



      return data;
    } catch (error) {
      throw error
    }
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
    try {
      // Primero eliminar de la tabla usuarios
      const { error } = await supabase
        .from('usuarios')
        .delete()
        .eq('id', id);

      if (error) throw error;



      return true;
    } catch (error) {
      throw error
    }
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