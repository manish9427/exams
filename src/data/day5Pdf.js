import { DAY5_SOLUTIONS } from './day5Solutions.js'

// RRB Station Master — Day 5 Mock Test (SM-2026-MOCK-DAY-05).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
//
// Source: the attached 17-page Day 5 Mock Test PDF. One question needed a
// minimal correction so that it has a single defensible answer:
//  Q41  The printed clues fix A–B–C–D around the table but leave E and F
//       interchangeable in the remaining seats, so the person opposite B
//       could be E or F. Added "E is immediate left of D", fixing the order
//       A–B–C–D–E–F and the opposite seat as E (C).

export const PASSAGES = {
  parks: {
    title: 'Reading Comprehension — Public Parks',
    text: `Public parks in growing cities function as essential social infrastructure. Beyond offering space for morning walks and children's play, green corridors filter airborne dust, cool adjacent streets through shade, and provide shared venues where residents from diverse income groups interact casually. When urban expansion overlooks pocket parks in favour of high-density concrete blocks, neighbourhoods often lose both air-quality buffers and everyday community cohesion.`,
  },
  rainwater: {
    title: 'Reading Comprehension — Rainwater Harvesting',
    text: `Rainwater harvesting revives a simple principle: capture monsoon runoff where it falls rather than letting it overwhelm storm drains. Rooftop collection channels paired with basic sand-and-gravel filters can direct clean water into underground recharge pits, replenishing local aquifers and easing summer water shortages. Cities that mandate recharge systems on large buildings often report both reduced street flooding and more stable groundwater levels.`,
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

export const QUESTIONS = [
  Q(1, SM, "A crane lifts a 500 kg railway sleeper vertically to a height of 12 m in 10 seconds. Taking g = 10 m/s², what is the average mechanical power delivered by the crane?", ["4 kW", "6 kW", "8 kW", "12 kW"], 1, "Work = mgh = 500 × 10 × 12 = 60,000 J; power = 60,000/10 = 6,000 W = 6 kW."),
  Q(2, SM, "Which of the following is the SI unit of luminous intensity?", ["Lumen", "Lux", "Candela", "Steradian"], 2, "Luminous intensity is measured in candela; lumen is luminous flux, lux is illuminance and steradian is solid angle."),
  Q(3, SM, "At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?", ["−32°", "−40°", "0°", "−273°"], 1, "Setting C = F in F = 9C/5 + 32 gives C = −40°."),
  Q(4, SM, "A uniform rectangular block of mass 6 kg has dimensions 0.5 m × 0.4 m × 0.2 m. What is the density of the block material?", ["120 kg/m³", "150 kg/m³", "180 kg/m³", "240 kg/m³"], 1, "Volume = 0.04 m³, so density = 6/0.04 = 150 kg/m³."),
  Q(5, SM, "A box of mass 20 kg is pushed across a rough horizontal floor at a constant velocity by a horizontal force of 80 N. What is the coefficient of kinetic friction μk? (Take g = 10 m/s².)", ["0.2", "0.3", "0.4", "0.5"], 2, "At constant velocity friction balances the 80 N push: μk = 80/(20 × 10) = 0.4."),
  Q(6, SM, "Two cars start from the same point and travel in opposite directions at 45 km/h and 63 km/h, respectively. After how many minutes will they be 90 km apart?", ["40 mins", "45 mins", "50 mins", "60 mins"], 2, "Separating speed = 108 km/h; time = 90/108 h = 50 minutes."),
  Q(7, SM, "An electric heater rated at 1,500 W operates on a 250 V supply. What is the electrical resistance of its heating element?", ["35.6 Ω", "41.7 Ω", "48.0 Ω", "52.5 Ω"], 1, "R = V²/P = 250²/1,500 ≈ 41.7 Ω."),
  Q(8, SM, "A pulley system has a velocity ratio of 4 and an efficiency of 75%. What is its mechanical advantage?", ["2.5", "3.0", "3.5", "4.0"], 1, "MA = efficiency × VR = 0.75 × 4 = 3.0."),
  Q(9, SM, "What is the unit digit of the product 3^65 × 6^59 × 7^71?", ["2", "4", "6", "8"], 1, "Unit digits are 3 (3^65), 6 (6^59) and 3 (7^71); 3 × 6 × 3 = 54, so the unit digit is 4."),
  Q(10, SM, "Three traffic bells ring at intervals of 12, 18, and 24 seconds. If they ring together at 8:00:00 AM, at what time will they next ring together?", ["8:01:12 AM", "8:01:24 AM", "8:01:36 AM", "8:02:00 AM"], 0, "LCM(12, 18, 24) = 72 seconds = 1 minute 12 seconds, giving 8:01:12 AM."),
  Q(11, SM, "If A : B = 3 : 4 and B : C = 8 : 9, what is the ratio A : C?", ["1 : 2", "2 : 3", "3 : 4", "4 : 5"], 1, "A/C = (A/B) × (B/C) = (3/4) × (8/9) = 2/3."),
  Q(12, SM, "The average age of 15 employees is 32 years. If a manager joins them, the average age increases by 2 years. What is the age of the manager?", ["58 years", "62 years", "64 years", "66 years"], 2, "New total = 16 × 34 = 544; old total = 480; manager's age = 64 years."),
  Q(13, SM, "The price of sugar rises by 20%. By what percentage should a household reduce its consumption so that total expenditure remains unchanged?", ["15%", "16⅔%", "18%", "20%"], 1, "Reduction = 20/120 × 100 = 16⅔%."),
  Q(14, SM, "If the cost price of 20 pens equals the selling price of 16 pens, what is the profit percentage?", ["20%", "25%", "30%", "33⅓%"], 1, "SP/CP per pen = 20/16 = 1.25, a 25% profit."),
  Q(15, SM, "A man rows 18 km downstream in 3 hours and 12 km upstream in 4 hours. What is the speed of the current?", ["1.0 km/h", "1.5 km/h", "2.0 km/h", "2.5 km/h"], 1, "Speeds are 6 km/h downstream and 3 km/h upstream; current = (6 − 3)/2 = 1.5 km/h."),
  Q(16, SM, "12 workers can complete a track-repair job in 15 days working 8 hours a day. How many days will 18 workers take working 10 hours a day?", ["6 days", "8 days", "10 days", "12 days"], 1, "Total work = 12 × 15 × 8 = 1,440 worker-hours; days = 1,440/(18 × 10) = 8."),
  Q(17, SM, "If x − 1/x = 5, what is the value of x² + 1/x²?", ["23", "25", "27", "29"], 2, "Squaring gives x² + 1/x² − 2 = 25, so x² + 1/x² = 27."),
  Q(18, SM, "For what value of k does the system 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions?", ["3", "4", "6", "8"], 2, "Proportionality needs 4/2 = k/3 = 14/7 = 2, so k = 6."),
  Q(19, SM, "How many terms are there in the arithmetic progression 13, 19, 25, …, 205?", ["31", "32", "33", "34"], 2, "n = (205 − 13)/6 + 1 = 33."),
  Q(20, SM, "The length of a chord of a circle of radius 10 cm is 16 cm. What is the perpendicular distance of the chord from the centre?", ["4 cm", "6 cm", "8 cm", "9 cm"], 1, "Half-chord 8 cm with radius 10 cm gives distance √(100 − 64) = 6 cm."),
  Q(21, SM, "Evaluate sin²30° + cos²30° + tan²45°:", ["1", "1.5", "2", "2.5"], 2, "sin²30° + cos²30° = 1 and tan²45° = 1, total 2."),
  Q(22, SM, "What is the total surface area of a cube whose volume is 343 cm³?", ["245 cm²", "294 cm²", "343 cm²", "392 cm²"], 1, "Edge = ∛343 = 7 cm; TSA = 6 × 49 = 294 cm²."),
  Q(23, SM, "The perimeter of a semicircular protractor of radius 7 cm is: (Take π = 22/7)", ["22 cm", "29 cm", "36 cm", "44 cm"], 2, "Perimeter = πr + 2r = 22 + 14 = 36 cm."),
  Q(24, SM, "Three unbiased coins are tossed simultaneously. What is the probability of getting at least two heads?", ["3/8", "1/2", "5/8", "3/4"], 1, "Favourable outcomes: exactly 2 heads (3) plus 3 heads (1) = 4 of 8, so P = 1/2."),
  Q(25, SM, "What is the mode of the data set: 7, 11, 9, 11, 13, 7, 11, 15, 9?", ["7", "9", "11", "13"], 2, "11 occurs 3 times, more than any other value."),
  Q(26, SM, "Using the empirical relation Mode = 3 Median − 2 Mean, if Mean = 20 and Median = 22, what is the Mode?", ["24", "26", "28", "30"], 1, "Mode = 3 × 22 − 2 × 20 = 26."),
  Q(27, SM, "If the variance of a data set is 64, what is its standard deviation?", ["6", "8", "12", "16"], 1, "Standard deviation = √64 = 8."),
  Q(28, SM, "What is the difference between compound interest (compounded annually) and simple interest on ₹5,000 at 8% per annum for 2 years?", ["₹24", "₹32", "₹40", "₹48"], 1, "For 2 years CI − SI = P(r/100)² = 5,000 × 0.08² = ₹32."),
  Q(29, SM, "A train running at 54 km/h crosses a signal pole in 12 seconds. What is the length of the train?", ["150 m", "180 m", "200 m", "220 m"], 1, "Speed = 15 m/s; length = 15 × 12 = 180 m."),
  Q(30, SM, "If the ratio of the radii of two spheres is 2 : 3, what is the ratio of their volumes?", ["4 : 9", "8 : 27", "2 : 3", "16 : 81"], 1, "Volumes go as the cube of radii: 2³ : 3³ = 8 : 27."),

  Q(31, DA, "What is the total freight tonnage (in thousand tonnes) across all five terminals combined?", ["950", "1,000", "1,050", "1,100"], 1, "200 + 250 + 150 + 300 + 100 = 1,000 (thousand tonnes)."),
  Q(32, DA, "What is the ratio of revenue at West Hub (WH) to revenue at East Hub (EH)?", ["3 : 2", "2 : 1", "5 : 3", "4 : 3"], 1, "210 : 105 simplifies to 2 : 1."),
  Q(33, DA, "In a pie chart of total revenue (₹700 lakhs), what central angle represents North Hub (NH)?", ["54°", "60°", "72°", "80°"], 2, "Angle = 140/700 × 360° = 72°."),
  Q(34, DA, "What percentage of crowded services (x > 80) had dwell time y > 45 s?", ["60%", "64%", "68%", "72%"], 1, "Crowded services = 160 + 90 = 250; those with y > 45 = 160, which is 64%."),
  Q(35, DA, "Approximately what percentage of signals respond between 105 ms and 150 ms?", ["68.0%", "81.5%", "84.0%", "95.0%"], 1, "105 = μ − σ and 150 = μ + 2σ; area = 34% + 47.5% = 81.5%."),
  Q(36, DA, "Data Sufficiency: What is the value of positive integer y?\n(I) 3y − 4 = 11.\n(II) y² = 25.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Either Statement I alone or Statement II alone is sufficient", "Neither is sufficient"], 2, "I gives y = 5; II with y positive also gives y = 5. Either alone is sufficient."),
  Q(37, DA, "Data Sufficiency: Is train X faster than train Y?\n(I) Train X covers 180 km in 3 hours.\n(II) Train Y covers 200 km in 4 hours.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together speeds are 60 km/h and 50 km/h, so yes; neither alone compares them."),
  Q(38, DA, "Data Sufficiency: What is the radius of circle O?\n(I) Its circumference is 44 cm.\n(II) Its diameter is twice the radius.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 0, "I alone gives r = 44/(2π) = 7 cm (π = 22/7); II is an identity true for every circle."),
  Q(39, DA, "Data Sufficiency: Is integer p odd?\n(I) 2p + 1 is odd.\n(II) p + 3 is even.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 1, "II alone forces p odd (odd + 3 = even); I is true for every integer p, so it decides nothing."),
  Q(40, DA, "Data Sufficiency: Five books A–E are stacked 1 (bottom) to 5 (top). Which book is at position 3?\n(I) A is at 5; B is at 4.\n(II) D is at 1; E is at 2.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together A5, B4, D1, E2 leave C at position 3; neither alone fixes it."),
  Q(41, DA, "Six people A–F sit around a circular table facing the centre. A is opposite D. B is immediate left of A. C is immediate right of D. E is immediate left of D. Who sits opposite B?", ["C", "D", "E", "F"], 2, "The order is A–B–C–D–E–F, so E sits opposite B."),
  Q(42, DA, "Five people P–T sit in a row facing North. P is at the extreme left end. Q is immediate right of P. R is in the middle. S is immediate right of R. Who sits at the extreme right end?", ["Q", "R", "S", "T"], 3, "Positions are P–Q–R–S–T, so T is at the extreme right end."),
  Q(43, DA, "Six floors (1 bottom to 6 top): L is on 1. M is on 6. N is on 4. O is immediately below N. Who lives on floor 3?", ["L", "M", "N", "O"], 3, "Immediately below floor 4 is floor 3, which holds O."),
  Q(44, DA, "Seven boxes A–G are stacked 1 (bottom) to 7 (top). A is at 7. B is at 6. C is at 5. D is immediately below C. Which box is at position 4?", ["B", "C", "D", "E"], 2, "Immediately below position 5 is position 4, which holds D."),
  Q(45, DA, "Six officers join in Jul, Aug, Sep, Oct, Nov, Dec. K joins in Aug. L joins two months after K. M joins in Dec. Which month does L join?", ["Sep", "Oct", "Nov", "Dec"], 1, "Two months after August is October."),
  Q(46, DA, "Seven audits run Mon–Sun. P is on Thu. Q is two days before P. R is on Sun. On which day is Q's audit?", ["Monday", "Tuesday", "Wednesday", "Friday"], 1, "Two days before Thursday is Tuesday."),
  Q(47, DA, "Eight staff sit around a square table (4 corners, 4 mid-sides) facing the centre. A is at a mid-side. B is two places to the right of A. Where is B seated?", ["Mid-side", "Corner", "Opposite A", "Adjacent to A"], 0, "Seats alternate corner/mid-side, so two places from a mid-side is again a mid-side."),
  Q(48, DA, "Five trains T1–T5 depart at different times. T1 departs first. T2 departs immediately after T1. T5 departs last. T4 departs immediately before T5. Which train departs 3rd?", ["T1", "T2", "T3", "T4"], 2, "The order is T1–T2–T3–T4–T5, so T3 departs 3rd."),
  Q(49, DA, "In a queue of 20 commuters, Priya is 8th from the front. What is her position from the back?", ["12th", "13th", "14th", "15th"], 1, "Position from back = 20 − 8 + 1 = 13th."),
  Q(50, DA, "Five platforms P1–P5 lie N–S. P1 is at the North end. P5 is at the South end. P2 is immediately South of P1. P4 is immediately North of P5. Which platform is in the middle?", ["P1", "P2", "P3", "P4"], 2, "North to South: P1–P2–P3–P4–P5, so P3 is in the middle."),
  Q(51, DA, "Six coaches C1–C6 are ordered front (1) to rear (6). C1 is at 1. C2 is at 2. C6 is at 6. C5 is at 5. C3 is ahead of C4. Which coach is at position 4?", ["C2", "C3", "C4", "C5"], 2, "Positions 3 and 4 hold C3 and C4 with C3 ahead, so C4 is at position 4."),
  Q(52, DA, "Four folders—Red, Blue, Green, Yellow—are stacked bottom (1) to top (4). Blue is at 4. Red is at 1. Green is immediately above Red. Which folder is at 3?", ["Red", "Green", "Yellow", "Blue"], 2, "From the bottom: Red, Green, Yellow, Blue — Yellow is at position 3."),
  Q(53, DA, "Five teams T1–T5 play Mon–Fri. T1 plays Mon. T5 plays Fri. T2 plays Tue. T4 plays Thu. Which team plays Wednesday?", ["T1", "T2", "T3", "T4"], 2, "Wednesday is the only unassigned day, taken by the remaining team T3."),
  Q(54, DA, "Four people W, X, Y, Z sit around a circular table facing the centre. W is opposite Y. X is immediate left of W. Who sits opposite X?", ["W", "Y", "Z", "X"], 2, "X's opposite is the other neighbour of W, which is Z."),
  Q(55, DA, "Five floors (1–5): A lives on 1. E lives on 5. B lives on 2. C lives on 3. Which floor does D live on?", ["1", "2", "3", "4"], 3, "Floor 4 is the only unoccupied floor, so D lives there."),
  Q(56, DA, "Six files A–F are ranked 1 (top) to 6 (bottom). A is 1st. B is 2nd. F is 6th. E is 5th. C is ranked above D. Which file is 3rd?", ["B", "C", "D", "E"], 1, "Ranks 3 and 4 are C and D with C above D, so C is 3rd."),
  Q(57, DA, "Six boxes P–U have different weights. P is heaviest. U is lightest. Q is 2nd heaviest. R is 3rd heaviest. S is heavier than T. Which box is 5th heaviest?", ["R", "S", "T", "U"], 2, "Ranks 4 and 5 are S and T with S heavier, so T is 5th heaviest."),
  Q(58, DA, "Five stations S1–S5 lie W–E. S1 is at West end. S5 is at East end. S2 is immediately East of S1. S4 is immediately West of S5. Which station is 3rd from the West?", ["S1", "S2", "S3", "S4"], 2, "West to East: S1–S2–S3–S4–S5, so 3rd from the West is S3."),
  Q(59, DA, "Six workshops are scheduled in Jul–Dec. W1 is in Jul. W2 is in Aug. W3 is in Sep. W4 is in Oct. W5 is in Nov. W6 is in Dec. Which workshop is 5th?", ["W3", "W4", "W5", "W6"], 2, "The 5th workshop (Nov) is W5."),
  Q(60, DA, "Five trains arrive Mon–Fri. A is on Mon. B is on Tue. C is on Wed. D is on Thu. E is on Fri. Which train arrives right after C?", ["A", "B", "D", "E"], 2, "Right after Wednesday (C) is Thursday's train D."),

  Q(61, 'logical', "Three switches S1, S2, S3 output 1 or 0: S1 = 1 iff S3 = 1; S2 = 1 only if S1 = 0. Which triple (S1, S2, S3) is valid?", ["(1, 0, 1)", "(1, 1, 1)", "(1, 0, 0)", "(0, 1, 1)"], 0, "Only (1, 0, 1) satisfies the biconditional and the implication."),
  Q(62, 'logical', "Statements: All stations are junctions. Some junctions are depots.\nConclusions: (I) Some depots are junctions. (II) All depots are stations.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "I converts the second statement; II is not forced, since depot-junctions need not be stations."),
  Q(63, 'logical', "Statements: No bus is a train. All trains are express.\nConclusions: (I) Some express are not buses. (II) No bus is express.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "Train-express services are express but not buses, so I follows; a bus could be a non-train express, so II does not."),
  Q(64, 'logical', "Statements: Some rails are steel. All steel is alloy.\nConclusions: (I) Some rails are alloy. (II) All alloy is steel.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "The rails that are steel are alloy, so I follows; alloy need not be steel, so II does not."),
  Q(65, 'logical', "What is the smaller angle between the hands of a clock at 3:30?", ["65°", "75°", "85°", "90°"], 1, "Hour hand = 105°, minute hand = 180°; the smaller angle is 75°."),
  Q(66, 'logical', "If 1 January 2026 was a Thursday, what day of the week is 1 January 2027?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "2026 is a non-leap year (1 odd day); Thursday + 1 = Friday."),
  Q(67, 'logical', "Statement: \"Use automated ticket-vending kiosks at major platforms to reduce queue waiting times.\"\nAssumptions: (I) Passengers can operate automated kiosks. (II) Kiosks speed up ticket issuance compared to crowded counters.", ["Only (I) is implicit", "Only (II) is implicit", "Both (I) and (II) are implicit", "Neither is implicit"], 2, "Both the usability of kiosks and their speed advantage are assumed by the statement."),
  Q(68, 'logical', "If X + Y means 'X is mother of Y', X − Y means 'X is brother of Y', and X % Y means 'X is father of Y', how is A related to D in A % B − C % D?", ["Paternal grandfather", "Maternal grandfather", "Uncle", "Father"], 0, "A is B's father, B is C's brother and C is D's father, so A is D's paternal grandfather."),
  Q(69, 'logical', "P is the sister of Q. Q is the father of R. R is the brother of S. How is P related to S?", ["Maternal aunt", "Paternal aunt", "Grandmother", "Sister"], 1, "S is Q's child and P is Q's sister, so P is S's paternal aunt."),
  Q(70, 'logical', "Four parcels P, Q, R, S are stacked 1 (bottom) to 4 (top). P is at 1. Q is at 4. R is immediately above P. Which parcel is at position 3?", ["P", "Q", "R", "S"], 3, "R is at position 2, leaving S at position 3."),
  Q(71, 'logical', "What is the main idea of the passage?", ["Public parks provide vital environmental and social benefits that growing cities should preserve", "High-density buildings eliminate airborne dust", "Pocket parks are useful only for morning walks", "Urban growth should stop all park maintenance"], 0, "Parks give environmental and social benefits that cities should preserve.", { passageId: 'parks' }),
  Q(72, 'logical', "According to the passage, how do green corridors cool adjacent streets?", ["By installing outdoor fans", "Through shade", "By increasing vehicle speed", "By reflecting sound waves"], 1, "Green corridors cool adjacent streets through shade.", { passageId: 'parks' }),
  Q(73, 'logical', "A city planner is redesigning a crowded residential ward with poor air quality. Which choice aligns best with the passage?", ["Preserving small neighbourhood pocket parks alongside new housing", "Replacing every park with concrete parking lots", "Fencing off green spaces exclusively for private clubs", "Removing shade trees to widen footpaths"], 0, "Preserving pocket parks keeps air-quality buffers in the redesigned ward.", { passageId: 'parks' }),
  Q(74, 'logical', "How is the passage structured?", ["It outlines the benefits of public parks and warns against neglecting them during urban expansion", "It compares park budgets across five countries", "It narrates a fictional story set in a botanical garden", "It critiques morning exercise routines"], 0, "It outlines park benefits, then warns against neglecting them in expansion.", { passageId: 'parks' }),
  Q(75, 'logical', "Which pair of words best describes the author's tone?", ["Appreciative and cautionary", "Sarcastic and bitter", "Indifferent and humorous", "Aggressive and dismissive"], 0, "The author appreciates parks while cautioning against their neglect.", { passageId: 'parks' }),
  Q(76, 'logical', "What is the central idea of the passage?", ["Rainwater harvesting reduces urban flooding and recharges local groundwater", "Storm drains eliminate the need for aquifers", "Sand-and-gravel filters cannot clean rooftop water", "Monsoon runoff should be diverted directly into highways"], 0, "Harvesting runoff cuts flooding and recharges groundwater.", { passageId: 'rainwater' }),
  Q(77, 'logical', "According to the passage, what do sand-and-gravel filters prepare rooftop water for?", ["Direct industrial boiler cooling", "Entry into underground recharge pits", "High-pressure street washing", "Evaporation in open concrete tanks"], 1, "Filtered rooftop water is directed into underground recharge pits.", { passageId: 'rainwater' }),
  Q(78, 'logical', "A municipal corporation faces recurring monsoon street flooding and falling borewell levels. Which policy matches the passage?", ["Mandating rooftop rainwater harvesting with recharge pits on large buildings", "Sealing open soil patches with waterproof asphalt", "Disconnecting rooftop drains from recharge pits", "Increasing summer groundwater pumping without recharge"], 0, "Mandating rooftop harvesting with recharge pits matches the passage's reported outcomes.", { passageId: 'rainwater' }),
  Q(79, 'logical', "How does the final sentence function in the passage?", ["It cites the practical outcome observed by cities adopting recharge mandates", "It contradicts the opening principle", "It introduces an unrelated transport policy", "It defines monsoon wind patterns"], 0, "The final sentence reports outcomes in cities that mandate recharge systems.", { passageId: 'rainwater' }),
  Q(80, 'logical', "Which phrase best describes the author's style and tone?", ["Practical and informative", "Cynical and ironic", "Dramatic and emotional", "Poetic and nostalgic"], 0, "The author informatively describes a practical harvesting method.", { passageId: 'rainwater' }),

  Q(81, 'mental', "DF 06 is related to HJ 10 in the same way as LN 14 is related to PR 18. To what is TV 22 related?", ["XZ 26", "WY 26", "XZ 24", "YZ 26"], 0, "Each letter advances by 4 and the number by 4: T→X, V→Z, 22→26."),
  Q(82, 'mental', "Select the triad following the same pattern as CARE – ACRE – ERAC | TONE – OTNE – ENOT:", ["LAMP – ALMP – PMAL", "STOP – TSOP – POST", "RATE – ARTE – TEAR", "LIVE – ILVE – VEIL"], 0, "Swap the first two letters, then apply positions 4–3–1–2: ALMP → PMAL."),
  Q(83, 'mental', "6 is related to 42, and 9 is related to 90. Following the same rule, 11 is related to:", ["121", "132", "143", "154"], 1, "The rule is n(n + 1): 6 × 7 = 42 and 9 × 10 = 90, so 11 × 12 = 132."),
  Q(84, 'mental', "Select the set matching (4, 16, 20) | (6, 36, 42):", ["(8, 64, 72)", "(7, 49, 54)", "(5, 25, 28)", "(9, 81, 88)"], 0, "The pattern is x, x², x² + x; only (8, 64, 72) fits."),
  Q(85, 'mental', "Complete the series:\n4 9 19 39 79 ?", ["157", "159", "161", "163"], 1, "Each term is doubled and increased by 1: 79 × 2 + 1 = 159."),
  Q(86, 'mental', "Complete the series:\nBC 5, DE 9, FG 13, HI 17, ?", ["JK 19", "JK 21", "JL 21", "KL 21"], 1, "Letter pairs advance by two and the number by 4: HI 17 → JK 21."),
  Q(87, 'mental', "Complete the series:\nAZ 3, BY 9, CX 27, DW 81, ?", ["EV 162", "EV 243", "FU 243", "EU 243"], 1, "First letter +1, second −1, number ×3: DW 81 → EV 243."),
  Q(88, 'mental', "Complete the series:\n144 121 100 81 64 ?", ["36", "49", "50", "52"], 1, "The terms are squares descending from 12² to 8²; next is 7² = 49."),
  Q(89, 'mental', "In a code language, 'red signal stop' = 'la ti mo', 'green signal go' = 'ti ku pe', 'go fast train' = 'pe zo ra'. What is the code for 'signal'?", ["la", "ti", "pe", "ku"], 1, "Signal is common to the first two sentences; ti is their common code."),
  Q(90, 'mental', "If 'STAR' = '1234' and 'RATS' = '4321', what is the code for 'T'?", ["1", "2", "3", "4"], 1, "Positional codes: T is 2nd in STAR, coded 2, and 3rd in RATS, also coded 2."),
  Q(91, 'mental', "If 'BAD' = '7' and 'BED' = '11', what is 'CAB'?", ["5", "6", "7", "8"], 1, "Sum of alphabetical positions: BAD = 2+1+4 = 7 and BED = 2+5+4 = 11, so CAB = 3+1+2 = 6."),
  Q(92, 'mental', "If 'GOLD' = '5124' and 'BOLD' = '8124', what is the code for 'G'?", ["5", "1", "2", "8"], 0, "G is the first letter of GOLD, coded 5; the O, L, D codes 1, 2, 4 match BOLD."),
  Q(93, 'mental', "Analogy: ACE : DFH :: GIK : ?", ["JLN", "KMO", "JKM", "ILN"], 0, "Each letter advances by 3: G→J, I→L, K→N, giving JLN."),
  Q(94, 'mental', "Analogy: BDG : EGJ :: JMP : ?", ["MPS", "NQT", "MQS", "LPR"], 0, "Each letter advances by 3: J→M, M→P, P→S, giving MPS."),
  Q(95, 'mental', "Five trains A, B, C, D, E have different speeds. B is faster than C and D, but slower than A. E is the slowest. Which train is fastest?", ["A", "B", "C", "D"], 0, "A exceeds B, which exceeds C and D, and E is slowest, so A is fastest."),
  Q(96, 'mental', "Six depots P–U are ranked 1 (highest) to 6 (lowest). U is 1st. T is 2nd. Q is 5th. P is ranked higher than S, and S is higher than R. Which depot is ranked lowest (6th)?", ["P", "Q", "R", "S"], 2, "P, S, R take ranks 3, 4, 6 in that order, so R is lowest."),
  Q(97, 'mental', "Seven shifts run Mon–Sun. P is on Tue. Q is three days after P. R is on Sun. Which day is Q's shift?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "Tuesday + 3 days = Friday."),
  Q(98, 'mental', "Six wagons W1–W6 stand in a line. W1 is 1st from left. W2 is 2nd from left. W6 is 6th from left. W4 is immediately right of W2. Which wagon is 3rd from left?", ["W2", "W3", "W4", "W5"], 2, "Immediately right of the 2nd wagon is the 3rd, which is W4."),
  Q(99, 'mental', "Five stations stand N–S. B is S of A. C is S of B. D is N of A. E is S of C. Which station is in the middle?", ["A", "B", "C", "D"], 1, "North to South: D–A–B–C–E, so B is in the middle."),
  Q(100, 'mental', "Six boxes are stacked 1 (bottom) to 6 (top). A is at 5. B is immediately below A. C is at 1. Which box is at position 4?", ["A", "B", "C", "D"], 1, "Immediately below position 5 is position 4, which holds B."),
]

for (const question of QUESTIONS) {
  if (DAY5_SOLUTIONS[question.id]) question.steps = DAY5_SOLUTIONS[question.id]
  if (question.id >= 71 && question.id <= 75) question.passageId = 'parks'
  if (question.id >= 76 && question.id <= 80) question.passageId = 'rainwater'
}
