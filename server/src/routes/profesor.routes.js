import express from 'express';
import ProfessorController from '../controllers/profesor.controller.js';

const router = express.Router();


// Rutas para profesores
router.get('/', ProfessorController.getAllProfessors);
router.get('/:id', ProfessorController.getProfessorById);
router.get('/:id/courses', ProfessorController.getProfessorCourses);



router.post('/', ProfessorController.createProfessor);
router.put('/:id', ProfessorController.updateProfessor);
router.delete('/:id', ProfessorController.deleteProfessor);

export default router;