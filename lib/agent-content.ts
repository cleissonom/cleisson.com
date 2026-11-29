import "server-only"

import {
  formatPullRequestCount,
  formatStars,
  getContributionData,
  getContributionsCopy,
  type Contribution
} from "@/data/contributions"
import { getDictionary } from "@/data/i18n"
import { labsInfrastructureUrl, labsOrganizationUrl, labsProjectCopy } from "@/data/labs-projects"
import { get4096Dictionary } from "@/data/merge-4096"
import { getSudokuDictionary } from "@/data/sudoku"
import type { ContentSection, ExperienceCompany } from "@/data/i18n/types"
import {
  getAllPosts,
  getAllProjects,
  getPostBySlug,
  getProjectBySlug,
  type ProjectEntry
} from "@/lib/content"
import { formatContentDate } from "@/lib/display-date"
import { getAllGames, getGameBySlug } from "@/lib/games"
import {
  MCP_DISCOVERY_EXAMPLE,
  PROBLEM_EXAMPLE,
  PUBLIC_API_ENDPOINTS,
  REST_EXAMPLES
} from "@/lib/api-docs"
import { DEFAULT_LOCALE, isLocale, resumePdfPath, type Locale } from "@/lib/i18n"
import { markdownText } from "@/lib/markdown-text"
import { isProjectDetailAvailable } from "@/lib/project-state"
import {
  MCP_ENDPOINT_URL,
  MCP_SERVER_NAME,
  SITE_LINKS,
  SITE_NAME,
  siteEmailAddress
} from "@/lib/site"

export type AgentContent = {
  body: string
  status: 200 | 404
}

function document(...sections: Array<string | null | undefined>): string {
  return `${sections.filter(Boolean).join("\n\n")}\n`
}

function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n")
}

function sectionMarkdown(section: ContentSection): string {
  return document(`## ${section.heading}`, ...section.paragraphs).trim()
}

function homeMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const projects = getAllProjects(locale).slice(0, 2)
  const posts = getAllPosts(locale).slice(0, 2)

  return document(
    `# ${SITE_NAME}`,
    `> ${dictionary.site.headline}`,
    `## ${dictionary.ui.sections.about}`,
    ...dictionary.content.about,
    `## ${dictionary.ui.sections.focusAreas}\n\n${bulletList(dictionary.content.focusAreas)}`,
    projectIndex(locale, projects),
    `[${dictionary.pages.home.contributionsLink}](/${locale}/contributions)`,
    postIndex(locale, posts),
    `[${dictionary.ui.cta.contact}](/${locale}/contact)`,
    `[${dictionary.pages.mcp.documentationLabel}](/${locale}/mcp)`
  )
}

function aboutMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const page = dictionary.pages.about

  return document(
    `# ${page.metadataTitle}`,
    `> ${page.lead}`,
    `## ${page.profileHeading}`,
    ...dictionary.content.about,
    `## ${page.focusHeading}\n\n${bulletList(dictionary.content.focusAreas)}`,
    `## ${page.linksHeading}\n\n${bulletList([
      `[${dictionary.ui.nav.experience}](/${locale}/experience)`,
      `[${dictionary.ui.nav.projects}](/${locale}/projects)`,
      `[${dictionary.ui.nav.resume}](/${locale}/resume)`,
      `[LinkedIn](${SITE_LINKS.linkedin})`,
      `[GitHub](${SITE_LINKS.github})`
    ])}`
  )
}

function trustPageMarkdown(locale: Locale, page: "contact" | "privacy"): string {
  const dictionary = getDictionary(locale)
  const content = dictionary.pages[page]
  const contact = page === "contact" ? `[Email](mailto:${siteEmailAddress(locale)})` : null

  return document(
    `# ${content.metadataTitle}`,
    `> ${content.lead}`,
    ...content.sections.map(sectionMarkdown),
    contact
  )
}

function companyMarkdown(company: ExperienceCompany): string {
  const roles = company.roles.map((role) =>
    document(`### ${role.title}`, role.period, bulletList(role.bullets)).trim()
  )

  return document(
    `## ${company.company}`,
    `${company.employment} | ${company.location}`,
    ...roles
  ).trim()
}

function experienceMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const page = dictionary.pages.experience

  return document(
    `# ${page.metadataTitle}`,
    `> ${page.lead}`,
    ...dictionary.content.experienceTimeline.map(companyMarkdown),
    `## ${page.recommendationsHeading}`,
    page.recommendationsLead,
    ...dictionary.content.recommendations.map((item) =>
      document(`### ${item.name}`, item.context, ...item.quote.map((quote) => `> ${quote}`)).trim()
    )
  )
}

function projectIndex(locale: Locale, projects = getAllProjects(locale)): string {
  const dictionary = getDictionary(locale)
  const entries = projects.map((project) => {
    const title = isProjectDetailAvailable(project)
      ? `[${project.title}](/${locale}/projects/${project.slug})`
      : project.title
    return document(
      `### ${title}`,
      project.summary,
      `**${dictionary.ui.labels.role}:** ${project.role}`,
      `**${dictionary.ui.labels.stack}:** ${project.stack.join(", ")}`,
      `**${dictionary.ui.labels.topics}:** ${project.tags.join(", ")}`
    ).trim()
  })

  return document(`## ${dictionary.ui.sections.projects}`, ...entries).trim()
}

function projectsMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const labs = labsProjectCopy[locale]
  return document(
    `# ${dictionary.pages.projects.metadataTitle}`,
    `> ${dictionary.pages.projects.lead}`,
    `[Cleisson Labs](${labsOrganizationUrl}) ${labs.context} [${labs.infrastructureLabel}](${labsInfrastructureUrl}).`,
    projectIndex(locale)
  )
}

const contributionDateOptions = { day: "numeric", month: "short", year: "numeric" } as const

function contributionLine(entry: Contribution, locale: Locale): string {
  const copy = getContributionsCopy(locale)
  const mergedDate = formatContentDate(entry.mergedAt, locale, contributionDateOptions)
  const pr = `[${copy.pullRequestLabel} #${entry.number}](${entry.url})`
  const line = `${markdownText(entry.title)} — ${copy.mergedLabel} ${mergedDate} · ${pr}`
  const tickets = entry.tickets.map(
    (ticket) => `[Trac #${ticket.number}](${ticket.url}) (${markdownText(ticket.severity)})`
  )
  return tickets.length ? `${line} · ${copy.severityLabel}: ${tickets.join(", ")}` : line
}

async function contributionsMarkdown(locale: Locale): Promise<string> {
  const copy = getContributionsCopy(locale)
  const { groups, starsCheckedAt } = await getContributionData(locale)
  const sections = groups.map((group) =>
    document(
      `## ${markdownText(group.project)}`,
      [
        markdownText(group.organization),
        `[${markdownText(group.repository)}](${group.url})`,
        formatStars(group.stars, locale),
        formatPullRequestCount(group.contributions.length, locale)
      ].join(" · "),
      bulletList(group.contributions.map((entry) => contributionLine(entry, locale)))
    ).trim()
  )
  const starsChecked = formatContentDate(starsCheckedAt, locale, contributionDateOptions)
  return document(
    `# ${copy.title}`,
    `> ${copy.lead}`,
    ...sections,
    `${copy.starsCheckedLabel} ${starsChecked}.`
  )
}

function gameIndex(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const entries = getAllGames(locale).map((game) =>
    document(
      `### [${game.title}](/${locale}/games/${game.slug})`,
      game.summary,
      `**${dictionary.ui.labels.stack}:** ${game.stack.join(", ")}`
    ).trim()
  )

  return document(`## ${dictionary.ui.nav.games}`, ...entries).trim()
}

function gamesMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  return document(
    `# ${dictionary.pages.games.metadataTitle}`,
    `> ${dictionary.pages.games.lead}`,
    `**${dictionary.pages.games.wasmNote}**`,
    gameIndex(locale)
  )
}

function gameMarkdown(locale: Locale, slug: string): string | null {
  const dictionary = getDictionary(locale)
  const games = dictionary.pages.games
  const game = getGameBySlug(locale, slug)
  if (!game) return null
  const sudoku = slug === "sudoku" ? getSudokuDictionary(locale) : null
  const custom = slug === "4096" ? get4096Dictionary(locale) : sudoku
  const instructions = custom ?? games

  return document(
    `# ${game.title}`,
    `> ${game.summary}`,
    game.description,
    `**${dictionary.ui.labels.stack}:** ${game.stack.join(", ")}`,
    `**${custom?.loadingNote ?? games.wasmNote}**`,
    `## ${instructions.rulesTitle}\n\n${instructions.rules.map((rule, index) => `${index + 1}. ${rule}`).join("\n")}`,
    sudoku?.difficultyNote,
    instructions.inputHint,
    custom?.storageNote ?? games.bestScoreNote,
    instructions.accessibilityNote,
    custom
      ? null
      : `## ${games.panelLabels.controls}\n\n${bulletList(
          games.controls.map((entry) => `\`${entry.key}\` — ${entry.action}`)
        )}`,
    `## ${games.playLabel}\n\n[${games.playLabel} ${game.title}](/${locale}/games/${game.slug})`,
    `[${dictionary.ui.labels.backToGames}](/${locale}/games)`
  )
}

function projectLinks(project: ProjectEntry): string | null {
  const links = Object.entries(project.links).flatMap(([label, url]) =>
    url ? [`[${label}](${url})`] : []
  )
  return links.length > 0 ? `## Links\n\n${bulletList(links)}` : null
}

function projectMarkdown(locale: Locale, slug: string): string | null {
  const dictionary = getDictionary(locale)
  const project = getProjectBySlug(locale, slug)
  if (!project || !isProjectDetailAvailable(project)) return null

  return document(
    `# ${project.title}`,
    `> ${project.summary}`,
    `**${dictionary.ui.labels.role}:** ${project.role}`,
    `**${dictionary.ui.labels.stack}:** ${project.stack.join(", ")}`,
    `**${dictionary.ui.labels.topics}:** ${project.tags.join(", ")}`,
    `## ${dictionary.ui.labels.highlights}\n\n${bulletList(project.highlights)}`,
    project.body,
    projectLinks(project)
  )
}

function postIndex(locale: Locale, posts = getAllPosts(locale)): string {
  const dictionary = getDictionary(locale)
  const entries = posts.map((post) =>
    document(`### [${post.title}](/${locale}/blog/${post.slug})`, post.summary).trim()
  )
  return document(`## ${dictionary.ui.sections.blog}`, ...entries).trim()
}

function blogMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  return document(
    `# ${dictionary.pages.blog.metadataTitle}`,
    `> ${dictionary.pages.blog.lead}`,
    postIndex(locale)
  )
}

function postMarkdown(locale: Locale, slug: string): string | null {
  const dictionary = getDictionary(locale)
  const post = getPostBySlug(locale, slug)
  if (!post) return null

  return document(
    `# ${post.title}`,
    `> ${post.summary}`,
    `**${dictionary.ui.labels.published}:** ${post.date}`,
    post.updatedAt ? `**${dictionary.ui.labels.updated}:** ${post.updatedAt}` : null,
    `**${dictionary.ui.labels.topics}:** ${post.tags.join(", ")}`,
    post.body,
    post.pdfUrl ? `[${dictionary.pages.blog.downloadPdfLabel}](${post.pdfUrl})` : null
  )
}

function resumeMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  return document(
    `# ${dictionary.pages.resume.metadataTitle} — ${SITE_NAME}`,
    `> ${dictionary.pages.resume.summary}`,
    ...dictionary.content.about,
    `## ${dictionary.ui.sections.focusAreas}\n\n${bulletList(dictionary.content.focusAreas)}`,
    `[${dictionary.ui.cta.downloadResume}](${resumePdfPath(locale)})`,
    `[${dictionary.ui.cta.contact}](/${locale}/contact)`
  )
}

function mcpMarkdown(locale: Locale): string {
  const dictionary = getDictionary(locale)
  const page = dictionary.pages.mcp
  const configuration = JSON.stringify(
    { mcpServers: { [MCP_SERVER_NAME]: { url: MCP_ENDPOINT_URL } } },
    null,
    2
  )

  return document(
    `# ${page.metadataTitle}`,
    `> ${page.lead}`,
    `## ${page.apiHeading}`,
    page.apiDescription,
    page.authenticationDescription,
    `[${page.openApiLabel}](/openapi.json)`,
    `### ${page.endpointsHeading}\n\n${bulletList(
      PUBLIC_API_ENDPOINTS.map((endpoint) => `\`${endpoint}\``)
    )}`,
    `### ${page.apiExamplesHeading}`,
    ...REST_EXAMPLES.map((example) => `\`\`\`bash\n${example}\n\`\`\``),
    `### ${page.errorsHeading}`,
    page.errorsDescription,
    `\`\`\`json\n${PROBLEM_EXAMPLE}\n\`\`\``,
    `## ${page.endpointHeading}`,
    page.endpointDescription,
    `**Endpoint:** \`${MCP_ENDPOINT_URL}\``,
    `### ${page.configurationLabel}\n\n\`\`\`json\n${configuration}\n\`\`\``,
    `### ${page.discoveryLabel}\n\n\`\`\`bash\n${MCP_DISCOVERY_EXAMPLE}\n\`\`\``,
    `## ${page.toolsHeading}`,
    ...page.tools.map((tool) => `### \`${tool.name}\`\n\n${tool.description}`),
    page.capabilitiesNote,
    `## ${page.examplesHeading}\n\n${bulletList(page.examples)}`,
    `## ${page.boundariesHeading}\n\n${bulletList(page.boundaries)}`,
    `[${page.contactLabel}](/${locale}/contact)`,
    `[${dictionary.pages.privacy.metadataTitle}](/${locale}/privacy)`
  )
}

function notFoundMarkdown(locale: Locale): AgentContent {
  const dictionary = getDictionary(locale)
  return {
    status: 404,
    body: document(
      `# ${dictionary.ui.labels.notFoundTitle}`,
      dictionary.ui.labels.notFoundDescription,
      bulletList([
        `[${dictionary.ui.labels.goHome}](/${locale})`,
        "[Sitemap](/sitemap.xml)",
        "[Agent instructions](/llms.txt)",
        `[${dictionary.ui.nav.projects}](/${locale}/projects)`,
        `[${dictionary.ui.nav.blog}](/${locale}/blog)`
      ])
    )
  }
}

async function pageMarkdown(locale: Locale, page?: string): Promise<string | null> {
  if (!page) return homeMarkdown(locale)
  if (page === "about") return aboutMarkdown(locale)
  if (page === "contact" || page === "privacy") return trustPageMarkdown(locale, page)
  if (page === "experience") return experienceMarkdown(locale)
  if (page === "projects") return projectsMarkdown(locale)
  if (page === "contributions") return contributionsMarkdown(locale)
  if (page === "blog") return blogMarkdown(locale)
  if (page === "games") return gamesMarkdown(locale)
  if (page === "resume") return resumeMarkdown(locale)
  if (page === "mcp") return mcpMarkdown(locale)
  return null
}

export async function getAgentContent(segments: string[]): Promise<AgentContent> {
  const [localeValue, page, slug, ...rest] = segments
  const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE
  if (!isLocale(localeValue) || rest.length > 0) return notFoundMarkdown(locale)

  const body = slug
    ? page === "projects"
      ? projectMarkdown(locale, slug)
      : page === "blog"
        ? postMarkdown(locale, slug)
        : page === "games"
          ? gameMarkdown(locale, slug)
          : null
    : await pageMarkdown(locale, page)

  return body ? { body, status: 200 } : notFoundMarkdown(locale)
}
