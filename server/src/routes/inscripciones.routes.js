import express from 'express';
import InscripcionesController from "../controllers/inscripciones.controller.js";

const router = express.Router()

router.get('/:student_id', InscripcionesController.getByStudentId);


export default router