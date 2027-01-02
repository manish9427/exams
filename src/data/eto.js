// Anglo-Eastern ETO Entrance Exam — 100 questions / 100 marks / 120 minutes,
// online objective, Degree level (Electrical and Electronics). No negative
// marking; attempt all 100 questions. Internal practice sections group the
// 18 syllabus subjects by priority (Tier 1 core electrical first). Question
// content follows the official syllabus (Rev: 30052024) item by item; no
// original question paper was supplied, so this is a generated mock test.

export const ETO_SYLLABUS_SECTIONS = [
  {
    id: 'eto-core',
    name: 'Core Electrical & Machines',
    short: 'Section 1',
    count: 79,
    text: [
      '1. General — Concept of Electricity: generation, Transmission, Distribution and utilization; Electronics and communication.',
      '2. Principle of direct and alternating current and circuits — Production of direct and alternating current, concept of frequency and wave form, instantaneous maximum and average values, form factor for sinusoidal wave. Concept of phase and phase difference. Re-presentation of alternating quantities by phasors. D.C. and A.C. Circuits, concept of resistance, inductance, capacitance. Power and power factor. Alternating voltage applied to resistance and inductance in series and RLC series/parallel circuits, practical importance of power factor. Simple problems on A.C. Circuits. Concept of three phase system, star delta connection, voltage and current relationship. Simple problems.',
      '3. Electronics — Principle of working of electronic rectifier, full wave and half wave rectifiers, coarse and fine controls, relationship between D.C. output and A.C. input voltage, ripple, effect of capacitor/inductor input filters on the ripple, voltage stabilization by Zener diode.',
      '4. Batteries — Arrangement of cells, construction of lead acid batteries and S.M.F. batteries, Ampere hour and watt hour efficiency, simple problems. Battery charging and necessary precautions.',
      '5. Measuring Instruments — Electrical properties and instruments for their measurement. Working principles and construction including errors and accuracy. Ammeters, volt meters (moving coil and moving iron type), difference between voltmeter and Ammeter. Extension of range of A.C. & D.C. instruments. Watt meters and energy Meter. Difference between watt meter and energy meter. Use of multi-meter, ohm meter, megger, earth tester etc.',
      '6. Air-conditioning — Principle of A.C., Refrigerating, Refrigeration components and controls.',
      '7. Electric Circuits and Fields — Network graph, KCL, KVL, node and mesh analysis, transient response of dc and ac networks; sinusoidal steady-state analysis, resonance, basic filter concepts; ideal current and voltage sources, Thevenin\'s, Norton\'s and Superposition and Maximum Power Transfer theorems, two-port networks, three phase circuits. Gauss Theorem, electric field and potential due to point, line, plane and spherical charge distributions; Ampere\'s and Biot-Savart\'s laws; inductance; dielectrics; capacitance.',
      '9. Electrical Machines — Single Phase transformer equivalent circuit, phasor diagram, tests, regulation and efficiency; three phase transformers connections, parallel operation; auto-transformer; energy conversion principles; DC machines types, windings, generator characteristics, armature reaction and commutation, starting and speed control of motors; three phase induction motors principles, types, performance characteristics, starting and speed control; Single phase induction motors; synchronous machines performance, regulation and parallel operation of generators, motor starting, characteristics and applications; servo and stepper motors.',
      '11. Protection and switchgear — Principles of over-current, differential and distance protection; solid state relays and digital protection; circuit breakers; system stability concepts, swing curves and equal area criterion; HVDC transmission and FACTS concepts.',
    ],
    topics: [
      'General Electrical Engineering',
      'AC/DC Circuits & Power',
      'Electric Circuits & Fields',
      'Electronics & Rectifiers',
      'Batteries',
      'Measurements & Instruments',
      'Refrigeration',
      'Electrical Machines',
      'Protection & Switchgear',
    ],
  },
  {
    id: 'eto-electronics',
    name: 'Electronics, Power Systems & Control',
    short: 'Section 2',
    count: 11,
    text: [
      '8. Signals and Systems — Representation of continuous and discrete-time signals; shifting and scaling operations; linear, time-invariant and casual systems; Fourier series representation of continuous periodic signals; sampling theorem; Fourier, Laplace and Z transforms.',
      '10. Power Systems — Basic power generation concepts; transmission line models and performance; cable performance insulation; corona and radio interference; distribution systems; per-unit quantities; bus impedance and admittance matrices; load flow; voltage control; power factor correction; economic operation; symmetrical components; fault analysis.',
      '12. Control Systems — Principles of feedback; transfer function; block diagrams; steady state errors; Routh and Niquist techniques; Bode plots; root loci; lag, lead and lead-leg compensation; state space model; state transition matrix, controllability and observability. (Also §16: Open Loop, Closed Loop, Set Point, Deviation, Offset, Hunting, Negative Feedback; sensors and actuators.)',
      '14. Analog and Digital Electronics — Characteristics of diodes, BJT, FET; amplifiers biasing, equivalent circuit and frequency response; oscillators and feedback amplifiers; operational amplifiers characteristics and applications; simple active filters; VCOs and timers; Combinational and sequential logic circuits; multiplexer; Schmitt trigger; multi-vibrators; sample and hold circuits; A/D and D/A convertors; 8-bit microprocessor basics, architecture, programming and interfacing.',
      '15. Power Electronics and Drives — Semiconductor power diodes, transistors, thyristors, triacs, GTOs, MOSFETs and IGBTs static characteristics and principles of operation; triggering circuits; phase control rectifiers; bridge converters fully controlled and half controlled; principles of choppers and inverters; basis concepts of adjustable speed dc and ac drives.',
      '16. Electronics and Control Systems — Theoretical knowledge of capacitance, dielectric strength, semiconductor components, diodes, transistors amplifiers, SCR, UJT, rectifier circuits, thyristors and their functions and operations. Explain the basics of Control Systems. Explain the terms Open Loop, Closed Loop, Set Point, Deviation, Offset, Hunting, Negative Feedback. Applications. Different types of sensors and actuators.',
    ],
    topics: [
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
    count: 10,
    text: [
      '17. ENGLISH — Sentence Completion; Grammar; Vocabulary; Comprehension.',
      '18. APTITUDE — Qualitative reasoning; Quantitative reasoning; Abstract reasoning; Spatial reasoning; Logical reasoning - ability to draw logical conclusions based on statements or arguments.',
    ],
    topics: [
      'English & Comprehension',
      'Quantitative Aptitude',
      'Logical Reasoning',
      'Reading Comprehension',
    ],
  },
]

// Online Entrance Test pattern (official): the "online entrance test"
// consists of two parts [Total 3 hours].
export const ETO_SYLLABUS_NOTES = [
  'Online Entrance Test: the "online entrance test" consists of two parts [Total 3 hours].',
  'Part - 1 | Topics: Maths, Physics, Chemistry, English, Aptitude and General Knowledge (+ "Electrical Engineering topics" for ETO candidates) [Duration: 2 Hours].',
  'Part - 1 | Marks: Total 100 marks (Negative marking applies only for DNS candidates, No negative marking for GME/ETO candidates).',
  'Part - 1 | Level: The level of difficulty for this test is based on "Std Xth - XIIth Syllabus" (for DNS Candidates) and degree level for GME and ETO candidates.',
  'Part - 2 | Psy Test: "Personality based questions" [Duration: 1 Hour].',
  'Exam strategy: there is no negative marking for ETO candidates in Part - 1 — attempt all 100 questions.',
  'Prioritize Core Electrical & Machines (Sections 1, 2, 4, 5, 7, 9, 11, 13) first, as these represent both the highest exam weightage and core shipboard ETO fundamentals.',
  'Part 2 is a 1-hour Psychometric Test — answer honestly, consistently, calmly, and prioritize safety and teamwork.',
  '(Further details and syllabus for the Online Entrance test is given on our website under \'FAQ section\').',
]

export const SECTIONS = [
  {
    id: 'etoCore',
    name: 'Core Electrical & Machines',
    short: 'Core Electrical',
    topics: [
      'General Electrical Engineering',
      'AC/DC Circuits & Power',
      'Electric Circuits & Fields',
      'Electronics & Rectifiers',
      'Batteries',
      'Measurements & Instruments',
      'Refrigeration',
      'Electrical Machines',
      'Protection & Switchgear',
    ],
  },
  {
    id: 'etoElectronics',
    name: 'Electronics, Power Systems & Control',
    short: 'Electronics & Control',
    topics: [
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
