"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname() || '/'

  function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    const active = pathname === href
    return (
      <Link
        href={href}
        className={`block pl-3 py-2 rounded-md transition-colors ${active ? 'font-semibold border-l-4 border-[var(--primary-solid)] bg-[rgba(31,88,255,0.03)]' : 'hover:bg-[var(--glass)]'}`}>
        {children}
      </Link>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <div className="text-sm muted">Platform</div>
        <div className="text-xl font-bold">Discovery Engineering</div>
      </div>

      <div className="text-xs uppercase muted mt-4 mb-2">Discovery Framework</div>
      <nav className="space-y-1">
        <NavLink href="/executive">Executive Overview</NavLink>
        <NavLink href="/unified">Unified Index</NavLink>
      </nav>

      <div className="text-xs uppercase muted mt-4 mb-2">Search Intelligence</div>
      <nav className="space-y-1">
        <NavLink href="/seo">SEO Intelligence</NavLink>
      </nav>

      <div className="text-xs uppercase muted mt-4 mb-2">AI Discovery Intelligence</div>
      <nav className="space-y-1">
        <NavLink href="/geo">AI Discovery</NavLink>
      </nav>

      <div className="text-xs uppercase muted mt-4 mb-2">Industry Demos</div>
      <nav className="space-y-1">
        <NavLink href="/pharma">Pharma Demo</NavLink>
        <NavLink href="/automotive">Automotive Demo</NavLink>
      </nav>
    </div>
  )
}
