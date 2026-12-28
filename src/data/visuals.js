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

// Day 2 Q35–38: freight-train scatter plot. The directions give the quadrant
// totals (I=210, II=60, III=240, IV=90 of 600), so the plot shows 60
// representative points — each representing 10 trains — in the same quadrant
// proportions (21 / 6 / 24 / 9), split by x = 30 and y = 750 m.
function freightScatter() {
  let seed = 7
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { label: 'Quadrant I', color: blue, count: 21, xMin: 0.64, xMax: 0.97, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant II', color: red, count: 6, xMin: 0.04, xMax: 0.56, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant III', color: green, count: 24, xMin: 0.04, xMax: 0.56, yMin: 0.05, yMax: 0.71 },
    { label: 'Quadrant IV', color: amber, count: 9, xMin: 0.64, xMax: 0.97, yMin: 0.05, yMax: 0.71 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < group.count; i++) {
      points.push([
        group.xMin + rand() * (group.xMax - group.xMin),
        group.yMin + rand() * (group.yMax - group.yMin),
        group.color,
      ])
    }
  }
  return scatter('Scatter plot — train load vs braking distance (600 trains)', points, null, {
    xTicks: ['0', '10', '20', '30', '40', '50'],
    yTicks: ['0', '250', '500', '750', '1000'],
    xLabel: 'Train load (x, in ’00 tonnes)',
    yLabel: 'Braking distance (y, metres)',
    thresholdX: 0.6,
    thresholdXLabel: 'x = 30',
    thresholdY: 0.75,
    thresholdLabel: 'y = 750 m',
    legend: groups.map(({ label, color }) => ({ label, color })),
    note: 'Schematic plot — each point represents 10 trains (60 shown of 600), in the same quadrant proportions given in the directions.',
  })
}

const freightScatterSpec = freightScatter()

// Day 3 Q35–38: locomotive-trip scatter plot. The directions give the quadrant
// totals (I=110, II=140, III=100, IV=150 of 500), so the plot shows 50
// representative points — each representing 10 trips — in the same quadrant
// proportions (11 / 14 / 10 / 15), split by x = 35 and y = 12.
function locoScatter() {
  let seed = 11
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { label: 'Quadrant I', color: blue, count: 11, xMin: 0.74, xMax: 0.97, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant II', color: red, count: 14, xMin: 0.04, xMax: 0.66, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant III', color: green, count: 10, xMin: 0.04, xMax: 0.66, yMin: 0.05, yMax: 0.71 },
    { label: 'Quadrant IV', color: amber, count: 15, xMin: 0.74, xMax: 0.97, yMin: 0.05, yMax: 0.71 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < group.count; i++) {
      points.push([
        group.xMin + rand() * (group.xMax - group.xMin),
        group.yMin + rand() * (group.yMax - group.yMin),
        group.color,
      ])
    }
  }
  return scatter('Scatter plot — trailing load vs specific energy (500 trips)', points, null, {
    xTicks: ['0', '10', '20', '35', '45', '50'],
    yTicks: ['0', '4', '8', '12', '16', '20'],
    xLabel: 'Gross Trailing Load (x, in \u201900 tonnes)',
    yLabel: 'Specific Energy (y, kWh per 1,000 GTKM)',
    thresholdX: 0.7,
    thresholdXLabel: 'x = 35',
    thresholdY: 0.6,
    thresholdLabel: 'y = 12',
    legend: groups.map(({ label, color }) => ({ label, color })),
    note: 'Schematic plot — each point represents 10 trips (50 shown of 500), in the same quadrant proportions given in the directions.',
  })
}

const locoScatterSpec = locoScatter()

// Day 4 Q34: freight-run scatter plot. The directions give the quadrant
// totals (I=140, II=40, III=160, IV=60 of 400), so the plot shows 40
// representative points — each representing 10 runs — in the same quadrant
// proportions (14 / 4 / 16 / 6), split by x = 30 and y = 4.
function freightRunsScatter() {
  let seed = 19
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { label: 'Quadrant I', color: blue, count: 14, xMin: 0.64, xMax: 0.97, yMin: 0.72, yMax: 0.97 },
    { label: 'Quadrant II', color: red, count: 4, xMin: 0.04, xMax: 0.56, yMin: 0.72, yMax: 0.97 },
    { label: 'Quadrant III', color: green, count: 16, xMin: 0.04, xMax: 0.56, yMin: 0.05, yMax: 0.58 },
    { label: 'Quadrant IV', color: amber, count: 6, xMin: 0.64, xMax: 0.97, yMin: 0.05, yMax: 0.58 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < group.count; i++) {
      points.push([
        group.xMin + rand() * (group.xMax - group.xMin),
        group.yMin + rand() * (group.yMax - group.yMin),
        group.color,
      ])
    }
  }
  return scatter('Scatter plot — load vs fuel use (400 freight runs)', points, null, {
    xTicks: ['0', '10', '20', '30', '40', '50'],
    yTicks: ['0', '1', '2', '3', '4', '5', '6'],
    xLabel: 'Load (x, in ’00 tonnes)',
    yLabel: 'Fuel Use (y, in L/km)',
    thresholdX: 0.6,
    thresholdXLabel: 'x = 30',
    thresholdY: 2 / 3,
    thresholdLabel: 'y = 4',
    legend: groups.map(({ label, color }) => ({ label, color })),
    note: 'Schematic plot — each point represents 10 runs (40 shown of 400), in the same quadrant proportions given in the directions.',
  })
}

const freightRunsScatterSpec = freightRunsScatter()

// Day 5 Q34: EMU-service scatter plot. The directions give the quadrant
// totals (I=160, II=40, III=210, IV=90 of 500), so the plot shows 50
// representative points — each representing 10 services — in the same
// quadrant proportions (16 / 4 / 21 / 9), split by x = 80 and y = 45.
function emuScatter() {
  let seed = 23
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { label: 'Quadrant I', color: blue, count: 16, xMin: 0.84, xMax: 0.97, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant II', color: red, count: 4, xMin: 0.04, xMax: 0.76, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant III', color: green, count: 21, xMin: 0.04, xMax: 0.76, yMin: 0.05, yMax: 0.71 },
    { label: 'Quadrant IV', color: amber, count: 9, xMin: 0.84, xMax: 0.97, yMin: 0.05, yMax: 0.71 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < group.count; i++) {
      points.push([
        group.xMin + rand() * (group.xMax - group.xMin),
        group.yMin + rand() * (group.yMax - group.yMin),
        group.color,
      ])
    }
  }
  return scatter('Scatter plot — passenger load vs dwell time (500 EMU services)', points, null, {
    xTicks: ['0', '20', '40', '60', '80', '100'],
    yTicks: ['0', '15', '30', '45', '60'],
    xLabel: 'Passenger Load (x, in %)',
    yLabel: 'Dwell Time (y, in seconds)',
    thresholdX: 0.8,
    thresholdXLabel: 'x = 80',
    thresholdY: 0.75,
    thresholdLabel: 'y = 45',
    legend: groups.map(({ label, color }) => ({ label, color })),
    note: 'Schematic plot — each point represents 10 services (50 shown of 500), in the same quadrant proportions given in the directions.',
  })
}

const emuScatterSpec = emuScatter()

// Day 6 Q34: freight-trip scatter plot. The directions give the quadrant
// totals (I=80, II=120, III=80, IV=120 of 400), so the plot shows 40
// representative points — each representing 10 trips — in the same quadrant
// proportions (8 / 12 / 8 / 12), split by x = 60 and y = 15.
function freightTripsScatter() {
  let seed = 31
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const groups = [
    { label: 'Quadrant I', color: blue, count: 8, xMin: 0.64, xMax: 0.97, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant II', color: red, count: 12, xMin: 0.04, xMax: 0.56, yMin: 0.79, yMax: 0.97 },
    { label: 'Quadrant III', color: green, count: 8, xMin: 0.04, xMax: 0.56, yMin: 0.05, yMax: 0.71 },
    { label: 'Quadrant IV', color: amber, count: 12, xMin: 0.64, xMax: 0.97, yMin: 0.05, yMax: 0.71 },
  ]
  const points = []
  for (const group of groups) {
    for (let i = 0; i < group.count; i++) {
      points.push([
        group.xMin + rand() * (group.xMax - group.xMin),
        group.yMin + rand() * (group.yMax - group.yMin),
        group.color,
      ])
    }
  }
  return scatter('Scatter plot — speed vs delay (400 freight trips)', points, null, {
    xTicks: ['0', '20', '40', '60', '80', '100'],
    yTicks: ['0', '5', '10', '15', '20'],
    xLabel: 'Speed (x, in km/h)',
    yLabel: 'Delay (y, in mins)',
    thresholdX: 0.6,
    thresholdXLabel: 'x = 60',
    thresholdY: 0.75,
    thresholdLabel: 'y = 15',
    legend: groups.map(({ label, color }) => ({ label, color })),
    note: 'Schematic plot — each point represents 10 trips (40 shown of 400), in the same quadrant proportions given in the directions.',
  })
}

const freightTripsScatterSpec = freightTripsScatter()

const salesTable = table('Sales of three days', ['Day', 'Sales (units)'], [
  ['Monday', '120'], ['Tuesday', '150'], ['Wednesday', '180'],
])
const salesBar = bar('Sales of three days', ['Mon', 'Tue', 'Wed'], [120, 150, 180], 'units')
const tempsLine = line('Temperature over four days', ['Day 1', 'Day 2', 'Day 3', 'Day 4'], [20, 24, 30, 26], '°C')

export const VISUALS = {
  'station-master:day-1': {
    // Q25–26: statistics tables
    25: table('Daily ticket sales — grouped frequency', ['Class interval', 'Frequency'], [
      ['0–8', '2'], ['8–16', '4'], ['16–24', '7'], ['24–32', '5'], ['32–40', '3'], ['40–48', '6'],
    ]),
    26: table('Marks distribution of students', ['Marks Range', 'Number of Students'], [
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
  'station-master:day-2': {
    // Q26: grouped-frequency table
    26: table('Mean of a grouped frequency distribution', ['Class interval', 'Frequency'], [
      ['20–30', '49'], ['30–40', '19'], ['40–50', '25'], ['50–60', '21'], ['60–70', 'X'],
    ]),
    // Q31–34: divisional operational table
    31: table('Divisional operations — Q2 FY 2025–26', ['Railway Division', 'Total Scheduled Trains', 'Punctuality (%)', 'Avg. Delay per Delayed Train (mins)', 'Daily Footfall (’000s)'], [
      ['Bengaluru (SBC)', '600', '85%', '18', '420'],
      ['Secunderabad (SC)', '750', '80%', '24', '540'],
      ['Chennai (MAS)', '800', '90%', '15', '610'],
      ['Mumbai Central (BCT)', '900', '88%', '20', '780'],
      ['Howrah (HWH)', '700', '75%', '30', '650'],
    ]),
    32: table('Divisional operations — Q2 FY 2025–26', ['Railway Division', 'Total Scheduled Trains', 'Punctuality (%)', 'Avg. Delay per Delayed Train (mins)', 'Daily Footfall (’000s)'], [
      ['Bengaluru (SBC)', '600', '85%', '18', '420'],
      ['Secunderabad (SC)', '750', '80%', '24', '540'],
      ['Chennai (MAS)', '800', '90%', '15', '610'],
      ['Mumbai Central (BCT)', '900', '88%', '20', '780'],
      ['Howrah (HWH)', '700', '75%', '30', '650'],
    ]),
    33: table('Divisional operations — Q2 FY 2025–26', ['Railway Division', 'Total Scheduled Trains', 'Punctuality (%)', 'Avg. Delay per Delayed Train (mins)', 'Daily Footfall (’000s)'], [
      ['Bengaluru (SBC)', '600', '85%', '18', '420'],
      ['Secunderabad (SC)', '750', '80%', '24', '540'],
      ['Chennai (MAS)', '800', '90%', '15', '610'],
      ['Mumbai Central (BCT)', '900', '88%', '20', '780'],
      ['Howrah (HWH)', '700', '75%', '30', '650'],
    ]),
    34: table('Divisional operations — Q2 FY 2025–26', ['Railway Division', 'Total Scheduled Trains', 'Punctuality (%)', 'Avg. Delay per Delayed Train (mins)', 'Daily Footfall (’000s)'], [
      ['Bengaluru (SBC)', '600', '85%', '18', '420'],
      ['Secunderabad (SC)', '750', '80%', '24', '540'],
      ['Chennai (MAS)', '800', '90%', '15', '610'],
      ['Mumbai Central (BCT)', '900', '88%', '20', '780'],
      ['Howrah (HWH)', '700', '75%', '30', '650'],
    ]),
    // Q35–38: freight-train scatter plot (x = load, y = braking distance)
    35: freightScatterSpec,
    36: freightScatterSpec,
    37: freightScatterSpec,
    38: freightScatterSpec,
    // Q39–41: normal distribution curve
    39: curve(),
    40: curve(),
    41: curve(),
    // Q42–44: three-set Venn diagram
    42: venn3('Digital-readiness certifications — 400 supervisors', {
      labels: { a: 'Automated Signalling (A)', b: 'Crew Management (B)', c: 'Freight Ops (C)' },
      values: { aOnly: 100, bOnly: 65, cOnly: 55, abOnly: 55, acOnly: 35, bcOnly: 40, all: 30, none: 20 },
    }),
    43: venn3('Digital-readiness certifications — 400 supervisors', {
      labels: { a: 'Automated Signalling (A)', b: 'Crew Management (B)', c: 'Freight Ops (C)' },
      values: { aOnly: 100, bOnly: 65, cOnly: 55, abOnly: 55, acOnly: 35, bcOnly: 40, all: 30, none: 20 },
    }),
    44: venn3('Digital-readiness certifications — 400 supervisors', {
      labels: { a: 'Automated Signalling (A)', b: 'Crew Management (B)', c: 'Freight Ops (C)' },
      values: { aOnly: 100, bOnly: 65, cOnly: 55, abOnly: 55, acOnly: 35, bcOnly: 40, all: 30, none: 20 },
    }),
    // Q45–60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-3': {
    // Q31–34: zonal operational table
    31: table('Zonal operations — Q3 FY 2025–26', ['Railway Zone', 'Wagons Dispatched', 'Avg. Turnaround (hrs)', 'Damaged Rate (%)', 'Revenue (₹ Cr)'], [
      ['South Western (SWR)', '1,200', '36', '2.5%', '480'],
      ['South Central (SCR)', '1,500', '40', '3.0%', '620'],
      ['Southern (SR)', '1,000', '32', '2.0%', '410'],
      ['Central (CR)', '1,800', '44', '3.5%', '750'],
      ['Eastern (ER)', '1,600', '48', '4.0%', '690'],
    ]),
    32: table('Zonal operations — Q3 FY 2025–26', ['Railway Zone', 'Wagons Dispatched', 'Avg. Turnaround (hrs)', 'Damaged Rate (%)', 'Revenue (₹ Cr)'], [
      ['South Western (SWR)', '1,200', '36', '2.5%', '480'],
      ['South Central (SCR)', '1,500', '40', '3.0%', '620'],
      ['Southern (SR)', '1,000', '32', '2.0%', '410'],
      ['Central (CR)', '1,800', '44', '3.5%', '750'],
      ['Eastern (ER)', '1,600', '48', '4.0%', '690'],
    ]),
    33: table('Zonal operations — Q3 FY 2025–26', ['Railway Zone', 'Wagons Dispatched', 'Avg. Turnaround (hrs)', 'Damaged Rate (%)', 'Revenue (₹ Cr)'], [
      ['South Western (SWR)', '1,200', '36', '2.5%', '480'],
      ['South Central (SCR)', '1,500', '40', '3.0%', '620'],
      ['Southern (SR)', '1,000', '32', '2.0%', '410'],
      ['Central (CR)', '1,800', '44', '3.5%', '750'],
      ['Eastern (ER)', '1,600', '48', '4.0%', '690'],
    ]),
    34: table('Zonal operations — Q3 FY 2025–26', ['Railway Zone', 'Wagons Dispatched', 'Avg. Turnaround (hrs)', 'Damaged Rate (%)', 'Revenue (₹ Cr)'], [
      ['South Western (SWR)', '1,200', '36', '2.5%', '480'],
      ['South Central (SCR)', '1,500', '40', '3.0%', '620'],
      ['Southern (SR)', '1,000', '32', '2.0%', '410'],
      ['Central (CR)', '1,800', '44', '3.5%', '750'],
      ['Eastern (ER)', '1,600', '48', '4.0%', '690'],
    ]),
    // Q35–38: locomotive-trip scatter plot (x = trailing load, y = specific energy)
    35: locoScatterSpec,
    36: locoScatterSpec,
    37: locoScatterSpec,
    38: locoScatterSpec,
    // Q39–41: normal distribution curve
    39: curve(),
    40: curve(),
    41: curve(),
    // Q42–44: three-set Venn diagram
    42: venn3('Languages known — 500 station staff', {
      labels: { a: 'Hindi (H)', b: 'English (E)', c: 'Kannada (K)' },
      values: { aOnly: 120, bOnly: 90, cOnly: 70, abOnly: 70, acOnly: 30, bcOnly: 40, all: 40, none: 40 },
    }),
    43: venn3('Languages known — 500 station staff', {
      labels: { a: 'Hindi (H)', b: 'English (E)', c: 'Kannada (K)' },
      values: { aOnly: 120, bOnly: 90, cOnly: 70, abOnly: 70, acOnly: 30, bcOnly: 40, all: 40, none: 40 },
    }),
    44: venn3('Languages known — 500 station staff', {
      labels: { a: 'Hindi (H)', b: 'English (E)', c: 'Kannada (K)' },
      values: { aOnly: 120, bOnly: 90, cOnly: 70, abOnly: 70, acOnly: 30, bcOnly: 40, all: 40, none: 40 },
    }),
    // Q45–60: Data Sufficiency / Data Arrangement — pure text.
    // (Legacy Q37–38 pie below is retained for dormant reference only.)
    _legacy38: pie('Workshop expenditure — ₹720 Crore', [
      { label: 'Traction Power', value: 35, color: blue },
      { label: 'Rolling Stock Spares', value: 25, color: amber },
      { label: 'Staff Allowances', value: 20, color: green },
      { label: 'Track Tools & Testing', value: 12.5, color: purple },
      { label: 'Safety Gear', value: 7.5, color: red },
    ]),
    37: pie('Workshop expenditure — ₹720 Crore', [
      { label: 'Traction Power', value: 35, color: blue },
      { label: 'Rolling Stock Spares', value: 25, color: amber },
      { label: 'Staff Allowances', value: 20, color: green },
      { label: 'Track Tools & Testing', value: 12.5, color: purple },
      { label: 'Safety Gear', value: 7.5, color: red },
    ]),
    38: pie('Workshop expenditure — ₹720 Crore', [
      { label: 'Traction Power', value: 35, color: blue },
      { label: 'Rolling Stock Spares', value: 25, color: amber },
      { label: 'Staff Allowances', value: 20, color: green },
      { label: 'Track Tools & Testing', value: 12.5, color: purple },
      { label: 'Safety Gear', value: 7.5, color: red },
    ]),
    39: curve(),
    40: venn2('Medium preferences — 300 candidates', 120, 55, 90, 35, 'English', 'Hindi', 300),
    // Q41–43: coaching depot overhaul caselet (400 coaches)
    41: table('Coaches overhauled by category — 400 total', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    42: table('Coaches overhauled by category — 400 total', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    43: table('Coaches overhauled by category — 400 total', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    // Q44–Q60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-4': {
    // Q31–34: text caselet — pure text (directions carry the caselet).
    // Q35–38: station traffic and revenue table
    35: table('Daily passenger traffic and ticket revenue — Q4 FY 2025–26', ['Station', 'Daily Passengers (\'000s)', 'Ticket Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Alpha (ALP)', '120', '84', '90%'],
      ['Beta (BET)', '150', '105', '84%'],
      ['Gamma (GAM)', '90', '63', '88%'],
      ['Delta (DEL)', '180', '126', '80%'],
      ['Epsilon (EPS)', '160', '112', '86%'],
    ]),
    36: table('Daily passenger traffic and ticket revenue — Q4 FY 2025–26', ['Station', 'Daily Passengers (\'000s)', 'Ticket Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Alpha (ALP)', '120', '84', '90%'],
      ['Beta (BET)', '150', '105', '84%'],
      ['Gamma (GAM)', '90', '63', '88%'],
      ['Delta (DEL)', '180', '126', '80%'],
      ['Epsilon (EPS)', '160', '112', '86%'],
    ]),
    37: table('Daily passenger traffic and ticket revenue — Q4 FY 2025–26', ['Station', 'Daily Passengers (\'000s)', 'Ticket Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Alpha (ALP)', '120', '84', '90%'],
      ['Beta (BET)', '150', '105', '84%'],
      ['Gamma (GAM)', '90', '63', '88%'],
      ['Delta (DEL)', '180', '126', '80%'],
      ['Epsilon (EPS)', '160', '112', '86%'],
    ]),
    38: table('Daily passenger traffic and ticket revenue — Q4 FY 2025–26', ['Station', 'Daily Passengers (\'000s)', 'Ticket Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Alpha (ALP)', '120', '84', '90%'],
      ['Beta (BET)', '150', '105', '84%'],
      ['Gamma (GAM)', '90', '63', '88%'],
      ['Delta (DEL)', '180', '126', '80%'],
      ['Epsilon (EPS)', '160', '112', '86%'],
    ]),
    // Q39–42: monthly freight load line graph
    39: line('Monthly freight load — Jan–Jun 2026', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [12.4, 14.2, 15.8, 13.8, 16.1, 17.5], 'MT'),
    40: line('Monthly freight load — Jan–Jun 2026', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [12.4, 14.2, 15.8, 13.8, 16.1, 17.5], 'MT'),
    41: line('Monthly freight load — Jan–Jun 2026', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [12.4, 14.2, 15.8, 13.8, 16.1, 17.5], 'MT'),
    42: line('Monthly freight load — Jan–Jun 2026', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [12.4, 14.2, 15.8, 13.8, 16.1, 17.5], 'MT'),
    // Q43–45: freight-run scatter plot (x = load, y = fuel use)
    43: freightRunsScatterSpec,
    44: freightRunsScatterSpec,
    45: freightRunsScatterSpec,
    // Q46–47: normal distribution curve
    46: curve(),
    47: curve(),
    // Q48–50: station-amenities Venn region counts (given as exclusive regions; total surveyed/none not stated, so shown as a counts table)
    48: table('Station amenities survey — region counts', ['Category', 'Passengers'], [
      ['Only WiFi (W)', '120'], ['Only Reserved Seating (R)', '150'], ['Only Catering (C)', '110'],
      ['W & R only', '45'], ['W & C only', '30'], ['R & C only', '35'], ['All three (W, R & C)', '18'],
    ]),
    49: table('Station amenities survey — region counts', ['Category', 'Passengers'], [
      ['Only WiFi (W)', '120'], ['Only Reserved Seating (R)', '150'], ['Only Catering (C)', '110'],
      ['W & R only', '45'], ['W & C only', '30'], ['R & C only', '35'], ['All three (W, R & C)', '18'],
    ]),
    50: table('Station amenities survey — region counts', ['Category', 'Passengers'], [
      ['Only WiFi (W)', '120'], ['Only Reserved Seating (R)', '150'], ['Only Catering (C)', '110'],
      ['W & R only', '45'], ['W & C only', '30'], ['R & C only', '35'], ['All three (W, R & C)', '18'],
    ]),
    // Q51–Q60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-5': {
    // Q31–33: terminal freight tonnage and revenue table
    31: table('Monthly freight tonnage and handling revenue — Q1 FY 2026–27', ['Terminal', 'Freight Tonnage (\'000 t)', 'Revenue (₹ Lakhs)', 'On-Time Dispatch (%)'], [
      ['North Hub (NH)', '200', '140', '88%'],
      ['South Hub (SH)', '250', '175', '82%'],
      ['East Hub (EH)', '150', '105', '90%'],
      ['West Hub (WH)', '300', '210', '84%'],
      ['Central Hub (CH)', '100', '70', '92%'],
    ]),
    32: table('Monthly freight tonnage and handling revenue — Q1 FY 2026–27', ['Terminal', 'Freight Tonnage (\'000 t)', 'Revenue (₹ Lakhs)', 'On-Time Dispatch (%)'], [
      ['North Hub (NH)', '200', '140', '88%'],
      ['South Hub (SH)', '250', '175', '82%'],
      ['East Hub (EH)', '150', '105', '90%'],
      ['West Hub (WH)', '300', '210', '84%'],
      ['Central Hub (CH)', '100', '70', '92%'],
    ]),
    33: table('Monthly freight tonnage and handling revenue — Q1 FY 2026–27', ['Terminal', 'Freight Tonnage (\'000 t)', 'Revenue (₹ Lakhs)', 'On-Time Dispatch (%)'], [
      ['North Hub (NH)', '200', '140', '88%'],
      ['South Hub (SH)', '250', '175', '82%'],
      ['East Hub (EH)', '150', '105', '90%'],
      ['West Hub (WH)', '300', '210', '84%'],
      ['Central Hub (CH)', '100', '70', '92%'],
    ]),
    // Q34: EMU-service scatter plot (x = passenger load, y = dwell time)
    34: emuScatterSpec,
    // Q35: normal distribution curve
    35: curve(),
    // Q36–Q60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-6': {
    // Q31–33: metro corridor boarding and revenue table
    31: table('Monthly passenger boarding and ticket revenue — Q2 FY 2026–27', ['Corridor', 'Passengers (\'000s)', 'Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Blue Line', '300', '180', '94%'],
      ['Red Line', '200', '120', '90%'],
      ['Green Line', '150', '90', '92%'],
      ['Yellow Line', '250', '150', '96%'],
      ['Purple Line', '100', '60', '88%'],
    ]),
    32: table('Monthly passenger boarding and ticket revenue — Q2 FY 2026–27', ['Corridor', 'Passengers (\'000s)', 'Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Blue Line', '300', '180', '94%'],
      ['Red Line', '200', '120', '90%'],
      ['Green Line', '150', '90', '92%'],
      ['Yellow Line', '250', '150', '96%'],
      ['Purple Line', '100', '60', '88%'],
    ]),
    33: table('Monthly passenger boarding and ticket revenue — Q2 FY 2026–27', ['Corridor', 'Passengers (\'000s)', 'Revenue (₹ Lakhs)', 'On-Time Rate (%)'], [
      ['Blue Line', '300', '180', '94%'],
      ['Red Line', '200', '120', '90%'],
      ['Green Line', '150', '90', '92%'],
      ['Yellow Line', '250', '150', '96%'],
      ['Purple Line', '100', '60', '88%'],
    ]),
    // Q34: freight-trip scatter plot (x = speed, y = delay)
    34: freightTripsScatterSpec,
    // Q35: normal distribution curve
    35: curve(),
    // Q41–42: three-set Venn diagram
    41: venn3('Apps known — 200 railway staff', {
      labels: { a: 'App A', b: 'App B', c: 'App C' },
      values: { aOnly: 60, bOnly: 30, cOnly: 30, abOnly: 30, acOnly: 10, bcOnly: 20, all: 10, none: 10 },
    }),
    42: venn3('Apps known — 200 railway staff', {
      labels: { a: 'App A', b: 'App B', c: 'App C' },
      values: { aOnly: 60, bOnly: 30, cOnly: 30, abOnly: 30, acOnly: 10, bcOnly: 20, all: 10, none: 10 },
    }),
    // Q36–40, Q43–Q60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-7': {
    // Q31–35: commodity freight table
    31: table('Freight by commodity group — October 2025', ['Commodity', 'Tonnage (Lakh T)', 'Revenue (₹ Cr)', 'Lead (km)', 'Wagons (k)'], [
      ['Coal & Coke', '640', '6,720', '520', '98'],
      ['Iron Ore', '160', '1,440', '410', '24.5'],
      ['Cement & Clinker', '125', '1,375', '580', '19'],
      ['Food Grains', '75', '975', '1,150', '12.5'],
      ['Containerized', '100', '1,190', '890', '16'],
    ]),
    32: table('Freight by commodity group — October 2025', ['Commodity', 'Tonnage (Lakh T)', 'Revenue (₹ Cr)', 'Lead (km)', 'Wagons (k)'], [
      ['Coal & Coke', '640', '6,720', '520', '98'],
      ['Iron Ore', '160', '1,440', '410', '24.5'],
      ['Cement & Clinker', '125', '1,375', '580', '19'],
      ['Food Grains', '75', '975', '1,150', '12.5'],
      ['Containerized', '100', '1,190', '890', '16'],
    ]),
    33: table('Freight by commodity group — October 2025', ['Commodity', 'Tonnage (Lakh T)', 'Revenue (₹ Cr)', 'Lead (km)', 'Wagons (k)'], [
      ['Coal & Coke', '640', '6,720', '520', '98'],
      ['Iron Ore', '160', '1,440', '410', '24.5'],
      ['Cement & Clinker', '125', '1,375', '580', '19'],
      ['Food Grains', '75', '975', '1,150', '12.5'],
      ['Containerized', '100', '1,190', '890', '16'],
    ]),
    34: table('Freight by commodity group — October 2025', ['Commodity', 'Tonnage (Lakh T)', 'Revenue (₹ Cr)', 'Lead (km)', 'Wagons (k)'], [
      ['Coal & Coke', '640', '6,720', '520', '98'],
      ['Iron Ore', '160', '1,440', '410', '24.5'],
      ['Cement & Clinker', '125', '1,375', '580', '19'],
      ['Food Grains', '75', '975', '1,150', '12.5'],
      ['Containerized', '100', '1,190', '890', '16'],
    ]),
    35: table('Freight by commodity group — October 2025', ['Commodity', 'Tonnage (Lakh T)', 'Revenue (₹ Cr)', 'Lead (km)', 'Wagons (k)'], [
      ['Coal & Coke', '640', '6,720', '520', '98'],
      ['Iron Ore', '160', '1,440', '410', '24.5'],
      ['Cement & Clinker', '125', '1,375', '580', '19'],
      ['Food Grains', '75', '975', '1,150', '12.5'],
      ['Containerized', '100', '1,190', '890', '16'],
    ]),
    // Q36–38: pension/welfare pie chart (144°, 72°, 63°, 45°, 36°)
    36: pie('Pension and welfare fund — ₹2,400 Crore', [
      { label: 'Superannuation Pension', value: 40, color: blue },
      { label: 'Family Pension', value: 20, color: amber },
      { label: 'Medical & Hospital', value: 17.5, color: green },
      { label: 'Staff Quarters', value: 12.5, color: purple },
      { label: 'Education & Welfare', value: 10, color: red },
    ]),
    37: pie('Pension and welfare fund — ₹2,400 Crore', [
      { label: 'Superannuation Pension', value: 40, color: blue },
      { label: 'Family Pension', value: 20, color: amber },
      { label: 'Medical & Hospital', value: 17.5, color: green },
      { label: 'Staff Quarters', value: 12.5, color: purple },
      { label: 'Education & Welfare', value: 10, color: red },
    ]),
    38: pie('Pension and welfare fund — ₹2,400 Crore', [
      { label: 'Superannuation Pension', value: 40, color: blue },
      { label: 'Family Pension', value: 20, color: amber },
      { label: 'Medical & Hospital', value: 17.5, color: green },
      { label: 'Staff Quarters', value: 12.5, color: purple },
      { label: 'Education & Welfare', value: 10, color: red },
    ]),
    39: curve(),
    40: venn2('Training modules — 150 probationers', 60, 45, 40, 15, 'Operating Rules', 'Commercial & Coaching', 150),
    // Q41–Q60: Data Sufficiency / Data Arrangement / geometry — pure text.
  },
  'station-master:day-8': {
    // Q31–35: zone revenue table
    31: table('Passenger bookings and revenue by zone', ['Zone', 'Passengers (Lakh)', 'Reserved (₹ Cr)', 'Unreserved (₹ Cr)', 'Online %'], [
      ['Central', '145', '340', '110', '82%'],
      ['Western', '160', '380', '120', '85%'],
      ['Northern', '110', '420', '90', '78%'],
      ['Southern', '95', '310', '75', '88%'],
      ['Eastern', '130', '250', '105', '74%'],
    ]),
    32: table('Passenger bookings and revenue by zone', ['Zone', 'Passengers (Lakh)', 'Reserved (₹ Cr)', 'Unreserved (₹ Cr)', 'Online %'], [
      ['Central', '145', '340', '110', '82%'],
      ['Western', '160', '380', '120', '85%'],
      ['Northern', '110', '420', '90', '78%'],
      ['Southern', '95', '310', '75', '88%'],
      ['Eastern', '130', '250', '105', '74%'],
    ]),
    33: table('Passenger bookings and revenue by zone', ['Zone', 'Passengers (Lakh)', 'Reserved (₹ Cr)', 'Unreserved (₹ Cr)', 'Online %'], [
      ['Central', '145', '340', '110', '82%'],
      ['Western', '160', '380', '120', '85%'],
      ['Northern', '110', '420', '90', '78%'],
      ['Southern', '95', '310', '75', '88%'],
      ['Eastern', '130', '250', '105', '74%'],
    ]),
    34: table('Passenger bookings and revenue by zone', ['Zone', 'Passengers (Lakh)', 'Reserved (₹ Cr)', 'Unreserved (₹ Cr)', 'Online %'], [
      ['Central', '145', '340', '110', '82%'],
      ['Western', '160', '380', '120', '85%'],
      ['Northern', '110', '420', '90', '78%'],
      ['Southern', '95', '310', '75', '88%'],
      ['Eastern', '130', '250', '105', '74%'],
    ]),
    35: table('Passenger bookings and revenue by zone', ['Zone', 'Passengers (Lakh)', 'Reserved (₹ Cr)', 'Unreserved (₹ Cr)', 'Online %'], [
      ['Central', '145', '340', '110', '82%'],
      ['Western', '160', '380', '120', '85%'],
      ['Northern', '110', '420', '90', '78%'],
      ['Southern', '95', '310', '75', '88%'],
      ['Eastern', '130', '250', '105', '74%'],
    ]),
    // Q36–38: signalling budget pie chart
    36: pie('Signalling project budget — ₹900 Crore', [
      { label: 'Electronic Interlocking', value: 34, color: blue },
      { label: 'Automatic Block', value: 26, color: amber },
      { label: 'Optical Fibre', value: 18, color: green },
      { label: 'Kavach ATP', value: 14, color: purple },
      { label: 'Power Supply', value: 8, color: red },
    ]),
    37: pie('Signalling project budget — ₹900 Crore', [
      { label: 'Electronic Interlocking', value: 34, color: blue },
      { label: 'Automatic Block', value: 26, color: amber },
      { label: 'Optical Fibre', value: 18, color: green },
      { label: 'Kavach ATP', value: 14, color: purple },
      { label: 'Power Supply', value: 8, color: red },
    ]),
    38: pie('Signalling project budget — ₹900 Crore', [
      { label: 'Electronic Interlocking', value: 34, color: blue },
      { label: 'Automatic Block', value: 26, color: amber },
      { label: 'Optical Fibre', value: 18, color: green },
      { label: 'Kavach ATP', value: 14, color: purple },
      { label: 'Power Supply', value: 8, color: red },
    ]),
    39: curve(),
    40: venn2('Safety tests — 240 loco pilots', 85, 65, 70, 20, 'Simulator Emergency', 'Signal Sighting', 240),
    // Q41–45: coach overhaul caselet
    41: table('Coach overhaul caselet — 400 coaches', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    42: table('Coach overhaul caselet — 400 coaches', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    43: table('Coach overhaul caselet — 400 coaches', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    44: table('Coach overhaul caselet — 400 coaches', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    45: table('Coach overhaul caselet — 400 coaches', ['Category', 'Coaches', 'Over 12 days'], [
      ['LHB AC', '180', '20%'], ['LHB Non-AC', '120', '25%'], ['ICF Conventional', '100', '60%'],
    ]),
    // Q46–Q60: Data Sufficiency / Data Arrangement — pure text.
  },
  'station-master:day-9': {
    // Q31–35: division freight table
    31: table('Freight wagon loading by division', ['Division', 'Wagons (k)', 'Load/wagon (t)', 'Detention (h)', 'Empty return'], [
      ['Asansol', '45', '64', '6.5', '38%'],
      ['Nagpur', '50', '62', '7.2', '32%'],
      ['Raipur', '60', '65', '5.8', '40%'],
      ['Waltair', '55', '60', '6.0', '42%'],
      ['Jhansi', '40', '58', '8.0', '28%'],
    ]),
    32: table('Freight wagon loading by division', ['Division', 'Wagons (k)', 'Load/wagon (t)', 'Detention (h)', 'Empty return'], [
      ['Asansol', '45', '64', '6.5', '38%'],
      ['Nagpur', '50', '62', '7.2', '32%'],
      ['Raipur', '60', '65', '5.8', '40%'],
      ['Waltair', '55', '60', '6.0', '42%'],
      ['Jhansi', '40', '58', '8.0', '28%'],
    ]),
    33: table('Freight wagon loading by division', ['Division', 'Wagons (k)', 'Load/wagon (t)', 'Detention (h)', 'Empty return'], [
      ['Asansol', '45', '64', '6.5', '38%'],
      ['Nagpur', '50', '62', '7.2', '32%'],
      ['Raipur', '60', '65', '5.8', '40%'],
      ['Waltair', '55', '60', '6.0', '42%'],
      ['Jhansi', '40', '58', '8.0', '28%'],
    ]),
    34: table('Freight wagon loading by division', ['Division', 'Wagons (k)', 'Load/wagon (t)', 'Detention (h)', 'Empty return'], [
      ['Asansol', '45', '64', '6.5', '38%'],
      ['Nagpur', '50', '62', '7.2', '32%'],
      ['Raipur', '60', '65', '5.8', '40%'],
      ['Waltair', '55', '60', '6.0', '42%'],
      ['Jhansi', '40', '58', '8.0', '28%'],
    ]),
    35: table('Freight wagon loading by division', ['Division', 'Wagons (k)', 'Load/wagon (t)', 'Detention (h)', 'Empty return'], [
      ['Asansol', '45', '64', '6.5', '38%'],
      ['Nagpur', '50', '62', '7.2', '32%'],
      ['Raipur', '60', '65', '5.8', '40%'],
      ['Waltair', '55', '60', '6.0', '42%'],
      ['Jhansi', '40', '58', '8.0', '28%'],
    ]),
    // Q36–38: fare-slab pie chart
    36: pie('Daily passenger trips — 6,00,000', [
      { label: 'Slab I (₹10)', value: 30, color: blue },
      { label: 'Slab II (₹20)', value: 25, color: amber },
      { label: 'Slab III (₹30)', value: 20, color: green },
      { label: 'Slab IV (₹40)', value: 15, color: purple },
      { label: 'Slab V (₹50)', value: 10, color: red },
    ]),
    37: pie('Daily passenger trips — 6,00,000', [
      { label: 'Slab I (₹10)', value: 30, color: blue },
      { label: 'Slab II (₹20)', value: 25, color: amber },
      { label: 'Slab III (₹30)', value: 20, color: green },
      { label: 'Slab IV (₹40)', value: 15, color: purple },
      { label: 'Slab V (₹50)', value: 10, color: red },
    ]),
    38: pie('Daily passenger trips — 6,00,000', [
      { label: 'Slab I (₹10)', value: 30, color: blue },
      { label: 'Slab II (₹20)', value: 25, color: amber },
      { label: 'Slab III (₹30)', value: 20, color: green },
      { label: 'Slab IV (₹40)', value: 15, color: purple },
      { label: 'Slab V (₹50)', value: 10, color: red },
    ]),
    39: curve(),
    40: venn2('Sports meet participation — 180 athletes', 66, 42, 50, 22, 'Track events', 'Field events', 180),
    // Q41–Q60: Data Sufficiency / Data Arrangement / geometry — pure text.
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
