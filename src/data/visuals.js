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
const venn2 = (title, left, both, right, outside = null, leftLabel = 'Set 1', rightLabel = 'Set 2', total = undefined) => ({
  type: 'venn2', title, left, both, right, outside, leftLabel, rightLabel, total,
})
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
  },
  'station-master:day-2': {
    46: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
    47: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
    48: {"type":"bar","title":"Wheat production (million tonnes)","labels":["2019","2020","2021","2022"],"values":[45,55,50,65],"unit":"MT"},
  },
  'station-master:day-3': {
    31: {"type":"table","title":"Passengers boarding (thousands)","columns":["Station","Day 1","Day 2","Day 3","Day 4"],"rows":[["A","12","15","14","16"],["B","20","22","25","23"],["C","10","12","11","15"],["D","30","28","32","35"],["E","18","20","19","21"]]},
    32: {"type":"table","title":"Passengers boarding (thousands)","columns":["Station","Day 1","Day 2","Day 3","Day 4"],"rows":[["A","12","15","14","16"],["B","20","22","25","23"],["C","10","12","11","15"],["D","30","28","32","35"],["E","18","20","19","21"]]},
    33: {"type":"table","title":"Passengers boarding (thousands)","columns":["Station","Day 1","Day 2","Day 3","Day 4"],"rows":[["A","12","15","14","16"],["B","20","22","25","23"],["C","10","12","11","15"],["D","30","28","32","35"],["E","18","20","19","21"]]},
    34: {"type":"table","title":"Passengers boarding (thousands)","columns":["Station","Day 1","Day 2","Day 3","Day 4"],"rows":[["A","12","15","14","16"],["B","20","22","25","23"],["C","10","12","11","15"],["D","30","28","32","35"],["E","18","20","19","21"]]},
    35: {"type":"table","title":"Passengers boarding (thousands)","columns":["Station","Day 1","Day 2","Day 3","Day 4"],"rows":[["A","12","15","14","16"],["B","20","22","25","23"],["C","10","12","11","15"],["D","30","28","32","35"],["E","18","20","19","21"]]},
    36: bar('Annual revenue of a railway zone', ['2018', '2019', '2020', '2021', '2022'], [400, 550, 450, 600, 750], '₹ Crores'),
    37: bar('Annual revenue of a railway zone', ['2018', '2019', '2020', '2021', '2022'], [400, 550, 450, 600, 750], '₹ Crores'),
    38: bar('Annual revenue of a railway zone', ['2018', '2019', '2020', '2021', '2022'], [400, 550, 450, 600, 750], '₹ Crores'),
    39: bar('Annual revenue of a railway zone', ['2018', '2019', '2020', '2021', '2022'], [400, 550, 450, 600, 750], '₹ Crores'),
    40: bar('Annual revenue of a railway zone', ['2018', '2019', '2020', '2021', '2022'], [400, 550, 450, 600, 750], '₹ Crores'),
    41: pie('Budget allocation — total ₹10,000 Crores', [
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Rolling Stock', value: 25, color: green },
      { label: 'Maintenance', value: 20, color: amber },
      { label: 'Employee Salaries', value: 15, color: purple },
    ]),
    42: pie('Budget allocation — total ₹10,000 Crores', [
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Rolling Stock', value: 25, color: green },
      { label: 'Maintenance', value: 20, color: amber },
      { label: 'Employee Salaries', value: 15, color: purple },
    ]),
    43: pie('Budget allocation — total ₹10,000 Crores', [
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Rolling Stock', value: 25, color: green },
      { label: 'Maintenance', value: 20, color: amber },
      { label: 'Employee Salaries', value: 15, color: purple },
    ]),
    44: pie('Budget allocation — total ₹12,000 Crores', [
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Rolling Stock', value: 25, color: green },
      { label: 'Maintenance', value: 20, color: amber },
      { label: 'Employee Salaries', value: 15, color: purple },
    ]),
    45: pie('Budget allocation — total ₹10,000 Crores', [
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Rolling Stock', value: 25, color: green },
      { label: 'Maintenance', value: 20, color: amber },
      { label: 'Employee Salaries', value: 15, color: purple },
    ]),
    46: venn2('Beverage survey — 200 passengers', 80, 40, 50, 30, 'Tea', 'Coffee', 200),
    47: venn2('Beverage survey — 200 passengers', 80, 40, 50, 30, 'Tea', 'Coffee', 200),
    48: venn2('Beverage survey — 200 passengers', 80, 40, 50, 30, 'Tea', 'Coffee', 200),
    49: venn2('Beverage survey — 200 passengers', 80, 40, 50, 30, 'Tea', 'Coffee', 200),
    50: venn2('Beverage survey — 200 passengers', 80, 40, 50, 30, 'Tea', 'Coffee', 200),
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
