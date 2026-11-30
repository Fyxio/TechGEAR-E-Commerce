import { describe, test, expect } from 'vitest';
import { calculateCartTotal, type CartItem } from '../src/utils/cart';

describe('calculateCartTotal', () => {
  test('returns the correct total for several products', () => {
    const items: CartItem[] = [
      { price: 10, quantity: 1 },
      { price: 25, quantity: 1 },
      { price: 5, quantity: 1 },
    ];
    expect(calculateCartTotal(items)).toBe(40);
  });

  test('returns 0 for empty cart', () => {
    const items: CartItem[] = [];
    expect(calculateCartTotal(items)).toBe(0);
  });

  test('multiplies the price by the quantity', () => {
    const items: CartItem[] = [{ price: 15, quantity: 3 }];
    expect(calculateCartTotal(items)).toBe(45);
  });

  test('handles several products with multiple quantities', () => {
    const items: CartItem[] = [
      { price: 1299.99, quantity: 2 },
      { price: 120, quantity: 3 },
    ];
    expect(calculateCartTotal(items)).toBeCloseTo(2959.98);
  });
});
