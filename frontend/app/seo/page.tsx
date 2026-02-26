import React from 'react'
import { calculateSEO } from '../../lib/scoring'
import { pharmaClient } from '../../lib/mockData'
import KPI from '../../components/KPI'

export default function SEOPage() {
  const page = pharmaClient.pages[0]
  const score = calculateSEO(page)

  const metrics = [
    { title: 'SEO Score', value: Math.round(score), tooltip: 'Composite SEO score (0-100)' },
    { title: 'Keyword Visibility', value: page.keywordVisibility ?? 0, tooltip: 'Visibility across prioritized keywords' },
    { title: 'Backlink Authority', value: page.backlinkAuthority ?? 0, tooltip: 'Referring domain authority estimate' },
    { title: 'Technical Health', value: page.technicalHealth ?? 0, tooltip: 'CWV, mobile, and page health' }
  ]

  return (
    <div>
      <h2 className="mb-4">SEO Intelligence</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((m) => (
          <KPI key={m.title} title={m.title} value={m.value} tooltip={m.tooltip} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="mb-3">SEO Breakdown</h3>
          <ul className="list-disc list-inside muted">
            <li>{page.rankingKeywords ?? 0} ranking keywords</li>
            <li>{page.top10Keywords ?? 0} top‑10 keywords</li>
            <li>Domain Authority: {page.domainAuthority ?? '—'}</li>
            <li>Core Web Vitals: {page.coreWebVitals ?? 'Unknown'}</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="mb-3">Metric Comparison</h3>
          <div className="space-y-3">
            {[
              { k: 'Keyword Visibility', v: page.keywordVisibility ?? 0 },
              { k: 'Backlinks', v: page.backlinkAuthority ?? 0 },
              { k: 'Technical', v: page.technicalHealth ?? 0 },
              { k: 'CTR', v: page.ctrOptimization ?? 0 }
            ].map((row) => (
              <div key={row.k}>
                <div className="flex justify-between mb-1"><div className="muted">{row.k}</div><div className="font-medium">{row.v}%</div></div>
                <div className="h-3 bg-[rgba(255,255,255,0.04)] rounded overflow-hidden"><div style={{ width: `${row.v}%`, height: '100%', background: 'linear-gradient(90deg,#4facfe,#1f58ff)' }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
