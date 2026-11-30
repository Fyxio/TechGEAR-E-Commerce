import { test, expect } from '@playwright/test'

test('homepage displays products', async ({ page }) => {

  await page.goto('http://localhost:5173')

  await expect(page.locator("text=Voir le détail")).toBeVisible()

})