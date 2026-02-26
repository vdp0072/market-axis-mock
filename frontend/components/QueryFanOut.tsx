import React from 'react'

function synthesizeQueries(primary: string, count = 5) {
  const words = primary.split(/\s+/).filter(Boolean)
  const seeds = [
    `${words.slice(0, 2).join(' ')} comparison`,
    `${words[0]} pricing`,
    `${words.slice(-2).join(' ')} review`,
    `how to ${words[0]}`,
    `${words[0]} benefits`
  ]
  return seeds.slice(0, count)
}

export default function QueryFanOut({ title, coverage }: { title: string; coverage: number }) {
  const primary = title
  const queries = synthesizeQueries(primary, 5)

  // derive coverage per query deterministically
  const base = Math.max(10, Math.min(90, Math.round(coverage)))
  const values = queries.map((_, i) => Math.max(5, Math.min(100, base + (i - 2) * 8)))

  return (
    <div className="p-4 shadow-sm transition">
      <h4 className="font-medium mb-2">Query Fan‑Out</h4>
      <div className="mb-3">
        <div className="text-sm text-gray-500">Primary Query</div>
        <div className="font-semibold">{primary}</div>
      </div>

      <div className="mb-3">
        <div className="text-sm muted">Synthetic Queries</div>
        <ol className="list-decimal list-inside">
          {queries.map((q, i) => (
            <li key={i}>{q} — <span className="font-medium">{values[i]}% coverage</span></li>
          ))}
        </ol>
      </div>

      <div>
        <div className="text-sm text-gray-500 mb-2">Coverage Heatmap</div>
        <div className="grid grid-cols-5 gap-2">
          {values.map((v, i) => (
            <div key={i} title={`${v}%`} className="rounded-sm" style={{ height: 28, background: `linear-gradient(90deg, rgba(79,172,254,${v/100}) 0%, rgba(31,88,255,${v/100}) 60%)`, transition: 'all 300ms' }} />
          ))}
        </div>
      </div>
    </div>
  )
}
