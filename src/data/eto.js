// Anglo-Eastern ETO Entrance Exam — 100 questions / 100 marks / 120 minutes,
// online objective. No negative marking; attempt all 100 questions.
// Internal practice sections group the 16 syllabus areas by exam priority
// (Tier 1 core electrical first). Question content is authored from the
// official 18-section syllabus study guide (Rev: 30052024); no original
// question paper was supplied, so this is a generated mock test.

export const ETO_SYLLABUS_SECTIONS = [
  {
    id: 'eto-core',
    name: 'Core Electrical & Machines',
    short: 'Section 1',
    count: 57,
    text: [
      '1. General Electrical Engineering; Direct & Alternating Current Circuits; Electric Circuits & Electromagnetic Fields; Electrical & Electronic Measurements.',
      '2. Electrical Machines — Transformers, DC machines, three-phase induction motors, synchronous machines (alternators).',
      '3. Batteries; Protection & Switchgear.',
    ],
    topics: [
      'General Electrical Engineering',
      'AC/DC Circuits & Power',
      'Electrical Machines',
      'Batteries',
      'Measurements & Instruments',
      'Protection & Switchgear',
    ],
  },
  {
    id: 'eto-electronics',
    name: 'Electronics, Power Systems & Control',
    short: 'Section 2',
    count: 30,
    text: [
      '1. Basic Electronics & Rectifiers; Air-Conditioning & Refrigeration; Signals & Systems; Power Systems.',
      '2. Control Systems & Automation; Analog, Digital & Power Electronics.',
    ],
    topics: [
      'Electronics & Rectifiers',
      'Refrigeration',
      'Signals & Systems',
      'Power Systems',
      'Control Systems',
      'Power Electronics',
    ],
  },
  {
    id: 'eto-aptitude',
    name: 'English & Aptitude',
    short: 'Section 3',
    count: 20,
    text: [
      'English: subject-verb agreement, prepositions, tenses, active/passive voice, synonyms/antonyms, short technical comprehension.',
      'Aptitude: percentages, ratios, averages, time-speed-distance, time-and-work, number series, blood relations, syllogisms, spatial/mirror-image patterns.',
    ],
    topics: [
      'English & Comprehension',
      'Quantitative Aptitude',
      'Logical Reasoning',
      'Reading Comprehension',
    ],
  },
]

export const ETO_SYLLABUS_NOTES = [
  'Exam strategy: there is no negative marking in the 120-minute technical/aptitude paper — attempt all 100 questions.',
  'Prioritize Core Electrical & Machines (Sections 1, 2, 4, 5, 7, 9, 11, 13) first, as these represent both the highest exam weightage and core shipboard ETO fundamentals.',
  'Part 2 is a 1-hour Psychometric Test — answer honestly, consistently, calmly, and prioritize safety and teamwork.',
]

export const SECTIONS = [
  {
    id: 'etoCore',
    name: 'Core Electrical & Machines',
    short: 'Core Electrical',
    topics: [
      'General Electrical Engineering',
      'AC/DC Circuits & Power',
      'Electrical Machines',
      'Batteries',
      'Measurements & Instruments',
      'Protection & Switchgear',
    ],
  },
  {
    id: 'etoElectronics',
    name: 'Electronics, Power Systems & Control',
    short: 'Electronics & Control',
    topics: [
      'Electronics & Rectifiers',
      'Refrigeration',
      'Signals & Systems',
      'Power Systems',
      'Control Systems',
      'Power Electronics',
    ],
  },
  {
    id: 'etoAptitude',
    name: 'English & Aptitude',
    short: 'English & Aptitude',
    topics: ['English & Comprehension', 'Quantitative Aptitude', 'Logical Reasoning', 'Reading Comprehension'],
  },
]

export const EXAM_DURATION_SECONDS = 120 * 60
export const MARKS_PER_QUESTION = 1
export const NEGATIVE_MARKING = 0
export const NEGATIVE_MARKING_LABEL = '0'
