"use client"
import React, { useState } from 'react'
import { calculateSEO, calculateGEO, calculateUDI, getSEOBreakdown, getGEOBreakdown } from '../../lib/scoring'
import { pharmaClient } from '../../lib/mockData'
import RadarChart from '../../components/RadarChart'

export default function UnifiedPage() {
  const page = pharmaClient.pages[0]
  const seo = calculateSEO(page)
  const geo = calculateGEO(page)
  const [seoWeight, setSeoWeight] = useState(50)
  const udi = calculateUDI(seo, geo, seoWeight / 100)

  const seoData = getSEOBreakdown(page)
  const geoData = getGEOBreakdown(page)

  // merge breakdowns by subject for radar (fill missing values)
  const subjects = Array.from(new Set([...seoData.map((d) => d.subject), ...geoData.map((d) => d.subject)]))
  const radarData = subjects.map((s) => {
    const seoEntry = seoData.find((d) => d.subject === s)
    const geoEntry = geoData.find((d) => d.subject === s)
    return { subject: s, SEO: seoEntry?.SEO ?? 0, GEO: geoEntry?.GEO ?? 0 }
  })

  return (
    <div className="container">
      <h2 className="text-2xl font-semibold mb-4">Unified Discoverability Index</h2>
      <div className="p-4 border rounded bg-white dark:bg-gray-800 mb-4">
        <div className="grid grid-cols-3 gap-4">
          <div>SEO: <strong>{Math.round(seo)}</strong></div>
          <div>GEO: <strong>{Math.round(geo)}</strong></div>
          <div>UDI: <strong>{udi.toFixed(1)}</strong></div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block mb-2">SEO Weight: {seoWeight}%</label>
        <input type="range" min={0} max={100} value={seoWeight} onChange={(e) => setSeoWeight(Number(e.target.value))} />
      </div>

      <div className="p-4 border rounded bg-white dark:bg-gray-800">
        <RadarChart data={radarData} />
      </div>
    </div>
  )
}
