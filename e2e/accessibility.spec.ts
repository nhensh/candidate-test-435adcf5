import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility - WCAG 2.2 AA Compliance', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('Full page should pass WCAG 2.2 AA accessibility checks', async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze()

    const violations = accessibilityScanResults.violations
    
    if (violations.length > 0) {
      console.log('Accessibility Violations Found:')
      violations.forEach((violation, index) => {
        console.log(`\n${index + 1}. ${violation.id}: ${violation.description}`)
        console.log(`   Impact: ${violation.impact}`)
        console.log(`   Help: ${violation.help}`)
        console.log(`   Help URL: ${violation.helpUrl}`)
        console.log(`   Affected nodes:`)
        violation.nodes.forEach((node) => {
          console.log(`     - ${node.html}`)
          console.log(`       Fix: ${node.failureSummary}`)
        })
      })
    }

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('Navigation sidebar should pass accessibility checks', async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .include('#navigation-root')
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('Dashboard should pass accessibility checks', async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .include('#dashboard-root')
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('WorkStatusCard should pass accessibility checks', async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .include('[data-testid="work-status-card"]')
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('UserAvatar dropdown should pass accessibility checks when open', async ({ page }) => {
    await page.locator('[data-testid="avatar-trigger"]').click()
    await page.waitForSelector('[data-testid="avatar-dropdown"]')

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .include('[data-testid="user-avatar"]')
      .analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })
})
