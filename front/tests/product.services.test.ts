import { describe, test, expect } from 'vitest';
import { fetchProducts  } from '../src/utils/product.services';

describe('fetchProducts', () => {
  test('fetches products successfully', async () => {
    // Mock the fetch function    global.fetch = vi.fn(() =>
    //   Promise.resolve({
    //     json: () => Promise.resolve([{ id: 1, name: 'Product 1' }]),
    //   })
    // );

    const products = await fetchProducts();
    expect(products).toEqual([{ id: 1, name: 'Product 1' }]);
  });
});

