import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import cargoRoutes from './routes/cargo.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/', authRoutes);
app.use('/api', cargoRoutes);

app.use(errorHandler);

export default app;
