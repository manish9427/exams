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
  'station-master:day-4': {
    // Q31–35: Tabular data — mobile phones sold by 4 companies over 4 years
    31: table('Mobile phones sold by company (units)', ['Company', '2019', '2020', '2021', '2022'], [
      ['Company P', '1500', '1800', '1600', '2100'],
      ['Company Q', '1200', '1400', '1700', '1900'],
      ['Company R', '2000', '1900', '2200', '2400'],
      ['Company S', '1800', '2100', '2000', '2300'],
    ]),
    32: table('Mobile phones sold by company (units)', ['Company', '2019', '2020', '2021', '2022'], [
      ['Company P', '1500', '1800', '1600', '2100'],
      ['Company Q', '1200', '1400', '1700', '1900'],
      ['Company R', '2000', '1900', '2200', '2400'],
      ['Company S', '1800', '2100', '2000', '2300'],
    ]),
    33: table('Mobile phones sold by company (units)', ['Company', '2019', '2020', '2021', '2022'], [
      ['Company P', '1500', '1800', '1600', '2100'],
      ['Company Q', '1200', '1400', '1700', '1900'],
      ['Company R', '2000', '1900', '2200', '2400'],
      ['Company S', '1800', '2100', '2000', '2300'],
    ]),
    34: table('Mobile phones sold by company (units)', ['Company', '2019', '2020', '2021', '2022'], [
      ['Company P', '1500', '1800', '1600', '2100'],
      ['Company Q', '1200', '1400', '1700', '1900'],
      ['Company R', '2000', '1900', '2200', '2400'],
      ['Company S', '1800', '2100', '2000', '2300'],
    ]),
    35: table('Mobile phones sold by company (units)', ['Company', '2019', '2020', '2021', '2022'], [
      ['Company P', '1500', '1800', '1600', '2100'],
      ['Company Q', '1200', '1400', '1700', '1900'],
      ['Company R', '2000', '1900', '2200', '2400'],
      ['Company S', '1800', '2100', '2000', '2300'],
    ]),
    // Q36–40: Bar chart — annual profit (lakhs)
    36: bar('Annual profit of a firm (lakhs)', ['2015', '2016', '2017', '2018', '2019'], [30, 45, 40, 55, 70], 'lakhs'),
    37: bar('Annual profit of a firm (lakhs)', ['2015', '2016', '2017', '2018', '2019'], [30, 45, 40, 55, 70], 'lakhs'),
    38: bar('Annual profit of a firm (lakhs)', ['2015', '2016', '2017', '2018', '2019'], [30, 45, 40, 55, 70], 'lakhs'),
    39: bar('Annual profit of a firm (lakhs)', ['2015', '2016', '2017', '2018', '2019'], [30, 45, 40, 55, 70], 'lakhs'),
    40: bar('Annual profit of a firm (lakhs)', ['2015', '2016', '2017', '2018', '2019'], [30, 45, 40, 55, 70], 'lakhs'),
    // Q41–45: Pie chart — family expenditure, total ₹50,000
    41: pie('Family monthly expenditure — total ₹50,000', [
      { label: 'Rent', value: 25, color: blue },
      { label: 'Food', value: 30, color: green },
      { label: 'Education', value: 15, color: amber },
      { label: 'Savings', value: 20, color: purple },
      { label: 'Others', value: 10, color: red },
    ]),
    42: pie('Family monthly expenditure — total ₹50,000', [
      { label: 'Rent', value: 25, color: blue },
      { label: 'Food', value: 30, color: green },
      { label: 'Education', value: 15, color: amber },
      { label: 'Savings', value: 20, color: purple },
      { label: 'Others', value: 10, color: red },
    ]),
    43: pie('Family monthly expenditure — total ₹50,000', [
      { label: 'Rent', value: 25, color: blue },
      { label: 'Food', value: 30, color: green },
      { label: 'Education', value: 15, color: amber },
      { label: 'Savings', value: 20, color: purple },
      { label: 'Others', value: 10, color: red },
    ]),
    44: pie('Family monthly expenditure — total ₹50,000', [
      { label: 'Rent', value: 25, color: blue },
      { label: 'Food', value: 30, color: green },
      { label: 'Education', value: 15, color: amber },
      { label: 'Savings', value: 20, color: purple },
      { label: 'Others', value: 10, color: red },
    ]),
    45: pie('Family monthly expenditure — total ₹50,000', [
      { label: 'Rent', value: 25, color: blue },
      { label: 'Food', value: 30, color: green },
      { label: 'Education', value: 15, color: amber },
      { label: 'Savings', value: 20, color: purple },
      { label: 'Others', value: 10, color: red },
    ]),
    // Q46–50: Venn diagram — sports preference (80 students)
    46: venn2('Sports preference — 80 students', 30, 20, 20, 10, 'Basketball', 'Tennis', 80),
    47: venn2('Sports preference — 80 students', 30, 20, 20, 10, 'Basketball', 'Tennis', 80),
    48: venn2('Sports preference — 80 students', 30, 20, 20, 10, 'Basketball', 'Tennis', 80),
    49: venn2('Sports preference — 80 students', 30, 20, 20, 10, 'Basketball', 'Tennis', 80),
    50: venn2('Sports preference — 80 students', 30, 20, 20, 10, 'Basketball', 'Tennis', 80),
    // Q51–60: Data Sufficiency & Data Arrangement — pure text, no diagram.
  },
  'station-master:day-5': {
    // Q31–35: Tabular data — steel production by factory/quarter
    31: table('Steel production by factory (thousand tons)', ['Factory', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['F1', '20', '25', '30', '35'],
      ['F2', '40', '35', '45', '50'],
      ['F3', '15', '20', '25', '30'],
      ['F4', '30', '40', '35', '45'],
    ]),
    32: table('Steel production by factory (thousand tons)', ['Factory', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['F1', '20', '25', '30', '35'],
      ['F2', '40', '35', '45', '50'],
      ['F3', '15', '20', '25', '30'],
      ['F4', '30', '40', '35', '45'],
    ]),
    33: table('Steel production by factory (thousand tons)', ['Factory', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['F1', '20', '25', '30', '35'],
      ['F2', '40', '35', '45', '50'],
      ['F3', '15', '20', '25', '30'],
      ['F4', '30', '40', '35', '45'],
    ]),
    34: table('Steel production by factory (thousand tons)', ['Factory', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['F1', '20', '25', '30', '35'],
      ['F2', '40', '35', '45', '50'],
      ['F3', '15', '20', '25', '30'],
      ['F4', '30', '40', '35', '45'],
    ]),
    35: table('Steel production by factory (thousand tons)', ['Factory', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['F1', '20', '25', '30', '35'],
      ['F2', '40', '35', '45', '50'],
      ['F3', '15', '20', '25', '30'],
      ['F4', '30', '40', '35', '45'],
    ]),
    // Q36–40: Bar chart — Kavach accidents avoided per month
    36: bar('Accidents avoided by Kavach (per month)', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [12, 15, 10, 18, 25], 'accidents'),
    37: bar('Accidents avoided by Kavach (per month)', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [12, 15, 10, 18, 25], 'accidents'),
    38: bar('Accidents avoided by Kavach (per month)', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [12, 15, 10, 18, 25], 'accidents'),
    39: bar('Accidents avoided by Kavach (per month)', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [12, 15, 10, 18, 25], 'accidents'),
    40: bar('Accidents avoided by Kavach (per month)', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [12, 15, 10, 18, 25], 'accidents'),
    // Q41–45: Pie chart — passenger distribution by class
    41: pie('Passenger distribution by class — total 20,000', [
      { label: 'Sleeper', value: 45, color: blue },
      { label: 'General', value: 35, color: green },
      { label: 'AC 3-Tier', value: 12, color: amber },
      { label: 'AC 2-Tier', value: 6, color: purple },
      { label: '1st AC', value: 2, color: red },
    ]),
    42: pie('Passenger distribution by class — total 20,000', [
      { label: 'Sleeper', value: 45, color: blue },
      { label: 'General', value: 35, color: green },
      { label: 'AC 3-Tier', value: 12, color: amber },
      { label: 'AC 2-Tier', value: 6, color: purple },
      { label: '1st AC', value: 2, color: red },
    ]),
    43: pie('Passenger distribution by class — total 20,000', [
      { label: 'Sleeper', value: 45, color: blue },
      { label: 'General', value: 35, color: green },
      { label: 'AC 3-Tier', value: 12, color: amber },
      { label: 'AC 2-Tier', value: 6, color: purple },
      { label: '1st AC', value: 2, color: red },
    ]),
    44: pie('Passenger distribution by class — total 20,000', [
      { label: 'Sleeper', value: 45, color: blue },
      { label: 'General', value: 35, color: green },
      { label: 'AC 3-Tier', value: 12, color: amber },
      { label: 'AC 2-Tier', value: 6, color: purple },
      { label: '1st AC', value: 2, color: red },
    ]),
    45: pie('Passenger distribution by class — total 20,000', [
      { label: 'Sleeper', value: 45, color: blue },
      { label: 'General', value: 35, color: green },
      { label: 'AC 3-Tier', value: 12, color: amber },
      { label: 'AC 2-Tier', value: 6, color: purple },
      { label: '1st AC', value: 2, color: red },
    ]),
    // Q46–50: Venn diagram — Museum/Fort tourists (120 passengers)
    46: venn2('Tourist places visited — 120 passengers', 40, 30, 20, 30, 'Museum', 'Fort', 120),
    47: venn2('Tourist places visited — 120 passengers', 40, 30, 20, 30, 'Museum', 'Fort', 120),
    48: venn2('Tourist places visited — 120 passengers', 40, 30, 20, 30, 'Museum', 'Fort', 120),
    49: venn2('Tourist places visited — 120 passengers', 40, 30, 20, 30, 'Museum', 'Fort', 120),
    50: venn2('Tourist places visited — 120 passengers', 40, 30, 20, 30, 'Museum', 'Fort', 120),
    // Q51–60: Data Sufficiency & Data Arrangement — pure text, no diagram.
  },
  'station-master:day-6': {
    // Q31–35: Freight tonnage table (thousand tonnes), 2022–2025
    31: table('Freight tonnage at goods sheds (thousand tonnes)', ['Shed', '2022', '2023', '2024', '2025'], [
      ['G1', '150', '180', '210', '240'], ['G2', '220', '200', '240', '260'],
      ['G3', '100', '140', '160', '144'], ['G4', '180', '210', '240', '270'],
      ['G5', '110', '130', '150', '180'],
    ]),
    32: table('Freight tonnage at goods sheds (thousand tonnes)', ['Shed', '2022', '2023', '2024', '2025'], [
      ['G1', '150', '180', '210', '240'], ['G2', '220', '200', '240', '260'],
      ['G3', '100', '140', '160', '144'], ['G4', '180', '210', '240', '270'],
      ['G5', '110', '130', '150', '180'],
    ]),
    33: table('Freight tonnage at goods sheds (thousand tonnes)', ['Shed', '2022', '2023', '2024', '2025'], [
      ['G1', '150', '180', '210', '240'], ['G2', '220', '200', '240', '260'],
      ['G3', '100', '140', '160', '144'], ['G4', '180', '210', '240', '270'],
      ['G5', '110', '130', '150', '180'],
    ]),
    34: table('Freight tonnage at goods sheds (thousand tonnes)', ['Shed', '2022', '2023', '2024', '2025'], [
      ['G1', '150', '180', '210', '240'], ['G2', '220', '200', '240', '260'],
      ['G3', '100', '140', '160', '144'], ['G4', '180', '210', '240', '270'],
      ['G5', '110', '130', '150', '180'],
    ]),
    35: table('Freight tonnage at goods sheds (thousand tonnes)', ['Shed', '2022', '2023', '2024', '2025'], [
      ['G1', '150', '180', '210', '240'], ['G2', '220', '200', '240', '260'],
      ['G3', '100', '140', '160', '144'], ['G4', '180', '210', '240', '270'],
      ['G5', '110', '130', '150', '180'],
    ]),
    // Q36–40: Express and Local trains at Junction Y
    36: groupedBar('Trains Passing Through Junction Y (Monday to Friday)', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], [
      { label: 'Express trains', values: [45, 50, 40, 60, 55], color: '#1f3b66' },
      { label: 'Local trains', values: [30, 35, 50, 40, 35], color: '#d97706' },
    ], 'trains', { yTicks: [0, 10, 20, 30, 40, 50, 60, 70], yLabel: 'Number of trains' }),
    37: groupedBar('Trains Passing Through Junction Y (Monday to Friday)', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], [
      { label: 'Express trains', values: [45, 50, 40, 60, 55], color: '#1f3b66' },
      { label: 'Local trains', values: [30, 35, 50, 40, 35], color: '#d97706' },
    ], 'trains', { yTicks: [0, 10, 20, 30, 40, 50, 60, 70], yLabel: 'Number of trains' }),
    38: groupedBar('Trains Passing Through Junction Y (Monday to Friday)', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], [
      { label: 'Express trains', values: [45, 50, 40, 60, 55], color: '#1f3b66' },
      { label: 'Local trains', values: [30, 35, 50, 40, 35], color: '#d97706' },
    ], 'trains', { yTicks: [0, 10, 20, 30, 40, 50, 60, 70], yLabel: 'Number of trains' }),
    39: groupedBar('Trains Passing Through Junction Y (Monday to Friday)', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], [
      { label: 'Express trains', values: [45, 50, 40, 60, 55], color: '#1f3b66' },
      { label: 'Local trains', values: [30, 35, 50, 40, 35], color: '#d97706' },
    ], 'trains', { yTicks: [0, 10, 20, 30, 40, 50, 60, 70], yLabel: 'Number of trains' }),
    40: groupedBar('Trains Passing Through Junction Y (Monday to Friday)', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], [
      { label: 'Express trains', values: [45, 50, 40, 60, 55], color: '#1f3b66' },
      { label: 'Local trains', values: [30, 35, 50, 40, 35], color: '#d97706' },
    ], 'trains', { yTicks: [0, 10, 20, 30, 40, 50, 60, 70], yLabel: 'Number of trains' }),
    // Q41–44: Capital outlay pie chart (total ₹3,600 crore)
    41: pie('Annual Capital Outlay of a Railway Zone (Total = ₹3,600 crore)', [
      { label: 'Electrification', value: 35, color: '#1f3b66' },
      { label: 'Station Redevelopment', value: 25, color: '#d97706' },
      { label: 'Safety & Kavach', value: 20, color: '#15803d' },
      { label: 'Bridge Repairs', value: 12, color: '#b91c1c' },
      { label: 'Passenger Amenities', value: 8, color: '#64748b' },
    ], { showSliceLabels: true }),
    42: pie('Annual Capital Outlay of a Railway Zone (Total = ₹3,600 crore)', [
      { label: 'Electrification', value: 35, color: '#1f3b66' },
      { label: 'Station Redevelopment', value: 25, color: '#d97706' },
      { label: 'Safety & Kavach', value: 20, color: '#15803d' },
      { label: 'Bridge Repairs', value: 12, color: '#b91c1c' },
      { label: 'Passenger Amenities', value: 8, color: '#64748b' },
    ], { showSliceLabels: true }),
    43: pie('Annual Capital Outlay of a Railway Zone (Total = ₹3,600 crore)', [
      { label: 'Electrification', value: 35, color: '#1f3b66' },
      { label: 'Station Redevelopment', value: 25, color: '#d97706' },
      { label: 'Safety & Kavach', value: 20, color: '#15803d' },
      { label: 'Bridge Repairs', value: 12, color: '#b91c1c' },
      { label: 'Passenger Amenities', value: 8, color: '#64748b' },
    ], { showSliceLabels: true }),
    44: pie('Annual Capital Outlay of a Railway Zone (Total = ₹3,600 crore)', [
      { label: 'Electrification', value: 35, color: '#1f3b66' },
      { label: 'Station Redevelopment', value: 25, color: '#d97706' },
      { label: 'Safety & Kavach', value: 20, color: '#15803d' },
      { label: 'Bridge Repairs', value: 12, color: '#b91c1c' },
      { label: 'Passenger Amenities', value: 8, color: '#64748b' },
    ], { showSliceLabels: true }),
    // Q45–48: Freight loading efficiency line graph (two divisions)
    45: multiLine('Freight Loading Efficiency (%) in Two Divisions (2021–2025)', ['2021', '2022', '2023', '2024', '2025'], [
      { label: 'North', values: [72, 78, 82, 80, 88], color: '#1f3b66' },
      { label: 'South', values: [68, 75, 79, 85, 81], color: '#f59e0b' },
    ], '%', { min: 65, max: 95, yTicks: [95, 90, 85, 80, 75, 70, 65], xLabel: 'Year', yLabel: 'Efficiency (%)' }),
    46: multiLine('Freight Loading Efficiency (%) in Two Divisions (2021–2025)', ['2021', '2022', '2023', '2024', '2025'], [
      { label: 'North', values: [72, 78, 82, 80, 88], color: '#1f3b66' },
      { label: 'South', values: [68, 75, 79, 85, 81], color: '#f59e0b' },
    ], '%', { min: 65, max: 95, yTicks: [95, 90, 85, 80, 75, 70, 65], xLabel: 'Year', yLabel: 'Efficiency (%)' }),
    47: multiLine('Freight Loading Efficiency (%) in Two Divisions (2021–2025)', ['2021', '2022', '2023', '2024', '2025'], [
      { label: 'North', values: [72, 78, 82, 80, 88], color: '#1f3b66' },
      { label: 'South', values: [68, 75, 79, 85, 81], color: '#f59e0b' },
    ], '%', { min: 65, max: 95, yTicks: [95, 90, 85, 80, 75, 70, 65], xLabel: 'Year', yLabel: 'Efficiency (%)' }),
    48: multiLine('Freight Loading Efficiency (%) in Two Divisions (2021–2025)', ['2021', '2022', '2023', '2024', '2025'], [
      { label: 'North', values: [72, 78, 82, 80, 88], color: '#1f3b66' },
      { label: 'South', values: [68, 75, 79, 85, 81], color: '#f59e0b' },
    ], '%', { min: 65, max: 95, yTicks: [95, 90, 85, 80, 75, 70, 65], xLabel: 'Year', yLabel: 'Efficiency (%)' }),
    // Q49–51: Scatter plot of distance (km) vs travel time (h), A–H
    49: scatter('Distance and Travel Time to Eight Terminals (A to H)', [[80 / 640, 1 / 10], [160 / 640, 2 / 10], [240 / 640, 4 / 10], [320 / 640, 4 / 10], [400 / 640, 5 / 10], [480 / 640, 8 / 10], [560 / 640, 7 / 10], [640 / 640, 8 / 10]], null, {
      pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      xTicks: ['0', '80', '160', '240', '320', '400', '480', '560', '640'],
      yTicks: ['0', '2', '4', '6', '8', '10'],
      xLabel: 'Distance from origin station (km)',
      yLabel: 'Travel time (hours)',
    }),
    50: scatter('Distance and Travel Time to Eight Terminals (A to H)', [[80 / 640, 1 / 10], [160 / 640, 2 / 10], [240 / 640, 4 / 10], [320 / 640, 4 / 10], [400 / 640, 5 / 10], [480 / 640, 8 / 10], [560 / 640, 7 / 10], [640 / 640, 8 / 10]], null, {
      pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      xTicks: ['0', '80', '160', '240', '320', '400', '480', '560', '640'],
      yTicks: ['0', '2', '4', '6', '8', '10'],
      xLabel: 'Distance from origin station (km)',
      yLabel: 'Travel time (hours)',
    }),
    51: scatter('Distance and Travel Time to Eight Terminals (A to H)', [[80 / 640, 1 / 10], [160 / 640, 2 / 10], [240 / 640, 4 / 10], [320 / 640, 4 / 10], [400 / 640, 5 / 10], [480 / 640, 8 / 10], [560 / 640, 7 / 10], [640 / 640, 8 / 10]], null, {
      pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      xTicks: ['0', '80', '160', '240', '320', '400', '480', '560', '640'],
      yTicks: ['0', '2', '4', '6', '8', '10'],
      xLabel: 'Distance from origin station (km)',
      yLabel: 'Travel time (hours)',
    }),
    // Q52–54: Three-set Venn diagram — commute modes (150 staff)
    52: venn3('Commute Modes of 150 Railway Staff', {
      labels: { a: 'Bus (B)', b: 'Metro (M)', c: 'Bicycle (C)' },
      values: { aOnly: 28, bOnly: 22, cOnly: 18, abOnly: 14, acOnly: 10, bcOnly: 12, all: 8, none: 38 },
    }),
    53: venn3('Commute Modes of 150 Railway Staff', {
      labels: { a: 'Bus (B)', b: 'Metro (M)', c: 'Bicycle (C)' },
      values: { aOnly: 28, bOnly: 22, cOnly: 18, abOnly: 14, acOnly: 10, bcOnly: 12, all: 8, none: 38 },
    }),
    54: venn3('Commute Modes of 150 Railway Staff', {
      labels: { a: 'Bus (B)', b: 'Metro (M)', c: 'Bicycle (C)' },
      values: { aOnly: 28, bOnly: 22, cOnly: 18, abOnly: 14, acOnly: 10, bcOnly: 12, all: 8, none: 38 },
    }),
    // Q55–60: Data Sufficiency & Data Arrangement — pure text, no diagram.
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
