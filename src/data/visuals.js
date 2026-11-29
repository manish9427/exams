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
    46: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
    47: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
    48: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
    49: {"type":"venn2","title":"Languages spoken — 120 passengers","left":60,"both":20,"right":30,"universe":10},
    50: {"type":"venn2","title":"Languages spoken — 120 passengers","left":60,"both":20,"right":30,"universe":10},
    51: {"type":"venn2","title":"Languages spoken — 120 passengers","left":60,"both":20,"right":30,"universe":10},
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
