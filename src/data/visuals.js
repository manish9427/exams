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
const venn3 = (title, data) => ({ type: 'venn3', title, labels: data.labels, values: data.values || data })

export const VISUALS = {
  'station-master:day-1': {
    // Q31–35: junction passenger table (in thousands)
    31: table('Passengers through five junctions — 2025 (in thousands)', ['Junction', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['P', '40', '50', '45', '65'],
      ['Q', '35', '40', '55', '50'],
      ['R', '60', '55', '50', '75'],
      ['S', '45', '35', '40', '60'],
      ['T', '50', '40', '30', '50'],
    ]),
    32: table('Passengers through five junctions — 2025 (in thousands)', ['Junction', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['P', '40', '50', '45', '65'],
      ['Q', '35', '40', '55', '50'],
      ['R', '60', '55', '50', '75'],
      ['S', '45', '35', '40', '60'],
      ['T', '50', '40', '30', '50'],
    ]),
    33: table('Passengers through five junctions — 2025 (in thousands)', ['Junction', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['P', '40', '50', '45', '65'],
      ['Q', '35', '40', '55', '50'],
      ['R', '60', '55', '50', '75'],
      ['S', '45', '35', '40', '60'],
      ['T', '50', '40', '30', '50'],
    ]),
    34: table('Passengers through five junctions — 2025 (in thousands)', ['Junction', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['P', '40', '50', '45', '65'],
      ['Q', '35', '40', '55', '50'],
      ['R', '60', '55', '50', '75'],
      ['S', '45', '35', '40', '60'],
      ['T', '50', '40', '30', '50'],
    ]),
    35: table('Passengers through five junctions — 2025 (in thousands)', ['Junction', 'Q1', 'Q2', 'Q3', 'Q4'], [
      ['P', '40', '50', '45', '65'],
      ['Q', '35', '40', '55', '50'],
      ['R', '60', '55', '50', '75'],
      ['S', '45', '35', '40', '60'],
      ['T', '50', '40', '30', '50'],
    ]),
    // Q36–40: maintenance budget pie chart (percentage shares of Rs. 1,200 crore)
    36: pie('Maintenance budget by head — Rs. 1,200 crore', [
      { label: 'Track Renewal', value: 30, color: blue },
      { label: 'Electrification', value: 25, color: amber },
      { label: 'Signalling & Telecom', value: 20, color: green },
      { label: 'Rolling Stock', value: 15, color: purple },
      { label: 'Station Amenities', value: 10, color: red },
    ]),
    37: pie('Maintenance budget by head — Rs. 1,200 crore', [
      { label: 'Track Renewal', value: 30, color: blue },
      { label: 'Electrification', value: 25, color: amber },
      { label: 'Signalling & Telecom', value: 20, color: green },
      { label: 'Rolling Stock', value: 15, color: purple },
      { label: 'Station Amenities', value: 10, color: red },
    ]),
    38: pie('Maintenance budget by head — Rs. 1,200 crore', [
      { label: 'Track Renewal', value: 30, color: blue },
      { label: 'Electrification', value: 25, color: amber },
      { label: 'Signalling & Telecom', value: 20, color: green },
      { label: 'Rolling Stock', value: 15, color: purple },
      { label: 'Station Amenities', value: 10, color: red },
    ]),
    39: pie('Maintenance budget by head — Rs. 1,200 crore', [
      { label: 'Track Renewal', value: 30, color: blue },
      { label: 'Electrification', value: 25, color: amber },
      { label: 'Signalling & Telecom', value: 20, color: green },
      { label: 'Rolling Stock', value: 15, color: purple },
      { label: 'Station Amenities', value: 10, color: red },
    ]),
    40: pie('Maintenance budget by head — Rs. 1,200 crore', [
      { label: 'Track Renewal', value: 30, color: blue },
      { label: 'Electrification', value: 25, color: amber },
      { label: 'Signalling & Telecom', value: 20, color: green },
      { label: 'Rolling Stock', value: 15, color: purple },
      { label: 'Station Amenities', value: 10, color: red },
    ]),
    // Q41–45: monthly freight bar chart (MT)
    41: bar('Monthly freight volume', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [42, 36, 54, 48, 60], 'MT'),
    42: bar('Monthly freight volume', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [42, 36, 54, 48, 60], 'MT'),
    43: bar('Monthly freight volume', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [42, 36, 54, 48, 60], 'MT'),
    44: bar('Monthly freight volume', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [42, 36, 54, 48, 60], 'MT'),
    45: bar('Monthly freight volume', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], [42, 36, 54, 48, 60], 'MT'),
    // Q46–50: three-mode transit Venn diagram
    46: venn3('Modes of transit — 200 railway commuters', {
      labels: { a: 'Metro (M)', b: 'Bus (B)', c: 'Auto (A)' },
      values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
    }),
    47: venn3('Modes of transit — 200 railway commuters', {
      labels: { a: 'Metro (M)', b: 'Bus (B)', c: 'Auto (A)' },
      values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
    }),
    48: venn3('Modes of transit — 200 railway commuters', {
      labels: { a: 'Metro (M)', b: 'Bus (B)', c: 'Auto (A)' },
      values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
    }),
    49: venn3('Modes of transit — 200 railway commuters', {
      labels: { a: 'Metro (M)', b: 'Bus (B)', c: 'Auto (A)' },
      values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
    }),
    50: venn3('Modes of transit — 200 railway commuters', {
      labels: { a: 'Metro (M)', b: 'Bus (B)', c: 'Auto (A)' },
      values: { aOnly: 50, bOnly: 35, cOnly: 35, abOnly: 20, acOnly: 10, bcOnly: 15, all: 10, none: 25 },
    }),
    // Q51–60: Data Sufficiency / Data Arrangement — pure text.
  },
}

export function getVisual(exam, questionId) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  return VISUALS[key]?.[questionId] || null
}
