import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import cargoRoutes from './routes/cargo.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    message: 'Intergalactic Cargo Portal API is running.',
    note: 'This is the backend only. Open the web app at http://localhost:5173',
    frontendUrl: 'http://localhost:5173',
    endpoints: {
      health: 'GET /health',
      signup: 'POST /signup',
      login: 'POST /login',
      cargo: 'GET /api/cargo (JWT required)',
      upload: 'POST /api/upload (JWT required, ADMIN only)',
    },
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/', authRoutes);
app.use('/api', cargoRoutes);

app.use(errorHandler);

export default app;
