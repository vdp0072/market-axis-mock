export default function LogsPanel() {
  const logs = [
    '[AI Crawler] Fetch attempt... TTFB: 480ms Status: 200',
    '[AI Crawler] Fetch attempt... TTFB: 980ms Status: 499',
    '[AI Crawler] Fetch attempt... TTFB: 210ms Status: 200'
  ]
  return (
    <div className="p-4 border rounded bg-white dark:bg-gray-800">
      <h4 className="font-medium mb-2">Retrieval Logs</h4>
      <pre className="text-sm">{logs.join('\n')}</pre>
    </div>
  )
}
