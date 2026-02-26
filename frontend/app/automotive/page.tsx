import React from 'react'
import { automotiveClient } from '../../lib/mockData'
import { calculateSEO, calculateGEO } from '../../lib/scoring'
import KPI from '../../components/KPI'
import Recommendation from '../../components/Recommendation'

export default function AutomotivePage() {
  const page = automotiveClient.pages[0]
  const seo = calculateSEO(page)
  const geo = calculateGEO(page)
  return (
    <div>
      <h2 className="mb-4">Automotive Demo</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KPI title={`Page: ${page.title}`} value={''} />
        <KPI title="SEO Score" value={Math.round(seo)} tooltip="Composite SEO score (0-100)" />
        <KPI title="GEO Score" value={Math.round(geo)} tooltip="AI Discovery score (0-100)" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="mb-3">Strengths</h3>
          <div className="card mb-4">Automotive demo shows strong GEO signals — chunk similarity and fan‑out coverage are healthy.</div>
          <div className="card">
            <h4 className="mb-2">Recommendations</h4>
            <Recommendation page={page} />
          </div>
        </div>

        <div>
          <h3 className="mb-3">Opportunities</h3>
          <div className="card">Improve technical SEO to close the gap: structured data, meta optimization, and speed improvements.</div>
        </div>
      </div>
    </div>
  )
}
