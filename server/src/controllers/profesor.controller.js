import ProfessorModel from '../models/profesor.model.js';

class ProfessorController {
  // Obtener todos los profesores
  static async getAllProfessors(req, res, next) {
    try {
      const professors = await ProfessorModel.getAllProfessors();
      res.json(professors);
    } catch (error) {
        console.error('Error al obtener profesores:', error);
        res.status(500).json({ message: 'Error al obtener profesores' });
    }
  }

  // Obtener un profesor por ID
  static async getProfessorById(req, res, next) {
    try {
      const professor = await ProfessorModel.getProfessorById(req.params.id);
      if (!professor) {
        return res.status(404).json({ message: 'Profesor no encontrado' });
      }
      res.json(professor);
    } catch (error) {
        console.error('Error al obtener el profesor:', error);
        res.status(500).json({ message: 'Error al obtener el profesor' });
    }
  }

  // Crear un nuevo profesor
  static async createProfessor(req, res, next) {
    try {
      const newProfessor = await ProfessorModel.createProfessor(req.body);
      res.status(201).json(newProfessor);
    } catch (error) {
        console.error('Error al crear el profesor:', error);
        if (error.code === '23505') { // Código de error de duplicado en PostgreSQL
            res.status(409).json({ message: 'El profesor ya existe' });
        } else {
            res.status(500).json({ message: 'Error al crear el profesor' });
        }
        next(error);
    }
  }

  // Actualizar un profesor
  static async updateProfessor(req, res, next) {
    try {
      const updatedProfessor = await ProfessorModel.updateProfessor(
        req.params.id, 
        req.body
      );
      res.json(updatedProfessor);
    } catch (error) {
        console.error('Error al actualizar el profesor:', error);
        if (error.code === '23505') { // Código de error de duplicado en PostgreSQL
            res.status(409).json({ message: 'El profesor ya existe' });
        } else {
            res.status(500).json({ message: 'Error al actualizar el profesor' });
        }
        next(error);
    }
  }

  // Eliminar un profesor
  static async deleteProfessor(req, res, next) {
    try {
      await ProfessorModel.deleteProfessor(req.params.id);
      res.status(204).end();
    } catch (error) {
        console.error('Error al eliminar el profesor:', error);
        if (error.code === '23503') { // Código de error de clave foránea en PostgreSQL
            res.status(409).json({ message: 'No se puede eliminar el profesor, tiene cursos asociados' });
        } else {
            res.status(500).json({ message: 'Error al eliminar el profesor' });
        }
        next(error);
    }
  }

  // Obtener cursos de un profesor
  static async getProfessorCourses(req, res, next) {
    try {
      const courses = await ProfessorModel.getProfessorCourses(req.params.id);
      res.json(courses);
    } catch (error) {
        console.error('Error al obtener los cursos del profesor:', error);
        if (error.code === '23503') { // Código de error de clave foránea en PostgreSQL
            res.status(404).json({ message: 'Profesor no encontrado' });
        } else {
            res.status(500).json({ message: 'Error al obtener los cursos del profesor' });
        }
        next(error);
    }
  }
}

export default ProfessorController;