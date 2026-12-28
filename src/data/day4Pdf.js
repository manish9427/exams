import { DAY4_SOLUTIONS } from './day4Solutions.js'

// RRB Station Master — Day 4 Mock Test, Revised Edition (SM-2026-MOCK-DAY-04 (Rev.)).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
//
// Source: the attached 8-page Revised & Syllabus-Aligned Day 4 PDF. This
// edition supersedes the earlier Day 4 bank in this practice slot (same
// 'day-4' id): Physics Q1–12 / Mathematics Q13–30 in Section 1, and in
// Section 2 a text caselet (Q31–34), the station table (Q35–38), a line
// graph (Q39–42), the freight-run scatter (Q43–45), a normal curve
// (Q46–47), a three-set Venn count list (Q48–50), Data Sufficiency
// (Q51–54) and Data Arrangement (Q55–60). No keying corrections were needed:
// every question has a single defensible answer as printed.

export const PASSAGES = {
  monsoon: {
    title: 'Reading Comprehension — Monsoon Maritime Networks',
    text: `Monsoon maritime networks across the Indian Ocean functioned less as isolated shipping lanes than as conduits of negotiated culture. Sailors carried timber, spices, and ceramics, yet ports also incubated hybrid vocabularies, architectural idioms, and devotional calendars. When imperial cartographies later imposed rigid territorial boundaries, they flattened this fluid geography into competing spheres of influence. Recovering pre-modern port archives reminds historians that cultural authenticity rarely emerges from insulation; more often, it crystallizes where divergent traditions must repeatedly translate themselves to survive.`,
  },
  storage: {
    title: 'Reading Comprehension — Grid Energy Storage',
    text: `Grid-scale decarbonization increasingly hinges on long-duration energy storage, yet physics imposes unforgiving trade-offs. Lithium-ion batteries excel at fast response and high round-trip efficiency, making them ideal for multi-hour balancing, but their cost scales nearly linearly with duration. Thermal and mechanical alternatives—such as compressed air or molten-salt reservoirs—store energy cheaply over days, yet suffer round-trip losses and siting constraints. Consequently, planners rarely seek a single 'winner' technology; instead, they optimize portfolios where fast-cycling assets absorb volatility while slower reservoirs shoulder seasonal deficits.`,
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
  Q(1, SM, "Which of the following is a derived SI unit equivalent to kg·m²/s³?", ["Joule", "Watt", "Newton", "Pascal"], 1, "Watt = joule/second = (kg·m²/s²)/s = kg·m²/s³."),
  Q(2, SM, "A metal block has a mass of 5.4 kg and a volume of 2 × 10⁻³ m³. What is its relative density (density of water = 1,000 kg/m³)?", ["1.35", "2.7", "5.4", "27"], 1, "Density = 5.4/0.002 = 2,700 kg/m³; relative density = 2,700/1,000 = 2.7."),
  Q(3, SM, "A constant force of 50 N pulls a trolley through 6 m at an angle of 60° to the direction of motion. How much work is done?", ["150 J", "200 J", "250 J", "300 J"], 0, "W = Fs·cos60° = 50 × 6 × 0.5 = 150 J."),
  Q(4, SM, "A car of mass 1,200 kg moves at 15 m/s. What is its kinetic energy?", ["90 kJ", "120 kJ", "135 kJ", "180 kJ"], 2, "KE = ½mv² = ½ × 1,200 × 225 = 135,000 J = 135 kJ."),
  Q(5, SM, "A crate of mass 25 kg rests on a horizontal surface with μs = 0.24. What is the maximum static friction force? (g = 10 m/s²)", ["40 N", "50 N", "60 N", "75 N"], 2, "Maximum static friction = μs·mg = 0.24 × 25 × 10 = 60 N."),
  Q(6, SM, "A cyclist rides 12 km East in 30 minutes and then 12 km West in 30 minutes. What is the average velocity for the entire trip?", ["0 km/h", "12 km/h", "24 km/h", "48 km/h"], 0, "Net displacement is zero (12 km East then 12 km West), so average velocity = 0."),
  Q(7, SM, "Train A travels North at 80 km/h and Train B travels South at 50 km/h on parallel tracks. What is the speed of Train A relative to Train B?", ["30 km/h", "65 km/h", "110 km/h", "130 km/h"], 3, "Opposite directions: relative speed = 80 + 50 = 130 km/h."),
  Q(8, SM, "How much heat is needed to raise the temperature of 1.5 kg of water from 20°C to 60°C? (c = 4,200 J/kg·°C)", ["189 kJ", "210 kJ", "252 kJ", "378 kJ"], 2, "Q = mcΔT = 1.5 × 4,200 × 40 = 252,000 J = 252 kJ."),
  Q(9, SM, "Two resistors of 4 Ω and 6 Ω are connected in parallel across a 12 V battery. What is the total current drawn from the battery?", ["1.2 A", "2.0 A", "3.0 A", "5.0 A"], 3, "Branch currents 12/4 = 3 A and 12/6 = 2 A add to 5.0 A."),
  Q(10, SM, "In a Class I lever, the fulcrum is placed such that the effort arm is 1.8 m and the load arm is 0.3 m. What is its mechanical advantage?", ["0.17", "3", "6", "9"], 2, "MA = effort arm/load arm = 1.8/0.3 = 6."),
  Q(11, SM, "A pump lifts 600 kg of water to a vertical height of 10 m in 30 seconds. What is the useful output power? (g = 10 m/s²)", ["1 kW", "2 kW", "3 kW", "6 kW"], 1, "Work = mgh = 60,000 J; power = 60,000/30 = 2,000 W = 2 kW."),
  Q(12, SM, "A temperature reading of 310 K corresponds to approximately:", ["27°C", "37°C", "47°C", "57°C"], 1, "°C = K − 273 = 310 − 273 = 37°C."),
  Q(13, SM, "What is the remainder when 2^20 is divided by 3?", ["0", "1", "2", "3"], 1, "2 ≡ −1 (mod 3), so 2^20 ≡ (−1)^20 = 1."),
  Q(14, SM, "The LCM of two numbers is 180 and their HCF is 6. If one number is 36, what is the other number?", ["24", "30", "45", "54"], 1, "Other = HCF × LCM / 36 = 6 × 180/36 = 30."),
  Q(15, SM, "If A : B = 3 : 4 and B : C = 6 : 5, what is A : B : C?", ["9 : 12 : 10", "3 : 6 : 5", "18 : 24 : 15", "6 : 8 : 5"], 0, "Making B common (12): A : B : C = 9 : 12 : 10."),
  Q(16, SM, "The average of 9 numbers is 32. If two numbers 24 and 40 are removed, what is the average of the remaining 7 numbers?", ["30", "31", "32", "34"], 2, "Remaining sum = 9 × 32 − 64 = 224; average = 224/7 = 32."),
  Q(17, SM, "A student scores 432 marks out of 600. What is the percentage score?", ["68%", "70%", "72%", "74%"], 2, "432/600 × 100 = 72%."),
  Q(18, SM, "A shopkeeper marks an article 25% above cost price and allows a 10% discount on the marked price. What is the profit percentage?", ["12.5%", "15%", "17.5%", "20%"], 0, "SP = 1.25 × 0.90 CP = 1.125 CP, a 12.5% profit."),
  Q(19, SM, "A train covers 360 km at a uniform speed. If the speed were 10 km/h more, it would take 30 minutes less. What is the original speed?", ["70 km/h", "80 km/h", "90 km/h", "100 km/h"], 1, "360/x − 360/(x + 10) = 0.5 gives x² + 10x − 7,200 = 0, so x = 80 km/h."),
  Q(20, SM, "X can finish a job in 12 days and Y in 18 days. Working together, in how many days will they complete 5/6 of the job?", ["5 days", "6 days", "7.2 days", "9 days"], 1, "Together rate = 5/36 per day; time for 5/6 = (5/6)/(5/36) = 6 days."),
  Q(21, SM, "If x − 1/x = 4, what is the value of x² + 1/x²?", ["14", "16", "18", "20"], 2, "x² + 1/x² = (x − 1/x)² + 2 = 16 + 2 = 18."),
  Q(22, SM, "For what value of k do the linear equations 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions?", ["3", "4", "6", "8"], 2, "Proportionality needs 4/2 = k/3 = 14/7 = 2, so k = 6."),
  Q(23, SM, "What is the sum of the first 20 terms of the AP: 5, 9, 13, 17, …?", ["840", "860", "880", "900"], 1, "S₂₀ = 20/2 × (10 + 19 × 4) = 10 × 86 = 860."),
  Q(24, SM, "In ΔABC, ∠A = 50° and ∠B = 65°. What is the exterior angle at vertex C?", ["65°", "115°", "125°", "130°"], 1, "Exterior angle at C equals the sum of the two opposite interior angles: 50° + 65° = 115°."),
  Q(25, SM, "If sin θ = 5/13 (θ acute), what is sec θ + tan θ?", ["3/2", "5/3", "18/13", "25/12"], 0, "cos θ = 12/13, so sec θ = 13/12 and tan θ = 5/12; sum = 18/12 = 3/2."),
  Q(26, SM, "What is the total surface area of a solid cone of radius 7 cm and slant height 13 cm? (π = 22/7)", ["286 cm²", "352 cm²", "440 cm²", "528 cm²"], 2, "TSA = πr(r + l) = (22/7) × 7 × 20 = 440 cm²."),
  Q(27, SM, "Two unbiased coins are tossed simultaneously. What is the probability of getting at least one head?", ["1/4", "1/2", "3/4", "1"], 2, "Only TT lacks a head: P = 1 − 1/4 = 3/4."),
  Q(28, SM, "Find the median of the data: 18, 7, 25, 12, 31, 15, 21.", ["15", "18", "21", "25"], 1, "Sorted: 7, 12, 15, 18, 21, 25, 31; the middle value is 18."),
  Q(29, SM, "A 40 L mixture of milk and water has 20% water. How much water must be added to make it 25% water?", ["2 L", "2.67 L", "3 L", "4 L"], 1, "Water is 8 L; (8 + x)/(40 + x) = 0.25 gives x = 8/3 ≈ 2.67 L."),
  Q(30, SM, "A salary is first cut by 10% and later raised by 10%. What is the net change?", ["0%", "1% decrease", "1% increase", "2% decrease"], 1, "Net factor = 0.90 × 1.10 = 0.99, a 1% decrease."),

  Q(31, DA, "How many total passengers travelled in Train B?", ["3,200", "3,600", "4,000", "4,400"], 2, "Train A = 40% of 12,000 = 4,800; remaining 7,200 split 5 : 4 gives B = 4,000."),
  Q(32, DA, "What is the difference between the number of Sleeper passengers in Train A and Train C?", ["1,000", "1,200", "1,400", "1,600"], 1, "Sleeper in A = 75% of 4,800 = 3,600; in C = 3,200 − 800 = 2,400; difference = 1,200."),
  Q(33, DA, "What is the ratio of total AC passengers to total Sleeper passengers across all three trains combined?", ["4 : 11", "3 : 8", "5 : 12", "2 : 5"], 0, "AC total = 1,200 + 1,200 + 800 = 3,200; Sleeper total = 8,800; ratio = 4 : 11."),
  Q(34, DA, "AC passengers in Train B constitute what percentage of the total passengers in Train B?", ["25%", "28%", "30%", "35%"], 2, "1,200/4,000 × 100 = 30%."),
  Q(35, DA, "In a pie chart representing total ticket revenue (₹490 lakhs), what central angle (rounded to one decimal place) represents Gamma (GAM)?", ["42.8°", "46.3°", "50.4°", "54.0°"], 1, "Angle = 63/490 × 360° ≈ 46.3°."),
  Q(36, DA, "If ticket revenue increases by 15% at Beta (BET) and decreases by 10% at Delta (DEL), what is the new ratio of revenue at BET to DEL?", ["115 : 108", "115 : 126", "23 : 24", "35 : 36"], 0, "New revenues 105 × 1.15 = 120.75 and 126 × 0.90 = 113.4; ratio = 115 : 108."),
  Q(37, DA, "If delayed passengers equal (100% − On-Time Rate), how many daily passengers are delayed at Epsilon (EPS)?", ["20,800", "22,400", "24,000", "25,600"], 1, "Delayed = 14% of 160,000 = 22,400."),
  Q(38, DA, "What is the weighted average ticket revenue per 1,000 passengers across all five stations combined?", ["₹68,000", "₹70,000", "₹72,500", "₹75,000"], 1, "Total revenue ₹490 lakhs over 700,000 passengers = ₹70,000 per 1,000 passengers."),
  Q(39, DA, "What is the approximate percentage increase in freight load from January to June?", ["38.2%", "41.1%", "44.6%", "47.5%"], 1, "(17.5 − 12.4)/12.4 × 100 ≈ 41.1%."),
  Q(40, DA, "What is the median monthly freight load (in Million Tonnes) across the six months?", ["14.20", "14.85", "15.00", "15.40"], 2, "Sorted loads give median (14.2 + 15.8)/2 = 15.00 MT."),
  Q(41, DA, "What is the approximate average monthly freight load during the first quarter (Jan–Mar)?", ["13.95 MT", "14.13 MT", "14.48 MT", "14.80 MT"], 1, "(12.4 + 14.2 + 15.8)/3 ≈ 14.13 MT."),
  Q(42, DA, "By how many Million Tonnes does the total freight load in Q2 (Apr–Jun) exceed that of Q1 (Jan–Mar)?", ["4.2 MT", "4.8 MT", "5.0 MT", "5.6 MT"], 2, "Q2 total 47.4 MT minus Q1 total 42.4 MT = 5.0 MT."),
  Q(43, DA, "What percentage of heavy runs (x > 30) used more than 4 L/km of fuel?", ["65%", "70%", "75%", "80%"], 1, "Heavy runs = 140 + 60 = 200; those above 4 L/km = 140, which is 70%."),
  Q(44, DA, "If diesel costs ₹90/L, what is the fuel cost difference between an average Q-I run and an average Q-III run over a 250 km journey?", ["₹40,000", "₹45,000", "₹50,000", "₹55,000"], 1, "Fuel difference = (5.2 − 3.2) × 250 = 500 L; cost difference = 500 × 90 = ₹45,000."),
  Q(45, DA, "What percentage of all 400 freight runs had fuel consumption of y ≤ 4 L/km?", ["45%", "50%", "55%", "60%"], 2, "Runs with y ≤ 4: 160 + 60 = 220 of 400 = 55%."),
  Q(46, DA, "Approximately what percentage of rakes have turnaround times between 35 minutes and 50 minutes?", ["68.0%", "81.5%", "84.0%", "95.0%"], 1, "35 = μ − σ and 50 = μ + 2σ; area = 34% + 47.5% = 81.5%."),
  Q(47, DA, "Approximately what percentage of rakes take more than 50 minutes to turn around?", ["2.5%", "5.0%", "13.5%", "16.0%"], 0, "50 minutes is μ + 2σ; about 2.5% lie above +2σ."),
  Q(48, DA, "How many passengers used only Reserved Seating and Catering, but not WiFi?", ["18", "30", "35", "45"], 2, "The R & C only region is given as 35."),
  Q(49, DA, "How many unique passengers availed of at least one amenity?", ["490", "500", "508", "524"], 2, "Add all seven regions: 120 + 150 + 110 + 45 + 30 + 35 + 18 = 508."),
  Q(50, DA, "How many passengers used at least two amenities?", ["110", "120", "128", "146"], 2, "At least two = 45 + 30 + 35 + 18 = 128."),
  Q(51, DA, "Data Sufficiency: What is the value of integer x?\n(I) 2x + 3 = 11\n(II) x² = 16", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient", "Neither statement is sufficient"], 0, "I gives x = 4. II gives x = ±4, so statement I alone is sufficient."),
  Q(52, DA, "Data Sufficiency: Who is the oldest among A, B, and C?\n(I) A is older than B.\n(II) C is younger than B.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient", "Neither statement is sufficient"], 2, "Together A > B > C, so A is the oldest; neither statement alone fixes the order."),
  Q(53, DA, "Data Sufficiency: What is the area of rectangle ABCD?\n(I) Its perimeter is 28 cm.\n(II) Its length is 8 cm.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient", "Neither statement is sufficient"], 2, "Together breadth = 28/2 − 8 = 6 cm, so area = 48 cm²; neither alone fixes both sides."),
  Q(54, DA, "Data Sufficiency: Is integer n divisible by 12?\n(I) n is divisible by 4.\n(II) n is divisible by 3.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient", "Neither statement is sufficient"], 2, "Divisible by both 3 and 4 means divisible by 12; neither alone guarantees it."),
  Q(55, DA, "Six friends P, Q, R, S, T, U sit in a circle facing the centre. P is opposite S. Q is to the immediate right of P. T is between S and U. Who sits opposite Q?", ["U", "T", "R", "S"], 1, "The order is P–U–T–S–R–Q, so T sits opposite Q."),
  Q(56, DA, "Five people A, B, C, D, E sit in a row facing North. C is at the centre. A is to the immediate left of C. E is at the extreme right end. Who is second from the left?", ["A", "B", "D", "C"], 0, "A is immediate left of the centre C, i.e. second from the left."),
  Q(57, DA, "Six floors (1 bottom to 6 top) are occupied by A, B, C, D, E, F. D is on floor 3. A is on floor 6. B is immediately above D. C is on floor 1. E is on floor 5. Who lives on floor 2?", ["B", "D", "E", "F"], 3, "Floors fixed: C1, D3, B4, E5, A6 leave F on floor 2."),
  Q(58, DA, "Seven boxes P–V are stacked from 1 (bottom) to 7 (top). T is at 4. P is at 7. Q is immediately below P. R is at 1. S is immediately above T. Which box is at position 6?", ["P", "Q", "S", "T"], 1, "Q is immediately below P at position 7, so Q is at position 6."),
  Q(59, DA, "Six employees join in consecutive months from January to June. M joins in February. N joins immediately after M. O joins in June. P joins in April. In which month does N join?", ["January", "March", "April", "May"], 1, "Immediately after February is March."),
  Q(60, DA, "In a row of 15 people facing North, Rohan is 6th from the left. What is his rank from the right?", ["9th", "10th", "11th", "12th"], 1, "Rank from right = 15 − 6 + 1 = 10th."),

  Q(61, 'logical', "Three stationmasters—A, B, and C—are either Truth-tellers (always speak truth) or Liars (always lie). A says: “B is a Liar.” B says: “C is a Truth-teller.” C says: “A and I are of different types.” Which of the following is definitely true?", ["A is a Truth-teller and C is a Liar", "B is a Truth-teller and A is a Liar", "All three are Liars", "C is a Liar and B is a Liar"], 1, "Only A liar, B truth-teller, C truth-teller is consistent with all three statements."),
  Q(62, 'logical', "Statements: Only a few signals are lamps. No lamp is a sensor. All sensors are relays.\nConclusions: (I) Some relays are not lamps. (II) Some signals are relays.", ["Only (I) follows", "Only (II) follows", "Either (I) or (II) follows", "Neither (I) nor (II) follows"], 0, "Sensors are relays disjoint from lamps, so I follows; signal-relays need not exist, so II does not."),
  Q(63, 'logical', "Statements: Some tracks are bridges. All bridges are tunnels. No tunnel is a station.\nConclusions: (I) No track is a station. (II) Some tracks are not stations.", ["Only (I) follows", "Only (II) follows", "Both (I) and (II) follow", "Neither (I) nor (II) follows"], 1, "Track-bridges are tunnels and hence not stations, so II follows; other tracks could be stations, so I does not."),
  Q(64, 'logical', "Statements: All points are junctions. Some junctions are yards. Some yards are depots.\nConclusions: (I) Some depots being points is a possibility. (II) All junctions are depots.", ["Only (I) follows", "Only (II) follows", "Both (I) and (II) follow", "Neither (I) nor (II) follows"], 0, "A depot-yard could be a point-junction with no statement forbidding it, so the possibility holds; II is not forced."),
  Q(65, 'logical', "A control-room clock gains 5 minutes every 3 hours. It is set to the exact time at 6:00 AM on Monday. What time will the clock show at 6:00 PM on Tuesday?", ["6:55 PM", "7:00 PM", "7:05 PM", "7:15 PM"], 1, "36 hours elapse, gaining 5 × 12 = 60 minutes, so it shows 7:00 PM."),
  Q(66, 'logical', "If 26 January 2028 is a Wednesday, what day of the week will 15 August 2028 be?", ["Monday", "Tuesday", "Wednesday", "Thursday"], 1, "2028 is a leap year; 26 Jan to 15 Aug is 202 days = 6 odd days, so Wednesday + 6 = Tuesday."),
  Q(67, 'logical', "Statement: “To curb peak-hour platform congestion and fare evasion, railways should deploy QR-based exit gates only at high-footfall termini rather than all suburban stations.”\nAssumptions: (I) High-footfall termini account for a disproportionately large share of congestion and revenue leakage. (II) Deploying exit gates at low-footfall stations would yield no operational benefit at all.", ["Only (I) is implicit", "Only (II) is implicit", "Both (I) and (II) are implicit", "Neither (I) nor (II) is implicit"], 0, "Targeting high-footfall termini assumes they carry a disproportionate share; II's extreme 'no benefit at all' goes beyond the statement."),
  Q(68, 'logical', "Given: X @ Y = X is father of Y; X # Y = X is mother of Y; X $ Y = X is husband of Y; X % Y = X is sister of Y. In A @ B % C # D $ E, how is E related to C?", ["Daughter-in-law", "Son-in-law", "Sister-in-law", "Niece"], 0, "A fathers B and C, C mothers D, and D is E's husband, so E is C's daughter-in-law."),
  Q(69, 'logical', "In a family of six members across three generations—P, Q, R, S, T, and U—there are two married couples. P is the grandfather of U, who is a boy. S is the wife of P. T is the mother of U and is married to Q, who is the son of P. R is the sister-in-law of T. How is Q related to S?", ["Son", "Husband", "Brother-in-law", "Daughter’s husband"], 0, "Q is the son of P and S is P's wife, so Q is S's son."),
  Q(70, 'logical', "Five consignment containers (1 bottom to 5 top) hold Coal, Steel, Grain, Cement, Timber. Coal is on an even-numbered shelf, immediately below Grain. Timber is at position 1. Cement is above Steel, but not adjacent to Coal. Which commodity is at position 4?", ["Grain", "Coal", "Cement", "Steel"], 3, "Coal2–Grain3 with Timber1 forces Steel4–Cement5 (the Coal4 alternative puts Cement adjacent to Coal)."),
  Q(71, 'logical', "Which statement best captures the central thesis of the passage?", ["Imperial mapmakers deliberately erased trade to monopolize spice markets.", "Pre-modern maritime trade fostered cultural synthesis that later territorial borders obscured.", "Architectural borrowing mattered more than goods in Indian Ocean ports.", "Cultural authenticity is impossible with long-distance commerce."], 1, "The passage argues pre-modern trade fostered cultural synthesis that later borders obscured.", { passageId: 'monsoon' }),
  Q(72, 'logical', "According to the passage, what did imperial cartographies do to the Indian Ocean world?", ["Documented hybrid vocabularies more accurately than port archives", "Replaced monsoon shipping with overland routes", "Reduced a fluid, interconnected space into rigid rival zones", "Eliminated devotional calendars in coastal cities"], 2, "Imperial cartographies flattened fluid geography into competing spheres of influence.", { passageId: 'monsoon' }),
  Q(73, 'logical', "Which museum exhibition approach best reflects the passage’s argument?", ["Displaying each civilization’s artifacts in separate, sealed rooms", "Pairing trade ledgers with shared boatbuilding techniques and multilingual inscriptions", "Focusing solely on colonial naval treaties", "Treating ceramic motifs as purely decorative items"], 1, "Shared techniques and multilingual inscriptions reflect negotiated cultural exchange.", { passageId: 'monsoon' }),
  Q(74, 'logical', "How does the final sentence function within the passage’s argument?", ["It concedes a flaw in port archives", "It introduces a modern supply-chain counterexample", "It generalizes from the historical case to a broader claim about cultural formation", "It prescribes maritime boundary policy"], 2, "The final sentence generalizes to a broad claim about how cultural authenticity forms.", { passageId: 'monsoon' }),
  Q(75, 'logical', "Which pair best describes the passage’s style and tone?", ["Polemical and sarcastic", "Analytical and interpretive", "Nostalgic and melodramatic", "Detached and procedural"], 1, "The passage analytically interprets historical cultural exchange.", { passageId: 'monsoon' }),
  Q(76, 'logical', "What is the main idea of the passage?", ["Lithium-ion batteries will soon replace all thermal storage", "Because every storage technology has trade-offs, grids rely on complementary portfolios", "Round-trip efficiency is the only relevant metric", "Long-duration storage is physically unfeasible"], 1, "Trade-offs across technologies lead planners to complementary portfolios.", { passageId: 'storage' }),
  Q(77, 'logical', "Why are lithium-ion batteries less suited to multi-day storage on their own?", ["Their efficiency collapses over long durations", "Their cost rises almost linearly as storage duration increases", "They cannot respond rapidly to grid fluctuations", "They face stricter siting rules than molten-salt reservoirs"], 1, "Lithium-ion cost scales nearly linearly with duration.", { passageId: 'storage' }),
  Q(78, 'logical', "Which strategy best helps a grid operator facing both evening spikes and multi-week winter lulls?", ["Exclusively lithium-ion arrays sized for winter lulls", "Pairing battery storage for evening peaks with lower-cost multi-day/seasonal storage", "Decommissioning all non-battery storage", "Ignoring duration economics"], 1, "Pairing fast batteries for peaks with cheaper long-duration storage matches the portfolio logic.", { passageId: 'storage' }),
  Q(79, 'logical', "How do the second and third sentences relate to the final sentence?", ["The final sentence refutes the earlier physics claims", "The earlier sentences diagnose complementary limitations that motivate the portfolio solution", "The final sentence restates one example", "The earlier sentences follow the conclusion as proof"], 1, "The earlier sentences give complementary limitations motivating the portfolio conclusion.", { passageId: 'storage' }),
  Q(80, 'logical', "Which description best fits the author’s tone?", ["Pragmatic and measured", "Alarmist and prescriptive", "Dismissive and skeptical", "Promotional and hype-driven"], 0, "The author pragmatically weighs trade-offs without alarm or hype.", { passageId: 'storage' }),

  Q(81, 'mental', "6 : 42 :: 9 : ?", ["72", "81", "90", "99"], 2, "The rule is n(n + 1): 6 × 7 = 42, so 9 × 10 = 90."),
  Q(82, 'mental', "ACE : FHJ :: PRT : ?", ["UWY", "UVX", "UWZ", "VXZ"], 0, "Each letter advances by 5: P→U, R→W, T→Y, giving UWY."),
  Q(83, 'mental', "Barometer : Pressure :: Hygrometer : ?", ["Density", "Humidity", "Altitude", "Purity"], 1, "A barometer measures pressure; a hygrometer measures humidity."),
  Q(84, 'mental', "14 : 210 :: 18 : ?", ["324", "342", "360", "378"], 1, "The rule is n(n + 1): 14 × 15 = 210, so 18 × 19 = 342."),
  Q(85, 'mental', "Kite : String :: Boat : ?", ["Anchor", "Rudder", "Oar", "Sail"], 0, "A string tethers a kite; an anchor tethers a boat."),
  Q(86, 'mental', "Complete the series: 3, 7, 15, 31, 63, ?", ["125", "127", "129", "131"], 1, "Each term is doubled and increased by 1: 63 × 2 + 1 = 127."),
  Q(87, 'mental', "Complete the series: B2, E5, H11, K23, ?", ["N45", "N47", "O47", "M47"], 1, "Letters advance by 3 (K→N) and numbers follow ×2+1: 23 × 2 + 1 = 47."),
  Q(88, 'mental', "Complete the series: 12, 18, 45, 157.5, ?", ["630", "708.75", "682.5", "720"], 1, "Multipliers are ×1.5, ×2.5, ×3.5, so next ×4.5: 157.5 × 4.5 = 708.75."),
  Q(89, 'mental', "Complete the series: AZ, CX, FU, JQ, ?", ["OL", "NM", "PK", "OM"], 0, "First letters advance +2, +3, +4, +5 (J→O); second letters retreat −2, −3, −4, −5 (Q→L), giving OL."),
  Q(90, 'mental', "Complete the series: 2, 5, 12, 27, 58, ?", ["119", "121", "123", "125"], 1, "Differences 3, 7, 15, 31 each follow ×2+1, so next difference 63: 58 + 63 = 121."),
  Q(91, 'mental', "In a code language, TRAIN is written as WUDLQ. How is METRO written?", ["PHWUR", "PHWVR", "PGWUR", "QHXUR"], 0, "Each letter advances by 3: M→P, E→H, T→W, R→U, O→R, giving PHWUR."),
  Q(92, 'mental', "In a certain code: ‘go fast now’ = ‘ka si po’; ‘now train late’ = ‘po ru me’; ‘fast late bus’ = ‘si me da’. What is the code for ‘train’?", ["po", "ru", "me", "ka"], 1, "Now = po (sentences 1–2) and late = me (sentences 2–3), leaving ru for train."),
  Q(93, 'mental', "If SIGNAL = 19-9-7-14-1-12 (alphabetical positions), what is the numeric code for TRACK?", ["20-18-1-3-11", "19-18-1-3-11", "20-17-1-3-11", "20-18-2-3-11"], 0, "T=20, R=18, A=1, C=3, K=11, giving 20-18-1-3-11."),
  Q(94, 'mental', "In a code, LAMP = 3147 and PALM = 7143. If a vowel at the start is replaced by 9 and a consonant at the end has its digit repeated twice, what is the code for EAR? (Given: E = 5, A = 1, R = 8)", ["918", "9188", "5188", "9588"], 1, "Base EAR = 518; start vowel E becomes 9 and end consonant R (8) is repeated, giving 9188."),
  Q(95, 'mental', "If RAIL is coded as SZJK, how is SAFE coded?", ["TBGD", "TZGD", "TBEG", "RZGD"], 1, "Shifts alternate +1, −1: S→T, A→Z, F→G, E→D, giving TZGD."),
  Q(96, 'mental', "In a row of 40 students facing North, Aarav is 14th from the left and Priya is 19th from the right. How many students are between them?", ["5", "6", "7", "8"], 2, "Priya is (40 − 19 + 1) = 22nd from the left; between = 22 − 14 − 1 = 7."),
  Q(97, 'mental', "Seven boxes P, Q, R, S, T, U, V are stacked 1 (bottom) to 7 (top). R is at 4. P is immediately above R. Q is below R, and S is at 1. V is at 7. T is between Q and S. Which box is at position 2?", ["Q", "T", "U", "P"], 1, "S1–T2–Q3 with R4, P5, V7 forces T at position 2."),
  Q(98, 'mental', "Six trains A, B, C, D, E, F have different punctuality scores. B is better than D and F, but worse than A. F is better than D. E is worse than C, and C is worse than F. Which train is 3rd best?", ["B", "D", "F", "C"], 2, "A > B > F > C > E with F > D, so F is 3rd best."),
  Q(99, 'mental', "Six officers P, Q, R, S, T, U sit in a straight line facing North. P is third from the left. Only two people sit to the right of Q. R is an immediate neighbor of P, and S is at the extreme left end. Who sits second from the right?", ["T or U", "R", "P", "S"], 0, "Order is S–R–P–Q–(T/U)–(U/T); second from the right is T or U."),
  Q(100, 'mental', "In a queue, Ramesh is 9th from the front and Suresh is 12th from the back. If they interchange their positions, Ramesh becomes 17th from the front. How many people are in the queue?", ["27", "28", "29", "30"], 1, "Suresh's front position is 17, so total = 17 + 12 − 1 = 28."),
]

for (const question of QUESTIONS) {
  if (DAY4_SOLUTIONS[question.id]) question.steps = DAY4_SOLUTIONS[question.id]
  if (question.id >= 71 && question.id <= 75) question.passageId = 'monsoon'
  if (question.id >= 76 && question.id <= 80) question.passageId = 'storage'
}
