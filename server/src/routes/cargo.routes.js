import { Router } from 'express';
import * as cargoController from '../controllers/cargo.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requireAdmin } from '../middleware/admin.middleware.js';
import {
  uploadManifest,
  validateUploadedFile,
} from '../middleware/upload.middleware.js';

const router = Router();

router.post(
  '/upload',
  authenticate,
  requireAdmin,
  uploadManifest,
  validateUploadedFile,
  cargoController.uploadManifest
);

router.get('/cargo', authenticate, cargoController.getCargo);

export default router;
