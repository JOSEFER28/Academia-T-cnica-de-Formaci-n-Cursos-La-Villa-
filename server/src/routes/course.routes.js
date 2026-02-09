import express from 'express';
import CourseController from '../controllers/course.controller.js';


const router = express.Router();



// Rutas para cursos
router.get('/', CourseController.getAllCourses);
router.get('/status', CourseController.getCourseBystatus)
router.post('/', CourseController.createCourse);
router.get('/:id', CourseController.getCourseById);
router.get('/profesor/:id', CourseController.getCourseByProfesorId);
router.put('/:id', CourseController.updateCourse);
router.delete('/:id', CourseController.deleteCourse);



// Rutas adicionales
router.get('/:id/students', CourseController.getCourseStudents);
router.get('/:id/sessions', CourseController.getCourseSessions);

export default router;