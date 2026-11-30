export function addProduct(cart: any[], product: { id: any }) {
  const existing = cart.find(p => p.id === product.id)

  if (existing) {
    existing.quantity++
    return [...cart]
  }

  return [...cart, { ...product, quantity: 1 }]
}