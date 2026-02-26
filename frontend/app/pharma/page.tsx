import React from 'react'
import { pharmaClient } from '../../lib/mockData'
import { calculateSEO, calculateGEO } from '../../lib/scoring'
import KPI from '../../components/KPI'
import Recommendation from '../../components/Recommendation'

export default function PharmaPage() {
  const page = pharmaClient.pages[0]
  const seo = calculateSEO(page)
  const geo = calculateGEO(page)
  return (
    <div>
      <h2 className="mb-4">Pharma Demo</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KPI title={`Page: ${page.title}`} value={''} />
        <KPI title="SEO Score" value={Math.round(seo)} tooltip="Composite SEO score (0-100) based on visibility, backlinks, technical health, CTR and structured data" />
        <KPI title="GEO Score" value={Math.round(geo)} tooltip="AI Discovery score (0-100) based on fan‑out, chunk similarity, retrieval health and metadata triggers" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="mb-3">Site Health</h3>
          <div className="card mb-4">
            <div className="muted">Technical Health</div>
            <div className="text-lg font-bold">{page.technicalHealth}</div>
          </div>
          <div className="card">
            <h4 className="mb-2">Recommendations</h4>
            <Recommendation page={page} />
          </div>
        </div>

        <div>
          <h3 className="mb-3">Demo Narrative</h3>
          <div className="card">This demo shows a Pharma client with strong SEO but weaker GEO signals — opportunities to improve chunking and retrieval health.</div>
        </div>
      </div>
    </div>
  )
}
