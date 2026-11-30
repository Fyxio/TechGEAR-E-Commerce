import { describe, test, expect } from 'vitest';
import { addProduct } from '../src/utils/cartActions';

describe('addProduct', () => {
  test('adds a new product to an empty cart', () => {
    const product = { id: 1, name: 'Product 1' };
    expect(addProduct([], product)).toEqual([{ id: 1, name: 'Product 1', quantity: 1 }]);
  });

  test('increments quantity if product already exists in the cart', () => {
    const cart = [{ id: 1, name: 'Product 1', quantity: 1 }];
    const product = { id: 1, name: 'Product 1' };
    expect(addProduct(cart, product)).toEqual([{ id: 1, name: 'Product 1', quantity: 2 }]);
  });

  test('adds a different product without changing the others', () => {
    const cart = [{ id: 1, name: 'Product 1', quantity: 2 }];
    const product = { id: 2, name: 'Product 2' };
    expect(addProduct(cart, product)).toEqual([
      { id: 1, name: 'Product 1', quantity: 2 },
      { id: 2, name: 'Product 2', quantity: 1 },
    ]);
  });

  test('does not modify the original cart', () => {
    const cart = [{ id: 1, name: 'Product 1', quantity: 1 }];
    addProduct(cart, { id: 1 });
    expect(cart).toEqual([{ id: 1, name: 'Product 1', quantity: 1 }]);
  });
});
