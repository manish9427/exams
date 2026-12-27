import { DAY6_SOLUTIONS } from './day6Solutions.js'

// RRB Station Master — Day 6 Mock Test (SM-2026-MOCK-DAY-06).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
//
// Source: the attached 17-page Day 6 Mock Test PDF. Two questions needed a
// minimal added clue so that each has a single defensible answer:
//  Q43  The printed clues fix P, Q, R and S around the table but leave T and
//       U interchangeable in the remaining seats, so the person opposite Q
//       could be T or U. Added "T is immediate right of S", fixing the order
//       P–U–T–S–R–Q and the opposite seat as T (C).
//  Q44  The printed clues fix positions 3–5 (B–A–C) but leave D and E
//       interchangeable at positions 1–2. Added "D is at the extreme left
//       end", fixing position 2 as E (D).

export const PASSAGES = {
  cycling: {
    title: 'Reading Comprehension — Cycling Lanes',
    text: `Dedicated cycling lanes transform short urban commutes by separating riders from fast-moving motor traffic. When cyclists feel physically protected by low curbs or planted dividers, daily ridership increases among students, office workers, and older residents alike. Cities that connect isolated cycling strips into continuous networks often see reduced road congestion, quieter streets, and measurable improvements in local air quality.`,
  },
  compost: {
    title: 'Reading Comprehension — Soil Composting',
    text: `Soil composting turns kitchen scraps and fallen leaves into nutrient-rich humus that strengthens garden soil. Instead of sending organic waste to overflowing landfills—where it decomposes without oxygen and emits methane—community compost bins recycle it locally. Neighbourhoods that run shared composting programs report both lower waste-hauling costs and healthier trees along public avenues.`,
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
  Q(1, SM, "A ball of mass 0.5 kg is dropped from a height of 20 m. Neglecting air resistance and taking g = 10 m/s², what is its kinetic energy just before hitting the ground?", ["50 J", "100 J", "150 J", "200 J"], 1, "All potential energy converts to kinetic energy: KE = mgh = 0.5 × 10 × 20 = 100 J."),
  Q(2, SM, "Which of the following is the SI unit of frequency?", ["Joule", "Hertz", "Watt", "Newton"], 1, "Frequency is measured in hertz; joule is energy, watt is power and newton is force."),
  Q(3, SM, "What is the boiling point of pure water at standard atmospheric pressure on the Kelvin scale?", ["273 K", "300 K", "373 K", "400 K"], 2, "Water boils at 100 °C = 373 K."),
  Q(4, SM, "A liquid has a mass of 360 g and occupies a volume of 300 cm³. What is its density in g/cm³?", ["0.8", "1.0", "1.2", "1.5"], 2, "Density = 360/300 = 1.2 g/cm³."),
  Q(5, SM, "A force of 40 N pushes a 10 kg crate along a frictionless horizontal surface. What is the acceleration of the crate?", ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"], 1, "a = F/m = 40/10 = 4 m/s²."),
  Q(6, SM, "Two cyclists start from the same point and ride in the same direction at 18 km/h and 12 km/h. After how many hours will they be 24 km apart?", ["2 hours", "3 hours", "4 hours", "6 hours"], 2, "Relative speed = 6 km/h; time = 24/6 = 4 hours."),
  Q(7, SM, "If a current of 3 A flows through a resistor of 8 Ω, what is the potential difference across the resistor?", ["12 V", "18 V", "24 V", "32 V"], 2, "V = IR = 3 × 8 = 24 V."),
  Q(8, SM, "A lever lifts a load of 450 N when an effort of 150 N is applied. What is its mechanical advantage?", ["2", "3", "4", "5"], 1, "MA = load/effort = 450/150 = 3."),
  Q(9, SM, "What is the remainder when 17² + 23² is divided by 10?", ["2", "4", "6", "8"], 3, "289 + 529 = 818, leaving remainder 8 on division by 10."),
  Q(10, SM, "The HCF of 36, 54, and 90 is:", ["9", "12", "18", "27"], 2, "18 divides all three numbers and is the greatest such divisor."),
  Q(11, SM, "If x : y = 5 : 6 and x + y = 88, what is the value of y?", ["40", "44", "48", "52"], 2, "One part = 88/11 = 8, so y = 6 × 8 = 48."),
  Q(12, SM, "What is the average of the first 10 positive even numbers?", ["10", "11", "12", "13"], 1, "The numbers are 2 to 20; average = (2 + 20)/2 = 11."),
  Q(13, SM, "35% of a number is 140. What is 60% of the same number?", ["200", "220", "240", "260"], 2, "The number is 140/0.35 = 400; 60% of 400 = 240."),
  Q(14, SM, "A shopkeeper buys a watch for ₹1,200 and sells it for ₹1,440. What is his profit percentage?", ["15%", "20%", "25%", "30%"], 1, "Profit = ₹240; profit% = 240/1,200 × 100 = 20%."),
  Q(15, SM, "Convert a speed of 90 km/h into metres per second (m/s).", ["20 m/s", "25 m/s", "30 m/s", "35 m/s"], 1, "90 × 5/18 = 25 m/s."),
  Q(16, SM, "Pipe A fills a cistern in 12 hours and Pipe B fills it in 24 hours. Together, in how many hours will they fill the empty cistern?", ["6 hours", "8 hours", "9 hours", "10 hours"], 1, "Combined rate = 1/12 + 1/24 = 1/8 per hour, so 8 hours."),
  Q(17, SM, "If a − b = 4 and ab = 12, what is the value of a² + b²?", ["28", "32", "40", "48"], 2, "a² + b² = (a − b)² + 2ab = 16 + 24 = 40."),
  Q(18, SM, "Solve for x: 5x − 7 = 2x + 11.", ["4", "5", "6", "7"], 2, "3x = 18, so x = 6."),
  Q(19, SM, "What is the 12th term of the arithmetic progression 5, 11, 17, 23, …?", ["65", "71", "77", "83"], 1, "T₁₂ = 5 + 11 × 6 = 71."),
  Q(20, SM, "Two angles of a triangle measure 55° and 65°. What is the measure of the third angle?", ["50°", "60°", "65°", "70°"], 1, "180° − 55° − 65° = 60°."),
  Q(21, SM, "Evaluate 2 sin 30° + cos 60°:", ["1", "1.5", "2", "2.5"], 1, "2 × (1/2) + (1/2) = 1.5."),
  Q(22, SM, "What is the curved surface area of a right circular cylinder of radius 7 cm and height 10 cm? (Take π = 22/7)", ["220 cm²", "330 cm²", "440 cm²", "550 cm²"], 2, "CSA = 2πrh = 2 × (22/7) × 7 × 10 = 440 cm²."),
  Q(23, SM, "The length of a rectangle is 15 cm and its breadth is 8 cm. What is the length of its diagonal?", ["16 cm", "17 cm", "18 cm", "19 cm"], 1, "Diagonal = √(15² + 8²) = √289 = 17 cm."),
  Q(24, SM, "A fair six-sided die is rolled once. What is the probability of rolling a number greater than 4?", ["1/6", "1/3", "1/2", "2/3"], 1, "Outcomes 5 and 6 favourable: P = 2/6 = 1/3."),
  Q(25, SM, "What is the median of the data set: 12, 5, 19, 8, 15, 22, 10?", ["10", "12", "15", "19"], 1, "Sorted: 5, 8, 10, 12, 15, 19, 22; the middle value is 12."),
  Q(26, SM, "If the mean of five numbers is 18 and four of them are 14, 16, 20, and 22, what is the fifth number?", ["16", "18", "20", "22"], 1, "Total = 90; known sum = 72; fifth number = 18."),
  Q(27, SM, "If the standard deviation of a data set is 9, what is its variance?", ["18", "27", "81", "90"], 2, "Variance = 9² = 81."),
  Q(28, SM, "What is the simple interest on ₹6,000 at 5% per annum for 3 years?", ["₹600", "₹800", "₹900", "₹1,200"], 2, "SI = 6,000 × 5 × 3/100 = ₹900."),
  Q(29, SM, "A train 150 m long crosses a bridge 250 m long in 20 seconds. What is the speed of the train in m/s?", ["15 m/s", "20 m/s", "25 m/s", "30 m/s"], 1, "Speed = (150 + 250)/20 = 20 m/s."),
  Q(30, SM, "What is the volume of a cube whose side length is 6 cm?", ["144 cm³", "196 cm³", "216 cm³", "256 cm³"], 2, "Volume = 6³ = 216 cm³."),

  Q(31, DA, "What is the total passenger boarding (in thousands) across all five corridors combined?", ["900", "950", "1,000", "1,050"], 2, "300 + 200 + 150 + 250 + 100 = 1,000 (thousands)."),
  Q(32, DA, "What is the ratio of revenue on the Yellow Line to revenue on the Purple Line?", ["2 : 1", "5 : 2", "3 : 1", "4 : 3"], 1, "150 : 60 simplifies by 30 to 5 : 2."),
  Q(33, DA, "In a pie chart of total revenue (₹600 lakhs), what central angle represents the Blue Line?", ["72°", "90°", "108°", "120°"], 2, "Angle = 180/600 × 360° = 108°."),
  Q(34, DA, "What percentage of fast trips (x > 60) had delay y ≤ 15 mins?", ["40%", "50%", "60%", "70%"], 2, "Fast trips = 80 + 120 = 200; those with y ≤ 15 = 120, which is 60%."),
  Q(35, DA, "Approximately what percentage of tickets print between 8 s and 14 s?", ["68.0%", "81.5%", "84.0%", "95.0%"], 1, "8 = μ − σ and 14 = μ + 2σ; area = 34% + 47.5% = 81.5%."),
  Q(36, DA, "Data Sufficiency: What is the value of positive integer k?\n(I) 2k + 5 = 13.\n(II) k² = 16.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Either Statement I alone or Statement II alone is sufficient", "Neither is sufficient"], 2, "I gives k = 4; II with k positive also gives k = 4. Either alone is sufficient."),
  Q(37, DA, "Data Sufficiency: Who is heavier between P and Q?\n(I) P weighs 68 kg.\n(II) Q weighs 62 kg.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together P (68 kg) outweighs Q (62 kg); neither weight alone compares them."),
  Q(38, DA, "Data Sufficiency: What is the perimeter of square S?\n(I) Its area is 64 cm².\n(II) Its side length is 8 cm.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Either Statement I alone or Statement II alone is sufficient", "Neither is sufficient"], 2, "I gives side √64 = 8 cm; II gives the side directly. Either alone gives perimeter 32 cm."),
  Q(39, DA, "Data Sufficiency: Is integer m even?\n(I) m is divisible by 4.\n(II) m is divisible by 6.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Either Statement I alone or Statement II alone is sufficient", "Neither is sufficient"], 2, "Divisible by 4 or by 6 both guarantee an even integer; either alone is sufficient."),
  Q(40, DA, "Data Sufficiency: Four parcels A, B, C, D are stacked 1 (bottom) to 4 (top). Which parcel is at 2?\n(I) A is at 4; B is at 3.\n(II) D is at 1.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together A4, B3, D1 leave C at position 2; neither alone fixes it."),
  Q(41, DA, "How many staff members know none of the three apps?", ["10", "15", "20", "25"], 0, "Union = 110 + 90 + 70 − 40 − 30 − 20 + 10 = 190; none = 200 − 190 = 10."),
  Q(42, DA, "How many staff members know exactly two apps?", ["50", "60", "70", "80"], 1, "Exactly two = (40 − 10) + (30 − 10) + (20 − 10) = 30 + 20 + 10 = 60."),
  Q(43, DA, "Six people P–U sit in a circle facing the centre. P is opposite S. Q is immediate right of P. R is immediate left of S. T is immediate right of S. Who sits opposite Q?", ["R", "S", "T", "U"], 2, "The order is P–U–T–S–R–Q, so T sits opposite Q."),
  Q(44, DA, "Five friends A–E sit in a row facing North. C is at the extreme right end. A is immediate left of C. B is in the middle. D is at the extreme left end. Who sits at position 2 from the left?", ["A", "B", "D", "E"], 3, "Positions are D–E–B–A–C, so E is second from the left."),
  Q(45, DA, "Six floors (1 bottom to 6 top): A lives on 1. B lives on 6. C lives on 3. D lives immediately above C. Which floor does D live on?", ["2", "3", "4", "5"], 2, "Immediately above floor 3 is floor 4."),
  Q(46, DA, "Seven boxes P–V are stacked 1 (bottom) to 7 (top). P is at 7. Q is at 1. R is immediately below P. S is immediately below R. Which box is at 5?", ["P", "Q", "R", "S"], 3, "R is at position 6 and S immediately below R is at position 5."),
  Q(47, DA, "Six trainees join in Jan–Jun. X joins in Mar. Y joins two months after X. Z joins in Jan. Which month does Y join?", ["Apr", "May", "Jun", "Feb"], 1, "Two months after March is May."),
  Q(48, DA, "Seven audits run Mon–Sun. K is on Fri. L is two days before K. M is on Mon. On which day is L's audit?", ["Tuesday", "Wednesday", "Thursday", "Saturday"], 1, "Two days before Friday is Wednesday."),
  Q(49, DA, "Eight officers sit around a square table (4 corners, 4 mid-sides) facing the centre. M is at a corner. N is immediately to the right of M. Where is N seated?", ["Corner", "Mid-side", "Opposite M", "Cannot be determined"], 1, "Seats alternate corner/mid-side, so the seat next to a corner is a mid-side."),
  Q(50, DA, "Five trains T1–T5 arrive at different times. T1 arrives first. T5 arrives last. T3 arrives 3rd. T2 arrives before T3. Which train arrives 2nd?", ["T1", "T2", "T3", "T4"], 1, "T2 is the only remaining train that can arrive before 3rd-placed T3, and it is not 1st, so it is 2nd."),
  Q(51, DA, "In a queue of 25 people, Aman is 10th from the front. What is his position from the back?", ["15th", "16th", "17th", "18th"], 1, "Position from back = 25 − 10 + 1 = 16th."),
  Q(52, DA, "Five platforms P1–P5 lie N–S. P1 is at the North end. P5 is at the South end. P3 is in the middle. P2 is North of P3. Which platform is 2nd from the North?", ["P1", "P2", "P3", "P4"], 1, "North to South: P1–P2–P3–P4–P5, so P2 is 2nd from the North."),
  Q(53, DA, "Six coaches C1–C6 are ordered front (1) to rear (6). C1 is at 1. C6 is at 6. C2 is at 2. C3 is ahead of C4, and C4 is ahead of C5. Which coach is at 4?", ["C2", "C3", "C4", "C5"], 2, "Positions 3, 4, 5 are C3, C4, C5 in that order, so C4 is at position 4."),
  Q(54, DA, "Four books—Physics, Chemistry, Maths, Biology—are stacked bottom (1) to top (4). Physics is at 4. Biology is at 1. Chemistry is above Maths. Which book is at 2?", ["Biology", "Maths", "Chemistry", "Physics"], 1, "Positions 2 and 3 are Maths and Chemistry with Chemistry above, so Maths is at position 2."),
  Q(55, DA, "Five shifts S1–S5 run Mon–Fri. S1 is on Mon. S5 is on Fri. S4 is on Thu. S2 is before S3. Which shift is on Wednesday?", ["S1", "S2", "S3", "S4"], 2, "Wednesday is the only free day after S4 (Thu) and S5 (Fri); S2 before S3 puts S3 on Wednesday."),
  Q(56, DA, "Four people A, B, C, D sit around a circular table facing the centre. A is opposite C. B is immediate right of A. Who sits opposite B?", ["A", "B", "C", "D"], 3, "B's opposite is the other neighbour of A, which is D."),
  Q(57, DA, "Five floors (1–5): P lives on 5. Q lives on 1. R lives on 4. S lives immediately below R. Which floor does S live on?", ["1", "2", "3", "4"], 2, "Immediately below floor 4 is floor 3."),
  Q(58, DA, "Six files F1–F6 are ranked 1 (top) to 6 (bottom). F6 is 1st. F1 is 6th. F5 is 2nd. F4 is ranked above F3, and F3 is ranked above F2. Which file is 4th?", ["F2", "F3", "F4", "F5"], 1, "Ranks 3, 4, 5 are F4, F3, F2 in that order, so F3 is 4th."),
  Q(59, DA, "Six depots D1–D6 lie W–E. D1 is at West end. D6 is at East end. D2 is immediately East of D1. D5 is immediately West of D6. D3 is West of D4. Which depot is 3rd from the East?", ["D2", "D3", "D4", "D5"], 2, "West to East: D1–D2–D3–D4–D5–D6; 3rd from the East is D4."),
  Q(60, DA, "Five parcels A–E have different weights. A is heaviest. E is lightest. B is heavier than C, and C is heavier than D. Which parcel is 3rd heaviest?", ["B", "C", "D", "E"], 1, "The order is A–B–C–D–E, so C is 3rd heaviest."),

  Q(61, 'logical', "Three relays R1, R2, R3 output 1 or 0: R1 = 1 iff R2 = 0; R3 = 1 only if R2 = 1. Which triple (R1, R2, R3) is valid?", ["(0, 1, 1)", "(1, 0, 1)", "(1, 1, 0)", "(0, 0, 1)"], 0, "Only (0, 1, 1) satisfies the biconditional and the implication."),
  Q(62, 'logical', "Statements: All rivers are streams. Some streams are lakes.\nConclusions: (I) Some lakes are streams. (II) All lakes are rivers.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "I converts the second statement; II is not forced, since lake-streams need not be rivers."),
  Q(63, 'logical', "Statements: No stone is wood. All wood is fuel.\nConclusions: (I) Some fuel is not stone. (II) No stone is fuel.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "Wood-fuel is fuel that is not stone, so I follows; a stone could be non-wood fuel, so II does not."),
  Q(64, 'logical', "Statements: All pens are tools. All tools are items.\nConclusions: (I) All pens are items. (II) Some items are pens.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 2, "Pens ⊂ tools ⊂ items gives I, and I converts to II."),
  Q(65, 'logical', "What is the smaller angle between the hands of a clock at 6:00?", ["90°", "120°", "150°", "180°"], 3, "At 6:00 the hands point in opposite directions: 180°."),
  Q(66, 'logical', "If 1 March 2026 was a Sunday, what day of the week is 1 March 2027?", ["Sunday", "Monday", "Tuesday", "Wednesday"], 1, "The intervening year contains no leap day (1 odd day); Sunday + 1 = Monday."),
  Q(67, 'logical', "Statement: \"Place water-refill stations on all long-distance platforms to reduce single-use plastic bottle waste.\"\nAssumptions: (I) Passengers carry or can obtain reusable bottles. (II) Refill stations help lower plastic bottle purchases.", ["Only (I) is implicit", "Only (II) is implicit", "Both (I) and (II) are implicit", "Neither is implicit"], 2, "Both reusable-bottle availability and reduced purchases are assumed by the statement."),
  Q(68, 'logical', "If A + B means 'A is mother of B', A − B means 'A is brother of B', and A % B means 'A is father of B', how is M related to P in M % N − O + P?", ["Paternal grandfather", "Maternal grandfather", "Uncle", "Father"], 1, "M is N's father, N is O's brother and O is P's mother, so M is P's maternal grandfather."),
  Q(69, 'logical', "A is the mother of B. B is the brother of C. C is the father of D. How is A related to D?", ["Maternal grandmother", "Paternal grandmother", "Aunt", "Sister"], 1, "A is C's mother and C is D's father, so A is D's paternal grandmother."),
  Q(70, 'logical', "Four files W, X, Y, Z are stacked 1 (bottom) to 4 (top). W is at 1. X is at 4. Y is above Z. Which file is at position 3?", ["W", "X", "Y", "Z"], 2, "Y above Z in positions 2–3 puts Y at position 3."),
  Q(71, 'logical', "What is the main idea of the passage?", ["Connected, protected cycling lanes encourage broader ridership and improve urban livability", "Isolated cycling strips completely eliminate all highway traffic", "Only professional athletes use urban bicycle lanes", "Low curbs make streets louder and more polluted"], 0, "Protected, connected lanes broaden ridership and improve livability.", { passageId: 'cycling' }),
  Q(72, 'logical', "According to the passage, what encourages diverse groups to cycle daily?", ["Higher fuel taxes alone", "Physical separation from fast motor traffic using curbs or dividers", "Removing all pedestrian footpaths", "Increasing motor-vehicle speed limits"], 1, "Feeling physically protected by curbs or dividers encourages daily cycling.", { passageId: 'cycling' }),
  Q(73, 'logical', "A city has three short bike lanes that do not connect to one another. Based on the passage, what should it prioritize next?", ["Linking the strips into a continuous, protected network", "Converting the existing lanes into street parking", "Restricting bicycle lanes strictly to weekends", "Removing the planted dividers along the lanes"], 0, "Linking strips into a continuous protected network is the passage's recommendation.", { passageId: 'cycling' }),
  Q(74, 'logical', "How is the passage structured?", ["It explains how protected lanes increase ridership and highlights the citywide benefits of connecting them", "It narrates a historical biography of a bicycle inventor", "It lists annual maintenance fines for jaywalking", "It argues against public transit buses"], 0, "It explains ridership gains, then highlights citywide benefits of connecting lanes.", { passageId: 'cycling' }),
  Q(75, 'logical', "Which pair of words best describes the author's tone?", ["Constructive and supportive", "Cynical and sarcastic", "Alarmist and angry", "Humorous and fictional"], 0, "The author constructively supports protected, connected cycling lanes.", { passageId: 'cycling' }),
  Q(76, 'logical', "What is the central idea of the passage?", ["Community composting diverts organic waste from landfills and yields environmental and soil benefits", "Landfills prevent methane emissions entirely", "Fallen leaves cannot be composted locally", "Humus harms avenue trees"], 0, "Community composting diverts waste from landfills with environmental and soil benefits.", { passageId: 'compost' }),
  Q(77, 'logical', "According to the passage, why does organic waste in landfills emit methane?", ["Because it is mixed with clean rainwater", "Because it decomposes without oxygen", "Because it is kept in open community bins", "Because it is used as garden humus"], 1, "Landfill waste decomposes without oxygen and emits methane.", { passageId: 'compost' }),
  Q(78, 'logical', "A housing society wants to lower its monthly garbage-collection bill and improve its park soil. Which step aligns best?", ["Starting a shared composting bin for kitchen scraps and fallen leaves", "Burning dried leaves in open parking lots", "Shipping all organic scraps to distant landfills", "Paving over garden beds with concrete"], 0, "A shared compost bin lowers hauling costs and improves soil, as reported in the passage.", { passageId: 'compost' }),
  Q(79, 'logical', "How does the final sentence function in the passage?", ["It highlights practical results reported by neighbourhoods using shared composting", "It contradicts the opening sentence", "It introduces an unrelated transport rule", "It defines the chemical formula of methane"], 0, "The final sentence reports lower costs and healthier trees in composting neighbourhoods.", { passageId: 'compost' }),
  Q(80, 'logical', "Which phrase best describes the author's style and tone?", ["Informative and encouraging", "Bitter and dismissive", "Satirical and ironic", "Dramatic and suspenseful"], 0, "The author informatively encourages local composting.", { passageId: 'compost' }),

  Q(81, 'mental', "CE 07 is related to GI 11 in the same way as KM 15 is related to OQ 19. To what is SW 23 related?", ["WA 27", "XA 27", "WA 26", "YZ 27"], 0, "Each letter advances by 4 (wrapping past Z) and the number by 4: S→W, W→A, 23→27."),
  Q(82, 'mental', "Select the triad following the same pattern as GAME – AGME – EMAG | WORD – OWRD – DROW:", ["LINE – ILNE – ENIL", "PLAY – LPAY – PLYA", "BOOK – OBOK – KOBO", "HAND – AHND – DNHA"], 0, "Swap the first two letters, then apply positions 4–3–1–2: ILNE → ENIL."),
  Q(83, 'mental', "5 is related to 30, and 7 is related to 56. Following the same rule, 10 is related to:", ["100", "110", "120", "130"], 1, "The rule is n(n + 1): 5 × 6 = 30 and 7 × 8 = 56, so 10 × 11 = 110."),
  Q(84, 'mental', "Select the set matching (3, 9, 12) | (5, 25, 30):", ["(7, 49, 56)", "(6, 36, 40)", "(4, 16, 18)", "(8, 64, 70)"], 0, "The pattern is x, x², x² + x; only (7, 49, 56) fits."),
  Q(85, 'mental', "Complete the series:\n5 11 23 47 95 ?", ["189", "191", "193", "195"], 1, "Each term is doubled and increased by 1: 95 × 2 + 1 = 191."),
  Q(86, 'mental', "Complete the series:\nAD 4, BE 8, CF 12, DG 16, ?", ["EH 18", "EH 20", "EI 20", "FH 20"], 1, "Each letter advances by 1 and the number by 4: DG 16 → EH 20."),
  Q(87, 'mental', "Complete the series:\nAZ 4, BY 12, CX 36, DW 108, ?", ["EV 216", "EV 324", "FU 324", "EU 324"], 1, "First letter +1, second −1, number ×3: DW 108 → EV 324."),
  Q(88, 'mental', "Complete the series:\n169 144 121 100 81 ?", ["49", "64", "72", "75"], 1, "The terms are squares descending from 13² to 9²; next is 8² = 64."),
  Q(89, 'mental', "In a code language, 'blue sky clear' = 'da li po', 'clear green grass' = 'po mu ke', 'green tree tall' = 'ke ra zi'. What is the code for 'clear'?", ["da", "po", "ke", "mu"], 1, "Clear is common to the first two sentences; po is their common code."),
  Q(90, 'mental', "If 'MARE' = '4195' and 'RARE' = '9195', what is the code for 'M'?", ["4", "1", "9", "5"], 0, "M is the first letter of MARE, coded 4; the A, R, E codes 1, 9, 5 match RARE."),
  Q(91, 'mental', "If 'ACE' = '9' and 'BAD' = '7', what is 'BED'?", ["10", "11", "12", "13"], 1, "Sum of alphabetical positions: ACE = 1+3+5 = 9 and BAD = 2+1+4 = 7, so BED = 2+5+4 = 11."),
  Q(92, 'mental', "If 'NOTE' = '6283' and 'TOTE' = '8283', what is the code for 'N'?", ["6", "2", "8", "3"], 0, "N is the first letter of NOTE, coded 6; the O, T, E codes 2, 8, 3 match TOTE."),
  Q(93, 'mental', "Analogy: BDF : EGI :: HJL : ?", ["KMO", "LNP", "KNP", "JLN"], 0, "Each letter advances by 3: H→K, J→M, L→O, giving KMO."),
  Q(94, 'mental', "Analogy: CEG : FHJ :: IKM : ?", ["LNP", "MOQ", "LOQ", "KMO"], 0, "Each letter advances by 3: I→L, K→N, M→P, giving LNP."),
  Q(95, 'mental', "Five depots P, Q, R, S, T have different budgets. Q has more than R and S, but less than P. T has the least. Which depot has the highest budget?", ["P", "Q", "R", "S"], 0, "P exceeds Q, which exceeds R and S, and T is least, so P is highest."),
  Q(96, 'mental', "Six trains A–F are ranked 1 (fastest) to 6 (slowest). E is 1st. F is 2nd. D is 5th. A is faster than B, and B is faster than C. Which train is slowest (6th)?", ["A", "B", "C", "D"], 2, "A, B, C take ranks 3, 4, 6 in that speed order, so C is slowest."),
  Q(97, 'mental', "Seven shifts run Mon–Sun. A is on Wed. B is two days after A. C is on Mon. Which day is B's shift?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "Wednesday + 2 days = Friday."),
  Q(98, 'mental', "Six wagons W1–W6 stand in a line. W1 is 1st from left. W2 is 2nd from left. W6 is 6th from left. W3 is immediately right of W2. Which wagon is 3rd from left?", ["W2", "W3", "W4", "W5"], 1, "Immediately right of the 2nd wagon is the 3rd, which is W3."),
  Q(99, 'mental', "Five stations stand W–E. B is E of A. C is E of B. D is W of A. E is E of C. Which station is in the middle?", ["A", "B", "C", "D"], 1, "West to East: D–A–B–C–E, so B is in the middle."),
  Q(100, 'mental', "Six boxes are stacked 1 (bottom) to 6 (top). P is at 6. Q is immediately below P. R is at 1. Which box is at position 5?", ["P", "Q", "R", "S"], 1, "Immediately below position 6 is position 5, which holds Q."),
]

for (const question of QUESTIONS) {
  if (DAY6_SOLUTIONS[question.id]) question.steps = DAY6_SOLUTIONS[question.id]
  if (question.id >= 71 && question.id <= 75) question.passageId = 'cycling'
  if (question.id >= 76 && question.id <= 80) question.passageId = 'compost'
}
