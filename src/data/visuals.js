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
const pie = (title, slices) => ({ type: 'pie', title, slices })
const scatter = (title, points, trend = null) => ({ type: 'scatter', title, points, trend })
const curve = () => ({ type: 'curve', title: 'Normal (bell-shaped) distribution' })
const venn2 = (title, left, both, right, universe = null) => ({ type: 'venn2', title, left, both, right, universe })
const venn3 = (title, values) => ({ type: 'venn3', title, values })
const stacked = (title, segments) => ({ type: 'stackedBar', title, segments })

const salesTable = table('Sales of three days', ['Day', 'Sales (units)'], [
  ['Monday', '120'], ['Tuesday', '150'], ['Wednesday', '180'],
])
const salesBar = bar('Sales of three days', ['Mon', 'Tue', 'Wed'], [120, 150, 180], 'units')
const tempsLine = line('Temperature over four days', ['Day 1', 'Day 2', 'Day 3', 'Day 4'], [20, 24, 30, 26], '°C')

export const VISUALS = {
  'station-master:day-1': {
    54: {"type":"table","title":"Monthly passenger traffic (thousands)","columns":["Station","January","February","March"],"rows":[["Station A","120","135","150"],["Station B","90","110","120"],["Station C","200","190","210"],["Station D","150","160","170"]]},
    55: {"type":"table","title":"Monthly passenger traffic (thousands)","columns":["Station","January","February","March"],"rows":[["Station A","120","135","150"],["Station B","90","110","120"],["Station C","200","190","210"],["Station D","150","160","170"]]},
    56: {"type":"table","title":"Monthly passenger traffic (thousands)","columns":["Station","January","February","March"],"rows":[["Station A","120","135","150"],["Station B","90","110","120"],["Station C","200","190","210"],["Station D","150","160","170"]]},
    57: {"type":"venn2","title":"Preferred beverage — 100 passengers","left":40,"both":20,"right":30,"universe":10},
    58: {"type":"venn2","title":"Preferred beverage — 100 passengers","left":40,"both":20,"right":30,"universe":10},
  },
  'station-master:day-2': {
    31: table('Marks of four students', ['Student', 'Marks'], [['A', '70'], ['B', '80'], ['C', '90'], ['D', '60']]),
    32: table('Marks of four students', ['Student', 'Marks'], [['A', '70'], ['B', '80'], ['C', '90'], ['D', '60']]),
    33: pie('Distribution of a total', [{ label: 'Given sector', angle: 108, color: blue }, { label: 'Rest', angle: 252, color: '#e2e8f0' }]),
    34: pie('Distribution of a total', [{ label: 'Given slice', angle: 90, color: green }, { label: 'Rest', angle: 270, color: '#e2e8f0' }]),
    35: bar('Sales growth', ['Initial', 'Final'], [120, 156], 'units'),
    36: line('Values over four periods', ['P1', 'P2', 'P3', 'P4'], [50, 60, 75, 90]),
    37: venn2('Sets A and B', 30, 10, 20),
    38: venn2('Sets A and B', 30, 10, 20),
    41: table('Monthly production', ['Month', 'Production (units)'], [['January', '200'], ['February', '250'], ['March', '300']]),
    42: table('Monthly production', ['Month', 'Production (units)'], [['January', '200'], ['February', '250'], ['March', '300']]),
    43: scatter('Scatter plot — relationship between two variables', [[1, 7], [2, 6], [3, 5.4], [4, 4.2], [5, 3.1], [6, 2.4], [7, 1]], 'negative'),
    44: curve(),
    46: venn2('Beverage survey of 200 people', 70, 80, 40, 10),
    47: pie('Distribution of a total', [{ label: 'Given share', angle: 144, color: amber }, { label: 'Rest', angle: 216, color: '#e2e8f0' }]),
    48: bar('Two bar values', ['Bar 1', 'Bar 2'], [180, 135], 'units'),
    50: pie('Balls in a box', [{ label: 'Red', value: 30, color: red }, { label: 'Blue', value: 20, color: blue }]),
    52: venn3('Three-set survey of 100 people', {
      aOnly: 28, bOnly: 20, cOnly: 13, abOnly: 10, bcOnly: 5, acOnly: 7, all: 5, none: 12,
    }),
    53: line('Values doubling each year', ['Year 1', 'Year 2', 'Year 3', 'Year 4'], [10, 20, 40, 80]),
    54: pie('Result of 50 students', [{ label: 'Passed', value: 35, color: green }, { label: 'Failed', value: 15, color: red }]),
    55: pie('Two sectors of a pie chart', [{ label: 'Sector 1', angle: 72, color: blue }, { label: 'Sector 2', angle: 108, color: purple }, { label: 'Rest', angle: 180, color: '#e2e8f0' }]),
    60: bar('Sales over four periods', ['P1', 'P2', 'P3', 'P4'], [100, 130, 160, 190], 'units'),
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
