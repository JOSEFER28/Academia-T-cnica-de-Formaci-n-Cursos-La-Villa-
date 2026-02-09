import { Router } from 'express';
const router = Router();
import MateriaController from '../controllers/materia.controller.js';

// CRUD básico
router.get('/', MateriaController.getAll);
router.get('/:id', MateriaController.getById);
router.post('/', MateriaController.create);
router.put('/:id', MateriaController.update);
router.delete('/:id', MateriaController.delete);

// Rutas adicionales
router.get('/curso/:cursoId', MateriaController.getByCursoId);

export default router;