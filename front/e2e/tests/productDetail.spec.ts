import { test, expect } from '@playwright/test'

// Test E2E 2 – Navigation vers le détail d'un produit
test.describe('Product detail', () => {
  test('clicking "Voir le détail" opens the product page', async ({ page }) => {
    // 1. Ouvrir la homepage
    await page.goto('/')

    // On récupère le nom du premier produit pour le retrouver sur la page détail
    const firstCard = page.getByRole('button', { name: 'Voir le détail' }).first()
    await expect(firstCard).toBeVisible()
    const productName = await page.getByRole('heading', { level: 2 }).first().textContent()

    // 2. Cliquer sur « Voir le détail »
    await firstCard.click()

    // 3. Vérifier que la page produit apparaît
    await expect(page).toHaveURL(/\/products\/\d+$/)
    await expect(page.getByRole('heading', { name: productName!.trim() })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Ajouter au panier' })).toBeVisible()
  })

  test('the "Retour" button goes back to the homepage', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Voir le détail' }).first().click()
    await expect(page).toHaveURL(/\/products\/\d+$/)

    await page.getByRole('button', { name: /Retour/ }).click()

    await expect(page).toHaveURL('http://localhost:5173/')
  })

  test('shows a message for a product that does not exist', async ({ page }) => {
    await page.goto('/products/999999')

    await expect(page.getByText('Produit introuvable')).toBeVisible()
  })
})
