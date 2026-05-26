import * as authService from '../services/auth.service.js';

export async function signup(req, res, next) {
  try {
    const result = await authService.signupUser(req.body);
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const result = await authService.loginUser(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}
