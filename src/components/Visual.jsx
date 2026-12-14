const blue = '#2563eb'
const red = '#dc2626'
const green = '#16a34a'
const purple = '#7c3aed'
const colors = [blue, red, green, purple]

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
  const series = spec.series || [{ label: '', values: spec.values, color: blue }]
  const max = Math.max(...series.flatMap((s) => s.values))
  if (series.length === 1) {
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
  return (
    <>
      <div className="chart-legend">
        {series.map((s, si) => (
          <span key={si}><i style={{ background: s.color || colors[si % colors.length] }} /> {s.label}</span>
        ))}
      </div>
      <div className="bar-chart grouped">
        {spec.labels.map((label, i) => (
          <div className="bar-group" key={i}>
            <div className="bar-pair">
              {series.map((s, si) => {
                const color = s.color || colors[si % colors.length]
                return (
                  <div className="bar-stack" key={si}>
                    <span className="bar-value" style={{ color }}>{s.values[i]}</span>
                    <div className="bar" style={{ height: `${Math.max(5, (s.values[i] / max) * 100)}%`, background: color }} />
                  </div>
                )
              })}
            </div>
            <small>{label}</small>
          </div>
        ))}
        {spec.unit && <span className="chart-unit">{spec.unit}</span>}
        <div className="chart-scale">0 – {max}</div>
      </div>
    </>
  )
}

function GroupedBarView({ spec }) {
  const series = spec.series
  const max = spec.max ?? Math.max(...series.flatMap((s) => s.values))
  const ticks = spec.yTicks || Array.from({ length: Math.floor(max / 10) + 1 }, (_, i) => i * 10)
  const left = 60
  const right = 600
  const top = 38
  const bottom = 210
  const plotW = right - left
  const plotH = bottom - top
  const groupW = plotW / spec.labels.length
  const barW = Math.min(34, groupW / 3)
  const legendLeft = 170
  return (
    <svg viewBox="0 0 620 260" className="chart-svg grouped-bar" role="img" aria-label="Grouped bar chart">
      {series.map((s, si) => (
        <g key={`lg${si}`} transform={`translate(${legendLeft + si * 130}, 16)`}>
          <rect x="0" y="-9" width="11" height="11" fill={s.color} />
          <text x="17" y="0" className="chart-label">{s.label}</text>
        </g>
      ))}
      {ticks.map((tick, i) => {
        const y = bottom - (tick / max) * plotH
        return (
          <g key={i}>
            <line x1={left} y1={y} x2={right} y2={y} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
            <text x={left - 10} y={y + 4} textAnchor="end" className="chart-label">{tick}</text>
          </g>
        )
      })}
      <line x1={left} y1={bottom} x2={right} y2={bottom} className="chart-axis" />
      <line x1={left} y1={top} x2={left} y2={bottom} className="chart-axis" />
      {spec.labels.map((label, i) => {
        const center = left + groupW * (i + 0.5)
        return (
          <g key={i}>
            {series.map((s, si) => {
              const h = (s.values[i] / max) * plotH
              const x = center - (series.length * barW) / 2 + si * barW
              return (
                <g key={si}>
                  <rect x={x} y={bottom - h} width={barW - 3} height={h} rx="2" fill={s.color} />
                  <text x={x + (barW - 3) / 2} y={bottom - h - 6} textAnchor="middle" className="chart-value" style={{ fill: s.color }}>{s.values[i]}</text>
                </g>
              )
            })}
            <text x={center} y={bottom + 20} textAnchor="middle" className="chart-label">{label}</text>
          </g>
        )
      })}
      {spec.yLabel && <text x="14" y={(top + bottom) / 2} className="chart-label" transform={`rotate(-90 14 ${(top + bottom) / 2})`} textAnchor="middle">{spec.yLabel}</text>}
    </svg>
  )
}

function LineView({ spec }) {
  const series = spec.series || [{ label: '', values: spec.values, color: blue }]
  const colors = [blue, red, green, purple]
  const isMultiSeries = series.length > 1
  const min = spec.min ?? Math.min(...series.flatMap((s) => s.values))
  const max = spec.max ?? Math.max(...series.flatMap((s) => s.values))
  const span = max - min || 1
  const top = 40
  const bottom = isMultiSeries ? 190 : 170
  const left = 60
  const right = 600
  const pointsFor = (values) => values.map((v, i) => [
    left + i * ((right - left) / (values.length - 1)),
    bottom - ((v - min) / span) * (bottom - top),
  ])
  const ticks = spec.yTicks || [0, 1, 2, 3]
  return (
    <svg viewBox={`0 0 ${isMultiSeries ? 720 : 620} 240`} className={`chart-svg line-chart${isMultiSeries ? ' multi-line-chart' : ''}`} role="img" aria-label="Line graph">
      {ticks.map((tick, i) => {
        const y = top + i * ((bottom - top) / Math.max(1, ticks.length - 1))
        return (
          <g key={i}>
            <line x1={left - 12} y1={y} x2={right + 4} y2={y} className="grid-line line-grid-line" />
            {spec.yTicks && <text x={left - 18} y={y + 4} textAnchor="end" className="chart-label">{tick}</text>}
          </g>
        )
      })}
      {Array.from({ length: series[0].values.length }, (_, i) => {
        const x = left + i * ((right - left) / (series[0].values.length - 1))
        return <line key={`x${i}`} x1={x} y1={top} x2={x} y2={bottom} className="grid-line line-grid-line" />
      })}
      <line x1={left - 12} y1={bottom} x2={right + 4} y2={bottom} className="chart-axis" />
      <line x1={left - 12} y1={top} x2={left - 12} y2={bottom} className="chart-axis" />
      {series.map((s, si) => {
        const color = s.color || colors[si % colors.length]
        const points = pointsFor(s.values)
        return (
          <g key={si}>
            <polyline points={points.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
            {points.map(([x, y], i) => {
              // At each x, the upper point gets its label above and the lower
              // point gets its label below, so close values never collide.
              const ranks = series
                .map((other, oi) => ({ oi, y: pointsFor(other.values)[i][1] }))
                .sort((a, b) => a.y - b.y)
              const rank = ranks.findIndex((item) => item.oi === si)
              const labelY = rank === 0 ? y - 12 : y + 14 + (rank - 1) * 12
              const width = String(s.values[i]).length * 8 + 10
              return (
                <g key={i}>
                  {isMultiSeries && si === 1
                    ? <rect x={x - 5} y={y - 5} width="10" height="10" fill={color} />
                    : <circle cx={x} cy={y} r="5" fill={color} />}
                  <rect x={x - width / 2} y={labelY - 14} width={width} height="18" rx="4" fill="#fff" fillOpacity="0.94" />
                  <text x={x} y={labelY} textAnchor="middle" className="chart-value" style={{ fill: color }}>{s.values[i]}</text>
                </g>
              )
            })}
          </g>
        )
      })}
      {(spec.labels || []).map((label, i) => (
        <text key={i} x={left + i * ((right - left) / (series[0].values.length - 1))} y={isMultiSeries ? '212' : '196'} textAnchor="middle" className="chart-label">{label}</text>
      ))}
      {isMultiSeries && (
        <g>
          <rect x="615" y="83" width="100" height={series.length * 28 + 8} rx="4" className="line-legend-box" />
          {series.map((s, si) => {
            const color = s.color || colors[si % colors.length]
            const y = 101 + si * 28
            return (
              <g key={si}>
                <line x1="626" y1={y} x2="648" y2={y} stroke={color} strokeWidth="2.5" />
                {si === 1
                  ? <rect x="633" y={y - 4} width="8" height="8" fill={color} />
                  : <circle cx="637" cy={y} r="4" fill={color} />}
                <text x="656" y={y + 4} className="chart-legend-label" style={{ fill: color }}>{s.label}</text>
              </g>
            )
          })}
        </g>
      )}
      {spec.yLabel
        ? <text x="14" y={(top + bottom) / 2} textAnchor="middle" className="chart-label" transform={`rotate(-90 14 ${(top + bottom) / 2})`}>{spec.yLabel}</text>
        : spec.unit && <text x="12" y="24" className="chart-label">{spec.unit}</text>}
    </svg>
  )
}

function ScatterView({ spec }) {
  const pointLabels = spec.pointLabels || []
  return (
    <svg viewBox="0 0 420 205" className="chart-svg scatter-chart" role="img" aria-label="Scatter plot">
      {(spec.yTicks || [0, 1, 2, 3, 4]).map((tick, i, arr) => {
        const y = 152 - i * (130 / Math.max(1, arr.length - 1))
        return <line key={`y${i}`} x1="40" y1={y} x2="400" y2={y} className="grid-line scatter-grid-line" />
      })}
      {(spec.xTicks || [0, 1, 2, 3, 4]).map((tick, i, arr) => {
        const x = 40 + i * (360 / Math.max(1, arr.length - 1))
        return <line key={`x${i}`} x1={x} y1="20" x2={x} y2="152" className="grid-line scatter-grid-line" />
      })}
      <line x1="40" y1="152" x2="400" y2="152" className="chart-axis" />
      <line x1="40" y1="20" x2="40" y2="152" className="chart-axis" />
      {spec.thresholdY !== undefined && (
        <g>
          <line x1="40" y1={152 - spec.thresholdY * 130} x2="400" y2={152 - spec.thresholdY * 130} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="6 4" />
          {spec.thresholdLabel && (
            <text x="396" y={152 - spec.thresholdY * 130 - 6} textAnchor="end" className="chart-label" fill="#dc2626" stroke="#fff" strokeWidth="3" style={{ paintOrder: 'stroke' }}>{spec.thresholdLabel}</text>
          )}
        </g>
      )}
      {spec.thresholdX !== undefined && (
        <g>
          <line x1={40 + spec.thresholdX * 360} y1="20" x2={40 + spec.thresholdX * 360} y2="152" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="6 4" />
          {spec.thresholdXLabel && (
            <text x={40 + spec.thresholdX * 360} y="31" textAnchor="middle" className="chart-label" fill="#dc2626" stroke="#fff" strokeWidth="3" style={{ paintOrder: 'stroke' }}>{spec.thresholdXLabel}</text>
          )}
        </g>
      )}
      {(spec.yTicks || []).map((tick, i, arr) => (
        <text key={`yt${i}`} x="34" y={156 - i * (130 / Math.max(1, arr.length - 1))} textAnchor="end" className="chart-label">{tick}</text>
      ))}
      {(spec.xTicks || []).map((tick, i, arr) => (
        <text key={`xt${i}`} x={40 + i * (360 / Math.max(1, arr.length - 1))} y="168" textAnchor="middle" className="chart-label">{tick}</text>
      ))}
      {spec.points.map((point, i) => {
        const [x, y, color] = Array.isArray(point) ? point : [point.x, point.y, point.color]
        const cx = 40 + x * 360
        const cy = 152 - y * 130
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4" fill={color || '#1e3a5f'} opacity="0.85" />
            {pointLabels[i] && <text x={cx + 7} y={cy - 7} className="chart-label">{pointLabels[i]}</text>}
          </g>
        )
      })}
      <text x="220" y="190" textAnchor="middle" className="chart-label">{spec.xLabel || 'X variable'}</text>
      <text x="12" y="86" textAnchor="middle" className="chart-label" transform="rotate(-90 12 86)">{spec.yLabel || 'Y variable'}</text>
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
      {[90, 330].map((x) => <line key={x} x1={x} y1="95" x2={x} y2="150" stroke="#bfdbfe" strokeDasharray="4 4" />)}
      <text x="210" y="172" textAnchor="middle" className="chart-label">Mean</text>
      <text x="150" y="172" textAnchor="middle" className="chart-label">−1σ</text>
      <text x="270" y="172" textAnchor="middle" className="chart-label">+1σ</text>
      <text x="90" y="172" textAnchor="middle" className="chart-label">−2σ</text>
      <text x="330" y="172" textAnchor="middle" className="chart-label">+2σ</text>
    </svg>
  )
}

function PieView({ slices }) {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  let startAngle = -90
  const center = 100
  const radius = 88
  return (
    <div className="pie-visual">
      <svg viewBox="0 0 200 200" className="pie-chart-svg" role="img" aria-label="Pie chart">
        {slices.map((slice) => {
          const angle = (slice.value / total) * 360
          const endAngle = startAngle + angle
          const startRadians = (startAngle * Math.PI) / 180
          const endRadians = (endAngle * Math.PI) / 180
          const middleRadians = ((startAngle + endAngle) * Math.PI) / 360
          const startX = center + radius * Math.cos(startRadians)
          const startY = center + radius * Math.sin(startRadians)
          const endX = center + radius * Math.cos(endRadians)
          const endY = center + radius * Math.sin(endRadians)
          const labelRadius = radius * 0.63
          const labelX = center + labelRadius * Math.cos(middleRadians)
          const labelY = center + labelRadius * Math.sin(middleRadians)
          const path = `M ${center} ${center} L ${startX} ${startY} A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 1 ${endX} ${endY} Z`
          startAngle = endAngle
          return (
            <g key={slice.label}>
              <path d={path} fill={slice.color} stroke="#fff" strokeWidth="2" />
              <text x={labelX} y={labelY + 4} textAnchor="middle" className="pie-slice-label">{slice.value}%</text>
            </g>
          )
        })}
      </svg>
      <div className="pie-legend">
        {slices.map((slice) => (
          <div className="pie-legend-item" key={slice.label}>
            <i style={{ background: slice.color }} />
            <span>{slice.label} — {slice.value}%</span>
          </div>
        ))}
      </div>
    </div>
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
  const labels = spec.labels || { a: 'A', b: 'B', c: 'C' }
  return (
    <div className="venn-wrap">
      <svg viewBox="0 0 500 260" className="chart-svg venn-three-chart" role="img" aria-label="Venn diagram with three sets">
        <rect x="24" y="16" width="452" height="231" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <circle cx="204" cy="108" r="59" fill={blue} fillOpacity="0.16" stroke={blue} strokeWidth="2" />
        <circle cx="294" cy="108" r="59" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="249" cy="172" r="59" fill={green} fillOpacity="0.16" stroke={green} strokeWidth="2" />
        <text x="87" y="63" className="set-label venn-label-a">{labels.a}</text>
        <text x="468" y="63" textAnchor="end" className="set-label venn-label-b">{labels.b}</text>
        <text x="249" y="240" textAnchor="middle" className="set-label venn-label-c">{labels.c}</text>
        <text x="180" y="108" textAnchor="middle" className="venn-count">{v.aOnly}</text>
        <text x="318" y="108" textAnchor="middle" className="venn-count">{v.bOnly}</text>
        <text x="249" y="196" textAnchor="middle" className="venn-count">{v.cOnly}</text>
        <text x="249" y="92" textAnchor="middle" className="venn-count">{v.abOnly}</text>
        <text x="212" y="150" textAnchor="middle" className="venn-count">{v.acOnly}</text>
        <text x="286" y="150" textAnchor="middle" className="venn-count">{v.bcOnly}</text>
        <text x="249" y="130" textAnchor="middle" className="venn-count">{v.all}</text>
        <rect x="40" y="212" width="98" height="26" rx="4" fill="#fff" stroke="#cbd5e1" />
        <text x="89" y="229" textAnchor="middle" className="venn-outside-label">Other – {v.none}</text>
      </svg>
    </div>
  )
}

export default function Visual({ spec }) {
  if (!spec) return null
  return (
    <div className="visual-card">
      {spec.title && <div className="visual-title">{spec.title}</div>}
      {spec.type === 'table' && <TableView spec={spec} />}
      {spec.type === 'bar' && <BarView spec={spec} />}
      {spec.type === 'groupedBar' && <GroupedBarView spec={spec} />}
      {spec.type === 'line' && <LineView spec={spec} />}
      {spec.type === 'pie' && (
        spec.showSliceLabels
          ? <PieView slices={spec.slices} />
          : <>
              <div className="pie-chart" style={{ background: pieGradient(spec.slices) }} />
              <Legend items={spec.slices.map((slice) => ({ ...slice, value: `${slice.value}%` }))} />
            </>
      )}
      {spec.type === 'scatter' && (
        <>
          <ScatterView spec={spec} />
          {spec.legend && <Legend items={spec.legend} />}
          {spec.note && <div className="visual-note">{spec.note}</div>}
        </>
      )}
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
