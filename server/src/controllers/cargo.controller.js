import * as manifestService from '../services/manifest.service.js';

export async function uploadManifest(req, res, next) {
  try {
    const content = req.file.buffer.toString('utf-8');
    const result = await manifestService.processManifestContent(content);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

export async function getCargo(req, res, next) {
  try {
    const cargo = await manifestService.getAllCargo();
    return res.status(200).json({ cargo });
  } catch (error) {
    return next(error);
  }
}
