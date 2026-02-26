"use client"
import React, { useEffect, useRef } from 'react'
import mermaid from 'mermaid'

mermaid.initialize({ startOnLoad: false })

export default function MermaidDiagram({ code, theme = 'default' }: { code: string; theme?: string }) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let mounted = true
    const render = async () => {
      try {
        const id = 'md-' + Math.random().toString(36).slice(2, 9)
        const { svg } = await mermaid.render(id, code)
        if (!mounted) return
        if (ref.current) ref.current.innerHTML = svg
      } catch (err) {
        if (ref.current) ref.current.innerText = 'Error rendering diagram'
        // eslint-disable-next-line no-console
        console.error('Mermaid render error', err)
      }
    }
    render()
    return () => { mounted = false }
  }, [code])

  return (
    <div className="card" style={{ overflow: 'auto' }}>
      <div ref={ref} />
    </div>
  )
}
