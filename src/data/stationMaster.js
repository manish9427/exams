// RRB Station Master CBT — official pattern (100 Q / 100 marks / 120 minutes)
// Sections: Basic Science, Mathematical and Analytical Capability (60),
// Logical Capability (20), Mental Reasoning (20).
// Negative marking: 1/3 mark for every wrong answer.
// Medium: English, Hindi and 13 regional languages (always paired with English);
// English Reading Comprehension passages and questions are in English only.

// Official CEN 08/2026 section-wise pattern (three broad sections, 60/20/20).
// SECTIONS below is the internal four-part practice navigation (30/30/20/20).
export const OFFICIAL_SYLLABUS_SECTIONS = [
  {
    id: 'official-section-1',
    name: 'Basic Science, Mathematical and Analytical Capability',
    short: 'Section 1',
    count: 60,
    // Verbatim syllabus text (CEN 08/2026 §15.1), shown on the syllabus cards.
    text: [
      '1. Basic Science & Mathematics (30 Marks): Number System, Ratio & Proportions, Averages, Percentages, Profit, Loss & Discounts, Time, Speed, Distance, Power & Work, Algebra, Linear Equations. Arithmetic Progression, LCM, HCF, Geometry and Trigonometry, Area & Volumes, Probability and Statistics (Both only Basic Level).Units, Measurements, Mass Weight and Density, Work Power, Energy, Kinetic Energy, Friction, Speed, Velocity, Relative Velocity, Heat and Temperature, Basic Electricity, Levers and Simple Machines.',
      '2. Data Analysis & Interpretation (30 Marks): Multi-source Data Analysis - Examination, analysis and Inference drawing from text, tabular data and data represented graphically (charts, graphs, scatter plot, pie chart, statistical curve distribution, Venn Diagrams, Data Sufficiency, Data Arrangement.',
    ],
    topics: [
      'Basic Science & Mathematics (30 Marks)',
      'Data Analysis & Interpretation (30 Marks)',
      'Number System, Ratio & Proportions, Averages, Percentages',
      'Profit, Loss & Discounts, Time, Speed, Distance, Power & Work',
      'Algebra, Linear Equations, Arithmetic Progression, LCM, HCF',
      'Geometry and Trigonometry, Area & Volumes',
      'Probability and Statistics (basic level)',
      'Units, Measurements, Mass Weight and Density',
      'Work, Power, Energy, Kinetic Energy, Friction',
      'Speed, Velocity, Relative Velocity, Heat and Temperature',
      'Basic Electricity, Levers and Simple Machines',
      'Multi-source data: text, tabular data, charts, graphs, scatter plot, pie chart',
      'Statistical curve distribution, Venn Diagrams, Data Sufficiency, Data Arrangement',
    ],
  },
  {
    id: 'official-section-2',
    name: 'Logical Capability',
    short: 'Section 2',
    count: 20,
    text: [
      '1. Logical Reasoning: Binary Logic, Syllogism, Clocks & Calendars, Assumptions, Blood Relations, Family Tree, Solving logic-based puzzles.',
      '2. Reading Comprehension: Reading Comprehension Passages and Questions would be given in English language from any subjects on History, Society, Literature, Science, Environment, Abstract, Mythology, Technology and Culture and the candidate would be required to understand and answer questions on the - Main idea, Supporting idea, Application, Logical Structure & Style of the given Paragraph.',
    ],
    topics: [
      'Logical Reasoning: Binary Logic, Syllogism, Clocks & Calendars',
      'Assumptions, Blood Relations, Family Tree',
      'Solving logic-based puzzles',
      'Reading Comprehension (English only): History, Society, Literature, Science, Environment, Abstract, Mythology, Technology and Culture',
      'Main idea, Supporting idea, Application, Logical Structure & Style',
    ],
  },
  {
    id: 'official-section-3',
    name: 'Mental Reasoning',
    short: 'Section 3',
    count: 20,
    text: [
      'Analogy - Identifying relationship between two items and applying it to another pair, Series Completion - Identifying the pattern in a sequence of numbers and predicting the next term, Solving Coding-Decoding type questions, Solving Ranking and Arrangements based problems.',
    ],
    topics: [
      'Analogy',
      'Series Completion',
      'Coding-Decoding',
      'Ranking & Arrangements',
    ],
  },
]

// Verbatim notes following the syllabus and section-wise table in CEN 08/2026 §15.1.
export const OFFICIAL_SYLLABUS_NOTES = [
  'It may be noted that the topics listed above are illustrative and not necessarily exhaustive.',
  'The section wise distribution given in the above table is only indicative and there may be some variations in the actual question papers.',
  'Minimum percentage of qualifying marks for eligibility in various categories: UR-40%, EWS-40%, OBC (Non creamy layer) -30%, SC-30%, ST-25%. This is also applicable to Ex-servicemen candidates, as per their community.',
]

export const SECTIONS = [
  {
    id: 'scienceMath',
    name: 'Basic Science, Mathematical and Analytical Capability',
    short: 'Science & Maths',
    topics: [
      'Basic Science & Mathematics (30 Marks)',
      'Number System, Ratio & Proportions, Averages, Percentages',
      'Profit, Loss & Discounts, Time, Speed, Distance, Power & Work',
      'Algebra, Linear Equations, Arithmetic Progression, LCM, HCF',
      'Geometry and Trigonometry, Area & Volumes',
      'Probability and Statistics (basic level)',
      'Units, Measurements, Mass Weight and Density',
      'Work, Power, Energy, Kinetic Energy, Friction',
      'Speed, Velocity, Relative Velocity, Heat and Temperature',
      'Basic Electricity, Levers and Simple Machines',
      'Data Analysis & Interpretation (30 Marks)',
      'Multi-source data: text, tabular data, charts, graphs, scatter plot, pie chart',
      'Statistical curve distribution, Venn Diagrams, Data Sufficiency, Data Arrangement',
    ],
  },
  {
    id: 'dataAnalysis',
    name: 'Data Analysis & Interpretation',
    short: 'Data Analysis',
    topics: [
      'Data Analysis & Interpretation (30 Marks)',
      'Multi-source data: text, tabular data, charts, graphs, scatter plot, pie chart',
      'Statistical curve distribution, Venn Diagrams, Data Sufficiency, Data Arrangement',
    ],
  },
  {
    id: 'logical',
    name: 'Logical Capability',
    short: 'Logical',
    topics: [
      'Logical Reasoning: Binary Logic, Syllogism, Clocks & Calendars',
      'Assumptions, Blood Relations, Family Tree',
      'Solving logic-based puzzles',
      'Reading Comprehension (English only): History, Society, Literature, Science, Environment, Abstract, Mythology, Technology and Culture',
      'Main idea, Supporting idea, Application, Logical Structure & Style',
    ],
  },
  {
    id: 'mental',
    name: 'Mental Reasoning',
    short: 'Mental',
    topics: [
      'Analogy',
      'Series Completion',
      'Coding–Decoding',
      'Ranking & Arrangements',
    ],
  },
]

export const PASSAGES = {
  railwaysEnvironment: {
    title: 'Passage 1 — Railways and the Environment',
    text: `The Indian railway network, one of the largest in the world, carries over two crore passengers every day. Beyond its role in transport, the railways have begun to address their environmental footprint. In recent years, many stations have installed solar panels on rooftops, and several routes have been electrified to reduce dependence on diesel. Biodegradable packaging is being promoted in station canteens, and rainwater harvesting systems have been added at large junctions. However, challenges remain. Tracks passing through forests can disturb wildlife, and the disposal of plastic waste from trains continues to be a concern. Officials argue that electrification alone is not sufficient; changing passenger behaviour is equally important. A 2024 pilot at a station in Kerala, where volunteers encouraged travellers to use refillable water bottles, reported a noticeable drop in single-use plastic waste. Such initiatives suggest that infrastructure and public participation must work together if the network is to become genuinely sustainable.`,
  },
  stationMasterRole: {
    title: 'Passage 2 — The Changing Role of the Station Master',
    text: `For much of the twentieth century, the station master was the most visible representative of the railway in small Indian towns. Passengers came to the station not only to buy tickets but also to ask for advice, report lost luggage, or seek help during illness. The station master's office thus became an informal centre of local trust. With the introduction of computerised reservation systems and digital platforms, many of these personal interactions have disappeared. Ticket counters are quieter, and complaints are now registered through helplines and mobile applications. This shift has brought undeniable efficiency: queues are shorter and records are more reliable. Yet it has also weakened a form of social reassurance that a small community once took for granted. Some railways have responded by training staff in customer care and by keeping a help desk physically present at larger stations. The lesson is clear: technology can replace a transaction, but it cannot fully replace the confidence that comes from a familiar human voice.`,
  },
}

// answer = 0-based index of the correct option
export const QUESTIONS = [
  {
    "id": 1,
    "section": "scienceMath",
    "text": "What is the smallest four-digit number divisible by 12, 15 and 20?",
    "options": [
      "1,020",
      "1,000",
      "1,080",
      "960"
    ],
    "answer": 0,
    "explanation": "LCM(12, 15, 20) = 60. The smallest four-digit multiple of 60 is 60 × 17 = 1,020."
  },
  {
    "id": 2,
    "section": "scienceMath",
    "text": "Which of the following numbers is prime?",
    "options": [
      "91",
      "87",
      "97",
      "119"
    ],
    "answer": 2,
    "explanation": "91 = 7×13, 87 = 3×29 and 119 = 7×17. Only 97 has no divisor other than 1 and itself."
  },
  {
    "id": 3,
    "section": "scienceMath",
    "text": "If A : B = 2 : 3 and B : C = 4 : 5, what is A : C?",
    "options": [
      "8 : 15",
      "6 : 15",
      "2 : 5",
      "3 : 5"
    ],
    "answer": 0,
    "explanation": "A/B × B/C = A/C = (2/3) × (4/5) = 8/15, so A : C = 8 : 15."
  },
  {
    "id": 4,
    "section": "scienceMath",
    "text": "What is the average of the first ten natural numbers?",
    "options": [
      "5",
      "5.5",
      "6",
      "10"
    ],
    "answer": 1,
    "explanation": "Sum = 10 × 11 / 2 = 55, so the average = 55/10 = 5.5."
  },
  {
    "id": 5,
    "section": "scienceMath",
    "text": "What is 15% of 240?",
    "options": [
      "36",
      "24",
      "48",
      "60"
    ],
    "answer": 0,
    "explanation": "15% of 240 = (15/100) × 240 = 36."
  },
  {
    "id": 6,
    "section": "scienceMath",
    "text": "An article bought for ₹800 is sold for ₹920. What is the profit percent?",
    "options": [
      "12%",
      "15%",
      "18%",
      "20%"
    ],
    "answer": 1,
    "explanation": "Profit = 920 − 800 = ₹120. Profit% = 120/800 × 100 = 15%."
  },
  {
    "id": 7,
    "section": "scienceMath",
    "text": "An article has a marked price of ₹500 and a discount of 20%. What is its selling price?",
    "options": [
      "₹400",
      "₹420",
      "₹450",
      "₹480"
    ],
    "answer": 0,
    "explanation": "Discount = 20% of 500 = ₹100, so selling price = 500 − 100 = ₹400."
  },
  {
    "id": 8,
    "section": "scienceMath",
    "text": "A car travels 180 km in 3 hours. What is its average speed?",
    "options": [
      "50 km/h",
      "60 km/h",
      "70 km/h",
      "90 km/h"
    ],
    "answer": 1,
    "explanation": "Average speed = total distance / total time = 180/3 = 60 km/h."
  },
  {
    "id": 9,
    "section": "scienceMath",
    "text": "Two trains of length 150 m and 100 m travel in opposite directions at 54 km/h and 36 km/h. How long do they take to cross each other?",
    "options": [
      "8 seconds",
      "10 seconds",
      "12 seconds",
      "15 seconds"
    ],
    "answer": 1,
    "explanation": "Relative speed = 54 + 36 = 90 km/h = 25 m/s. Total length = 250 m. Time = 250/25 = 10 s."
  },
  {
    "id": 10,
    "section": "scienceMath",
    "text": "A can finish a work in 6 days and B in 12 days. Working together, how long will they take?",
    "options": [
      "3 days",
      "4 days",
      "5 days",
      "6 days"
    ],
    "answer": 1,
    "explanation": "A's 1-day work = 1/6, B's = 1/12. Together = 1/6 + 1/12 = 1/4, so 4 days."
  },
  {
    "id": 11,
    "section": "scienceMath",
    "text": "If 3x + 5 = 20, what is the value of x?",
    "options": [
      "3",
      "5",
      "15",
      "25"
    ],
    "answer": 1,
    "explanation": "3x = 20 − 5 = 15, so x = 15/3 = 5."
  },
  {
    "id": 12,
    "section": "scienceMath",
    "text": "Find the 10th term of the arithmetic progression 3, 7, 11, ...",
    "options": [
      "35",
      "39",
      "43",
      "47"
    ],
    "answer": 1,
    "explanation": "a = 3, d = 4. T₁₀ = a + 9d = 3 + 9×4 = 39."
  },
  {
    "id": 13,
    "section": "scienceMath",
    "text": "What is the HCF of 24 and 36?",
    "options": [
      "6",
      "12",
      "18",
      "24"
    ],
    "answer": 1,
    "explanation": "24 = 2³×3 and 36 = 2²×3². HCF = 2²×3 = 12."
  },
  {
    "id": 14,
    "section": "scienceMath",
    "text": "In a right triangle, the perpendicular is 3 cm and the base is 4 cm. What is sin θ for the angle at the base?",
    "options": [
      "3/4",
      "4/5",
      "3/5",
      "5/3"
    ],
    "answer": 2,
    "explanation": "Hypotenuse = √(3² + 4²) = 5 cm. sin θ = perpendicular/hypotenuse = 3/5."
  },
  {
    "id": 15,
    "section": "scienceMath",
    "text": "Find the area of a circle of radius 14 cm. (Use π = 22/7)",
    "options": [
      "308 cm²",
      "616 cm²",
      "154 cm²",
      "1,256 cm²"
    ],
    "answer": 1,
    "explanation": "Area = πr² = (22/7) × 14 × 14 = 616 cm²."
  },
  {
    "id": 16,
    "section": "scienceMath",
    "text": "What is the probability of getting a head in a single toss of a fair coin?",
    "options": [
      "1/4",
      "1/2",
      "1/3",
      "1"
    ],
    "answer": 1,
    "explanation": "There are 2 equally likely outcomes (head, tail); probability of a head = 1/2."
  },
  {
    "id": 17,
    "section": "scienceMath",
    "text": "What is the SI unit of mass?",
    "options": [
      "Gram",
      "Kilogram",
      "Newton",
      "Pascal"
    ],
    "answer": 1,
    "explanation": "The SI base unit of mass is the kilogram (kg). The gram is 1/1000 of a kilogram."
  },
  {
    "id": 18,
    "section": "scienceMath",
    "text": "A body of mass 2 kg occupies a volume of 0.5 m³. What is its density?",
    "options": [
      "1 kg/m³",
      "2 kg/m³",
      "4 kg/m³",
      "0.25 kg/m³"
    ],
    "answer": 2,
    "explanation": "Density ρ = mass/volume = 2/0.5 = 4 kg/m³."
  },
  {
    "id": 19,
    "section": "scienceMath",
    "text": "What is the SI unit of work?",
    "options": [
      "Newton",
      "Watt",
      "Joule",
      "Pascal"
    ],
    "answer": 2,
    "explanation": "Work W = F × s, measured in joules (J). Power is measured in watts (J/s)."
  },
  {
    "id": 20,
    "section": "scienceMath",
    "text": "What is the kinetic energy of a 2 kg body moving at 3 m/s?",
    "options": [
      "6 J",
      "9 J",
      "12 J",
      "18 J"
    ],
    "answer": 1,
    "explanation": "KE = ½mv² = ½ × 2 × 3² = 9 J."
  },
  {
    "id": 21,
    "section": "scienceMath",
    "text": "In which direction does the force of friction act on a moving body?",
    "options": [
      "In the direction of motion",
      "Opposite to the direction of motion",
      "Perpendicular to motion",
      "Vertically upward"
    ],
    "answer": 1,
    "explanation": "Friction always opposes the relative motion (or tendency of motion) between two surfaces in contact."
  },
  {
    "id": 22,
    "section": "scienceMath",
    "text": "Which of the following physical quantities is a vector?",
    "options": [
      "Speed",
      "Distance",
      "Velocity",
      "Time"
    ],
    "answer": 2,
    "explanation": "Velocity has both magnitude and direction, so it is a vector. Speed, distance and time are scalars."
  },
  {
    "id": 23,
    "section": "scienceMath",
    "text": "On which temperature scale is absolute zero equal to 0 degrees?",
    "options": [
      "Celsius",
      "Fahrenheit",
      "Kelvin",
      "Réaumur"
    ],
    "answer": 2,
    "explanation": "Absolute zero is 0 K on the Kelvin scale, equal to −273.15 °C."
  },
  {
    "id": 24,
    "section": "scienceMath",
    "text": "What is the SI unit of electric current?",
    "options": [
      "Volt",
      "Ampere",
      "Ohm",
      "Watt"
    ],
    "answer": 1,
    "explanation": "Electric current is measured in amperes (A). Potential difference is in volts and resistance in ohms."
  },
  {
    "id": 25,
    "section": "scienceMath",
    "text": "In which class of lever is the fulcrum situated between the load and the effort?",
    "options": [
      "First class",
      "Second class",
      "Third class",
      "None of these"
    ],
    "answer": 0,
    "explanation": "First-class levers have the fulcrum in the middle (e.g. a see-saw). In second class the load is in the middle, in third class the effort is in the middle."
  },
  {
    "id": 26,
    "section": "scienceMath",
    "text": "A dishonest dealer sells goods at cost price but uses a 900 g weight instead of 1 kg. What is his gain percent?",
    "options": [
      "10%",
      "11.11%",
      "12%",
      "9%"
    ],
    "answer": 1,
    "explanation": "Gain % = [(True weight − False weight) / False weight] × 100 = (1000 − 900)/900 × 100 = 11.11%."
  },
  {
    "id": 27,
    "section": "scienceMath",
    "text": "A shopkeeper gives two successive discounts of 20% and 10%. What is the net discount percent?",
    "options": [
      "28%",
      "30%",
      "26%",
      "25%"
    ],
    "answer": 0,
    "explanation": "Net change = a + b + ab/100 = (−20) + (−10) + 200/100 = −28%, i.e. a 28% discount."
  },
  {
    "id": 28,
    "section": "scienceMath",
    "text": "The price of an article is increased by 10% and then by 20%. What is the net percentage increase?",
    "options": [
      "30%",
      "32%",
      "33%",
      "22%"
    ],
    "answer": 1,
    "explanation": "Net change = 10 + 20 + (10×20)/100 = 32%. Successive percentage changes are not simply added."
  },
  {
    "id": 29,
    "section": "scienceMath",
    "text": "A can complete a work in 10 days and B in 15 days. They work on alternate days, starting with A. In how many days will the work be completed?",
    "options": [
      "10 days",
      "12 days",
      "13 days",
      "15 days"
    ],
    "answer": 1,
    "explanation": "Take LCM(10, 15) = 30 units. A = 3 units/day, B = 2 units/day. One 2-day cycle = 5 units, so 6 cycles = 30 units in 12 days."
  },
  {
    "id": 30,
    "section": "scienceMath",
    "text": "What is the sum of the roots of the equation x² − 7x + 12 = 0?",
    "options": [
      "7",
      "−7",
      "12",
      "−12"
    ],
    "answer": 0,
    "explanation": "For ax² + bx + c = 0, sum of roots = −b/a = 7. The roots are 3 and 4."
  },
  {
    "id": 31,
    "section": "scienceMath",
    "text": "In a survey, 60% of people preferred tea, 25% preferred coffee and the rest preferred juice. What percentage preferred juice?",
    "options": [
      "10%",
      "15%",
      "20%",
      "25%"
    ],
    "answer": 1,
    "explanation": "From a table/text source: 100 − (60 + 25) = 15% preferred juice."
  },
  {
    "id": 32,
    "section": "scienceMath",
    "text": "A bar graph shows sales of 120, 150 and 180 units on Monday, Tuesday and Wednesday. What is the percentage growth from Monday to Wednesday?",
    "options": [
      "33%",
      "50%",
      "60%",
      "25%"
    ],
    "answer": 1,
    "explanation": "Growth = (Final − Initial)/Initial × 100 = (180 − 120)/120 × 100 = 50%."
  },
  {
    "id": 33,
    "section": "scienceMath",
    "text": "In a scatter plot, the points rise steadily from the lower left to the upper right. What kind of relationship does this indicate?",
    "options": [
      "Positive correlation",
      "Negative correlation",
      "No correlation",
      "Perfect negative correlation"
    ],
    "answer": 0,
    "explanation": "Points rising left to right indicate a positive correlation: as one variable increases, the other tends to increase."
  },
  {
    "id": 34,
    "section": "scienceMath",
    "text": "In a pie chart, the sector representing Science has a central angle of 72°. What share of the total does it represent?",
    "options": [
      "20%",
      "25%",
      "30%",
      "15%"
    ],
    "answer": 0,
    "explanation": "Since 1% = 3.6°, 72°/3.6° = 20%. Alternatively 72/360 = 0.20."
  },
  {
    "id": 35,
    "section": "scienceMath",
    "text": "Data Sufficiency: What is the value of x?\nI. x + y = 10\nII. y = 4\nWhich statement(s) are sufficient?",
    "options": [
      "Statement I alone",
      "Statement II alone",
      "Both statements together",
      "Neither is sufficient"
    ],
    "answer": 2,
    "explanation": "Statement I has two unknowns; II alone gives no x. Together they give x = 10 − 4 = 6."
  },
  {
    "id": 36,
    "section": "scienceMath",
    "text": "Find the mean of the grouped data: classes 0–10 (f = 5), 10–20 (f = 10), 20–30 (f = 15).",
    "options": [
      "18.33",
      "17.5",
      "20",
      "15"
    ],
    "answer": 0,
    "explanation": "Midpoints are 5, 15 and 25. Mean = Σ(f×x)/Σf = (25 + 150 + 375)/30 = 550/30 = 18.33."
  },
  {
    "id": 37,
    "section": "scienceMath",
    "text": "For the classes 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (5), what is the median?",
    "options": [
      "22.5",
      "20",
      "25",
      "24"
    ],
    "answer": 0,
    "explanation": "N = 25, N/2 = 12.5; cumulative frequencies 4, 10, 20, so median class is 20–30. Median = 20 + (2.5/10)×10 = 22.5."
  },
  {
    "id": 38,
    "section": "scienceMath",
    "text": "For the classes 0–10 (3), 10–20 (7), 20–30 (12), 30–40 (5), what is the mode?",
    "options": [
      "24.17",
      "25",
      "22",
      "23.33"
    ],
    "answer": 0,
    "explanation": "Modal class 20–30: L = 20, f₁ = 12, f₀ = 7, f₂ = 5, h = 10. Mode = 20 + (5/12)×10 = 24.17."
  },
  {
    "id": 39,
    "section": "scienceMath",
    "text": "In a pie chart, a sector of 90° represents what percentage of the whole?",
    "options": [
      "25%",
      "30%",
      "20%",
      "15%"
    ],
    "answer": 0,
    "explanation": "Since 1% = 3.6°, 90°/3.6° = 25%. For ratios between slices, compare angles directly."
  },
  {
    "id": 40,
    "section": "scienceMath",
    "text": "In a class, 30 students like Mathematics, 25 like Science and 10 like both. How many like at least one of the two subjects?",
    "options": [
      "45",
      "55",
      "35",
      "65"
    ],
    "answer": 0,
    "explanation": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 30 + 25 − 10 = 45."
  },
  {
    "id": 41,
    "section": "scienceMath",
    "text": "Data Sufficiency: What is the value of x?\nI. x² = 25\nII. x > 0\nWhich statement(s) are sufficient to answer the question?",
    "options": [
      "Statement I alone",
      "Statement II alone",
      "Both statements together",
      "Neither statement is sufficient"
    ],
    "answer": 2,
    "explanation": "Statement I gives x = ±5 (two values), so it is not sufficient alone. II alone gives no value. Together they fix x = 5."
  },
  {
    "id": 42,
    "section": "scienceMath",
    "text": "At a station, 40% of 800 passengers are daily commuters and 25% of those commuters buy monthly passes. How many daily commuters buy monthly passes?",
    "options": [
      "80",
      "200",
      "100",
      "320"
    ],
    "answer": 0,
    "explanation": "Caselet: daily commuters = 0.40 × 800 = 320; monthly pass holders = 0.25 × 320 = 80."
  },
  {
    "id": 43,
    "section": "scienceMath",
    "text": "Table — Sales: Monday 120, Tuesday 150, Wednesday 180. What are the total sales?",
    "options": [
      "420",
      "450",
      "480",
      "500"
    ],
    "answer": 1,
    "explanation": "120 + 150 + 180 = 450 units. Scan only the rows asked about in a table."
  },
  {
    "id": 44,
    "section": "scienceMath",
    "text": "Using the sales table above, what is the ratio of Monday sales to Wednesday sales?",
    "options": [
      "1 : 2",
      "2 : 3",
      "3 : 4",
      "4 : 5"
    ],
    "answer": 1,
    "explanation": "120 : 180 simplifies to 2 : 3."
  },
  {
    "id": 45,
    "section": "scienceMath",
    "text": "A line graph shows temperatures 20°, 24°, 30° and 26° over four days. What is the largest rise between two consecutive days?",
    "options": [
      "4°",
      "6°",
      "8°",
      "10°"
    ],
    "answer": 1,
    "explanation": "Changes are +4, +6 and −4; the largest rise is 6°."
  },
  {
    "id": 46,
    "section": "scienceMath",
    "text": "From the same line graph, what is the average temperature over the four days?",
    "options": [
      "24°",
      "25°",
      "26°",
      "27°"
    ],
    "answer": 1,
    "explanation": "(20 + 24 + 30 + 26) / 4 = 100/4 = 25°."
  },
  {
    "id": 47,
    "section": "scienceMath",
    "text": "Which distribution is represented by a symmetric bell-shaped statistical curve?",
    "options": [
      "Normal distribution",
      "Poisson distribution",
      "Uniform distribution",
      "Binomial distribution"
    ],
    "answer": 0,
    "explanation": "The normal distribution is symmetric and bell-shaped around its mean."
  },
  {
    "id": 48,
    "section": "scienceMath",
    "text": "In a normal distribution, approximately what percentage of observations lie within one standard deviation of the mean?",
    "options": [
      "50%",
      "68%",
      "95%",
      "99%"
    ],
    "answer": 1,
    "explanation": "The empirical rule gives about 68% within one standard deviation and about 95% within two."
  },
  {
    "id": 49,
    "section": "scienceMath",
    "text": "Five arranged numbers are 7, 12, x, 15 and 20. If their average is 14, what is x?",
    "options": [
      "14",
      "16",
      "18",
      "20"
    ],
    "answer": 1,
    "explanation": "Total = 14 × 5 = 70. Known values sum to 54, so x = 16."
  },
  {
    "id": 50,
    "section": "scienceMath",
    "text": "Arrange 3/4, 2/3 and 5/6 in ascending order. Which fraction is the largest?",
    "options": [
      "3/4",
      "2/3",
      "5/6",
      "All are equal"
    ],
    "answer": 2,
    "explanation": "Converting to twelfths: 9/12, 8/12 and 10/12. The largest is 5/6."
  },
  {
    "id": 51,
    "section": "scienceMath",
    "text": "A table shows that 60% of 500 students are girls, and a chart shows that 25% of the girls study Science. How many girls study Science?",
    "options": [
      "60",
      "75",
      "90",
      "120"
    ],
    "answer": 1,
    "explanation": "Multi-source data: girls = 0.60 × 500 = 300; Science girls = 0.25 × 300 = 75."
  },
  {
    "id": 52,
    "section": "scienceMath",
    "text": "In a survey, 45% read newspaper A, 35% read B and 15% read both. What percentage read neither?",
    "options": [
      "25%",
      "30%",
      "35%",
      "40%"
    ],
    "answer": 2,
    "explanation": "Read at least one = 45 + 35 − 15 = 65%, so neither = 35%."
  },
  {
    "id": 53,
    "section": "scienceMath",
    "text": "A sector of a pie chart measures 126°. What percentage of the whole does it represent?",
    "options": [
      "30%",
      "35%",
      "40%",
      "45%"
    ],
    "answer": 1,
    "explanation": "126° / 3.6° per percent = 35%."
  },
  {
    "id": 54,
    "section": "scienceMath",
    "text": "In a survey of 100 people: n(A) = 55, n(B) = 45, n(C) = 35, n(A∩B) = 20, n(B∩C) = 15, n(A∩C) = 12 and n(A∩B∩C) = 8. How many are in A only?",
    "options": [
      "23",
      "31",
      "35",
      "39"
    ],
    "answer": 1,
    "explanation": "A only = 55 − 20 − 12 + 8 = 31. Fill three-set diagrams from the centre outward."
  },
  {
    "id": 55,
    "section": "scienceMath",
    "text": "Data Sufficiency: What is the value of x? I. x + y = 12  II. y = 5",
    "options": [
      "Statement I alone",
      "Statement II alone",
      "Both statements together",
      "Neither is sufficient"
    ],
    "answer": 2,
    "explanation": "I has two unknowns; II gives no x. Together x = 12 − 5 = 7."
  },
  {
    "id": 56,
    "section": "scienceMath",
    "text": "A train carries 400 passengers; 30% are children and 50% of the children are girls. How many girls are on the train?",
    "options": [
      "40",
      "60",
      "80",
      "120"
    ],
    "answer": 1,
    "explanation": "Paragraph DI: children = 120; girls = 50% of 120 = 60."
  },
  {
    "id": 57,
    "section": "scienceMath",
    "text": "A shop sold 200 shirts. 40% were sold at a discount and half of those were online orders. How many discounted shirts were sold online?",
    "options": [
      "20",
      "40",
      "60",
      "80"
    ],
    "answer": 1,
    "explanation": "Discounted = 80; online discounted = 40."
  },
  {
    "id": 58,
    "section": "scienceMath",
    "text": "A bar graph shows monthly values of 80, 100, 140 and 120. What is the difference between the maximum and minimum values?",
    "options": [
      "40",
      "50",
      "60",
      "70"
    ],
    "answer": 2,
    "explanation": "Maximum 140, minimum 80; difference = 60."
  },
  {
    "id": 59,
    "section": "scienceMath",
    "text": "A scatter plot shows points with no clear upward or downward pattern. What kind of correlation is this?",
    "options": [
      "Positive",
      "Negative",
      "No correlation",
      "Perfect negative"
    ],
    "answer": 2,
    "explanation": "A random scatter with no trend indicates no (or near-zero) correlation."
  },
  {
    "id": 60,
    "section": "scienceMath",
    "text": "For the grouped data 10–20 (f = 6), 20–30 (f = 10), 30–40 (f = 4), which class is the modal class?",
    "options": [
      "10–20",
      "20–30",
      "30–40",
      "Cannot be determined"
    ],
    "answer": 1,
    "explanation": "The highest frequency (10) belongs to the class 20–30, so that is the modal class."
  },
  {
    "id": 61,
    "section": "logical",
    "text": "Statements: All stations are platforms. Some platforms are shelters.\nConclusions: I. Some stations are shelters. II. Some platforms are stations.\nWhich conclusion follows?",
    "options": [
      "Only I follows",
      "Only II follows",
      "Both I and II follow",
      "Neither follows"
    ],
    "answer": 1,
    "explanation": "Draw the simplest Venn: stations lie inside platforms and shelters overlap platforms. \"All A are B\" converts to \"Some B are A\", so II follows. I is only a possibility."
  },
  {
    "id": 62,
    "section": "logical",
    "text": "Statements: All pens are books. Some books are papers.\nConclusions: I. Some pens are papers. II. No pen is paper.\nWhich option is correct?",
    "options": [
      "Only I follows",
      "Only II follows",
      "Either I or II follows",
      "Neither follows"
    ],
    "answer": 2,
    "explanation": "Both conclusions are individually false but share subject and predicate and form a complementary pair (Some + No): the either-or condition."
  },
  {
    "id": 63,
    "section": "logical",
    "text": "Statements: Some cats are dogs. No dog is a rat.\nConclusion: Some cats are possibly rats. Does the conclusion follow?",
    "options": [
      "Yes, it is a valid possibility",
      "No, it is definitely false",
      "Only if all cats are dogs",
      "Only if no cat is a dog"
    ],
    "answer": 0,
    "explanation": "Possibility rule: with no direct negative restriction between cats and rats, the possibility is true. The cats that are dogs cannot be rats, but the others may be."
  },
  {
    "id": 64,
    "section": "logical",
    "text": "If 'P + Q' means P is the father of Q, 'P − Q' means P is the sister of Q, 'P × Q' means P is the brother of Q and 'P ÷ Q' means P is the mother of Q, how is A related to C in 'A ÷ B × C'?",
    "options": [
      "Mother",
      "Father",
      "Sister",
      "Aunt"
    ],
    "answer": 0,
    "explanation": "A ÷ B means A is the mother of B; B × C means B is the brother of C. So A is the mother of both B and C."
  },
  {
    "id": 65,
    "section": "logical",
    "text": "Using the same symbols as the previous question (+ husband, − wife, × brother, ÷ mother), how is P related to R in 'P × Q ÷ R'?",
    "options": [
      "Father",
      "Maternal uncle",
      "Paternal uncle",
      "Brother"
    ],
    "answer": 1,
    "explanation": "P is the brother of Q and Q is the mother of R. The mother's brother is the maternal uncle."
  },
  {
    "id": 66,
    "section": "logical",
    "text": "Statement: \"The Railway Board has installed CCTV cameras at all platforms to enhance passenger safety.\"\nAssumptions: I. Passengers feel safer when surveillance is present. II. CCTV cameras will completely eliminate crime at stations.\nWhich assumption is implicit?",
    "options": [
      "Only I",
      "Only II",
      "Both I and II",
      "Neither"
    ],
    "answer": 0,
    "explanation": "I is the unstated premise behind the decision. II is invalid because extreme words like \"completely\" go beyond what is assumed."
  },
  {
    "id": 67,
    "section": "logical",
    "text": "A says: \"B is a liar.\" B says: \"A and I are of the same type.\" Each person is either a truth-teller or a liar. Who is the truth-teller?",
    "options": [
      "A",
      "B",
      "Both",
      "Cannot be determined"
    ],
    "answer": 0,
    "explanation": "If A is truthful then B is a liar and B's claim is false — consistent. If A lies then B tells the truth but B's claim would be false — a contradiction."
  },
  {
    "id": 68,
    "section": "logical",
    "text": "What is the angle between the hour hand and the minute hand of a clock at 4:30?",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": 1,
    "explanation": "θ = |30H − (11/2)M| = |30×4 − 5.5×30| = |120 − 165| = 45°."
  },
  {
    "id": 69,
    "section": "logical",
    "text": "How many odd days are there in a period of 400 years?",
    "options": [
      "0",
      "1",
      "5",
      "6"
    ],
    "answer": 0,
    "explanation": "A normal year has 1 odd day and a leap year 2. Odd days per century: 100 → 5, 200 → 3, 300 → 1, 400 → 0."
  },
  {
    "id": 70,
    "section": "logical",
    "text": "Four staff members — A, B, C and D — have four different roles: Doctor, Teacher, Engineer and Lawyer. A is not the Doctor. B is the Teacher. C is neither the Engineer nor the Lawyer. D is the Engineer. What is A's role?",
    "options": [
      "Doctor",
      "Lawyer",
      "Engineer",
      "Teacher"
    ],
    "answer": 1,
    "explanation": "Use a grid: D = Engineer, B = Teacher. C can only be Doctor, leaving A as the Lawyer."
  },
  {
    "id": 71,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "Which option best expresses the central theme of the passage?",
    "options": [
      "The history and expansion of the Indian railway network",
      "The environmental challenges facing Indian railways and the green steps being taken",
      "The economic cost of electrifying railway routes",
      "Wildlife conservation efforts in the state of Kerala"
    ],
    "answer": 1,
    "explanation": "The passage lists green initiatives, then challenges, then ends by calling for infrastructure plus public participation. Other options cover only one detail."
  },
  {
    "id": 72,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "According to the passage, what was reported in the 2024 pilot at a Kerala station?",
    "options": [
      "Solar panels were installed on all station rooftops",
      "Rainwater harvesting systems were added",
      "A noticeable drop in single-use plastic waste",
      "Diesel trains were replaced by electric trains"
    ],
    "answer": 2,
    "explanation": "Fact retrieval: volunteers encouraged refillable water bottles and a noticeable drop in single-use plastic waste was reported."
  },
  {
    "id": 73,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "What can be inferred about the author's view of electrification?",
    "options": [
      "It is the only measure needed to make railways sustainable",
      "It has already solved the problem of plastic waste",
      "It is useful but must be supported by changes in passenger behaviour",
      "It is too expensive to be worth pursuing"
    ],
    "answer": 2,
    "explanation": "\"Electrification alone is not sufficient; changing passenger behaviour is equally important\" directly supports option C."
  },
  {
    "id": 74,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "What is the tone of the passage?",
    "options": [
      "Analytical and objective",
      "Angry and accusatory",
      "Humorous and casual",
      "Celebratory and emotional"
    ],
    "answer": 0,
    "explanation": "The passage presents facts, both positive and negative, without emotional language — an analytical, informative, objective tone."
  },
  {
    "id": 75,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "In the last sentence, the word \"genuinely\" most nearly means ______.",
    "options": [
      "Briefly",
      "Truly",
      "Partly",
      "Recently"
    ],
    "answer": 1,
    "explanation": "\"Genuinely sustainable\" means \"truly sustainable\"; plug each option into the sentence to test the logic."
  },
  {
    "id": 76,
    "section": "logical",
    "passageId": "railwaysEnvironment",
    "text": "How is the passage organised?",
    "options": [
      "A problem is introduced, a case study is rejected, and a new theory is proposed",
      "Green initiatives are listed, challenges are raised, and an example points to a combined solution",
      "Two contrasting railways are compared throughout",
      "Events are narrated in strictly chronological order"
    ],
    "answer": 1,
    "explanation": "Track transitions: \"In recent years\" (initiatives), \"However\" (challenges), \"A 2024 pilot\" (example), \"Such initiatives suggest\" (conclusion)."
  },
  {
    "id": 77,
    "section": "logical",
    "passageId": "stationMasterRole",
    "text": "The passage mainly discusses ______.",
    "options": [
      "How computerised reservations have made railway records more reliable",
      "How digitalisation changed the station master's personal role in the community",
      "Why station masters were trained in customer care",
      "The decline of small railway stations in Indian towns"
    ],
    "answer": 1,
    "explanation": "The central theme is the shift from the station master as a trusted local figure to a digital, transactional system — and what was lost."
  },
  {
    "id": 78,
    "section": "logical",
    "passageId": "stationMasterRole",
    "text": "What does the passage say about computerised reservation systems?",
    "options": [
      "They increased the number of ticket counters",
      "They made queues shorter and records more reliable",
      "They eliminated the need for help desks",
      "They made complaints harder to register"
    ],
    "answer": 1,
    "explanation": "Supporting detail: \"queues are shorter and records are more reliable.\""
  },
  {
    "id": 79,
    "section": "logical",
    "passageId": "stationMasterRole",
    "text": "Which inference is best supported by the passage?",
    "options": [
      "Technology can fully replace human contact in railway stations",
      "Passengers no longer need any assistance at stations",
      "Efficiency gains may come at the cost of personal reassurance",
      "Station masters will soon disappear from all stations"
    ],
    "answer": 2,
    "explanation": "The passage states that the shift brought efficiency but weakened social reassurance, and concludes technology cannot fully replace a familiar human voice."
  },
  {
    "id": 80,
    "section": "logical",
    "passageId": "stationMasterRole",
    "text": "The word \"undeniable\" in the passage most nearly means ______.",
    "options": [
      "Doubtful",
      "Certain",
      "Partial",
      "Temporary"
    ],
    "answer": 1,
    "explanation": "\"Undeniable efficiency\" means efficiency that cannot be denied — certain or unquestionable."
  },
  {
    "id": 81,
    "section": "mental",
    "text": "Doctor : Hospital :: Teacher : ?",
    "options": [
      "Book",
      "School",
      "Student",
      "Chalk"
    ],
    "answer": 1,
    "explanation": "A doctor works in a hospital; a teacher works in a school. The relationship is professional workplace."
  },
  {
    "id": 82,
    "section": "mental",
    "text": "Bird : Nest :: Bee : ?",
    "options": [
      "Hive",
      "Honey",
      "Flower",
      "Garden"
    ],
    "answer": 0,
    "explanation": "A bird lives in a nest; a bee lives in a hive. The relationship is dwelling place."
  },
  {
    "id": 83,
    "section": "mental",
    "text": "Scissors : Cut :: Pen : ?",
    "options": [
      "Paper",
      "Write",
      "Ink",
      "Draw"
    ],
    "answer": 1,
    "explanation": "Scissors are used to cut; a pen is used to write. The relationship is tool and its primary function."
  },
  {
    "id": 84,
    "section": "mental",
    "text": "Farmer : Field :: Chef : ?",
    "options": [
      "Farm",
      "Kitchen",
      "Restaurant",
      "Food"
    ],
    "answer": 1,
    "explanation": "A farmer works in a field; a chef works in a kitchen. The relationship is worker and workplace."
  },
  {
    "id": 85,
    "section": "mental",
    "text": "Fish : Water :: Bird : ?",
    "options": [
      "Nest",
      "Tree",
      "Air",
      "Sky"
    ],
    "answer": 2,
    "explanation": "A fish lives in water; a bird lives/moves in air. The relationship is natural habitat or medium."
  },
  {
    "id": 86,
    "section": "mental",
    "text": "Find the next number in the series: 3, 6, 11, 18, 27, ?",
    "options": [
      "36",
      "37",
      "38",
      "40"
    ],
    "answer": 2,
    "explanation": "Differences are 3, 5, 7, 9, 11 (consecutive odd numbers). Next difference is 13, so 27 + 13 = 38."
  },
  {
    "id": 87,
    "section": "mental",
    "text": "Find the missing number: 2, 6, 12, 20, 30, ?",
    "options": [
      "40",
      "41",
      "42",
      "44"
    ],
    "answer": 2,
    "explanation": "Terms are n × (n+1): 1×2, 2×3, 3×4, 4×5, 5×6. Next is 6×7 = 42."
  },
  {
    "id": 88,
    "section": "mental",
    "text": "Find the missing term: 5, 25, 125, ?, 3125.",
    "options": [
      "525",
      "625",
      "725",
      "1025"
    ],
    "answer": 1,
    "explanation": "Each term is multiplied by 5: 5, 25, 125, 625, 3125. Missing term = 625 (= 5⁴)."
  },
  {
    "id": 89,
    "section": "mental",
    "text": "Find the next number in the series: 1, 4, 9, 16, 25, ?",
    "options": [
      "30",
      "35",
      "36",
      "49"
    ],
    "answer": 2,
    "explanation": "The terms are squares: 1², 2², 3², 4², 5². The next term is 6² = 36."
  },
  {
    "id": 90,
    "section": "mental",
    "text": "Find the next number in the series: 7, 14, 28, 56, ?",
    "options": [
      "84",
      "98",
      "112",
      "126"
    ],
    "answer": 2,
    "explanation": "Each term is doubled: 7, 14, 28, 56, 112."
  },
  {
    "id": 91,
    "section": "mental",
    "text": "If CAT is coded as DBU, then how will DOG be coded in the same language?",
    "options": [
      "EPH",
      "ENH",
      "DPH",
      "EPG"
    ],
    "answer": 0,
    "explanation": "Each letter moves one step forward: C→D, A→B, T→U. So D→E, O→P, G→H giving EPH."
  },
  {
    "id": 92,
    "section": "mental",
    "text": "In a certain code, PEN is written as QFO. How will BOOK be written in that code?",
    "options": [
      "CPPL",
      "CQPL",
      "CPPM",
      "APPL"
    ],
    "answer": 0,
    "explanation": "Every letter is shifted one place forward: B→C, O→P, O→P, K→L, so BOOK → CPPL."
  },
  {
    "id": 93,
    "section": "mental",
    "text": "If STAR is coded as RQYZ (each letter shifted one place backward), how will MOON be coded?",
    "options": [
      "LNNM",
      "LMMN",
      "NPPN",
      "LNNL"
    ],
    "answer": 0,
    "explanation": "Shift each letter one step back: M→L, O→N, O→N, N→M. So MOON → LNNM."
  },
  {
    "id": 94,
    "section": "mental",
    "text": "If A = 1, B = 2, C = 3 and so on, which word does the code 8-15-13-5 represent?",
    "options": [
      "HOME",
      "HOUSE",
      "COME",
      "ROME"
    ],
    "answer": 0,
    "explanation": "8 = H, 15 = O, 13 = M, 5 = E. The coded word is HOME."
  },
  {
    "id": 95,
    "section": "mental",
    "text": "If TRAIN is written as UBQJO (each letter +1), how will PLANE be written?",
    "options": [
      "QMBOF",
      "QMBNF",
      "PMBOF",
      "QMAOF"
    ],
    "answer": 0,
    "explanation": "P→Q, L→M, A→B, N→O, E→F. Therefore PLANE → QMBOF."
  },
  {
    "id": 96,
    "section": "mental",
    "text": "A is taller than B and B is taller than C. Who is the shortest of the three?",
    "options": [
      "A",
      "B",
      "C",
      "Cannot be determined"
    ],
    "answer": 2,
    "explanation": "From A > B > C, C is shorter than both A and B, hence C is the shortest."
  },
  {
    "id": 97,
    "section": "mental",
    "text": "In a row of 20 students, Ravi is 7th from the left end. What is his position from the right end?",
    "options": [
      "13th",
      "14th",
      "15th",
      "16th"
    ],
    "answer": 1,
    "explanation": "Position from right = total − position from left + 1 = 20 − 7 + 1 = 14th."
  },
  {
    "id": 98,
    "section": "mental",
    "text": "In a line of 25 persons, R is 12th from the right. What is his position from the left?",
    "options": [
      "12th",
      "13th",
      "14th",
      "15th"
    ],
    "answer": 2,
    "explanation": "Position from left = 25 − 12 + 1 = 14th."
  },
  {
    "id": 99,
    "section": "mental",
    "text": "Five students A, B, C, D and E are ranked by height. A is taller than B but shorter than C. D is taller than A. E is the shortest. Who is the tallest?",
    "options": [
      "A",
      "C",
      "D",
      "Cannot be determined"
    ],
    "answer": 3,
    "explanation": "We know C > A > B and D > A, and E is shortest. There is no relation given between C and D, so the tallest cannot be determined."
  },
  {
    "id": 100,
    "section": "mental",
    "text": "In a row, A is 10th from the left and 15th from the right. How many persons are in the row?",
    "options": [
      "24",
      "25",
      "23",
      "26"
    ],
    "answer": 0,
    "explanation": "Total = position from left + position from right − 1 = 10 + 15 − 1 = 24 persons."
  }
]
export const EXAM_DURATION_SECONDS = 120 * 60 // 120 minutes composite duration
export const MARKS_PER_QUESTION = 1
export const NEGATIVE_MARKING = 1 / 3
export const NEGATIVE_MARKING_LABEL = '1/3'
