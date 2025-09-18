import 'reflect-metadata';
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { validate } from 'class-validator';
import SETTINGS from './config/settings';
import dataSource from './config/data-source';
import routes from './routes/index';

// Middleware для валидации
const validationMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Простая валидация для демонстрации
  if (req.body && req.body.passwordHash && req.body.passwordHash.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters long' });
  }
  if (req.body && req.body.email && !req.body.email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  next();
};

export class App {
  public readonly app: Application;

  constructor() {
    this.app = express();
    this.app.use(cors());
    this.app.use(express.json());

    // Добавляем middleware валидации для POST и PUT запросов к /api/users
    this.app.use('/api/users', (req, res, next) => {
      if (req.method === 'POST' || req.method === 'PUT') {
        return validationMiddleware(req, res, next);
      }
      next();
    });

    this.app.use(SETTINGS.API_PREFIX, routes);
  }

  public async start(): Promise<void> {
    await dataSource.initialize();
    this.app.listen(SETTINGS.PORT, SETTINGS.HOST, () => {
      console.log(
        `🚀  API ready at ${SETTINGS.PROTOCOL}://${SETTINGS.HOST}:${SETTINGS.PORT}${SETTINGS.API_PREFIX}`
      );
    });
  }
}
