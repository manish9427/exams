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
const pie = (title, slices, options = {}) => ({ type: 'pie', title, slices, ...options })
const line = (title, labels, series, options = {}) => ({ type: 'line', title, labels, series, ...options })
const venn3 = (title, data) => ({ type: 'venn3', title, labels: data.labels, values: data.values || data })

const divisionTable = () =>
  table('Daily operational metrics by division — peak week', ['Division', 'Trains Scheduled', 'On-Time Trains', 'Freight Tonnes (k)', 'Delay Incidents'], [
    ['North', '250', '220', '180', '12'],
    ['South', '200', '185', '150', '8'],
    ['East', '300', '255', '240', '18'],
    ['West', '150', '138', '130', '6'],
  ])

const budgetPie = () =>
  pie('Station modernization budget — Rs. 120 crore', [
    { label: 'Signaling', value: 25, color: blue },
    { label: 'Track Renewal', value: 30, color: amber },
    { label: 'Passenger Amenities', value: 20, color: green },
    { label: 'Yard Automation', value: 15, color: purple },
    { label: 'Safety Audits', value: 10, color: red },
  ])

const salesBar = () =>
  bar('Daily ticket-counter sales by terminal', ['Terminal A', 'Terminal B', 'Terminal C', 'Terminal D'], [480, 600, 360, 560], 'thousand Rs.')

const occupancyLine = () =>
  line(
    'Average passenger occupancy (in thousands), 2022–2026',
    ['2022', '2023', '2024', '2025', '2026'],
    [
      { label: 'Express (E)', values: [120, 132, 150, 165, 180], color: blue },
      { label: 'Suburban (S)', values: [170, 198, 210, 231, 240], color: red },
    ],
    { min: 120, max: 240, yTicks: [240, 210, 180, 150, 120] },
  )

const staffVenn = () =>
  venn3('Certifications among 200 station staff', {
    labels: { a: 'Signals (S)', b: 'Tracks (T)', c: 'Safety (F)' },
    values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
  })

export const VISUALS = {
  'station-master:day-1': {
    // Q31–34: divisions table
    31: divisionTable(),
    32: divisionTable(),
    33: divisionTable(),
    34: divisionTable(),
    // Q35–38: Rs. 120 crore modernization budget pie chart
    35: budgetPie(),
    36: budgetPie(),
    37: budgetPie(),
    38: budgetPie(),
    // Q39–42: ticket-counter sales bar chart
    39: salesBar(),
    40: salesBar(),
    41: salesBar(),
    42: salesBar(),
    // Q43–46: Express/Suburban dual line graph
    43: occupancyLine(),
    44: occupancyLine(),
    45: occupancyLine(),
    46: occupancyLine(),
    // Q47–50: Signals/Tracks/Safety Venn diagram
    47: staffVenn(),
    48: staffVenn(),
    49: staffVenn(),
    50: staffVenn(),
    // Q51–60: Data Sufficiency / Data Arrangement — pure text.
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
