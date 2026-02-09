import UserModel from '../models/users.model.js';

class UserController {
  // Obtener todos los usuarios (para administradores)
  static async getAllUsers(req, res, next) {
    try {
      const users = await UserModel.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      res.status(500).json({ message: 'Error al obtener usuarios' });
    }
  }

  // Obtener un usuario por ID
  static async getUserById(req, res, next) {
    try {
      const user = await UserModel.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
      }
      
      // Solo permitir al propio usuario o a administradores ver detalles completos
      if (req.user.id !== user.id && req.user.rol !== 'administrador') {
        return res.status(403).json({ message: 'No autorizado' });
      }

      res.json(user);
    } catch (error) {
      console.error('error al obtner el usuario');
      res.status(500).send("Error al obtener usuario:", error)
    }
  }

  // Crear un nuevo usuario (para administradores)
  static async createUser(req, res, next) {
    try {
      const newUser = await UserModel.createUser(req.body);
      res.status(201).json(newUser);
    } catch (error) {
      console.error('Error al crear el usuario:', error)
      res.status(500).json({ message: "Error:" + error })
    }
  }

  // Actualizar un usuario
  static async updateUser(req, res, next) {
    try {
     


      
      const updatedUser = await UserModel.updateUser(req.params.id, req.body);
      res.json(updatedUser);
    } catch (error) {
      console.error('Error al actualizar el usuario:', error)
      res.status(500).json({ message: "Error:" + error })
    }
  }

  // Cambiar estado de usuario (activar/desactivar)
  static async toggleUserStatus(req, res, next) {
    try {
      const user = await UserModel.toggleUserStatus(
        req.params.id, 
        req.body.estado
      );
      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  // Eliminar un usuario (para administradores)
  static async deleteUser(req, res, next) {
    try {
      await UserModel.deleteUser(req.params.id);
      res.status(204).end();
    } catch (error) {
      console.error('Error al eliminar el usuario:', error)
      res.status(500).json({ message: "Error:" + error })
    }
  }

  // Buscar usuarios
  static async searchUsers(req, res, next) {
    try {
      const users = await UserModel.searchUsers(req.query);
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  // Obtener perfil del usuario actual
  static async getProfile(req, res, next) {
    try {
      const user = await UserModel.getUserById(req.user.id);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  // Actualizar perfil del usuario actual
  static async updateProfile(req, res, next) {
    try {
      // Eliminar rol del body si existe (no se puede auto-asignar rol)
      if (req.body.rol) {
        delete req.body.rol;
      }

      const updatedUser = await UserModel.updateUser(req.user.id, req.body);
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }
}

export default UserController;