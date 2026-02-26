import '../styles/globals.css'
import React from 'react'
import Sidebar from '../components/Sidebar'
import ThemeToggle from '../components/ThemeToggle'

export const metadata = {
  title: 'Discovery Engineering Prototype'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen">
          <aside className="w-64 border-r p-6" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.02), transparent)' }}>
            <div className="mb-6">
              <div className="text-sm muted">Platform</div>
              <div className="text-2xl font-bold">Discovery</div>
            </div>
            <div className="mb-6"><ThemeToggle /></div>
            <Sidebar />
          </aside>
          <main className="flex-1 p-8 container">{children}</main>
        </div>
      </body>
    </html>
  )
}
