import { Router } from 'express';

import authRoutes from './auth.routes.js';
import courseRoutes from './course.routes.js';
import userRoutes from './user.routes.js';
import professorRoutes from './profesor.routes.js';
import studentRoutes from './student.routes.js';
import paymentRoutes from './payment.routes.js';
import materiaRoutes from './materia.routes.js';
import inscripcionesRoutes from './inscripciones.routes.js'


const router = Router();

router.get('/', (req, res) => res.json({ message: "Hola Mundo"}))

// Rutas de autenticación
router.use('/auth', authRoutes);

// Rutas de cursos
router.use('/courses', courseRoutes);

// Rutas de usuarios
router.use('/users', userRoutes);

router.use('/profesors', professorRoutes);

router.use('/students', studentRoutes);

// Rutas de pagos
router.use('/payments', paymentRoutes);

// Rutas de materias
router.use('/materias', materiaRoutes);

// Rutas de inscripciones
router.use('/inscripciones', inscripcionesRoutes)




export default router;