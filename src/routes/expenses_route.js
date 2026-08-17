import express from 'express';
const router = express.Router();
import * as expensesController from '../controllers/expenses_controller.js';

router.get('/', expensesController.get);

router.get('/:id', expensesController.getOne);

router.post('/', expensesController.create);

router.delete('/:id', expensesController.remove);

router.patch('/:id', expensesController.update);

export { router };
