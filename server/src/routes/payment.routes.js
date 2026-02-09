import express from 'express';
import PaymentController from '../controllers/payment.controller.js';

const router = express.Router();


// CRUD de pagos
router.get('/', PaymentController.getAllPagos);
router.get('/:id', PaymentController.getPagoById);
router.post('/', PaymentController.createPago);
router.put('/:id', PaymentController.updatePago);
router.delete('/:id', PaymentController.deletePago);

// Ruta adicional para obtener pagos por usuario
router.get('/usuario/:id_usuario', PaymentController.getPagosByUsuario);

export default router;