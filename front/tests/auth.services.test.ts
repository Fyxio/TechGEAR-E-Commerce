import { describe, test, expect, afterEach } from 'vitest';
import { isAuthenticated } from '../src/utils/auth.services';

describe('isAuthenticated', () => {
  // Après chaque test → nettoyer pour ne pas polluer les autres tests
  afterEach(() => {
    localStorage.clear();
  });

  test('returns true when token is present in localStorage', () => {
    localStorage.setItem('token', 'dummy-token');
    expect(isAuthenticated()).toBe(true);
  });

  test('returns false when token is not present in localStorage', () => {
    expect(isAuthenticated()).toBe(false);
  });

  test('returns false after the token is removed (logout)', () => {
    localStorage.setItem('token', 'dummy-token');
    localStorage.removeItem('token');
    expect(isAuthenticated()).toBe(false);
  });
});
