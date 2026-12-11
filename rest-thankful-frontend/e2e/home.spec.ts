import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('loads with the right title and main heading', async ({ page }) => {
    await expect(page).toHaveTitle('Rest & Be Thankful Cafe | Llandudno')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Rest & Be Thankful Cafe' }),
    ).toBeVisible()
  })

  test('shows the hero photo fully loaded', async ({ page }) => {
    // The cafe photo, or the placeholder shown when the photo file is missing
    const photo = page.getByRole('img', { name: /inside the cafe|placeholder/i })
    await expect(photo).toBeVisible()
    const loaded = await photo.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
    )
    expect(loaded).toBe(true)
  })

  test('shows the cafe facts', async ({ page }) => {
    // Look inside <main> only: the footer repeats the address
    const main = page.getByRole('main')
    await expect(main.getByText('Every day, 10am to 5pm')).toBeVisible()
    await expect(main.getByText('LL30 2XD', { exact: true })).toBeVisible()
    await expect(main.getByRole('link', { name: '01492 870 004' })).toBeVisible()
  })

  test('skip link is reachable first and moves focus to the main content', async ({
    page,
  }) => {
    await page.keyboard.press('Tab')
    const skipLink = page.getByRole('link', { name: 'Skip to main content' })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeVisible()

    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
  })

  test('"Find us" scrolls to the visit section', async ({ page }) => {
    await page.getByRole('link', { name: 'Find us' }).click()
    await expect(page).toHaveURL(/#visit$/)
    await expect(page.getByRole('heading', { name: 'Visit us' })).toBeInViewport()
  })

  test('hero text stays inside the page at phone, tablet and laptop widths', async ({
    page,
  }) => {
    for (const width of [375, 768, 900, 1024, 1280, 1600]) {
      await page.setViewportSize({ width, height: 900 })
      const photo = await page.locator('main img').first().boundingBox()
      const heading = await page.getByRole('heading', { level: 1 }).boundingBox()
      expect(photo, `photo at ${width}px`).not.toBeNull()
      expect(heading, `heading at ${width}px`).not.toBeNull()

      // The heading must never poke out above the photo or off the sides of the screen
      expect(heading!.y, `heading top at ${width}px`).toBeGreaterThanOrEqual(photo!.y)
      expect(heading!.x, `heading left at ${width}px`).toBeGreaterThanOrEqual(0)
      expect(heading!.x + heading!.width, `heading right at ${width}px`).toBeLessThanOrEqual(
        width,
      )
    }
  })

  test('does not scroll sideways', async ({ page }) => {
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(overflows).toBe(false)
  })

  test('has no accessibility problems found by axe (WCAG 2.2 AA)', async ({ page }) => {
    // Wait for the gentle fade-in to finish, or axe measures half-faded colours
    await page.waitForFunction(() =>
      document.getAnimations().every((animation) => animation.playState === 'finished'),
    )
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('everything is visible when the visitor prefers reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.reload()

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Find us' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Visit us' })).toBeAttached()
  })
})
