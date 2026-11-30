import { test, expect, type Page } from '@playwright/test'

// Test E2E 3 – Ajouter un produit au panier
//
// Ce scénario a besoin d'un utilisateur connecté et modifie un panier.
// Pour ne pas toucher aux vraies données de l'API en ligne, on simule l'API
// avec page.route() : le front fonctionne normalement, mais les réponses
// HTTP viennent de ce fichier.

const user = {
  id: 1,
  firstName: 'Test',
  lastName: 'User',
  emailAddress: 'test@techgear.fr',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

const category = { id: 2, name: 'Keyboard', createdAt: '', updatedAt: '' }

const product = {
  id: 3,
  name: 'Clavier 75%',
  description: 'Clavier 75% léger noir mat',
  price: 120,
  stock: 75,
  CategoryId: 2,
  Category: category,
  Images: [],
  createdAt: '',
  updatedAt: '',
}

async function mockApi(page: Page) {
  // État du panier côté « serveur » simulé
  const cart = { id: 10, UserId: user.id, expirationDate: '', total: 0, Products: [] as typeof product[] }

  await page.route('**/api/**', async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname.replace(/^.*\/api/, '')
    const method = request.method()

    if (method === 'POST' && path === '/users/signin') {
      return route.fulfill({ json: { token: 'fake-jwt-token', user } })
    }
    if (method === 'GET' && path === `/users/${user.id}`) {
      return route.fulfill({ json: user })
    }
    if (method === 'GET' && path === '/products') {
      return route.fulfill({ json: [product] })
    }
    if (method === 'GET' && path === `/products/${product.id}`) {
      return route.fulfill({ json: product })
    }
    if (method === 'GET' && path === '/categories') {
      return route.fulfill({ json: [category] })
    }
    if (method === 'GET' && path === `/carts/user/${user.id}`) {
      return route.fulfill({ json: cart })
    }
    if (method === 'POST' && path === `/carts/${cart.id}/products/${product.id}`) {
      cart.Products.push(product)
      cart.total += product.price
      return route.fulfill({ json: cart })
    }

    return route.fulfill({ status: 404, json: { error: `Route non simulée : ${method} ${path}` } })
  })
}

async function login(page: Page) {
  await page.goto('/login')
  await page.getByPlaceholder('Email').fill(user.emailAddress)
  await page.getByPlaceholder('Mot de passe').fill('password123')
  await page.getByRole('button', { name: /connexion|se connecter/i }).click()
  await expect(page).toHaveURL('http://localhost:5173/')
}

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page)
  })

  test('adds a product to the cart', async ({ page }) => {
    await login(page)

    // Ouvrir le produit depuis la homepage
    await page.getByRole('button', { name: 'Voir le détail' }).first().click()
    await expect(page.getByRole('heading', { name: product.name })).toBeVisible()

    // Cliquer sur « Ajouter au panier » (le site affiche une alerte de confirmation)
    const dialogPromise = page.waitForEvent('dialog')
    await page.getByRole('button', { name: 'Ajouter au panier' }).click()
    const dialog = await dialogPromise
    expect(dialog.message()).toBe('Produit ajouté au panier !')
    await dialog.accept()

    // Aller au panier via l'icône de la navbar
    await page.getByRole('button', { name: /🛒/ }).click()
    await expect(page).toHaveURL(/\/cart$/)

    // Vérifier que le produit est présent
    await expect(page.getByRole('heading', { name: 'Votre panier' })).toBeVisible()
    await expect(page.getByText(product.name)).toBeVisible()
    await expect(page.getByText('120 €').first()).toBeVisible()
  })

  test('the cart is empty before adding a product', async ({ page }) => {
    await login(page)

    await page.getByRole('button', { name: /🛒/ }).click()

    await expect(page.getByText('Votre panier est vide')).toBeVisible()
  })

  test('a visitor who is not logged in is sent to the login page', async ({ page }) => {
    await page.goto(`/products/${product.id}`)

    await page.getByRole('button', { name: 'Ajouter au panier' }).click()

    await expect(page).toHaveURL(/\/login$/)
  })
})
