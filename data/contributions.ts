import type { Locale } from "@/lib/i18n"
import {
  parseContributionFeed,
  readContributionFeed,
  type ContributionFeed
} from "./contribution-feed.ts"

type RepositoryDetails = {
  project: string
  organization: string
}

const repositoryNames: Record<string, RepositoryDetails | undefined> = {
  "django/django": { project: "Django", organization: "Django Software Foundation" },
  "aws-powertools/powertools-lambda-python": {
    project: "Powertools for AWS Lambda (Python)",
    organization: "Amazon Web Services"
  },
  "netflix-skunkworks/service-capacity-modeling": {
    project: "Service Capacity Modeling",
    organization: "Netflix Skunkworks"
  },
  "zed-industries/zed": { project: "Zed", organization: "Zed Industries" },
  "pytest-dev/pytest": { project: "pytest", organization: "pytest-dev" },
  "nodejs/node": { project: "Node.js", organization: "OpenJS Foundation" }
}

// Optional editorial translations. Unlisted pull requests keep their upstream title in every locale.
const titles: Record<string, Record<Locale, string> | undefined> = {
  "nodejs/node#67760": {
    "en-US": "Clarify how StringDecoder.end() handles incomplete input",
    "pt-BR": "Esclarecer como StringDecoder.end() trata entradas incompletas",
    "es-ES": "Aclarar cómo StringDecoder.end() maneja las entradas incompletas"
  },
  "pytest-dev/pytest#15418": {
    "en-US": "Exclude patch.multiple keyword arguments from fixture requests",
    "pt-BR": "Excluir argumentos nomeados de patch.multiple das requisições de fixtures",
    "es-ES": "Excluir argumentos con nombre de patch.multiple de las solicitudes de fixtures"
  },
  "zed-industries/zed#67428": {
    "en-US": "Respect indentation settings when organizing imports with vtsls",
    "pt-BR": "Respeitar a indentação configurada ao organizar imports com vtsls",
    "es-ES": "Respetar la sangría configurada al organizar imports con vtsls"
  },
  "aws-powertools/powertools-lambda-python#8876": {
    "en-US": "Keep cookie expiry times correct across time zones",
    "pt-BR": "Corrigir a expiração de cookies entre fusos horários",
    "es-ES": "Corregir la caducidad de las cookies entre husos horarios"
  },
  "netflix-skunkworks/service-capacity-modeling#373": {
    "en-US": "Apply hardware filters to mean and percentile plans",
    "pt-BR": "Respeitar os filtros de hardware nas médias e nos percentis",
    "es-ES": "Aplicar los filtros de hardware a las medias y los percentiles"
  },
  "django/django#22322": {
    "en-US": "Match the right closing tag in Django templates",
    "pt-BR": "Reconhecer a tag de fechamento correta nos templates do Django",
    "es-ES": "Reconocer la etiqueta de cierre correcta en las plantillas de Django"
  }
}

export type Contribution = RepositoryDetails & {
  id: string
  repository: string
  number: number
  mergedAt: string
  status: "merged"
  url: string
  title: string
  tickets: { number: number; severity: string; url: string }[]
}

export type ContributionGroup = RepositoryDetails & {
  repository: string
  url: string
  stars: number
  contributions: Contribution[]
}

const copy = {
  "en-US": {
    title: "Open-source contributions",
    lead: "Fixes I’ve contributed to open-source projects. The pull requests link to the patches and the tests that cover them.",
    mergedLabel: "Merged",
    pullRequestLabel: "Pull request",
    pullRequestCount: { one: "merged pull request", other: "merged pull requests" },
    starsLabel: "GitHub stars",
    severityLabel: "Severity",
    starsCheckedLabel: "Star counts as of"
  },
  "pt-BR": {
    title: "Contribuições de código aberto",
    lead: "Correções que enviei a projetos de código aberto. Os pull requests mostram o que mudou e os testes que cobrem cada correção.",
    mergedLabel: "Integrado em",
    pullRequestLabel: "Pull request",
    pullRequestCount: { one: "pull request integrado", other: "pull requests integrados" },
    starsLabel: "estrelas no GitHub",
    severityLabel: "Gravidade",
    starsCheckedLabel: "Estrelas contadas em"
  },
  "es-ES": {
    title: "Contribuciones al código abierto",
    lead: "Correcciones que he aportado a proyectos de código abierto. Los pull requests muestran los cambios y las pruebas que cubren cada corrección.",
    mergedLabel: "Integrado el",
    pullRequestLabel: "Pull request",
    pullRequestCount: { one: "pull request integrado", other: "pull requests integrados" },
    starsLabel: "estrellas en GitHub",
    severityLabel: "Gravedad",
    starsCheckedLabel: "Estrellas contadas el"
  }
} satisfies Record<
  Locale,
  {
    title: string
    lead: string
    mergedLabel: string
    pullRequestLabel: string
    pullRequestCount: { one: string; other: string }
    starsLabel: string
    severityLabel: string
    starsCheckedLabel: string
  }
>

function newestFirst(a: Contribution, b: Contribution) {
  return Date.parse(b.mergedAt) - Date.parse(a.mergedAt) || a.id.localeCompare(b.id)
}

function localizeRepository(
  locale: Locale,
  repo: ContributionFeed["repositories"][number]
): ContributionGroup {
  const key = repo.name.toLowerCase()
  const [organization, project] = repo.name.split("/")
  const details = repositoryNames[key] ?? { project, organization }
  const contributions: Contribution[] = repo.pullRequests.map((pr) => ({
    ...details,
    id: `${repo.name}#${pr.number}`,
    repository: repo.name,
    number: pr.number,
    title: titles[`${key}#${pr.number}`]?.[locale] ?? pr.title,
    mergedAt: pr.mergedAt,
    status: "merged",
    url: pr.url,
    tickets: pr.tickets.map((ticket) => ({
      ...ticket,
      url: `https://code.djangoproject.com/ticket/${ticket.number}`
    }))
  }))
  return {
    ...details,
    repository: repo.name,
    stars: repo.stars,
    url: `https://github.com/${repo.name}`,
    contributions: contributions.sort(newestFirst)
  }
}

function byStarsThenNewest(a: ContributionGroup, b: ContributionGroup) {
  return (
    b.stars - a.stars ||
    newestFirst(a.contributions[0], b.contributions[0]) ||
    a.repository.localeCompare(b.repository)
  )
}

function localizeFeed(locale: Locale, feed: ContributionFeed) {
  const groups = feed.repositories
    .map((repo) => localizeRepository(locale, repo))
    .sort(byStarsThenNewest)
  return {
    starsCheckedAt: feed.starsCheckedAt,
    groups,
    entries: groups.flatMap((group) => group.contributions).sort(newestFirst)
  }
}

export function contributionDataFromFeed(locale: Locale, raw: unknown) {
  return localizeFeed(locale, parseContributionFeed(raw))
}

export async function getContributionData(locale: Locale) {
  return localizeFeed(locale, await readContributionFeed())
}

export function formatPullRequestCount(count: number, locale: Locale): string {
  const { one, other } = copy[locale].pullRequestCount
  return `${count} ${new Intl.PluralRules(locale).select(count) === "one" ? one : other}`
}

export function formatStars(stars: number, locale: Locale): string {
  const count = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 })
  return `${count.format(stars)} ${copy[locale].starsLabel}`
}

export function getContributionsCopy(locale: Locale) {
  return copy[locale]
}
