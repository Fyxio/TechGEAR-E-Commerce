import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import { isAuthenticated } from '../src/utils/auth.services';

describe('isAuthenticated', () => {

      // ✅ Avant chaque test → simuler un user connecté
  beforeEach(() => {
    localStorage.setItem('token', 'dummy-token')
  })

  // ✅ Après chaque test → nettoyer pour ne pas polluer les autres tests
  afterEach(() => {
    localStorage.clear()
  })

    test('returns true when token is present in localStorage', () => {
        localStorage.setItem('token', 'dummy-token');
        expect(isAuthenticated()).toBe(true);
    });

    test('returns false when token is not present in localStorage', () => {
        localStorage.removeItem('token');
        expect(isAuthenticated()).toBe(false);
    }); 
});