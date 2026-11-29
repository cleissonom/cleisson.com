import assert from "node:assert/strict"
import { test } from "node:test"

import {
  contributionDataFromFeed,
  formatPullRequestCount,
  formatStars,
  getContributionsCopy
} from "../../data/contributions.ts"
import snapshot from "../../data/contributions.snapshot.json" with { type: "json" }
import { formatContentDate } from "../../lib/display-date.ts"

export function registerContributionContracts({ fetchText, mainHtml }) {
  test("Django ticket sources accompany merged contribution evidence", async () => {
    const { body } = await fetchText("/en-US/contributions.md")
    const { entries } = contributionDataFromFeed("en-US", snapshot)
    for (const entry of entries) {
      const row = body.split("\n").find((line) => line.includes(`](${entry.url})`))
      assert.ok(row, entry.url)
      assert.equal(
        row.includes(getContributionsCopy("en-US").severityLabel),
        entry.tickets.length > 0
      )
      for (const ticket of entry.tickets) {
        assert.ok(row.includes(`[Trac #${ticket.number}](${ticket.url}) (${ticket.severity})`))
      }
    }
  })

  for (const locale of ["en-US", "pt-BR", "es-ES"]) {
    test(`upstream contributions have equivalent, discoverable public sources in ${locale}`, async () => {
      const path = `/${locale}/contributions`
      const canonical = `https://www.cleisson.com${path}`
      const explicit = await fetchText(`${path}.md`)
      assert.equal(explicit.response.status, 200, `${path}.md`)
      const negotiated = await fetchText(path, { headers: { Accept: "text/markdown" } })
      assert.match(negotiated.response.headers.get("content-type") ?? "", /^text\/markdown/)
      assert.equal(negotiated.body, explicit.body)

      const html = await fetchText(path, { headers: { Accept: "text/html" } })
      assert.equal(html.response.status, 200, path)
      assert.ok(html.body.includes(`rel="canonical" href="${canonical}"`))
      assert.ok(html.body.includes(`type="text/markdown" href="${canonical}.md"`))
      const page = mainHtml(html.body)
      const { entries, groups, starsCheckedAt } = contributionDataFromFeed(locale, snapshot)
      const collection = [
        ...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)
      ]
        .map(([, json]) => JSON.parse(json))
        .find((item) => item["@type"] === "CollectionPage")
      assert.equal(collection?.inLanguage, locale)
      assert.equal(collection.url, canonical)
      assert.deepEqual(
        collection.mainEntity.itemListElement.map((item) => item.url),
        entries.map((entry) => entry.url)
      )
      const copy = getContributionsCopy(locale)
      assert.ok(explicit.body.startsWith(`# ${copy.title}\n`))
      assert.ok(explicit.body.includes(copy.lead))
      const inlineText = explicit.body.replace(/\\(.)/g, "$1")
      for (const contribution of entries) {
        assert.ok(page.includes(`href="${contribution.url}"`))
        assert.ok(explicit.body.includes(`](${contribution.url})`))
        assert.ok(inlineText.includes(contribution.project))
        assert.ok(inlineText.includes(contribution.organization))
        const date = formatContentDate(contribution.mergedAt, locale, {
          day: "numeric",
          month: "short",
          year: "numeric"
        })
        assert.ok(explicit.body.includes(`${copy.mergedLabel} ${date}`))
        assert.ok(inlineText.includes(contribution.title.replace(/\s+/g, " ")))
        assert.ok(explicit.body.includes(`#${contribution.number}`))
        for (const ticket of contribution.tickets) {
          assert.ok(page.includes(`href="${ticket.url}"`) && page.includes(ticket.severity))
          assert.ok(
            explicit.body.includes(`[Trac #${ticket.number}](${ticket.url}) (${ticket.severity})`)
          )
        }
      }
      for (const group of groups) {
        const stars = formatStars(group.stars, locale)
        const count = formatPullRequestCount(group.contributions.length, locale)
        assert.ok(page.includes(`href="${group.url}"`) && explicit.body.includes(`](${group.url})`))
        assert.ok(page.includes(stars) && explicit.body.includes(stars), stars)
        assert.ok(page.includes(count) && explicit.body.includes(count), count)
      }
      const checked = `${copy.starsCheckedLabel} ${formatContentDate(starsCheckedAt, locale, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })}`
      assert.ok(page.includes(checked) && explicit.body.includes(checked), checked)
      const sitemap = await fetchText("/sitemap.xml")
      assert.ok(sitemap.body.includes(`<loc>${canonical}</loc>`))
      const instructions = await fetchText("/llms.txt")
      assert.ok(instructions.body.includes(`${canonical}.md`))
      const home = await fetchText(`/${locale}.md`)
      assert.ok(home.body.includes(`](${path})`))
    })
  }
}
