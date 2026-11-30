import { test, expect } from '@playwright/test'

// Test E2E 1 – Affichage des produits (Home)
test.describe('Home page', () => {
  test('homepage displays products', async ({ page }) => {
    await page.goto('/')

    // Il y a un bouton « Voir le détail » par produit : on vérifie le premier
    await expect(page.getByRole('button', { name: 'Voir le détail' }).first()).toBeVisible()
  })

  test('displays several product cards with a price', async ({ page }) => {
    await page.goto('/')

    const detailButtons = page.getByRole('button', { name: 'Voir le détail' })
    await expect(detailButtons.first()).toBeVisible()
    expect(await detailButtons.count()).toBeGreaterThan(1)

    // Les prix sont affichés en euros
    await expect(page.getByText(/€/).first()).toBeVisible()
  })

  test('displays the category filters', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText('Tous', { exact: true })).toBeVisible()
  })
})
