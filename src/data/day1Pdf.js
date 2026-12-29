import { DAY1_SOLUTIONS } from './day1Solutions.js'

// RRB Station Master — Day 1 Mock Test (SM-2026-MOCK-DAY-01).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
// This edition supersedes the previous Day 1 (Revised) bank in the Day 1 slot
// (the only practice day): Mathematics Q1–18 / Physics Q19–30 in Section 1,
// Logical Reasoning Q61–75 plus a single 5-question RC passage (Q76–80) in
// Section 3.
//
// Source: the attached 14-page Day 1 Mock Test PDF (Easy-to-Moderate Graduate
// Level). Three questions needed a minimal correction so that each has a
// single defensible answer:
//  Q14  As printed (2x + 3y = 13, x − y = 1) x + y = 5.4, which is not among
//       the options. The first RHS is corrected 13 → 12, giving (x, y) =
//       (3, 2) and x + y = 5 (B).
//  Q53/Q55  Both statements alone determine the answer, but the printed
//       option C ("Both together are necessary") has no "either alone"
//       choice. Option C is corrected to "Either Statement I alone or
//       Statement II alone is sufficient" for Q53 and Q55 only (key C).
//  Q56–60  As printed, the floor clues admit two arrangements
//       (F–D–E–C–B–A and F–B–A–C–E–D), leaving Q56/Q59 ambiguous and Q60
//       without a valid option in one arrangement. The directions gain
//       "E lives on floor 5", fixing F–B–A–C–E–D uniquely.

export const PASSAGES = {
  railways: {
    title: 'Reading Comprehension — Indian Railways',
    text: `For over a century and a half, India's railway network has served not merely as a conduit for freight and passengers, but as the silent architect of national integration. Laid down initially to serve colonial extractive interests—connecting interior agricultural tracts to coastal ports—the steel tracks soon acquired an unintended civic life of their own. They enabled ordinary citizens from distant linguistic and cultural zones to encounter one another, gradually eroding rigid regional insularity. Today, the railways are undergoing a quieter but equally transformative shift: electrification and high-speed modernisation. Yet engineers and planners face a formidable challenge. Upgrading ageing signalling corridors without halting daily operations requires balancing operational safety with relentless commuter demand. As the network transitions toward net-zero carbon emissions, its historic dual mandate remains unchanged: it must function simultaneously as an efficient commercial enterprise and an affordable lifeline for millions of working-class Indians.`,
  },
}

const Q = (id, section, text, options, answer, explanation, extra = {}) => ({
  id,
  section,
  text,
  options,
  answer,
  explanation,
  ...extra,
})
const SM = 'scienceMath'
const DA = 'dataAnalysis'
const DS_EITHER = [
  'Statement I alone is sufficient, while II alone is not',
  'Statement II alone is sufficient, while I alone is not',
  'Either Statement I alone or Statement II alone is sufficient',
  'Neither statement I nor II together is sufficient',
]
const DS_BOTH = [
  'Statement I alone is sufficient, while II alone is not',
  'Statement II alone is sufficient, while I alone is not',
  'Both statements I and II together are necessary',
  'Neither statement I nor II together is sufficient',
]

export const QUESTIONS = [
  Q(1, SM, "If the 8-digit number 54728A36 is completely divisible by 9, what is the value of the digit A?", ["1", "3", "5", "7"], 0, "Digit sum known = 35, so 35 + A must be a multiple of 9; A = 1 gives 36."),
  Q(2, SM, "What is the unit digit of the product 17^23 × 13^19?", ["1", "3", "7", "9"], 0, "Unit digits: 17^23 → 3 and 13^19 → 7; product unit digit = 3×7 → 1."),
  Q(3, SM, "25% of a number exceeds 15% of 400 by 20. What is the number?", ["240", "280", "320", "360"], 2, "0.25N − 60 = 20 gives N = 320."),
  Q(4, SM, "In an election between two candidates, 80% of the registered voters cast their votes and 10% of the polled votes were declared invalid. The winning candidate received 60% of the valid votes and won by a margin of 1,440 votes. How many voters were registered?", ["9,000", "10,000", "11,500", "12,000"], 1, "Valid votes = 72% of registered; margin = 20% of valid = 14.4% of registered = 1,440, so registered = 10,000."),
  Q(5, SM, "A train 240 m long travelling at 72 km/h crosses a platform in 22 seconds. What is the length of the platform?", ["180 m", "200 m", "220 m", "240 m"], 1, "Speed 20 m/s × 22 s = 440 m total; platform = 440 − 240 = 200 m."),
  Q(6, SM, "A boat travels 36 km downstream in 3 hours and takes 6 hours to cover the same distance upstream. What is the speed of the boat in still water?", ["8 km/h", "9 km/h", "10 km/h", "11 km/h"], 1, "Speeds 12 and 6 km/h; still-water speed = (12 + 6)/2 = 9 km/h."),
  Q(7, SM, "In a right-angled triangle ABC with angle B = 90 degrees, if tan A = 3/4 and AB = 12 cm, what is the length of the hypotenuse AC?", ["14 cm", "15 cm", "16 cm", "18 cm"], 1, "tan A = BC/AB = 3/4 gives BC = 9 cm; AC = √(12² + 9²) = 15 cm."),
  Q(8, SM, "Two parallel lines are cut by a transversal such that one pair of interior angles on the same side of the transversal are (3x − 10) degrees and (2x + 40) degrees. What is the measure of the smaller angle?", ["60 degrees", "70 degrees", "80 degrees", "90 degrees"], 2, "Same-side interior angles are supplementary: 5x + 30 = 180 gives x = 30, angles 80° and 100°, smaller = 80 degrees."),
  Q(9, SM, "If A : B = 3 : 4 and B : C = 8 : 9, then what is the ratio A : B : C?", ["3 : 4 : 5", "6 : 8 : 9", "6 : 4 : 9", "3 : 8 : 9"], 1, "Making B = 8 common: A : B : C = 6 : 8 : 9."),
  Q(10, SM, "The average weight of 15 students in a class is 48 kg. When the weight of the teacher is included, the average weight increases by 1 kg. What is the weight of the teacher?", ["62 kg", "63 kg", "64 kg", "65 kg"], 2, "Teacher = 16×49 − 15×48 = 784 − 720 = 64 kg."),
  Q(11, SM, "A shopkeeper marks an article 50% above its cost price and offers a discount of 20% on the marked price. What is his profit percentage?", ["18%", "20%", "25%", "30%"], 1, "SP = 1.5 × 0.8 CP = 1.2 CP, a 20% profit."),
  Q(12, SM, "A and B can complete a piece of work in 12 days and 18 days, respectively. They work together for 4 days, after which A leaves. In how many more days will B finish the remaining work?", ["6 days", "7 days", "8 days", "9 days"], 2, "Together they do 4×(5/36) = 5/9; remaining 4/9 at B's 1/18 per day takes 8 days."),
  Q(13, SM, "If x + 1/x = 5, what is the value of x² + 1/x²?", ["21", "23", "25", "27"], 1, "x² + 1/x² = 5² − 2 = 23."),
  Q(14, SM, "Solve the system of linear equations: 2x + 3y = 12 and x − y = 1. What is the value of x + y?", ["4", "5", "6", "7"], 1, "x = y + 1 gives 5y = 10, so y = 2, x = 3 and x + y = 5."),
  Q(15, SM, "What is the 15th term of the Arithmetic Progression: 7, 11, 15, 19, ...?", ["59", "61", "63", "67"], 2, "T₁₅ = 7 + 14×4 = 63."),
  Q(16, SM, "The HCF and LCM of two numbers are 12 and 180, respectively. If one of the numbers is 36, what is the sum of the two numbers?", ["84", "90", "96", "108"], 2, "Other number = 12×180/36 = 60; sum = 36 + 60 = 96."),
  Q(17, SM, "What is the volume of a right circular cylinder with base radius 7 cm and height 10 cm? (Take π = 22/7)", ["1,440 cm³", "1,540 cm³", "1,640 cm³", "1,720 cm³"], 1, "V = πr²h = (22/7) × 49 × 10 = 1,540 cm³."),
  Q(18, SM, "Find the median of the following data set: 14, 22, 18, 25, 11, 30, 19.", ["18", "19", "22", "25"], 1, "Sorted: 11, 14, 18, 19, 22, 25, 30; the middle value is 19."),
  Q(19, SM, "Which of the following is the correct SI unit for pressure and electrical resistance, respectively?", ["Pascal and ohm", "Newton and watt", "Joule and ampere", "Watt and volt"], 0, "Pressure is measured in pascals and resistance in ohms."),
  Q(20, SM, "A solid block has a mass of 400 g and a volume of 200 cm³. What is its density in kg/m³?", ["1,500 kg/m³", "2,000 kg/m³", "2,500 kg/m³", "4,000 kg/m³"], 1, "Density = 400/200 = 2 g/cm³ = 2,000 kg/m³."),
  Q(21, SM, "A machine performs 1,800 Joules of work in 15 seconds. What is the power output of the machine?", ["90 W", "100 W", "120 W", "150 W"], 2, "Power = work/time = 1,800/15 = 120 W."),
  Q(22, SM, "A body of mass 5 kg is raised to a height of 4 m above the ground. Taking g = 9.8 m/s², what is its gravitational potential energy?", ["180 J", "196 J", "200 J", "220 J"], 1, "PE = mgh = 5 × 9.8 × 4 = 196 J."),
  Q(23, SM, "What is the kinetic energy of a body of mass 4 kg moving with a uniform velocity of 6 m/s?", ["36 J", "48 J", "72 J", "144 J"], 2, "KE = ½mv² = ½ × 4 × 36 = 72 J."),
  Q(24, SM, "Which of the following statements correctly compares static friction, sliding friction, and rolling friction?", ["Static friction < Sliding friction < Rolling friction", "Rolling friction < Sliding friction < Static friction", "Sliding friction < Static friction < Rolling friction", "Static friction = Sliding friction > Rolling friction"], 1, "Rolling friction is smallest, then sliding, then static: Rolling < Sliding < Static."),
  Q(25, SM, "A car travels 120 km in the first 2 hours and 180 km in the next 3 hours. What is the average speed of the car for the entire journey?", ["55 km/h", "60 km/h", "65 km/h", "70 km/h"], 1, "Total 300 km in 5 hours = 60 km/h."),
  Q(26, SM, "A runner completes one full lap around a circular track of circumference 400 m in 50 seconds and returns to the starting point. What is the runner's average velocity?", ["0 m/s", "4 m/s", "8 m/s", "16 m/s"], 0, "Displacement is zero on returning to the start, so average velocity = 0."),
  Q(27, SM, "Two trains are moving on parallel tracks in opposite directions at speeds of 54 km/h and 36 km/h. What is their relative speed in m/s?", ["15 m/s", "20 m/s", "25 m/s", "30 m/s"], 2, "Relative speed = 90 km/h = 25 m/s."),
  Q(28, SM, "What is the equivalent of 50 degrees Celsius on the Fahrenheit scale?", ["104 degrees F", "112 degrees F", "122 degrees F", "132 degrees F"], 2, "F = 50×9/5 + 32 = 122 degrees F."),
  Q(29, SM, "Two resistors of 6 ohms and 3 ohms are connected in parallel across a 12 V battery. What is the total current drawn from the battery?", ["2 A", "4 A", "6 A", "9 A"], 2, "Branch currents 12/6 + 12/3 = 2 + 4 = 6 A."),
  Q(30, SM, "A pair of scissors is an example of which class of lever?", ["Class 1 lever", "Class 2 lever", "Class 3 lever", "Compound pulley system"], 0, "Scissors have the fulcrum (pivot) between effort and load: Class 1 lever."),

  Q(31, DA, "What is the total number of passengers (in thousands) who travelled through Junction R across all four quarters?", ["220", "230", "240", "250"], 2, "R total = 60 + 55 + 50 + 75 = 240 (thousands)."),
  Q(32, DA, "What is the average number of passengers (in thousands) per junction during Q2?", ["42", "44", "46", "48"], 1, "Q2 total = 50 + 40 + 55 + 35 + 40 = 220; average = 220/5 = 44."),
  Q(33, DA, "By what percentage did passenger traffic at Junction P increase from Q1 to Q4?", ["52.5%", "57.5%", "62.5%", "65.0%"], 2, "(65 − 40)/40 × 100 = 62.5%."),
  Q(34, DA, "What is the ratio of total passengers at Junction S across all quarters to total passengers at Junction Q across all quarters?", ["1 : 1", "9 : 10", "10 : 9", "4 : 5"], 0, "S total = 180 and Q total = 180, so the ratio is 1 : 1."),
  Q(35, DA, "In which quarter was the combined passenger traffic across all five junctions the highest?", ["Q1", "Q2", "Q3", "Q4"], 3, "Quarter totals are Q1 230, Q2 220, Q3 220, Q4 300 (thousands) — highest is Q4."),
  Q(36, DA, "What is the amount allocated to Signalling & Telecom?", ["Rs. 180 crore", "Rs. 200 crore", "Rs. 240 crore", "Rs. 300 crore"], 2, "20% of Rs. 1,200 crore = Rs. 240 crore."),
  Q(37, DA, "What is the central angle corresponding to the Rolling Stock sector in the pie chart?", ["36 degrees", "45 degrees", "54 degrees", "72 degrees"], 2, "15% of 360° = 54 degrees."),
  Q(38, DA, "What is the difference between the budget allocated to Track Renewal and Station Amenities?", ["Rs. 180 crore", "Rs. 220 crore", "Rs. 240 crore", "Rs. 300 crore"], 2, "Track Renewal Rs. 360 crore minus Amenities Rs. 120 crore = Rs. 240 crore."),
  Q(39, DA, "The allocation for Electrification is what percentage more than the allocation for Rolling Stock?", ["50%", "60%", "66.67%", "75%"], 2, "(300 − 180)/180 × 100 = 66.67%."),
  Q(40, DA, "If 20% of the Track Renewal budget is shifted to Station Amenities (keeping the total budget fixed at Rs. 1,200 crore), what will be the new allocation for Station Amenities?", ["Rs. 160 crore", "Rs. 180 crore", "Rs. 192 crore", "Rs. 210 crore"], 2, "Shifted amount = 20% of 360 = 72; new Amenities = 120 + 72 = Rs. 192 crore."),
  Q(41, DA, "What is the average monthly freight volume (in MT) over the five-month period?", ["46 MT", "48 MT", "50 MT", "52 MT"], 1, "Total = 42 + 36 + 54 + 48 + 60 = 240 MT; average = 240/5 = 48 MT."),
  Q(42, DA, "What is the ratio of freight moved in February to that moved in May?", ["2 : 3", "3 : 4", "3 : 5", "4 : 5"], 2, "36 : 60 simplifies to 3 : 5."),
  Q(43, DA, "What is the percentage increase in freight volume from January to March?", ["25.00%", "28.57%", "30.00%", "33.33%"], 1, "(54 − 42)/42 × 100 ≈ 28.57%."),
  Q(44, DA, "What is the combined freight volume moved during the first three months (January, February, and March)?", ["128 MT", "130 MT", "132 MT", "136 MT"], 2, "42 + 36 + 54 = 132 MT."),
  Q(45, DA, "If June records a 10% decrease in freight volume compared to May, what will be June's freight volume?", ["50 MT", "52 MT", "54 MT", "56 MT"], 2, "June = 60 × 0.90 = 54 MT."),
  Q(46, DA, "How many commuters use none of the three modes of transit?", ["15", "20", "25", "30"], 2, "Union = 90 + 80 + 70 − 30 − 25 − 20 + 10 = 175; none = 200 − 175 = 25."),
  Q(47, DA, "How many commuters use only Metro?", ["40", "45", "50", "55"], 2, "Only Metro = 90 − 30 − 20 + 10 = 50."),
  Q(48, DA, "How many commuters use exactly two modes of transit?", ["35", "40", "45", "50"], 2, "Exactly two = (30−10) + (25−10) + (20−10) = 45."),
  Q(49, DA, "How many commuters use only one mode of transit in total?", ["110", "115", "120", "125"], 2, "Only-one counts are Metro 50, Bus 35, Auto 35; total = 120."),
  Q(50, DA, "What percentage of the total 200 commuters use at least two modes of transit?", ["22.5%", "25.0%", "27.5%", "30.0%"], 2, "At least two = 45 + 10 = 55; 55/200 × 100 = 27.5%."),
  Q(51, DA, "Data Sufficiency: What is the present age of Ravi?\n(I) Ravi is 6 years older than his sister Meera.\n(II) The ratio of the present ages of Ravi and Meera is 5 : 3.", DS_BOTH, 2, "Together 5k − 3k = 6 gives k = 3, so Ravi is 15; neither alone fixes the ages."),
  Q(52, DA, "Data Sufficiency: Five boxes — P, Q, R, S, and T — each have a different weight. Which box is the heaviest?\n(I) P is heavier than Q and R, but lighter than S.\n(II) T is lighter than P.", DS_BOTH, 2, "Together S > P > Q, R and S > T, so S is heaviest; neither alone rules out T or S."),
  Q(53, DA, "Data Sufficiency: How is K related to M?\n(I) M is the only son of K's father.\n(II) K is the sister of M's wife.", DS_EITHER, 2, "I alone makes K M's sister; II alone makes K M's sister-in-law — either alone determines the relation."),
  Q(54, DA, "Data Sufficiency: What is the area of rectangle ABCD?\n(I) The perimeter of rectangle ABCD is 48 cm.\n(II) The length of rectangle ABCD is twice its breadth.", DS_BOTH, 2, "Together length + breadth = 24 with length = 2×breadth gives 16 × 8 = 128 cm²; neither alone fixes both sides."),
  Q(55, DA, "Data Sufficiency: Is the integer x an even number?\n(I) 3x + 2 is an even integer.\n(II) x² is an odd integer.", DS_EITHER, 2, "I alone forces x even; II alone forces x odd — either alone answers the question."),
  Q(56, DA, "Who lives on the topmost floor (floor 6)?", ["A", "B", "D", "E"], 2, "Floors are F–B–A–C–E–D bottom-to-top, so D lives on floor 6."),
  Q(57, DA, "On which floor does F live?", ["Floor 1", "Floor 2", "Floor 3", "Floor 5"], 0, "C is on floor 4 with two officers between C and F, so F is on floor 1."),
  Q(58, DA, "How many officers live between D and E?", ["None", "One", "Two", "Three"], 0, "D (floor 6) and E (floor 5) are adjacent, so none live between them."),
  Q(59, DA, "Who lives immediately below C?", ["A", "B", "E", "F"], 0, "C is on floor 4 and A on floor 3, immediately below C."),
  Q(60, DA, "Which of the following pairs lives on odd-numbered floors?", ["D and C", "A and F", "B and D", "C and E"], 1, "Odd floors hold F (1), A (3) and E (5); A and F are the listed odd-floor pair."),

  Q(61, 'logical', "A truth-teller always tells the truth, and a liar always lies. Arun says: \"Both I and Bharat are liars.\" What are Arun and Bharat?", ["Arun is a truth-teller, Bharat is a liar.", "Arun is a liar, Bharat is a truth-teller.", "Both are truth-tellers.", "Both are liars."], 1, "If Arun were truthful both would be liars, a contradiction; so Arun lies and Bharat tells the truth."),
  Q(62, 'logical', "On an island of truth-tellers and liars, Priya says: \"At least one of us (Priya or Rohan) is a liar.\" What can be concluded?", ["Both are truth-tellers.", "Both are liars.", "Priya is a truth-teller and Rohan is a liar.", "Priya is a liar and Rohan is a truth-teller."], 2, "Priya truthful forces Rohan liar; Priya lying would make her statement false, a contradiction."),
  Q(63, 'logical', "Statements: All trains are coaches. Some coaches are engines.\nConclusions: I. Some trains are engines. II. Some engines are coaches.", ["Only conclusion I follows.", "Only conclusion II follows.", "Both I and II follow.", "Neither I nor II follows."], 1, "II converts the second statement; the coach-engines need not be trains, so I does not follow."),
  Q(64, 'logical', "Statements: No river is a sea. All seas are oceans.\nConclusions: I. No river is an ocean. II. Some oceans are seas.", ["Only conclusion I follows.", "Only conclusion II follows.", "Both I and II follow.", "Neither I nor II follows."], 1, "II converts 'all seas are oceans'; rivers could be non-sea oceans, so I does not follow."),
  Q(65, 'logical', "What is the smaller angle between the hour hand and the minute hand of a clock at 3:30?", ["60 degrees", "70 degrees", "75 degrees", "90 degrees"], 2, "Hour hand = 105°, minute hand = 180°; the smaller angle is 75 degrees."),
  Q(66, 'logical', "How many times do the hands of a clock coincide in 24 hours?", ["20", "22", "24", "26"], 1, "Hands coincide 11 times in 12 hours, so 22 times in 24 hours."),
  Q(67, 'logical', "If 15 August 2026 falls on a Saturday, what day of the week will 15 August 2027 be?", ["Saturday", "Sunday", "Monday", "Tuesday"], 1, "2027 is not a leap year (1 odd day); Saturday + 1 = Sunday."),
  Q(68, 'logical', "Statement: \"Use public metro rail during peak hours to avoid traffic congestion.\" — Notice issued by the City Transport Authority.\nAssumptions: I. Peak-hour traffic congestion is a significant problem in the city. II. Metro rail has the capacity to accommodate additional commuters during peak hours.", ["Only assumption I is implicit.", "Only assumption II is implicit.", "Both I and II are implicit.", "Neither I nor II is implicit."], 2, "Both the congestion problem and metro capacity are assumed by the notice."),
  Q(69, 'logical', "Statement: \"The railway board has decided to install solar panels at all major stations to cut electricity bills.\"\nAssumptions: I. Solar panels can reduce the stations' dependence on conventional grid electricity. II. Major stations have enough space to install solar panels.", ["Only assumption I is implicit.", "Only assumption II is implicit.", "Neither I nor II is implicit.", "Both I and II are implicit."], 3, "Both reduced grid dependence and adequate space at major stations are assumed."),
  Q(70, 'logical', "Pointing to a photograph, Amit said, \"She is the only daughter of my grandfather's only son.\" How is the woman in the photograph related to Amit?", ["Mother", "Sister", "Aunt", "Cousin"], 1, "Grandfather's only son is Amit's father, whose only daughter is Amit's sister."),
  Q(71, 'logical', "In a code language: A + B means A is the brother of B; A − B means A is the sister of B; A × B means A is the father of B. Which expression shows that P is the uncle of Q?", ["P + R × Q", "P × R + Q", "P − R × Q", "P + R − Q"], 0, "P + R × Q: P is R's brother and R is Q's father, so P is Q's uncle."),
  Q(72, 'logical', "In a family of six (P, Q, R, S, T, U): P is the father of Q. R is the brother of Q. S is the mother of P. T is the wife of P. U is the daughter of T. How is S related to U?", ["Mother", "Aunt", "Grandmother", "Sister"], 2, "S is P's mother and P is U's father, so S is U's grandmother."),
  Q(73, 'logical', "Using the same family in Q.72, how is Q related to T?", ["Son", "Daughter", "Brother", "Cannot be determined"], 3, "Q is P and T's child, but Q's gender is not given, so son versus daughter cannot be determined."),
  Q(74, 'logical', "Five friends — A, B, C, D, and E — have different heights. B is taller than only one friend. A is taller than C but shorter than D. E is the tallest. Who is the shortest?", ["A", "B", "C", "D"], 2, "Order tallest-to-shortest is E–D–A–B–C, so C is the shortest."),
  Q(75, 'logical', "Four boxes — Red, Blue, Green, and Yellow — are placed in a row from left to right. Red is not at either end. Blue is immediately to the right of Green. Yellow is at the extreme right end. Which box is at the extreme left end?", ["Green", "Blue", "Red", "Cannot be determined"], 0, "The only valid row is Green–Blue–Red–Yellow, so Green is at the extreme left end."),
  Q(76, 'logical', "What is the main idea of the passage?", ["India's railways were built solely to promote domestic tourism.", "India's railways have evolved from a colonial project into a vital instrument of national integration facing modern operational challenges.", "Electrification has completely eliminated safety risks in Indian Railways.", "High-speed rail will soon replace affordable commuter trains across India."], 1, "The passage traces railways from a colonial project to a vital integration instrument facing modern challenges.", { passageId: 'railways' }),
  Q(77, 'logical', "According to the passage, what was the original purpose behind laying railway tracks in India?", ["To connect interior regions with coastal ports for colonial interests", "To promote cultural exchange among distant linguistic zones", "To reduce carbon emissions from road transport", "To provide affordable daily commuting for urban workers"], 0, "Tracks initially connected interior tracts to coastal ports for colonial extractive interests.", { passageId: 'railways' }),
  Q(78, 'logical', "Which of the following best describes the challenge highlighted by the author in the context of modern railway planning?", ["Building new tracks exclusively in hilly areas", "Upgrading old signalling corridors without disrupting daily services", "Convincing commuters to stop using affordable trains", "Abandoning freight transport in favour of passenger trains"], 1, "The challenge is upgrading ageing signalling corridors without halting daily operations.", { passageId: 'railways' }),
  Q(79, 'logical', "What is the tone of the passage?", ["Sarcastic and dismissive", "Alarmist and panicked", "Analytical and balanced", "Indifferent and casual"], 2, "The passage analytically balances historical role and modern challenges.", { passageId: 'railways' }),
  Q(80, 'logical', "As used in the passage, the word \"formidable\" most nearly means:", ["Trivial", "Familiar", "Outdated", "Daunting"], 3, "'Formidable challenge' means a daunting challenge.", { passageId: 'railways' }),

  Q(81, 'mental', "Book : Author :: Painting : ?", ["Canvas", "Brush", "Painter", "Gallery"], 2, "A book is created by an author; a painting is created by a painter."),
  Q(82, 'mental', "Thermometer : Temperature :: Barometer : ?", ["Humidity", "Pressure", "Speed", "Altitude"], 1, "A thermometer measures temperature; a barometer measures pressure."),
  Q(83, 'mental', "12 : 144 :: 15 : ?", ["180", "210", "225", "256"], 2, "The rule is squaring: 12² = 144, so 15² = 225."),
  Q(84, 'mental', "ACE : BDF :: GIK : ?", ["HJL", "HIK", "IKM", "FHK"], 0, "Each letter advances by 1: G→H, I→J, K→L, giving HJL."),
  Q(85, 'mental', "Doctor : Hospital :: Station Master : ?", ["Airport", "Railway Station", "Depot", "Harbour"], 1, "A doctor works in a hospital; a station master works at a railway station."),
  Q(86, 'mental', "Find the missing number: 4, 9, 16, 25, 36, ?", ["45", "48", "49", "52"], 2, "The terms are squares 2² to 7²; next is 49."),
  Q(87, 'mental', "Find the missing number: 5, 11, 23, 47, 95, ?", ["189", "191", "193", "195"], 1, "Each term is doubled and increased by 1: 95 × 2 + 1 = 191."),
  Q(88, 'mental', "Find the missing letter cluster: AZ, BY, CX, DW, ?", ["EV", "EU", "FV", "FW"], 0, "First letters advance A→E and second letters retreat Z→V, giving EV."),
  Q(89, 'mental', "Find the missing number: 100, 96, 88, 76, 60, ?", ["40", "42", "44", "48"], 0, "Differences are −4, −8, −12, −16; next −20 gives 40."),
  Q(90, 'mental', "Find the missing term: B2D, E5G, H8J, K11M, ?", ["M13O", "N14P", "N13P", "O14Q"], 1, "Letters advance +3 and numbers +3: K→N, 11→14, M→P, giving N14P."),
  Q(91, 'mental', "If TRAIN is coded as USBJO, how is METRO coded in the same language?", ["NFUSP", "NFUSN", "MEVSP", "LFUSQ"], 0, "Each letter advances by 1: M→N, E→F, T→U, R→S, O→P, giving NFUSP."),
  Q(92, 'mental', "In a certain code, CAT = 24 and DOG = 26. What is the code for BAT?", ["21", "22", "23", "24"], 2, "Sum of positions: CAT = 3+1+20 = 24 and DOG = 4+15+7 = 26, so BAT = 2+1+20 = 23."),
  Q(93, 'mental', "If SIGNAL is coded as LANGIS, how is STATION coded?", ["NOITATS", "NOITAST", "TATION", "NOITASA"], 0, "The code reverses the word: STATION reversed is NOITATS."),
  Q(94, 'mental', "In a code language, RED is called BLUE, BLUE is called GREEN, and GREEN is called YELLOW. What is the colour of clear sky?", ["Red", "Blue", "Green", "Yellow"], 2, "Clear sky is blue, and blue is called green."),
  Q(95, 'mental', "If 'go fast now' is coded as 'pa ka la' and 'fast and safe' is coded as 'la ma na', what is the code for 'fast'?", ["pa", "ka", "ma", "la"], 3, "Fast is common to both sentences; la is their common code."),
  Q(96, 'mental', "In a row of 40 students facing north, Rohit is 12th from the left end. What is his rank from the right end?", ["28th", "29th", "30th", "31st"], 1, "Rank from right = 40 − 12 + 1 = 29th."),
  Q(97, 'mental', "In a class, Priya ranks 9th from the top and 24th from the bottom. How many students are there in the class?", ["31", "32", "33", "34"], 1, "Total = 9 + 24 − 1 = 32."),
  Q(98, 'mental', "Six friends — A, B, C, D, E, and F — sit around a circular table facing the centre. A is opposite D. B is immediately to the right of A. C is immediately to the left of D. Who sits opposite B?", ["C", "E", "F", "Cannot be determined"], 3, "E and F occupy the two remaining seats, one opposite B, so it cannot be determined."),
  Q(99, 'mental', "In a linear row facing north, Amit is 10th from the left and Sumit is 15th from the right. When they interchange positions, Amit becomes 18th from the left. How many people are in the row?", ["31", "32", "33", "34"], 1, "After swapping Amit takes Sumit's place, 18th from left and 15th from right: total = 18 + 15 − 1 = 32."),
  Q(100, 'mental', "Five books — P, Q, R, S, and T — are stacked one above the other. Q is immediately above P. R is below T but above Q. S is at the very bottom. Which book is in the exact middle?", ["P", "Q", "R", "T"], 1, "Bottom-to-top order is S–P–Q–R–T, so the middle book is Q."),
]

for (const question of QUESTIONS) {
  if (DAY1_SOLUTIONS[question.id]) question.steps = DAY1_SOLUTIONS[question.id]
  if (question.id >= 76 && question.id <= 80) question.passageId = 'railways'
}
