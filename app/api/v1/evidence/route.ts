import { findProfessionalEvidence } from "@/lib/professional-evidence"
import {
  apiNoStoreJson,
  apiOptions,
  apiProblem,
  methodNotAllowed,
  parseLimit,
  parseLocale,
  parseTopics,
  safeApiResponse
} from "@/lib/public-api"
import { createRequestRateLimiter } from "@/lib/request-rate-limit"

const rateLimit = createRequestRateLimiter(60, 60_000)

export function GET(request: Request): Promise<Response> {
  return safeApiResponse(request, async () => {
    const retryAfter = rateLimit(request)
    if (retryAfter !== null)
      return apiProblem(
        request,
        {
          status: 429,
          code: "rate_limit_exceeded",
          detail: "Too many evidence search requests were sent from this caller.",
          resolution: `Retry after ${retryAfter} seconds.`
        },
        { "Retry-After": `${retryAfter}` }
      )
    const topics = parseTopics(request)
    if (!topics.ok) return topics.response
    const locale = parseLocale(request)
    if (!locale.ok) return locale.response
    const limit = parseLimit(request)
    if (!limit.ok) return limit.response
    return apiNoStoreJson(await findProfessionalEvidence(topics.value, locale.value, limit.value))
  })
}

export { methodNotAllowed as DELETE, methodNotAllowed as PATCH, methodNotAllowed as POST }
export { methodNotAllowed as PUT }
export { apiOptions as OPTIONS }
