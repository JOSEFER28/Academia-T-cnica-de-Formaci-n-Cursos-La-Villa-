import StudentModel from '../models/student.model.js';

class StudentController {
  // Obtener todos los estudiantes
  static async getAllStudents(req, res, next) {
    try {
      const students = await StudentModel.getAllStudents();
      res.json(students);
    } catch (error) {
      console.error('Error al obtener estudiantes:', error);
      res.status(500).json({ message: 'Error al obtener estudiantes' });
  }
}

  // Obtener un estudiante por ID
  static async getStudentById(req, res, next) {
    try {
      const student = await StudentModel.getStudentById(req.params.id);
      if (!student) {
        return res.status(404).json({ message: 'Estudiante no encontrado' });
      }
      res.json(student);
    } catch (error) {
      console.error('Error al obtener estudiante:', error);
      res.status(500).json({ message: 'Error al obtener estudiante' });
    }
  }

  // Crear un nuevo estudiante
  static async createStudent(req, res, next) {
    try {
      const newStudent = await StudentModel.createStudent(req.body);
      res.status(201).json(newStudent);
    } catch (error) {
      console.error('Error al crear estudiante:', error);
      if (error.code === '23505') { // Código de error de duplicado
        return res.status(409).json({ message: 'El estudiante ya existe' });
      }
      res.status(500).json({ message: 'Error al crear estudiante' });
    }
  }

  // Actualizar un estudiante
  static async updateStudent(req, res, next) {
    try {
      const updatedStudent = await StudentModel.updateStudent(
        req.params.id, 
        req.body
      );
      res.json(updatedStudent);
    } catch (error) {
      console.error('Error al actualizar estudiante:', error);
      if (error.code === '23505') { // Código de error de duplicado
        return res.status(409).json({ message: 'El estudiante ya existe' });
      }
      res.status(500).json({ message: 'Error al actualizar estudiante' });
    }
  }

  // Eliminar un estudiante
  static async deleteStudent(req, res, next) {
    try {
      await StudentModel.deleteStudent(req.params.id);
      res.status(204).end();
    } catch (error) {
      console.error('Error al eliminar estudiante:', error);
      if (error.code === '23503') { // Código de error de referencia
        return res.status(409).json({ message: 'El estudiante no se puede eliminar porque tiene referencias en otros registros' });
      }
      res.status(500).json({ message: 'Error al eliminar estudiante' });
    }
  }

  // Obtener cursos de un estudiante
  static async getStudentCourses(req, res, next) {
    try {
      const courses = await StudentModel.getStudentCourses(req.params.id);
      res.json(courses);
    } catch (error) {
      console.error('Error al obtener cursos del estudiante:', error);
      res.status(500).json({ message: 'Error al obtener cursos del estudiante' });
    }
  }

  // Obtener pagos de un estudiante
  static async getStudentPayments(req, res, next) {
    try {
      const payments = await StudentModel.getStudentPayments(req.params.id);
      res.json(payments);
    } catch (error) {
      console.error('Error al obtener pagos del estudiante:', error);
      res.status(500).json({ message: 'Error al obtener pagos del estudiante' });
    }
  }

  // Buscar estudiantes
  static async searchStudents(req, res, next) {
    try {
      const students = await StudentModel.searchStudents(req.query);
      res.json(students);
    } catch (error) {
      next(error);
    }
  }
}

export default StudentController;