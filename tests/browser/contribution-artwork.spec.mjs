import { expect, test } from "@playwright/test"

const brandedRepositories = new Set([
  "django/django",
  "aws-powertools/powertools-lambda-python",
  "Netflix-Skunkworks/service-capacity-modeling",
  "zed-industries/zed",
  "pytest-dev/pytest",
  "nodejs/node"
])

test("links both ticket severities for the Django raw-block fix", async ({ page }) => {
  await page.goto("/en-US/contributions")
  const prLink = page.locator('a[href="https://github.com/django/django/pull/22322"]')
  const group = page.locator("main details").filter({ has: prLink })
  if (!(await group.evaluate((details) => details.open))) await group.locator("summary").click()
  const pr = group.locator("ol > li").filter({ has: prLink })
  await expect(pr.getByText(/Severity/)).toBeVisible()
  for (const number of [37530, 37518]) {
    const ticket = pr.getByRole("link", { name: new RegExp(`#${number}\\b`) })
    await expect(ticket).toHaveAttribute("href", `https://code.djangoproject.com/ticket/${number}`)
    await expect(ticket).toContainText(/\p{L}/u)
  }
})

for (const theme of ["light", "dark"]) {
  test(`each repository shows its pull requests and any available artwork in ${theme} mode`, async ({
    page
  }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.goto("/en-US/contributions")
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme)

    const repositories = page.locator("main details")
    expect(await repositories.count()).toBeGreaterThan(0)
    for (const item of await repositories.all()) {
      const summary = item.locator("summary")
      if (!(await item.evaluate((details) => details.open))) await summary.click()
      const repository = await item.locator('a[href^="https://github.com/"]').first().innerText()
      const mark = item.locator("summary img:visible")
      if (brandedRepositories.has(repository)) {
        await expect(mark).toHaveCount(1)
        await expect(mark).toHaveAttribute("alt", "")
        const origin = await mark.evaluate(async (image) => {
          await image.decode()
          return new URL(image.currentSrc).origin
        })
        expect(origin).toBe(new URL(page.url()).origin)
      }

      const pullRequests = item.getByRole("link", { name: /Pull request #\d+/ })
      const count = await pullRequests.count()
      expect(count).toBeGreaterThan(0)
      await expect(
        summary.getByText(`${count} merged pull request${count === 1 ? "" : "s"}`)
      ).toBeVisible()
    }
  })
}
