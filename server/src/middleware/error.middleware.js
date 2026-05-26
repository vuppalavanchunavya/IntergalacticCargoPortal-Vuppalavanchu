import { AppError } from '../utils/AppError.js';

export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token.' });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Token expired.' });
  }

  if (err.code === 'P2002') {
    return res.status(409).json({ message: 'Email already registered.' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Internal server error.' });
}
