import { expect, test } from '@playwright/test'

test('shows the recruiter-first portfolio journey', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Dharshan R', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects')
  await expect(page.getByRole('heading', { name: 'Projects built around real problems' })).toBeVisible()
  await expect(page.getByRole('link', { name: /open intelligent medical diagnosis assistant/i })).toHaveAttribute(
    'href',
    'https://github.com/dhxrshan-r/Intelligent-Medical-Diagnosis-Assistant',
  )
})

test('keeps unconfirmed contact details out of the page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText(/email and phone will appear here once confirmed/i)).toBeVisible()
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0)
})
