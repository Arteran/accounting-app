import express from 'express';
import cors from 'cors';
import userService from './services/user_service.js';
import expensesService from './services/expenses_service.js';
import { router as userRouter } from './routes/user_route.js';
import { router as expensesRouter } from './routes/expenses_route.js';

export function createServer() {
  userService.clear();
  expensesService.clear();

  const app = express();

  app.use(cors());

  app.use('/users', express.json(), userRouter);

  app.use('/expenses', express.json(), expensesRouter);

  return app;
}
