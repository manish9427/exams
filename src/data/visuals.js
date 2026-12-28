// Chart/table specifications for Station Master DI questions. Keys are
// "examId:dayId" and values are keyed by question id. Shared visuals are
// referenced by several questions, just as in the real CBT.

const blue = '#2563eb'
const green = '#16a34a'
const amber = '#f59e0b'
const purple = '#7c3aed'
const red = '#dc2626'

const table = (title, columns, rows) => ({ type: 'table', title, columns, rows })
const bar = (title, labels, values, unit = '') => ({ type: 'bar', title, labels, values, unit })
const line = (title, labels, values, unit = '') => ({ type: 'line', title, labels, values, unit })
const multiLine = (title, labels, series, unit = '', options = {}) => ({ type: 'line', title, labels, series, unit, ...options })
const groupedBar = (title, labels, series, unit = '', options = {}) => ({ type: 'groupedBar', title, labels, series, unit, ...options })
const pie = (title, slices, options = {}) => ({ type: 'pie', title, slices, ...options })
const scatter = (title, points, trend = null, options = {}) => ({ type: 'scatter', title, points, trend, ...options })
const curve = () => ({ type: 'curve', title: 'Normal (bell-shaped) distribution' })
const venn2 = (title, left, both, right, outside = null, leftLabel = 'Set 1', rightLabel = 'Set 2', total = undefined) => ({
  type: 'venn2', title, left, both, right, outside, leftLabel, rightLabel, total,
})
const venn3 = (title, data) => ({ type: 'venn3', title, labels: data.labels, values: data.values || data })
const stacked = (title, segments) => ({ type: 'stackedBar', title, segments })

// Day 1 Q41–43: schematic freight-rake scatter plot. The directions give the
// shares (Coal 55%, remainder Iron Ore : Cement = 5 : 4) and the percentages
// above y = 45 km/h (70% / 60% / 85%), so the plot must NOT state the derived
// rake counts (440 / 200 / 160) — Q41 asks for one of them. Each commodity is
// shown with 20 representative points, the same number above the threshold
// line as the stated percentage (14 / 12 / 17). Colours match the Q36–38 pie.
function rakeScatter() {
  let seed = 42
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { color: blue, xMin: 0.55, xMax: 0.95, above: 14 },
    { color: amber, xMin: 0.35, xMax: 0.75, above: 12 },
    { color: purple, xMin: 0.15, xMax: 0.55, above: 17 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < 20; i++) {
      const x = group.xMin + rand() * (group.xMax - group.xMin)
      const y = i < group.above ? 0.53 + rand() * 0.39 : 0.08 + rand() * 0.39
      points.push([x, y, group.color])
    }
  }
  return scatter('Scatter plot — trailing load vs corridor speed (800 rakes)', points, null, {
    xTicks: ['0', '1000', '2000', '3000', '4000'],
    yTicks: ['20', '30', '40', '50', '60', '70'],
    xLabel: 'Trailing load (tonnes)',
    yLabel: 'Average corridor speed (km/h)',
    thresholdY: 0.5,
    thresholdLabel: 'y = 45 km/h',
    legend: [
      { label: 'Coal', color: blue },
      { label: 'Iron Ore', color: amber },
      { label: 'Cement', color: purple },
    ],
    note: 'Schematic plot — points are representative only, not all 800 rakes. The percentages above the line are given in the directions.',
  })
}

const rakeScatterSpec = rakeScatter()











const salesTable = table('Sales of three days', ['Day', 'Sales (units)'], [
  ['Monday', '120'], ['Tuesday', '150'], ['Wednesday', '180'],
])
const salesBar = bar('Sales of three days', ['Mon', 'Tue', 'Wed'], [120, 150, 180], 'units')
const tempsLine = line('Temperature over four days', ['Day 1', 'Day 2', 'Day 3', 'Day 4'], [20, 24, 30, 26], '°C')

export const VISUALS = {
  'station-master:day-1': {
    // Q25–26: statistics tables
    29: table('Daily ticket sales — grouped frequency', ['Class interval', 'Frequency'], [
      ['0–8', '2'], ['8–16', '4'], ['16–24', '7'], ['24–32', '5'], ['32–40', '3'], ['40–48', '6'],
    ]),
    30: table('Marks distribution of students', ['Marks Range', 'Number of Students'], [
      ['0–10', '5'], ['10–20', '12'], ['20–30', '18'], ['30–40', '25'], ['40–50', '10'],
    ]),
    // Q31–35: loco shed overhaul table
    31: table('Loco shed overhauls — FY 2025–26', ['Shed', 'Electric', 'Diesel', 'Spares Cost (₹ Cr)', 'Avg. Turnaround (Days)'], [
      ['Ghaziabad (GZB)', '140', '20', '48.0', '12'],
      ['Bhusawal (BSL)', '115', '35', '45.0', '14'],
      ['Itarsi (ET)', '90', '60', '51.0', '15'],
      ['Tughlakabad (TKD)', '125', '25', '42.0', '11'],
      ['Lallaguda (LGD)', '130', '10', '39.0', '10'],
    ]),
    32: table('Loco shed overhauls — FY 2025–26', ['Shed', 'Electric', 'Diesel', 'Spares Cost (₹ Cr)', 'Avg. Turnaround (Days)'], [
      ['Ghaziabad (GZB)', '140', '20', '48.0', '12'],
      ['Bhusawal (BSL)', '115', '35', '45.0', '14'],
      ['Itarsi (ET)', '90', '60', '51.0', '15'],
      ['Tughlakabad (TKD)', '125', '25', '42.0', '11'],
      ['Lallaguda (LGD)', '130', '10', '39.0', '10'],
    ]),
    33: table('Loco shed overhauls — FY 2025–26', ['Shed', 'Electric', 'Diesel', 'Spares Cost (₹ Cr)', 'Avg. Turnaround (Days)'], [
      ['Ghaziabad (GZB)', '140', '20', '48.0', '12'],
      ['Bhusawal (BSL)', '115', '35', '45.0', '14'],
      ['Itarsi (ET)', '90', '60', '51.0', '15'],
      ['Tughlakabad (TKD)', '125', '25', '42.0', '11'],
      ['Lallaguda (LGD)', '130', '10', '39.0', '10'],
    ]),
    34: table('Loco shed overhauls — FY 2025–26', ['Shed', 'Electric', 'Diesel', 'Spares Cost (₹ Cr)', 'Avg. Turnaround (Days)'], [
      ['Ghaziabad (GZB)', '140', '20', '48.0', '12'],
      ['Bhusawal (BSL)', '115', '35', '45.0', '14'],
      ['Itarsi (ET)', '90', '60', '51.0', '15'],
      ['Tughlakabad (TKD)', '125', '25', '42.0', '11'],
      ['Lallaguda (LGD)', '130', '10', '39.0', '10'],
    ]),
    35: table('Loco shed overhauls — FY 2025–26', ['Shed', 'Electric', 'Diesel', 'Spares Cost (₹ Cr)', 'Avg. Turnaround (Days)'], [
      ['Ghaziabad (GZB)', '140', '20', '48.0', '12'],
      ['Bhusawal (BSL)', '115', '35', '45.0', '14'],
      ['Itarsi (ET)', '90', '60', '51.0', '15'],
      ['Tughlakabad (TKD)', '125', '25', '42.0', '11'],
      ['Lallaguda (LGD)', '130', '10', '39.0', '10'],
    ]),
    // Q36–38: wagon dispatch pie chart (central angles)
    36: pie('Monthly wagon dispatches — 2,400 wagons', [
      { label: 'Coal', value: 30, color: blue },
      { label: 'Iron Ore', value: 20, color: amber },
      { label: 'Food Grains', value: 17.5, color: green },
      { label: 'Cement', value: 15, color: purple },
      { label: 'Fertilizers', value: 17.5, color: red },
    ]),
    37: pie('Monthly wagon dispatches — 2,400 wagons', [
      { label: 'Coal', value: 30, color: blue },
      { label: 'Iron Ore', value: 20, color: amber },
      { label: 'Food Grains', value: 17.5, color: green },
      { label: 'Cement', value: 15, color: purple },
      { label: 'Fertilizers', value: 17.5, color: red },
    ]),
    38: pie('Monthly wagon dispatches — 2,400 wagons', [
      { label: 'Coal', value: 30, color: blue },
      { label: 'Iron Ore', value: 20, color: amber },
      { label: 'Food Grains', value: 17.5, color: green },
      { label: 'Cement', value: 15, color: purple },
      { label: 'Fertilizers', value: 17.5, color: red },
    ]),
    39: curve(),
    // Venn2View expects ONLY counts: Signal only 55, both 50, Track only 45
    // (totals 105 and 95, neither 30, surveyed 180 — shown in its caption).
    40: venn2('Apprentices passing technical tests — 180', 55, 50, 45, 30, 'Signal Engineering', 'Track Maintenance', 180),
    // Q41–43: freight-rake scatter plot (x = trailing load, y = corridor speed)
    41: rakeScatterSpec,
    42: rakeScatterSpec,
    43: rakeScatterSpec,
    // Q57–58: three-mode commuter survey
    57: venn3('Commute modes of 250 railway commuters', {
      labels: { a: 'Suburban', b: 'Metro', c: 'Feeder Bus' },
      values: { aOnly: 80, bOnly: 45, cOnly: 30, abOnly: 30, acOnly: 15, bcOnly: 20, all: 15, none: 15 },
    }),
    58: venn3('Commute modes of 250 railway commuters', {
      labels: { a: 'Suburban', b: 'Metro', c: 'Feeder Bus' },
      values: { aOnly: 80, bOnly: 45, cOnly: 30, abOnly: 30, acOnly: 15, bcOnly: 20, all: 15, none: 15 },
    }),
    // Q59–60: quarterly revenue and punctuality table
    59: table('Quarterly revenue and punctuality by zone', ['Zone', 'Q1 (₹ Cr)', 'Q2 (₹ Cr)', 'Q3 (₹ Cr)', 'Q4 (₹ Cr)', 'Avg. Punctuality (%)'], [
      ['Northern (NR)', '420', '450', '510', '480', '88%'],
      ['Southern (SR)', '380', '400', '440', '420', '92%'],
      ['Eastern (ER)', '310', '330', '390', '370', '84%'],
      ['Western (WR)', '460', '490', '540', '510', '90%'],
      ['Central (CR)', '430', '430', '520', '470', '86%'],
    ]),
    60: table('Quarterly revenue and punctuality by zone', ['Zone', 'Q1 (₹ Cr)', 'Q2 (₹ Cr)', 'Q3 (₹ Cr)', 'Q4 (₹ Cr)', 'Avg. Punctuality (%)'], [
      ['Northern (NR)', '420', '450', '510', '480', '88%'],
      ['Southern (SR)', '380', '400', '440', '420', '92%'],
      ['Eastern (ER)', '310', '330', '390', '370', '84%'],
      ['Western (WR)', '460', '490', '540', '510', '90%'],
      ['Central (CR)', '430', '430', '520', '470', '86%'],
    ]),
    // Q44–56 and Q61–100: text-only.
  },

}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
