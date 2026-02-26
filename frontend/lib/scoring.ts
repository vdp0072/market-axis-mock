type Page = {
  keywordVisibility: number
  backlinkAuthority: number
  technicalHealth: number
  ctrOptimization: number
  structuredData: number

  fanOutCoverage?: number
  chunkSimilarity?: number
  extractability?: number
  retrievalHealth?: number
  metadataTrigger?: number
  narrativeControl?: number
  citationProbability?: number
  recency?: number
}

export function calculateSEO(page: Page) {
  // weights from proj_details.md
  const kv = page.keywordVisibility ?? 50
  const ba = page.backlinkAuthority ?? 50
  const th = page.technicalHealth ?? 50
  const ctr = page.ctrOptimization ?? 50
  const sd = page.structuredData ?? 50

  const score = 0.25 * kv + 0.25 * ba + 0.2 * th + 0.15 * ctr + 0.15 * sd
  return Math.max(0, Math.min(100, score))
}

export function calculateGEO(page: Page) {
  const fo = page.fanOutCoverage ?? 50
  const cs = page.chunkSimilarity ?? 50
  const ex = page.extractability ?? 50
  const rh = page.retrievalHealth ?? 50
  const mt = page.metadataTrigger ?? 50
  const nc = page.narrativeControl ?? 50
  const cp = page.citationProbability ?? 50
  const rc = page.recency ?? 50

  const score =
    0.15 * fo + 0.15 * cs + 0.1 * ex + 0.1 * rh + 0.1 * mt + 0.1 * nc + 0.1 * cp + 0.1 * rc
  return Math.max(0, Math.min(100, score))
}

export function calculateUDI(seo: number, geo: number, weightSEO = 0.5) {
  const weightGEO = 1 - weightSEO
  return weightSEO * seo + weightGEO * geo
}

export function getSEOBreakdown(page: Page) {
  return [
    { subject: 'Keyword Visibility', SEO: page.keywordVisibility ?? 50, GEO: 0 },
    { subject: 'Backlink Authority', SEO: page.backlinkAuthority ?? 50, GEO: 0 },
    { subject: 'Technical Health', SEO: page.technicalHealth ?? 50, GEO: 0 },
    { subject: 'CTR Optimization', SEO: page.ctrOptimization ?? 50, GEO: 0 },
    { subject: 'Structured Data', SEO: page.structuredData ?? 50, GEO: 0 }
  ]
}

export function getGEOBreakdown(page: Page) {
  return [
    { subject: 'Fan‑Out', SEO: 0, GEO: page.fanOutCoverage ?? 50 },
    { subject: 'Chunk Similarity', SEO: 0, GEO: page.chunkSimilarity ?? 50 },
    { subject: 'Extractability', SEO: 0, GEO: page.extractability ?? 50 },
    { subject: 'Retrieval Health', SEO: 0, GEO: page.retrievalHealth ?? 50 },
    { subject: 'Metadata Trigger', SEO: 0, GEO: page.metadataTrigger ?? 50 }
  ]
}
