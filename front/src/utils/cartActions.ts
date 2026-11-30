export interface CartLine {
  id: number
  quantity: number
  [key: string]: unknown
}

export function addProduct(cart: CartLine[], product: { id: number; [key: string]: unknown }): CartLine[] {
  const existing = cart.find(p => p.id === product.id)

  if (existing) {
    // On crée une nouvelle ligne au lieu de modifier l'ancienne (pas d'effet de bord)
    return cart.map(p => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p))
  }

  return [...cart, { ...product, quantity: 1 }]
}
