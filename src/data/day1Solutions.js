// Formula-first, reference-style solutions for Day 1 (SM-2026-MOCK-DAY-01): titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY1_SOLUTIONS = {
  1: [
    S("Recall the divisibility rule for 9", "A number is divisible by 9 exactly when its digit sum is a multiple of 9.", "Digit sum ≡ 0 (mod 9)"),
    S("Add the known digits", "5+4+7+2+8+3+6 = 35, and 35 + A must reach the next multiple of 9.", "35+A = 36"),
    S("Solve for A", "36 − 35.", "A = 1"),
  ],
  2: [
    S("Recall unit-digit cycles", "Unit digits repeat every 4 powers: 7^23 ends in 7, 3^19 ends in 7.", "Cycles of 4"),
    S("Find each unit digit", "23 mod 4 = 3 gives 7³ → 3; 19 mod 4 = 3 gives 3³ → 7.", "Unit digits 3 and 7"),
    S("Multiply", "3 × 7 = 21, so the product ends in 1.", "1"),
  ],
  3: [
    S("Recall percentage equations", "25% of the number exceeds 60 (15% of 400) by 20.", "0.25N − 60 = 20"),
    S("Solve for N", "0.25N = 80.", "N = 320"),
  ],
  4: [
    S("Track the vote fractions", "Valid votes are 90% of the 80% polled; the margin is 20% of valid votes.", "Margin = 0.2×0.9×0.8×registered"),
    S("Substitute the margin", "0.144 × registered = 1,440.", "Registered = 10,000"),
  ],
  5: [
    S("Recall train crossing", "Crossing a platform covers train length plus platform length.", "Speed = (Ltrain+Lplatform)/t"),
    S("Find the total distance", "72 km/h = 20 m/s over 22 seconds.", "440 m"),
    S("Subtract the train", "440 − 240.", "Platform = 200 m"),
  ],
  6: [
    S("Recall boat speeds", "Downstream and upstream speeds are still-water speed plus/minus current.", "Still = (downstream+upstream)/2"),
    S("Find both speeds", "Downstream 36/3 = 12 km/h; upstream 36/6 = 6 km/h.", "12 and 6 km/h"),
    S("Average them", "(12 + 6)/2.", "9 km/h"),
  ],
  7: [
    S("Recall tangent", "tan A = opposite/adjacent = BC/AB for the right angle at B.", "BC = AB×tan A"),
    S("Find BC", "BC = 12 × 3/4.", "BC = 9 cm"),
    S("Use Pythagoras", "AC = √(12² + 9²).", "15 cm"),
  ],
  8: [
    S("Recall co-interior angles", "Same-side interior angles between parallel lines are supplementary (sum 180°).", "(3x−10)+(2x+40) = 180"),
    S("Solve for x", "5x + 30 = 180 gives x = 30.", "Angles 80° and 100°"),
    S("Answer", "The smaller angle is:", "80 degrees"),
  ],
  9: [
    S("Recall ratio chaining", "Make B equal in both ratios, then read off A : B : C.", "B = 8 common"),
    S("Scale", "A : B = 3 : 4 becomes 6 : 8; B : C = 8 : 9 stays.", "6 : 8 : 9"),
  ],
  10: [
    S("Recall totals from averages", "Teacher's weight is the new total minus the students' total.", "Teacher = 16×49−15×48"),
    S("Substitute", "784 − 720.", "64 kg"),
  ],
  11: [
    S("Recall discount arithmetic", "SP = MP × (1 − discount), with MP = 1.5 CP.", "SP = 1.5×0.8 CP"),
    S("Find the profit", "SP = 1.2 CP exceeds CP by 0.2 CP.", "20%"),
  ],
  12: [
    S("Recall work rates", "Daily work is the reciprocal of days; together rates add.", "Rate = 1/12+1/18"),
    S("Find work left after 4 days", "Together rate 5/36 per day for 4 days completes 5/9.", "Remaining = 4/9"),
    S("Divide by B's rate", "(4/9) ÷ (1/18).", "8 days"),
  ],
  13: [
    S("Recall the squaring identity", "Square x + 1/x; the cross term is 2.", "(x+1/x)² = x²+1/x²+2"),
    S("Substitute", "Use x + 1/x = 5.", "x²+1/x²+2 = 25"),
    S("Answer", "Subtract 2.", "23"),
  ],
  14: [
    S("Recall elimination", "Express x from the second equation and substitute in the first.", "x = y+1"),
    S("Substitute", "2(y + 1) + 3y = 12 gives 5y = 10.", "y = 2;  x = 3"),
    S("Answer", "x + y is:", "5"),
  ],
  15: [
    S("Recall the nth-term formula", "AP term: first term plus (n − 1) common differences.", "Tn = a+(n−1)d"),
    S("Substitute", "a = 7, d = 4, n = 15.", "T₁₅ = 7+14×4 = 63"),
  ],
  16: [
    S("Recall the HCF–LCM product rule", "For two numbers, product equals HCF times LCM.", "a×b = HCF×LCM"),
    S("Find the other number", "Other = 12 × 180/36.", "60;  sum = 96"),
  ],
  17: [
    S("Recall cylinder volume", "Volume is π times radius squared times height.", "V = πr²h"),
    S("Substitute", "Use r = 7 cm, h = 10 cm and π = 22/7.", "V = (22/7)×49×10 = 1,540 cm³"),
  ],
  18: [
    S("Recall the median rule", "Sort the data; the median is the middle value for an odd count.", "Median = middle value"),
    S("Sort", "11, 14, 18, 19, 22, 25, 30.", "Middle (4th) = 19"),
  ],
  19: [
    S("Recall SI units", "Pressure is measured in pascals and electrical resistance in ohms.", "Pressure: pascal; Resistance: ohm"),
    S("Compare the options", "Newton/watt, joule/ampere and watt/volt pair the wrong quantities.", "Only pascal and ohm fits"),
  ],
  20: [
    S("Recall density", "Density is mass divided by volume; convert g/cm³ to kg/m³ (×1,000).", "ρ = m/V"),
    S("Substitute", "400 g over 200 cm³ is 2 g/cm³.", "2,000 kg/m³"),
  ],
  21: [
    S("Recall average power", "Power is work done divided by time taken.", "P = W/t"),
    S("Substitute", "1,800 J in 15 seconds.", "120 W"),
  ],
  22: [
    S("Recall potential energy", "Gravitational PE is mass times g times height.", "PE = mgh"),
    S("Substitute", "m = 5 kg, g = 9.8 m/s², h = 4 m.", "5×9.8×4 = 196 J"),
  ],
  23: [
    S("Recall kinetic energy", "KE depends on mass and the square of speed.", "KE = ½mv²"),
    S("Substitute", "m = 4 kg, v = 6 m/s.", "½×4×36 = 72 J"),
  ],
  24: [
    S("Recall friction ordering", "Rolling resistance is least, sliding friction is in between, and static friction (limiting) is greatest.", "Rolling < Sliding < Static"),
    S("Answer", "The correct comparison is:", "Rolling friction < Sliding friction < Static friction"),
  ],
  25: [
    S("Recall average speed", "Average speed is total distance over total time.", "vavg = total distance/total time"),
    S("Substitute", "300 km in 5 hours.", "60 km/h"),
  ],
  26: [
    S("Recall average velocity", "Average velocity uses net displacement (a vector), not distance travelled.", "vavg = displacement/time"),
    S("Find the displacement", "Returning to the start after one lap gives zero displacement.", "0 m/s"),
  ],
  27: [
    S("Recall relative speed", "Opposite directions: relative speed is the sum of speeds.", "vrel = v₁+v₂"),
    S("Add and convert", "90 km/h × 5/18.", "25 m/s"),
  ],
  28: [
    S("Recall Celsius to Fahrenheit", "F = 9C/5 + 32.", "F = 9×50/5+32"),
    S("Answer", "50°C equals:", "122 degrees F"),
  ],
  29: [
    S("Recall parallel circuits", "Each branch sees the full voltage; branch currents add.", "Itotal = V/R₁+V/R₂"),
    S("Add the branch currents", "12/6 + 12/3.", "2+4 = 6 A"),
  ],
  30: [
    S("Recall lever classes", "In a Class 1 lever the fulcrum lies between load and effort, as with scissors' pivot.", "Fulcrum in the middle"),
    S("Answer", "Scissors are a:", "Class 1 lever"),
  ],
  31: [
    S("Recall row totals", "Add Junction R across Q1–Q4.", "60+55+50+75"),
    S("Answer", "R's total (thousands):", "240"),
  ],
  32: [
    S("Recall the average rule", "Average the five junctions' Q2 figures.", "220/5"),
    S("Answer", "Average per junction in Q2:", "44"),
  ],
  33: [
    S("Recall percentage increase", "Increase over the starting value, as a percentage.", "Increase% = (final−initial)/initial×100"),
    S("Substitute P's values", "(65 − 40)/40 × 100.", "62.5%"),
  ],
  34: [
    S("Recall row totals", "Total S = 45+35+40+60 and Q = 35+40+55+50.", "180 and 180"),
    S("Simplify", "180 : 180.", "1 : 1"),
  ],
  35: [
    S("Recall column totals", "Add all junctions within each quarter.", "Q1 230; Q2 220; Q3 220; Q4 300"),
    S("Answer", "Highest combined quarter:", "Q4"),
  ],
  36: [
    S("Recall percentage of a total", "Signalling & Telecom takes 20% of Rs. 1,200 crore.", "0.20×1,200"),
    S("Answer", "Allocation:", "Rs. 240 crore"),
  ],
  37: [
    S("Recall pie-chart angles", "Central angle is the percentage share of 360°.", "Angle = 15%×360°"),
    S("Answer", "Rolling Stock angle:", "54 degrees"),
  ],
  38: [
    S("Recall head-wise allocations", "Track Renewal 30% = 360; Amenities 10% = 120.", "360−120"),
    S("Answer", "Difference:", "Rs. 240 crore"),
  ],
  39: [
    S("Recall percentage-more", "Excess over the smaller allocation, as a percentage of it.", "(300−180)/180×100"),
    S("Answer", "Electrification is more by:", "66.67%"),
  ],
  40: [
    S("Recall budget shifting", "20% of Track Renewal (360) moves to Amenities (120); total fixed.", "120+0.2×360"),
    S("Answer", "New Amenities allocation:", "Rs. 192 crore"),
  ],
  41: [
    S("Recall the average rule", "Average the five monthly volumes.", "240/5"),
    S("Answer", "Average monthly volume:", "48 MT"),
  ],
  42: [
    S("Recall ratio simplification", "February 36 MT to May 60 MT, divided by 12.", "36 : 60"),
    S("Answer", "Simplified ratio:", "3 : 5"),
  ],
  43: [
    S("Recall percentage increase", "Increase over January, as a percentage.", "(54−42)/42×100"),
    S("Answer", "Increase Jan→Mar:", "28.57%"),
  ],
  44: [
    S("Recall partial totals", "Add January, February and March.", "42+36+54"),
    S("Answer", "First-three-months total:", "132 MT"),
  ],
  45: [
    S("Recall percentage decrease", "June is 90% of May's 60 MT.", "60×0.9"),
    S("Answer", "June volume:", "54 MT"),
  ],
  46: [
    S("Recall inclusion–exclusion", "For three sets, union = sum of singles − sum of pairs + triple.", "|M∪B∪A| = Σ singles − Σ pairs + all"),
    S("Find the union", "Substitute the survey values.", "90+80+70−30−25−20+10 = 175"),
    S("Subtract from the total", "200 commuters surveyed.", "200 − 175 = 25"),
  ],
  47: [
    S("Recall only-one regions", "Only Metro = Metro − (M&B only) − (M&A only) − all three.", "90 − 20 − 10 − 10"),
    S("Answer", "Only-Metro commuters:", "50"),
  ],
  48: [
    S("Recall exactly-two regions", "Exactly two = pairwise intersections minus the all-three overlap, summed over the three pairs.", "(MB−all)+(BA−all)+(MA−all)"),
    S("Substitute", "20 + 15 + 10 (pair-only regions).", "45"),
  ],
  49: [
    S("Recall only-one regions", "Only-one total is only-Metro + only-Bus + only-Auto.", "50+35+35"),
    S("Answer", "Only-one-mode commuters:", "120"),
  ],
  50: [
    S("Recall at-least-two share", "At least two = exactly-two (45) plus all-three (10), over 200 total.", "55/200×100"),
    S("Answer", "Percentage:", "27.5%"),
  ],
  51: [
    S("Recall the sufficiency test", "Two unknowns (ages) need the difference and the ratio together.", "Two unknowns ⇒ two facts"),
    S("Test each statement", "Difference alone (6 years) and ratio 5 : 3 alone each leave one degree of freedom.", "Neither alone suffices"),
    S("Combine", "5k − 3k = 6 gives k = 3, so Ravi is 15.", "Both together are necessary"),
  ],
  52: [
    S("Recall ranking chains", "I gives S > P > Q, R but leaves T unplaced above or below S.", "S top among four"),
    S("Test statement II", "T lighter than P places T below S as well only when combined with I.", "Neither alone suffices"),
    S("Combine", "S > P > T and S > P > Q, R, so S is heaviest.", "Both together are necessary"),
  ],
  53: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes K's relation to M.", "Relation uniquely fixed ⇒ sufficient"),
    S("Test statement I", "M is the only son of K's father, so K (not a son) is M's sister.", "I alone suffices"),
    S("Test statement II", "K as sister of M's wife is M's sister-in-law.", "II alone also suffices"),
  ],
  54: [
    S("Recall rectangle relations", "Perimeter gives length + breadth; the ratio gives their proportion.", "l+b = 24;  l = 2b"),
    S("Test each statement", "Either fact alone leaves a family of rectangles.", "Neither alone suffices"),
    S("Combine", "b = 8, l = 16, area = 128 cm².", "Both together are necessary"),
  ],
  55: [
    S("Recall parity rules", "3x + 2 even forces 3x even, hence x even; x² odd forces x odd.", "Parity determines x"),
    S("Test statement I", "3x even ⇒ x even, answering yes.", "I alone suffices"),
    S("Test statement II", "x² odd ⇒ x odd, answering no.", "II alone also suffices"),
  ],
  56: [
    S("Recall floor positions", "C = 4 with two officers between C and F fixes F = 1; A above B, D even, E fifth.", "Floors F–B–A–C–E–D"),
    S("Answer", "Topmost floor (6) holds:", "D"),
  ],
  57: [
    S("Recall floor gaps", "Two officers between C (4) and F place F three floors away.", "F = 4−3"),
    S("Answer", "F lives on:", "Floor 1"),
  ],
  58: [
    S("Recall floor positions", "The fixed order is F–B–A–C–E–D from floor 1 to 6.", "D = 6, E = 5"),
    S("Answer", "Between D and E:", "None"),
  ],
  59: [
    S("Recall floor positions", "C is on floor 4; the floor below is floor 3.", "Floor 3 = A"),
    S("Answer", "Immediately below C lives:", "A"),
  ],
  60: [
    S("Recall odd floors", "Odd floors hold F (1), A (3) and E (5) in the fixed order.", "Odd-floor persons: F, A, E"),
    S("Answer", "Listed odd-floor pair:", "A and F"),
  ],
  61: [
    S("Recall truth-teller/liar consistency", "Arun's statement claims both are liars; test Arun truthful first.", "Statement truth = speaker type"),
    S("Test Arun truthful", "Both liars would make Arun a liar, contradicting his truthfulness.", "Arun cannot be truthful"),
    S("Test Arun liar", "His statement is then false, so Bharat is not a liar.", "Arun liar, Bharat truth-teller"),
  ],
  62: [
    S("Recall truth-teller/liar consistency", "Test Priya truthful: her 'at least one liar' claim then forces Rohan liar.", "Priya truth ⇒ Rohan liar"),
    S("Test Priya liar", "Her statement would be false, meaning neither is a liar — contradicting Priya liar.", "Only Priya truthful works"),
    S("Answer", "Conclusion:", "Priya is a truth-teller and Rohan is a liar"),
  ],
  63: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "Coach-engines need not be trains.", "I does not follow"),
    S("Test conclusion II", "\"Some coaches are engines\" converts to \"Some engines are coaches\".", "Only II follows"),
  ],
  64: [
    S("Recall syllogism testing", "A conclusion follows only if forced by the statements.", "Check all overlaps"),
    S("Test conclusion I", "Rivers are disjoint from seas but could be non-sea oceans.", "I does not follow"),
    S("Test conclusion II", "\"All seas are oceans\" converts to \"Some oceans are seas\".", "Only II follows"),
  ],
  65: [
    S("Recall clock angles", "Hour hand moves 0.5°/min and minute hand 6°/min.", "Hour = 30H+0.5M;  Minute = 6M"),
    S("Find both hands at 3:30", "Hour = 90 + 15 = 105°; minute = 180°.", "|180 − 105| = 75 degrees"),
  ],
  66: [
    S("Recall clock coincidences", "Hands coincide 11 times in every 12 hours (the 11–12 gap merges).", "11 per 12 hours"),
    S("Double for a day", "11 × 2.", "22"),
  ],
  67: [
    S("Recall odd days", "15 Aug 2026 to 15 Aug 2027 contains no leap day (2027 is not a leap year).", "Odd days = 1"),
    S("Advance from Saturday", "Saturday + 1 day.", "Sunday"),
  ],
  68: [
    S("Recall the assumption test", "An assumption is implicit if the notice's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Advising metro use assumes peak congestion is a significant problem.", "I is implicit"),
    S("Test assumption II", "The advice assumes metro can absorb additional peak commuters.", "II is implicit; both are implicit"),
  ],
  69: [
    S("Recall the assumption test", "An assumption is implicit if the decision's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Panels cut bills only by reducing grid dependence.", "I is implicit"),
    S("Test assumption II", "Installing at all major stations assumes major stations have enough space.", "II is implicit; both are implicit"),
  ],
  70: [
    S("Recall the family method", "Grandfather's only son is Amit's father.", "Father's only daughter"),
    S("Answer", "The woman is Amit's:", "Sister"),
  ],
  71: [
    S("Recall the operators", "+ brother, − sister, × father: decode each expression.", "P is brother of Q's father"),
    S("Test the options", "Only P + R × Q makes P the brother of Q's father R.", "P + R × Q"),
  ],
  72: [
    S("Recall the family method", "S is P's mother and P is U's father (U is T's daughter by P).", "Mother's son's daughter"),
    S("Answer", "S is U's:", "Grandmother"),
  ],
  73: [
    S("Recall gender determination", "Q is a child of P and T, whose wife/mother roles fix T as parent.", "Q = child of T"),
    S("Check Q's gender", "No clue states whether Q is son or daughter.", "Cannot be determined"),
  ],
  74: [
    S("Recall ranking chains", "E tallest; D > A > C; B above exactly one friend.", "E > D > A > B > C"),
    S("Read the bottom", "Shortest is:", "C"),
  ],
  75: [
    S("Recall row positions", "Yellow = 4th; Green–Blue adjacent pair with Red not at an end.", "Try Green–Blue at 1–2"),
    S("Build the row", "Green–Blue–Red–Yellow is the only row fitting all clues.", "Extreme left = Green"),
  ],
  76: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Colonial extractive origins evolved into national integration, now facing electrification/signalling challenges.", "Option B"),
  ],
  77: [
    S("Recall the detail rule", "Find the original purpose of laying tracks.", "Locate the origin"),
    S("Read it", "Connecting interior tracts to coastal ports for colonial interests.", "Option A"),
  ],
  78: [
    S("Recall the challenge rule", "Find the modern planning challenge highlighted.", "Locate the challenge"),
    S("Read it", "Upgrading ageing signalling corridors without halting daily operations.", "Option B"),
  ],
  79: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Balanced analysis of heritage, integration and modernisation, without alarm.", "Analytical and balanced"),
  ],
  80: [
    S("Recall vocabulary in context", "'Formidable challenge' describes a hard, daunting task.", "Plug in each option"),
    S("Match", "Daunting.", "Option D"),
  ],
  81: [
    S("Recall creator analogies", "Match each work to its creator.", "Work : creator"),
    S("Apply", "Book–Author, so Painting–Painter.", "Painter"),
  ],
  82: [
    S("Recall instrument analogies", "Match each instrument to what it measures.", "Instrument : quantity measured"),
    S("Apply", "Thermometer–Temperature, so Barometer–Pressure.", "Pressure"),
  ],
  83: [
    S("Recall the number rule", "Compare the pair for one operation.", "12→144"),
    S("Find the rule", "12² = 144, i.e. squaring.", "Rule = n²"),
    S("Apply to 15", "15².", "225"),
  ],
  84: [
    S("Recall shift analogy", "Compare positions: A→B, C→D, E→F gives +1 each.", "Shifts +1, +1, +1"),
    S("Apply to GIK", "G→H, I→J, K→L.", "HJL"),
  ],
  85: [
    S("Recall workplace analogies", "Match each worker to their workplace.", "Worker : workplace"),
    S("Apply", "Doctor–Hospital, so Station Master–Railway Station.", "Railway Station"),
  ],
  86: [
    S("Recall squares", "4, 9, 16, 25, 36 are 2² to 6².", "Squaring sequence"),
    S("Next square", "7².", "49"),
  ],
  87: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current+1"),
    S("Verify and apply", "5→11→23→47→95, so next is 95×2+1.", "191"),
  ],
  88: [
    S("Recall dual letter series", "First letters run A,B,C,D and second letters run Z,Y,X,W.", "First +1; second −1"),
    S("Apply", "D→E and W→V.", "EV"),
  ],
  89: [
    S("Recall differences", "Subtract consecutive terms: −4, −8, −12, −16.", "Differences grow by 4"),
    S("Next difference", "−20.", "60−20 = 40"),
  ],
  90: [
    S("Recall the cluster rule", "First letter +3, number +3, last letter +3 each step.", "Letters +3; number +3"),
    S("Apply", "K→N, 11→14, M→P.", "N14P"),
  ],
  91: [
    S("Recall Caesar coding", "Compare positions: T→U, R→S, A→B, I→J, N→O all advance by 1.", "Shift +1"),
    S("Apply to METRO", "M→N, E→F, T→U, R→S, O→P.", "NFUSP"),
  ],
  92: [
    S("Recall the letter-sum code", "Sum alphabetical positions: CAT = 3+1+20 = 24 and DOG = 4+15+7 = 26 check.", "Code = Σ positions"),
    S("Apply to BAT", "B=2, A=1, T=20.", "2+1+20 = 23"),
  ],
  93: [
    S("Recall reversal coding", "SIGNAL reversed gives LANGIS, so the code reverses the word.", "Reverse the word"),
    S("Apply to STATION", "Reverse STATION.", "NOITATS"),
  ],
  94: [
    S("Recall renamed-colour codes", "Clear sky's colour is blue; in the code blue is called green.", "Actual colour → code name"),
    S("Answer", "Colour of clear sky in code:", "Green"),
  ],
  95: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find fast", "Fast is in both sentences; pa ka la ∩ la ma na = la.", "la"),
  ],
  96: [
    S("Recall rank conversion", "Rank from right = total − rank from left + 1.", "Right = N − Left + 1"),
    S("Substitute", "N = 40, left rank 12.", "40−12+1 = 29th"),
  ],
  97: [
    S("Recall total from both ranks", "Total = top rank + bottom rank − 1 (the person counted twice).", "Total = 9+24−1"),
    S("Answer", "Students in class:", "32"),
  ],
  98: [
    S("Recall circular seating", "A opposite D fixes the diagonals; B right of A and C left of D fix two side seats.", "Remaining seats E, F"),
    S("Check opposite B", "The seat opposite B holds E or F — either arrangement satisfies every clue.", "Cannot be determined"),
  ],
  99: [
    S("Recall interchange ranks", "After swapping, Amit takes Sumit's place: 18th from left, 15th from right.", "Total = 18+15−1"),
    S("Answer", "People in the row:", "32"),
  ],
  100: [
    S("Recall stack positions", "S bottom; P then Q above it; R above Q below T.", "Order S–P–Q–R–T"),
    S("Read the middle", "Third of five from the bottom is:", "Q"),
  ],
}
