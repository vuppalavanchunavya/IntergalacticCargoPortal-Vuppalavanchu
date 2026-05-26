const ADMIN_SUFFIX = '@nebula-corp.com';

export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

export function provisionRole(email) {
  const normalized = normalizeEmail(email);

  if (normalized.endsWith(ADMIN_SUFFIX)) {
    return 'ADMIN';
  }

  return 'STANDARD';
}
