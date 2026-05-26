import validator from 'validator';
import { AppError } from './AppError.js';

export function validateSignupInput(payload) {
  if (payload?.role !== undefined) {
    throw new AppError('Role cannot be selected during signup.', 400);
  }

  const { name, email, password } = payload ?? {};

  if (!name || !String(name).trim()) {
    throw new AppError('Name is required.', 400);
  }

  if (!email || !String(email).trim()) {
    throw new AppError('Email is required.', 400);
  }

  if (!password) {
    throw new AppError('Password is required.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!validator.isEmail(normalizedEmail)) {
    throw new AppError('Invalid email format.', 400);
  }

  if (String(password).length < 6) {
    throw new AppError('Password must be at least 6 characters.', 400);
  }

  return {
    name: String(name).trim(),
    email: normalizedEmail,
    password: String(password),
  };
}

export function validateLoginInput({ email, password }) {
  if (!email || !String(email).trim()) {
    throw new AppError('Email is required.', 400);
  }

  if (!password) {
    throw new AppError('Password is required.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!validator.isEmail(normalizedEmail)) {
    throw new AppError('Invalid email format.', 400);
  }

  return {
    email: normalizedEmail,
    password: String(password),
  };
}
