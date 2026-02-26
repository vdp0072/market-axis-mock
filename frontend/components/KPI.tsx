import IconInfo from './IconInfo'

export default function KPI({
  title,
  value,
  tooltip
}: {
  title: string
  value: string | number
  tooltip?: string
}) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="text-sm muted">{title}</div>
        {tooltip ? (
          <div className="text-sm muted" style={{ display: 'flex', gap: 6 }}>
            <span className="tooltip" data-tooltip={tooltip} aria-hidden>
              <IconInfo className="w-4 h-4" />
            </span>
          </div>
        ) : null}
      </div>
      <div className="text-2xl font-bold mt-1" style={{ color: 'var(--primary)' }}>{value}</div>
    </div>
  )
}
