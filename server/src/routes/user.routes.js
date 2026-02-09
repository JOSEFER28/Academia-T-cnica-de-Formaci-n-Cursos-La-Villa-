import express from 'express';
import UserController from '../controllers/user.controller.js';


const router = express.Router();


// CRUD de usuarios
router.get('/', UserController.getAllUsers);
router.get('/search', UserController.searchUsers);
router.post('/', UserController.createUser);
router.get('/:id', UserController.getUserById);
router.put('/:id', UserController.updateUser);
router.patch('/:id/status', UserController.toggleUserStatus);
router.delete('/:id', UserController.deleteUser);

export default router;