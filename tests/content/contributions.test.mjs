import assert from "node:assert/strict"
import { test } from "node:test"

import {
  formatPullRequestCount,
  contributionDataFromFeed,
  getContributionData,
  getContributionsCopy
} from "../../data/contributions.ts"

import snapshot from "../../data/contributions.snapshot.json" with { type: "json" }

const locales = ["en-US", "pt-BR", "es-ES"]
const mergedPullRequests = snapshot.repositories
  .flatMap(({ name, pullRequests }) => pullRequests.map((pr) => [name, pr.number, pr.mergedAt]))
  .sort((a, b) => Date.parse(b[2]) - Date.parse(a[2]) || a[0].localeCompare(b[0]))

test("each locale links its contributions to the upstream merged pull requests", () => {
  for (const locale of locales) {
    const { entries: records } = contributionDataFromFeed(locale, snapshot)
    assert.deepEqual(
      records.map(({ repository, number, mergedAt }) => [repository, number, mergedAt]),
      mergedPullRequests
    )
    for (const record of records) {
      assert.equal(record.url, `https://github.com/${record.repository}/pull/${record.number}`)
      assert.equal(record.status, "merged")
      assert.ok(record.project && record.organization && record.title)
    }
  }
})

test("page and contribution copy are translated without changing the evidence IDs", () => {
  const translations = locales.map((locale) => contributionDataFromFeed(locale, snapshot).entries)
  assert.equal(new Set(locales.map((locale) => getContributionsCopy(locale).title)).size, 3)
  assert.equal(new Set(translations[0].map(({ id }) => id)).size, translations[0].length)
  for (const [position, original] of translations[0].entries()) {
    const rows = translations.map((items) => items[position])
    assert.ok(rows.every(({ id }) => id === original.id))
    if (
      original.id === "django/django#22322" ||
      original.id === "zed-industries/zed#67428" ||
      original.id === "pytest-dev/pytest#15418" ||
      original.id === "nodejs/node#67760"
    ) {
      assert.equal(new Set(rows.map(({ title }) => title)).size, 3)
    }
  }
  const node = translations[0].find(({ id }) => id === "nodejs/node#67760")
  assert.ok(node, "Expected bundled snapshot to include nodejs/node#67760")
  assert.equal(node.project, "Node.js")
  assert.equal(node.organization, "OpenJS Foundation")
  const zed = translations[0].find(({ id }) => id === "zed-industries/zed#67428")
  assert.ok(zed, "Expected bundled snapshot to include zed-industries/zed#67428")
  assert.equal(zed.project, "Zed")
  assert.equal(zed.organization, "Zed Industries")
  const pytest = translations[0].find(({ id }) => id === "pytest-dev/pytest#15418")
  assert.ok(pytest, "Expected bundled snapshot to include pytest-dev/pytest#15418")
  assert.equal(pytest.project, "pytest")
  assert.equal(pytest.organization, "pytest-dev")
})

test("contributions to one repository share a group sorted by stars descending", () => {
  const newestFirst = (items) =>
    items.every((item, index) => index === 0 || items[index - 1].mergedAt >= item.mergedAt)
  const starsDescending = (items) =>
    items.every((item, index) => index === 0 || items[index - 1].stars >= item.stars)
  for (const locale of locales) {
    const { groups, entries } = contributionDataFromFeed(locale, snapshot)
    assert.equal(new Set(groups.map(({ repository }) => repository)).size, groups.length)
    assert.ok(starsDescending(groups))
    assert.deepEqual(
      groups.flatMap(({ contributions }) => contributions.map(({ id }) => id)).sort(),
      entries.map(({ id }) => id).sort()
    )
    for (const group of groups) {
      assert.equal(group.url, `https://github.com/${group.repository}`)
      assert.ok(Number.isInteger(group.stars) && group.stars >= 0)
      assert.ok(newestFirst(group.contributions))
      assert.ok(group.contributions.every(({ repository }) => repository === group.repository))
    }
  }
})

test("pull request counts use each locale's singular and plural", () => {
  assert.equal(formatPullRequestCount(1, "en-US"), "1 merged pull request")
  assert.equal(formatPullRequestCount(3, "en-US"), "3 merged pull requests")
  assert.equal(formatPullRequestCount(1, "pt-BR"), "1 pull request integrado")
  assert.equal(formatPullRequestCount(3, "es-ES"), "3 pull requests integrados")
})

test("the feed adds new repositories automatically and keeps every Django ticket severity", () => {
  const fixture = {
    version: 1,
    starsCheckedAt: "2026-11-28",
    repositories: [
      {
        name: "example/first-contribution",
        stars: 15,
        pullRequests: [
          {
            number: 10,
            title: "A newly merged fix",
            url: "https://github.com/example/first-contribution/pull/10",
            mergedAt: "2026-11-29T11:00:00Z",
            tickets: []
          }
        ]
      },
      {
        name: "django/django",
        stars: 100,
        pullRequests: [
          {
            number: 42,
            title: "Fix related cases",
            url: "https://github.com/django/django/pull/42",
            mergedAt: "2026-11-28T12:00:00Z",
            tickets: [
              { number: 70, severity: "Release blocker" },
              { number: 71, severity: "Low" }
            ]
          }
        ]
      }
    ]
  }
  const { entries, groups, starsCheckedAt } = contributionDataFromFeed("pt-BR", fixture)
  assert.equal(starsCheckedAt, fixture.starsCheckedAt)
  assert.deepEqual(
    groups.map((group) => group.repository),
    ["django/django", "example/first-contribution"]
  )
  assert.deepEqual(entries[1].tickets, [
    { number: 70, severity: "Release blocker", url: "https://code.djangoproject.com/ticket/70" },
    { number: 71, severity: "Low", url: "https://code.djangoproject.com/ticket/71" }
  ])
  assert.equal(entries[0].title, "A newly merged fix")
  assert.equal(entries[0].organization, "example")
  assert.equal(entries[0].project, "first-contribution")
  assert.deepEqual(entries[0].tickets, [])
  assert.equal(groups[1].stars, 15)
  const django = fixture.repositories[1].pullRequests[0]
  django.tickets = []
  assert.deepEqual(contributionDataFromFeed("en-US", fixture).entries[1].tickets, [])
  django.url = "https://example.com/wrong"
  assert.throws(() => contributionDataFromFeed("en-US", fixture), /Invalid upstream pull request/)
})

test("offline rendering uses the verified snapshot without making a network request", async (t) => {
  const request = t.mock.method(globalThis, "fetch", () => {
    throw new Error("Unexpected network request")
  })
  const before = process.env.CONTRIBUTIONS_FEED_OFFLINE
  process.env.CONTRIBUTIONS_FEED_OFFLINE = "1"
  t.after(() => {
    if (before === undefined) delete process.env.CONTRIBUTIONS_FEED_OFFLINE
    else process.env.CONTRIBUTIONS_FEED_OFFLINE = before
  })
  assert.deepEqual(await getContributionData("es-ES"), contributionDataFromFeed("es-ES", snapshot))
  assert.equal(request.mock.callCount(), 0)
})

test("the feed fetch accepts only successful, valid GitHub snapshots", async (t) => {
  const { fetchContributionFeed } = await import("../../data/contribution-feed.ts")
  let nextResponse = Response.json(snapshot)
  const request = t.mock.method(globalThis, "fetch", () => Promise.resolve(nextResponse))
  assert.deepEqual(await fetchContributionFeed(), snapshot)
  assert.equal(
    request.mock.calls[0].arguments[0],
    "https://raw.githubusercontent.com/cleissonom/cleissonom/main/contributions.json"
  )
  nextResponse = new Response("Unavailable", { status: 503 })
  await assert.rejects(fetchContributionFeed(), /HTTP 503/)
  nextResponse = Response.json({ ...snapshot, repositories: [] })
  await assert.rejects(fetchContributionFeed())
})
