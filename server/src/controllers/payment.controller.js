import PaymentModel from '../models/payment.model.js';

const PaymentController = {
  getAllPagos: async (req, res) => {
    try {
      const pagos = await PaymentModel.getAll();
      res.json(pagos);
    } catch (error) {
        console.log('Error al obtener los pagos:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getPagoById: async (req, res) => {
    try {
      const pago = await PaymentModel.getById(req.params.id);
      if (!pago) {
        return res.status(404).json({ message: 'Pago no encontrado' });
      }
      res.json(pago);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  createPago: async (req, res) => {
    try {
      const nuevoPago = await PaymentModel.create(req.body);
      res.status(201).json(nuevoPago);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  updatePago: async (req, res) => {
    try {
      const pagoActualizado = await PaymentModel.update(req.params.id, req.body);
      res.json(pagoActualizado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  deletePago: async (req, res) => {
    try {
      await PaymentModel.delete(req.params.id);
      res.json({ message: 'Pago eliminado correctamente' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getPagosByUsuario: async (req, res) => {
    try {
      const pagos = await PaymentModel.getByUsuario(req.params.id_usuario);
      res.json(pagos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

export default PaymentController;