import express from 'express';
import StudentController from '../controllers/student.controller.js';


const router = express.Router();



// Rutas básicas de estudiantes
router.get('/',  StudentController.getAllStudents);
router.get('/search', StudentController.searchStudents);
router.get('/:id', StudentController.getStudentById);

// Rutas para administradores
router.post('/',  StudentController.createStudent);
router.put('/:id',  StudentController.updateStudent);
router.delete('/:id',  StudentController.deleteStudent);

// Rutas para información específica
router.get('/:id/courses', StudentController.getStudentCourses);
router.get('/:id/payments', StudentController.getStudentPayments);

export default router;