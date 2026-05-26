import { AppError } from '../utils/AppError.js';

export function requireAdmin(req, _res, next) {
  if (!req.user) {
    return next(new AppError('Authentication required.', 401));
  }

  if (req.user.role !== 'ADMIN') {
    return next(new AppError('Clearance level inadequate.', 403));
  }

  return next();
}
