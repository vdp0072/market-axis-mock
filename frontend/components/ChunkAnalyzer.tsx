import React from 'react'

export default function ChunkAnalyzer({ before }: { before: number }) {
  const after = Math.min(100, Math.round(before + 15))
  return (
    <div className="p-4 shadow-sm transition">
      <h4 className="font-medium mb-2">Chunk Analyzer</h4>
      <div className="mb-2 text-sm text-gray-500">Paragraph segmentation + similarity</div>
      <div className="space-y-2">
        <div>
          <div className="text-xs text-gray-500">Before</div>
          <div className="h-4 bg-[rgba(255,255,255,0.03)] rounded-sm overflow-hidden"><div style={{ width: `${before}%`, height: '100%', background: 'linear-gradient(90deg,#4facfe,#1f58ff)', transition: 'width 400ms' }} /></div>
          <div className="text-sm mt-1 font-medium">{before}%</div>
        </div>

        <div>
          <div className="text-xs text-gray-500">After (+15%)</div>
          <div className="h-4 bg-[rgba(255,255,255,0.03)] rounded-sm overflow-hidden"><div style={{ width: `${after}%`, height: '100%', background: 'linear-gradient(90deg,#ff9a76,#ff7f0e)', transition: 'width 400ms' }} /></div>
          <div className="text-sm mt-1 font-medium">{after}%</div>
        </div>
      </div>
    </div>
  )
}
