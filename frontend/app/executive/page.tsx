"use client"
import React from 'react'
import SlideDeck from '../../components/SlideDeck'

const slides = [
  {
    title: 'Discovery Has Expanded',
    bullets: ['Discovery now occurs across Search Engine Layer and AI Retrieval Layer', 'Brands must optimize both ranking and retrievability'],
    diagram: `graph LR
      A[Users] --> B[Search Engine Layer]
      A --> C[AI Retrieval Layer]
      B --> D[SEO Intelligence]
      C --> E[GEO Intelligence]
      D --> F[Scoring Engine]
      E --> F
      F --> G[Dashboard]
    `
  },
  {
    title: 'AI Retrieval Decision Flow',
    bullets: ['Query Fan-Out', 'Chunking & Embedding', 'Retriever + Reranker', 'Citation & Response'],
    diagram: `flowchart TD
      Q[Query] --> FO[Fan-Out Simulator]
      FO --> CH[Chunk Analyzer]
      CH --> EMB[Embeddings]
      EMB --> RET[Retriever]
      RET --> RER[Reranker]
      RER --> RESP[Response with Citation]
    `
  },
  {
    title: 'Unified Scoring Pipeline',
    bullets: ['SEO signals aggregated', 'GEO signals aggregated', 'Weighted UDI computed and visualised'],
    diagram: `graph TD
      subgraph SEO
        s1[Keyword Visibility]
        s2[Backlink Authority]
        s3[Technical Health]
      end
      subgraph GEO
        g1[Fan-Out]
        g2[Chunk Similarity]
        g3[Retrieval Health]
      end
      s1 --> SEOS[SEO Scoring]
      s2 --> SEOS
      s3 --> SEOS
      g1 --> GEOS[GEO Scoring]
      g2 --> GEOS
      g3 --> GEOS
      SEOS --> UDI[Unified Discoverability Index]
      GEOS --> UDI
      UDI --> Dash[Dashboard]
    `
  }
]

export default function Executive() {
  return (
    <div>
      <h2 className="mb-4">Executive Slides</h2>
      <SlideDeck slides={slides} />
    </div>
  )
}
