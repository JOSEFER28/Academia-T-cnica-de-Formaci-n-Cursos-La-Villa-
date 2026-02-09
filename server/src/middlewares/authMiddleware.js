import { verifyToken } from '../config/jwt.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.header('token')

    if (!token) {
      throw new Error('No se proporcionó token de autenticación');
    }

    const decoded = verifyToken(token);
    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({ error: 'Por favor autentíquese' });
  }
};