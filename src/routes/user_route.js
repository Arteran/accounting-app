import express from 'express';
const router = express.Router();
import * as userController from '../controllers/user_controller.js';

router.get('/', userController.get);

router.get('/:id', userController.getOne);

router.post('/', userController.create);

router.delete('/:id', userController.remove);

router.patch('/:id', userController.update);

export { router };
