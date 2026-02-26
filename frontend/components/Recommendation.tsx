import React from 'react'
import { calculateSEO, calculateGEO } from '../lib/scoring'

type Page = any

function RecommendationItem({ text, action }: { text: string; action?: string }) {
  return (
    <div className="p-3 mb-2">
      <div className="flex justify-between items-center card">
        <div className="text-sm">{text}</div>
        {action ? <button className="btn btn-primary">{action}</button> : null}
      </div>
    </div>
  )
}

export default function Recommendation({ page }: { page: Page }) {
  const seoScore = calculateSEO(page)
  const geoScore = calculateGEO(page)

  const recs: Array<{ text: string; action?: string }> = []

  // SEO recommendations
  if ((page.structuredData ?? 0) < 60) {
    recs.push({ text: 'Add structured data (FAQ, Product, Article schema) to improve SERP presence', action: 'Add Schema' })
  }
  if ((page.backlinkAuthority ?? 0) < 60) {
    recs.push({ text: 'Plan targeted backlink outreach to increase domain authority', action: 'Start Outreach' })
  }
  if ((page.technicalHealth ?? 100) < 70) {
    recs.push({ text: 'Audit Core Web Vitals: optimize images and caching', action: 'Run Audit' })
  }

  // GEO recommendations
  if ((page.chunkSimilarity ?? 0) < 50) {
    recs.push({ text: 'Improve content chunking and headings to increase chunk similarity', action: 'Refactor Content' })
  }
  if ((page.retrievalHealth ?? 0) < 60) {
    recs.push({ text: 'Improve fetch reliability: reduce TTFB, consider CDN or lighter payloads', action: 'Optimize Fetch' })
  }
  if ((page.recency ?? 0) < 50) {
    recs.push({ text: 'Update timestamped content regularly to reduce recency decay', action: 'Schedule Updates' })
  }

  if (recs.length === 0) {
    recs.push({ text: 'No immediate recommendations — monitor trends and run periodic checks' })
  }

  return (
    <div>
      <h4 className="text-lg font-semibold mb-3">Recommendations</h4>
      {recs.map((r, i) => (
        <RecommendationItem key={i} text={r.text} action={r.action} />
      ))}
    </div>
  )
}
