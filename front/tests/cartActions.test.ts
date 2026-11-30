import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import { addProduct } from '../src/utils/cartActions';

describe('addProduct', () => {
  test('adds a new product to the cart', () => {
    const cart: any[] = [];
    const product = { id: 1, name: 'Product 1' };
    const updatedCart = addProduct(cart, product);
    expect(updatedCart).toEqual([{ id: 1, name: 'Product 1', quantity: 1 }]);
  });

  test('increments quantity if product already exists in the cart', () => {
    const cart = [{ id: 1, name: 'Product 1', quantity: 1 }];
    const product = { id: 1, name: 'Product 1' };
    const updatedCart = addProduct(cart, product);
    expect(updatedCart).toEqual([{ id: 1, name: 'Product 1', quantity: 2 }]);
  });   
});