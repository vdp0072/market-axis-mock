"use client"
import React, { useState } from 'react'
import MermaidDiagram from './MermaidDiagram'

export default function SlideDeck({ slides }: { slides: Array<{ title: string; bullets?: string[]; diagram?: string }> }) {
  const [index, setIndex] = useState(0)
  const slide = slides[index]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="font-bold">{slide.title}</h1>
          {slide.bullets ? (
            <ul className="mt-2 list-disc list-inside muted">
              {slide.bullets.map((b, i) => (<li key={i}>{b}</li>))}
            </ul>
          ) : null}
        </div>

        <div className="space-x-2">
          <button onClick={() => setIndex(Math.max(0, index - 1))} className="px-3 py-1 rounded border">Prev</button>
          <button onClick={() => setIndex(Math.min(slides.length - 1, index + 1))} className="px-3 py-1 rounded bg-[var(--primary)] text-white">Next</button>
        </div>
      </div>

      {slide.diagram ? <MermaidDiagram code={slide.diagram} /> : null}

      <div className="mt-3 muted">Slide {index + 1} of {slides.length}</div>
    </div>
  )
}
