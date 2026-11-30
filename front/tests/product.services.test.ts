import { describe, test, expect, vi, afterEach } from 'vitest';
import { fetchProducts } from '../src/utils/product.services';

describe('fetchProducts', () => {
  afterEach(() => {
    // Remet le vrai fetch après chaque test
    vi.unstubAllGlobals();
  });

  test('returns the products sent by the API', async () => {
    // Mock du fetch : on simule la réponse de l'API sans faire de vraie requête
    const mockFetch = vi.fn().mockResolvedValue({
      json: () => Promise.resolve([{ id: 1, name: 'Product 1' }]),
    });
    vi.stubGlobal('fetch', mockFetch);

    const products = await fetchProducts();

    expect(products).toEqual([{ id: 1, name: 'Product 1' }]);
  });

  test('calls the /api/products endpoint once', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      json: () => Promise.resolve([]),
    });
    vi.stubGlobal('fetch', mockFetch);

    await fetchProducts();

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith('/api/products');
  });

  test('returns an empty array when there are no products', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: () => Promise.resolve([]),
    }));

    expect(await fetchProducts()).toEqual([]);
  });
});
