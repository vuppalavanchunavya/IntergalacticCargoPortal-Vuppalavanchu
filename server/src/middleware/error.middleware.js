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

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Maximum size is 5MB.' });
  }

  if (err.name === 'MulterError') {
    return res.status(400).json({ message: err.message || 'Upload failed.' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Internal server error.' });
}
