import Link from 'next/link'
export default function Home() {
  return (
    <div className="container">
      <h1 className="text-3xl font-semibold mb-4">Discovery Engineering Prototype</h1>
      <p className="mb-6">Single-app demo: SEO + GEO + Unified Discoverability Index</p>
      <div className="space-x-3">
        <Link href="/executive" className="px-4 py-2 bg-blue-600 text-white rounded">Open Executive Slides</Link>
        <Link href="/unified" className="px-4 py-2 bg-gray-800 text-white rounded">Open Dashboard</Link>
      </div>
    </div>
  )
}
