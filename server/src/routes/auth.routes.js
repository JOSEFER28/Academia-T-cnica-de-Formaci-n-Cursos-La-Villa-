import express from 'express';
import { register, login, getProfile } from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Registro de usuario
router.post('/register', register);

// Login de usuario
router.post('/login', login);

// Obtener perfil de usuario (protegido)
router.get('/profile', authenticate, getProfile);

export default router;