import { unstable_cache } from "next/cache.js"
import { z } from "zod"

import snapshot from "./contributions.snapshot.json" with { type: "json" }

const feedUrl = "https://raw.githubusercontent.com/cleissonom/cleissonom/main/contributions.json"
const positiveId = z.int().positive()
const ticket = z.object({ number: positiveId, severity: z.string().trim().min(1) })
const pullRequest = z.object({
  number: positiveId,
  title: z.string().trim().min(1),
  url: z.string(),
  mergedAt: z.iso.datetime(),
  tickets: z.array(ticket)
})

const repository = z
  .object({
    name: z
      .string()
      .regex(/^[a-z\d-]+\/[a-z\d._-]+$/i)
      .refine((name) => !/^\.{1,2}$/.test(name.split("/")[1])),
    stars: z.int().nonnegative(),
    pullRequests: z.array(pullRequest).nonempty()
  })
  .refine(
    (repo) =>
      repo.pullRequests.every(
        (pr) =>
          pr.url === `https://github.com/${repo.name}/pull/${pr.number}` &&
          (pr.tickets.length === 0 || repo.name.toLowerCase() === "django/django")
      ),
    "Invalid upstream pull request or Django ticket source"
  )
  .refine(
    (repo) => new Set(repo.pullRequests.map((pr) => pr.number)).size === repo.pullRequests.length,
    "Duplicate pull request in repository"
  )

const contributionFeed = z
  .object({
    version: z.literal(1),
    starsCheckedAt: z.iso.date(),
    repositories: z.array(repository).nonempty()
  })
  .refine(
    (feed) =>
      new Set(feed.repositories.map((repo) => repo.name.toLowerCase())).size ===
      feed.repositories.length,
    "Duplicate repository in contributions feed"
  )

export type ContributionFeed = z.infer<typeof contributionFeed>

export function parseContributionFeed(raw: unknown): ContributionFeed {
  return contributionFeed.parse(raw)
}

export async function fetchContributionFeed(): Promise<ContributionFeed> {
  const response = await fetch(feedUrl, { cache: "no-store", signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`GitHub contributions feed returned HTTP ${response.status}`)
  return parseContributionFeed(await response.json())
}

const bootstrap = parseContributionFeed(snapshot)
// Cache the validated result so a malformed or unavailable feed cannot replace the last good version.
const readCachedFeed = unstable_cache(fetchContributionFeed, [feedUrl, "v1"], { revalidate: 3600 })

export async function readContributionFeed(): Promise<ContributionFeed> {
  if (process.env.CONTRIBUTIONS_FEED_OFFLINE === "1") return bootstrap
  try {
    return await readCachedFeed()
  } catch (error) {
    console.warn(
      "Using the bundled contributions snapshot:",
      error instanceof Error ? error.message : error
    )
    return bootstrap
  }
}
