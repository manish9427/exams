function pieGradient(slices) {
  const totalAngle = slices.reduce((sum, s) => sum + (s.angle ?? (s.value / slices.reduce((t, x) => t + (x.value || 0), 0)) * 360), 0)
  let start = 0
  const parts = slices.map((s) => {
    const angle = s.angle ?? (s.value / slices.reduce((t, x) => t + (x.value || 0), 0)) * 360
    const end = start + angle
    const part = `${s.color} ${start}deg ${end}deg`
    start = end
    return part
  })
  if (totalAngle < 359.9) parts.push(`#e2e8f0 ${start}deg 360deg`)
  return `conic-gradient(${parts.join(', ')})`
}

function Legend({ items }) {
  return (
    <div className="visual-legend">
      {items.map((item) => (
        <span key={item.label}>
          <i style={{ background: item.color }} /> {item.label}
          {item.angle !== undefined && ` (${item.angle}°)`}
          {item.value !== undefined && ` (${item.value})`}
        </span>
      ))}
    </div>
  )
}

function TableView({ spec }) {
  return (
    <table className="data-table">
      <thead><tr>{spec.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>
        {spec.rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

function BarView({ spec }) {
  const max = Math.max(...spec.values)
  return (
    <div className="bar-chart">
      {spec.values.map((v, i) => (
        <div className="bar-col" key={i}>
          <span className="bar-value">{v}</span>
          <div className="bar" style={{ height: `${Math.max(6, (v / max) * 100)}%` }} />
          <small>{spec.labels[i]}</small>
        </div>
      ))}
      {spec.unit && <span className="chart-unit">{spec.unit}</span>}
      <div className="chart-scale">0 – {max}</div>
    </div>
  )
}

function LineView({ spec }) {
  const max = Math.max(...spec.values)
  const points = spec.values.map((v, i) => {
    const x = 55 + i * (320 / (spec.values.length - 1))
    const y = 150 - (v / max) * 110
    return [x, y]
  })
  return (
    <svg viewBox="0 0 420 190" className="chart-svg" role="img" aria-label="Line graph">
      {[0, 1, 2, 3].map((i) => <line key={i} x1="36" y1={40 + i * 37} x2="405" y2={40 + i * 37} className="grid-line" />)}
      <line x1="36" y1="150" x2="405" y2="150" className="chart-axis" />
      <polyline points={points.map((p) => p.join(',')).join(' ')} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinejoin="round" />
      {points.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" fill="#2563eb" />
          <text x={x} y={y - 10} textAnchor="middle" className="chart-value">{spec.values[i]}</text>
          <text x={x} y="172" textAnchor="middle" className="chart-label">{spec.labels[i]}</text>
        </g>
      ))}
      {spec.unit && <text x="12" y="24" className="chart-label">{spec.unit}</text>}
    </svg>
  )
}

function ScatterView({ spec }) {
  return (
    <svg viewBox="0 0 420 190" className="chart-svg" role="img" aria-label="Scatter plot">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1="40" y1={30 + i * 38} x2="400" y2={30 + i * 38} className="grid-line" />
          <line x1={40 + i * 90} y1="20" x2={40 + i * 90} y2="150" className="grid-line" />
        </g>
      ))}
      <line x1="40" y1="150" x2="400" y2="150" className="chart-axis" />
      <line x1="40" y1="20" x2="40" y2="150" className="chart-axis" />
      {spec.trend && (
        <line
          x1={spec.trend === 'positive' ? 55 : 55}
          y1={spec.trend === 'positive' ? 140 : 30}
          x2={spec.trend === 'positive' ? 390 : 390}
          y2={spec.trend === 'positive' ? 30 : 140}
          stroke="#93c5fd"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      )}
      {spec.points.map(([x, y], i) => (
        <circle key={i} cx={45 + x * 48} cy={150 - y * 17} r="4.5" fill="#7c3aed" />
      ))}
      <text x="220" y="180" textAnchor="middle" className="chart-label">X variable</text>
      <text x="12" y="90" className="chart-label" transform="rotate(-90 12 90)">Y variable</text>
    </svg>
  )
}

function CurveView() {
  return (
    <svg viewBox="0 0 420 190" className="chart-svg" role="img" aria-label="Normal distribution curve">
      <path d="M 35 150 C 120 150 140 28 210 28 C 280 28 300 150 385 150 Z" fill="#dbeafe" />
      <path d="M 35 150 C 120 150 140 28 210 28 C 280 28 300 150 385 150" fill="none" stroke="#2563eb" strokeWidth="3" />
      <line x1="35" y1="150" x2="395" y2="150" className="chart-axis" />
      {[150, 270].map((x) => <line key={x} x1={x} y1="45" x2={x} y2="150" stroke="#93c5fd" strokeDasharray="4 4" />)}
      <text x="210" y="172" textAnchor="middle" className="chart-label">Mean</text>
      <text x="150" y="172" textAnchor="middle" className="chart-label">−1σ</text>
      <text x="270" y="172" textAnchor="middle" className="chart-label">+1σ</text>
    </svg>
  )
}

function Venn2View({ spec }) {
  const leftLabel = spec.leftLabel || 'Set 1'
  const rightLabel = spec.rightLabel || 'Set 2'
  const leftTotal = spec.left + spec.both
  const rightTotal = spec.right + spec.both
  return (
    <div className="venn-wrap">
      <svg viewBox="0 0 420 200" className="chart-svg" role="img" aria-label={`Venn diagram: ${leftLabel} and ${rightLabel}`}>
        <rect x="24" y="16" width="372" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <circle cx="165" cy="92" r="62" fill="#2563eb" fillOpacity="0.18" stroke="#2563eb" strokeWidth="2" />
        <circle cx="255" cy="92" r="62" fill="#16a34a" fillOpacity="0.18" stroke="#16a34a" strokeWidth="2" />
        <text x="112" y="34" textAnchor="middle" className="set-label">{leftLabel}</text>
        <text x="308" y="34" textAnchor="middle" className="set-label">{rightLabel}</text>
        <text x="128" y="98" textAnchor="middle" className="venn-count">{spec.left}</text>
        <text x="210" y="98" textAnchor="middle" className="venn-count venn-all">{spec.both}</text>
        <text x="292" y="98" textAnchor="middle" className="venn-count">{spec.right}</text>
        <text x="38" y="158" className="chart-label">Outside circles = Neither</text>
        <text x="382" y="158" textAnchor="end" className="chart-label">{spec.outside ?? '—'}</text>
      </svg>
      <p className="venn-caption">
        {leftLabel} only = {spec.left} · Both = {spec.both} · {rightLabel} only = {spec.right}
        {' · '}Total in {leftLabel} = {leftTotal} · Total in {rightLabel} = {rightTotal}
        {spec.total !== undefined && ` · Surveyed = ${spec.total}`}
      </p>
    </div>
  )
}

function Venn3View({ spec }) {
  const v = spec.values
  return (
    <svg viewBox="0 0 420 200" className="chart-svg" role="img" aria-label="Venn diagram with three sets">
      <circle cx="175" cy="72" r="62" fill="#2563eb" fillOpacity="0.16" stroke="#2563eb" strokeWidth="2" />
      <circle cx="130" cy="140" r="62" fill="#16a34a" fillOpacity="0.16" stroke="#16a34a" strokeWidth="2" />
      <circle cx="220" cy="140" r="62" fill="#7c3aed" fillOpacity="0.16" stroke="#7c3aed" strokeWidth="2" />
      <text x="175" y="30" textAnchor="middle" className="set-label">A</text>
      <text x="82" y="175" className="set-label">B</text>
      <text x="265" y="175" className="set-label">C</text>
      <text x="175" y="78" textAnchor="middle" className="venn-count">{v.aOnly}</text>
      <text x="118" y="140" textAnchor="middle" className="venn-count">{v.bOnly}</text>
      <text x="232" y="140" textAnchor="middle" className="venn-count">{v.cOnly}</text>
      <text x="150" y="108" textAnchor="middle" className="venn-count">{v.abOnly}</text>
      <text x="200" y="108" textAnchor="middle" className="venn-count">{v.acOnly}</text>
      <text x="175" y="145" textAnchor="middle" className="venn-count">{v.bcOnly}</text>
      <text x="175" y="120" textAnchor="middle" className="venn-count venn-all">{v.all}</text>
      <text x="330" y="100" className="chart-label">Outside: {v.none}</text>
    </svg>
  )
}

export default function Visual({ spec }) {
  if (!spec) return null
  return (
    <div className="visual-card">
      {spec.title && <div className="visual-title">{spec.title}</div>}
      {spec.type === 'table' && <TableView spec={spec} />}
      {spec.type === 'bar' && <BarView spec={spec} />}
      {spec.type === 'line' && <LineView spec={spec} />}
      {spec.type === 'pie' && (
        <>
          <div className="pie-chart" style={{ background: pieGradient(spec.slices) }} />
          <Legend items={spec.slices} />
        </>
      )}
      {spec.type === 'scatter' && <ScatterView spec={spec} />}
      {spec.type === 'curve' && <CurveView />}
      {spec.type === 'venn2' && <Venn2View spec={spec} />}
      {spec.type === 'venn3' && <Venn3View spec={spec} />}
      {spec.type === 'stackedBar' && (
        <>
          <div className="stacked-bar">
            {spec.segments.map((s) => (
              <div key={s.label} style={{ width: `${(s.value / spec.segments.reduce((t, x) => t + x.value, 0)) * 100}%`, background: s.color }}>
                {s.value}%
              </div>
            ))}
          </div>
          <Legend items={spec.segments} />
        </>
      )}
      {spec.type === 'combo' && (
        <div className="combo-visual">
          <TableView spec={spec.table} />
          <div>
            <div className="pie-chart small" style={{ background: pieGradient(spec.pie.slices) }} />
            <Legend items={spec.pie.slices} />
          </div>
        </div>
      )}
    </div>
  )
}
