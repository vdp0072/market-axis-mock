import React from 'react'
import { Radar, RadarChart as RC, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, Tooltip } from 'recharts'

export default function RadarChart({ data }: { data: any[] }) {
  // data: [{ subject, SEO, GEO }, ...]
  return (
    <RC cx={180} cy={150} outerRadius={110} width={420} height={320} data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="subject" />
      <PolarRadiusAxis angle={30} />
      <Tooltip />
      <Radar name="SEO" dataKey="SEO" stroke="#1f77b4" fill="#1f77b4" fillOpacity={0.5} />
      <Radar name="GEO" dataKey="GEO" stroke="#ff7f0e" fill="#ff7f0e" fillOpacity={0.4} />
      <Legend />
    </RC>
  )
}
