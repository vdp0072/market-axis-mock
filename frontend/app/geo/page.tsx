import React from 'react'
import { calculateGEO } from '../../lib/scoring'
import { pharmaClient } from '../../lib/mockData'
import QueryFanOut from '../../components/QueryFanOut'
import ChunkAnalyzer from '../../components/ChunkAnalyzer'
import LogsPanel from '../../components/LogsPanel'

export default function GEOPage() {
  const page = pharmaClient.pages[0]
  const score = calculateGEO(page)
  return (
    <div className="container">
      <h2 className="text-2xl font-semibold mb-4">AI Discovery Intelligence</h2>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="p-4 border rounded bg-white dark:bg-gray-800">GEO Score: <strong>{Math.round(score)}</strong></div>
        <div className="p-4 border rounded bg-white dark:bg-gray-800">Retrieval Health: <strong>{page.retrievalHealth}</strong></div>
        <div className="p-4 border rounded bg-white dark:bg-gray-800">Citation Probability: <strong>{page.citationProbability}</strong></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <QueryFanOut title={page.title} coverage={page.fanOutCoverage ?? 50} />
        <ChunkAnalyzer before={page.chunkSimilarity ?? 40} />
      </div>

      <div className="mt-4">
        <LogsPanel />
      </div>
    </div>
  )
}
