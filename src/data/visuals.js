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
    // Q31–36: Tabular data — monthly passenger traffic table (rendered as a data table)
    31: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    32: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    33: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    34: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    35: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    36: table('Monthly passenger traffic (thousands)', ['Station','January','February','March'], [
      ['Station A','120','135','150'],['Station B','90','110','120'],['Station C','200','190','210'],['Station D','150','160','170'],
    ]),
    // Q37–42: Bar chart — trains delayed by zone (hours)
    37: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    38: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    39: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    40: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    41: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    42: bar('Trains delayed by zone (hours)', ['Z1','Z2','Z3','Z4','Z5'], [40, 55, 30, 65, 50], 'hours'),
    // Q43–48: Pie chart — railway division budget, total ₹500 Crores
    43: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    44: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    45: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    46: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    47: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    48: pie('Railway division budget — total ₹500 Crores', [
      { label: 'Maintenance', value: 30, color: amber },
      { label: 'Infrastructure', value: 40, color: blue },
      { label: 'Salaries', value: 20, color: green },
      { label: 'Miscellaneous', value: 10, color: purple },
    ]),
    // Q49–53: Venn diagram — beverage preference survey (100 passengers)
    49: venn2('Beverage preference survey — 100 passengers', 40, 20, 30, 10, 'Tea', 'Coffee', 100),
    50: venn2('Beverage preference survey — 100 passengers', 40, 20, 30, 10, 'Tea', 'Coffee', 100),
    51: venn2('Beverage preference survey — 100 passengers', 40, 20, 30, 10, 'Tea', 'Coffee', 100),
    52: venn2('Beverage preference survey — 100 passengers', 40, 20, 30, 10, 'Tea', 'Coffee', 100),
    53: venn2('Beverage preference survey — 100 passengers', 40, 20, 30, 10, 'Tea', 'Coffee', 100),
    // Q54–60: Data Sufficiency & Data Arrangement — pure text, no diagram.
  },
  'station-master:day-2': {
    // Q31–36: Tabular data — tickets sold at four stations across four weeks
    31: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    32: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    33: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    34: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    35: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    36: table('Tickets sold at four stations (weekly)', ['Station', 'Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Station P', '420', '450', '480', '500'],
      ['Station Q', '310', '330', '320', '350'],
      ['Station R', '550', '520', '500', '560'],
      ['Station S', '290', '310', '300', '330'],
    ]),
    // Q37–42: Bar chart — cargo train revenue (lakhs)
    37: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    38: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    39: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    40: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    41: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    42: bar('Cargo train revenue (lakhs)', ['T1', 'T2', 'T3', 'T4', 'T5'], [25, 40, 35, 50, 45], 'lakhs'),
    // Q43–48: Pie chart — railway division expenses, total ₹800 Crores
    43: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    44: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    45: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    46: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    47: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    48: pie('Railway division expenses — total ₹800 Crores', [
      { label: 'Operations', value: 35, color: blue },
      { label: 'Infrastructure', value: 30, color: green },
      { label: 'Safety', value: 20, color: amber },
      { label: 'Administration', value: 15, color: purple },
    ]),
    // Q49–53: Venn diagram — sports preference (150 students)
    49: venn2('Sports preference — 150 students', 50, 30, 30, 40, 'Cricket', 'Football', 150),
    50: venn2('Sports preference — 150 students', 50, 30, 30, 40, 'Cricket', 'Football', 150),
    51: venn2('Sports preference — 150 students', 50, 30, 30, 40, 'Cricket', 'Football', 150),
    52: venn2('Sports preference — 150 students', 50, 30, 30, 40, 'Cricket', 'Football', 150),
    53: venn2('Sports preference — 150 students', 50, 30, 30, 40, 'Cricket', 'Football', 150),
    // Q54–60: Data Sufficiency & Data Arrangement — pure text, no diagram.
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
