import multer from 'multer';
import path from 'path';
import { AppError } from '../utils/AppError.js';

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.txt') {
      return cb(new AppError('Only .txt files are allowed.', 400));
    }
    return cb(null, true);
  },
});

export const uploadManifest = upload.single('manifest');

export function validateUploadedFile(req, _res, next) {
  if (!req.file) {
    return next(new AppError('Manifest file is required.', 400));
  }

  if (!req.file.buffer || req.file.buffer.length === 0) {
    return next(new AppError('Manifest file cannot be empty.', 400));
  }

  return next();
}
