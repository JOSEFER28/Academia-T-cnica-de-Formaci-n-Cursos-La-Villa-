import CourseModel from '../models/course.model.js';

class CourseController {
  // Obtener todos los cursos
  static async getAllCourses(req, res, next) {
    try {
      const courses = await CourseModel.getAllCourses();

      res.json(courses);
    } catch (error) {
      next(error);
    }
  }

  // Obtener un curso por ID
  static async getCourseById(req, res, next) {
    try {
      const course = await CourseModel.getCourseById(req.params.id);
      if (!course) {
        return res.status(404).json({ message: 'Curso no encontrado' });
      }
      res.json(course);
    } catch (error) {
      next(error);
    }
  }

  // Crear un nuevo curso
  static async createCourse(req, res) {
    try {

      
        

      const newCourse = await CourseModel.createCourse(req.body);

      res.status(201).json(newCourse);
    } catch (error) {
      res.json({ message: 'Error al crear el curso', error: error.message });
    }
  }

  // Actualizar un curso
  static async updateCourse(req, res, next) {
    try {
      
      const updatedCourse = await CourseModel.updateCourse(req.params.id, req.body);
      if (!updatedCourse) {
        return res.status(404).json({ message: 'Curso no encontrado' });
      }
      res.json(updatedCourse);
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: 'Error al actualizar el curso', error: error.message });
    }
  }

  // Eliminar un curso
  static async deleteCourse(req, res, next) {
    try {
      await CourseModel.deleteCourse(req.params.id);
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  }

  // Obtener estudiantes de un curso
  static async getCourseStudents(req, res, next) {
    try {
      const students = await CourseModel.getCourseStudents(req.params.id);
      res.json(students);
    } catch (error) {
      next(error);
    }
  }

  // Obtener sesiones de un curso
  static async getCourseSessions(req, res, next) {
    try {
      const sessions = await CourseModel.getCourseSessions(req.params.id);
      res.json(sessions);
    } catch (error) {
      next(error);
    }
  }

  static async getCourseByProfesorId(req, res, next) {
    try {
      const course = await CourseModel.getCourseByProfesorId(req.params.id);
      if (!course) {
        return res.status(404).json({ message: 'Curso no encontrado' });
      }
      res.json(course);
    } catch (error) {
      next(error);
    }
  } 
  
  static async getCourseBystatus(req, res, next) {
    try {
      const courses = await CourseModel.getCourseByStatus();
      if (!courses) {
        return res.status(404).json({ message: 'Cursos no encontrados' });
      }
      res.json(courses);
    } catch (error) {
      console.error('Error fetching courses by status:', error);
      next(error);
    }
  }
}


export default CourseController;