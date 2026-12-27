// Formula-first, reference-style solutions for Day 6: titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY6_SOLUTIONS = {
  1: [
    S("Recall energy conservation", "With no air resistance, potential energy at the top becomes kinetic energy at the bottom.", "KE_ground = mgh"),
    S("Substitute", "Use m = 0.5 kg, g = 10 m/s² and h = 20 m.", "KE = 0.5×10×20"),
    S("Answer", "Kinetic energy just before hitting the ground is:", "100 J"),
  ],
  2: [
    S("Recall the unit", "Frequency (cycles per second) is measured in hertz.", "Frequency unit = hertz (Hz)"),
    S("Compare the options", "Joule is energy, watt is power and newton is force.", "Only hertz fits"),
    S("Answer", "The SI unit of frequency is:", "Hertz"),
  ],
  3: [
    S("Recall Celsius to Kelvin", "Kelvin equals Celsius plus 273.", "K = °C+273"),
    S("Substitute the boiling point", "Pure water boils at 100 °C at standard pressure.", "100+273 = 373 K"),
  ],
  4: [
    S("Recall density", "Density is mass divided by volume.", "ρ = m/V"),
    S("Substitute", "Mass 360 g, volume 300 cm³.", "360/300 = 1.2 g/cm³"),
  ],
  5: [
    S("Recall Newton's second law", "Acceleration is resultant force divided by mass; frictionless means no opposing force.", "a = F/m"),
    S("Substitute", "F = 40 N and m = 10 kg.", "a = 40/10 = 4 m/s²"),
  ],
  6: [
    S("Recall relative speed", "Same direction: separation speed is the difference of speeds.", "vrel = v₁−v₂;  t = distance/vrel"),
    S("Find the time", "Relative speed 6 km/h covers 24 km.", "t = 24/6 = 4 hours"),
  ],
  7: [
    S("Recall Ohm's law", "Potential difference is current times resistance.", "V = IR"),
    S("Substitute", "I = 3 A and R = 8 Ω.", "V = 3×8 = 24 V"),
  ],
  8: [
    S("Recall mechanical advantage", "MA is load divided by effort.", "MA = load/effort"),
    S("Substitute", "Load 450 N, effort 150 N.", "MA = 450/150 = 3"),
  ],
  9: [
    S("Recall remainders mod 10", "Only unit digits matter for divisibility by 10.", "17²→…9; 23²→…9"),
    S("Add the squares", "289 + 529 = 818.", "818 mod 10 = 8"),
  ],
  10: [
    S("Recall HCF", "The HCF is the greatest number dividing all three.", "HCF(36, 54, 90)"),
    S("Factor", "36 = 2²·3², 54 = 2·3³, 90 = 2·3²·5; common part 2·3².", "18"),
  ],
  11: [
    S("Recall ratio parts", "Split the total 88 into 5 + 6 = 11 parts.", "1 part = 88/11 = 8"),
    S("Find y", "y takes 6 parts.", "y = 6×8 = 48"),
  ],
  12: [
    S("Recall AP averaging", "For an AP in order, average is the mean of first and last terms.", "Average = (first+last)/2"),
    S("Substitute", "First even is 2, tenth is 20.", "(2+20)/2 = 11"),
  ],
  13: [
    S("Recall percentages", "First recover the number from 35%, then take 60% of it.", "Number = 140/0.35"),
    S("Find the number", "140/0.35 = 400.", "Number = 400"),
    S("Take 60%", "0.60 × 400.", "240"),
  ],
  14: [
    S("Recall profit percent", "Profit percent is profit over cost price times 100.", "Profit% = (SP−CP)/CP×100"),
    S("Substitute", "CP ₹1,200, SP ₹1,440, profit ₹240.", "240/1,200×100 = 20%"),
  ],
  15: [
    S("Recall the conversion", "km/h to m/s multiplies by 5/18.", "m/s = km/h×5/18"),
    S("Substitute", "90 × 5/18.", "25 m/s"),
  ],
  16: [
    S("Recall pipe rates", "Filling rates are reciprocals of filling times; add them together.", "Rate = 1/t₁+1/t₂"),
    S("Add the rates", "1/12 + 1/24 = 3/24 per hour.", "1/8 per hour"),
    S("Invert", "Time to fill the empty cistern.", "8 hours"),
  ],
  17: [
    S("Recall the square identity", "a² + b² = (a − b)² + 2ab.", "a²+b² = (a−b)²+2ab"),
    S("Substitute", "a − b = 4 and ab = 12.", "16+24 = 40"),
  ],
  18: [
    S("Recall linear equations", "Collect x terms on one side and constants on the other.", "5x−2x = 11+7"),
    S("Solve", "3x = 18.", "x = 6"),
  ],
  19: [
    S("Recall the nth-term formula", "AP term: first term plus (n − 1) common differences.", "Tn = a+(n−1)d"),
    S("Identify and substitute", "a = 5, d = 6, n = 12.", "T₁₂ = 5+11×6 = 71"),
  ],
  20: [
    S("Recall triangle angles", "Angles of a triangle sum to 180°.", "Third = 180°−55°−65°"),
    S("Subtract", "180 − 120.", "60°"),
  ],
  21: [
    S("Recall standard trig values", "sin 30° = 1/2 and cos 60° = 1/2.", "2×(1/2)+(1/2)"),
    S("Add", "1 + 0.5.", "1.5"),
  ],
  22: [
    S("Recall cone/cylinder CSA", "Curved surface area of a cylinder is 2πrh.", "CSA = 2πrh"),
    S("Substitute", "Use r = 7 cm, h = 10 cm and π = 22/7.", "CSA = 2×(22/7)×7×10 = 440 cm²"),
  ],
  23: [
    S("Recall Pythagoras", "The diagonal is the hypotenuse of the length–breadth right triangle.", "d = √(l²+b²)"),
    S("Substitute", "l = 15 cm, b = 8 cm.", "d = √(225+64) = 17 cm"),
  ],
  24: [
    S("Recall probability", "Greater than 4 means outcomes 5 and 6 out of 6.", "P = favourable/total"),
    S("Divide", "2 favourable outcomes.", "2/6 = 1/3"),
  ],
  25: [
    S("Recall the median rule", "Sort the data; the median is the middle value for an odd count.", "Median = middle value"),
    S("Sort", "5, 8, 10, 12, 15, 19, 22.", "Middle (4th) = 12"),
  ],
  26: [
    S("Recall the mean total", "Sum = mean × count.", "Sum = mean × n"),
    S("Find the total and known sum", "Total 5 × 18 = 90; known 14+16+20+22 = 72.", "90 and 72"),
    S("Subtract", "The fifth number is:", "18"),
  ],
  27: [
    S("Recall variance", "Variance is the square of the standard deviation.", "Variance = σ²"),
    S("Substitute", "σ = 9.", "81"),
  ],
  28: [
    S("Recall simple interest", "SI = principal × rate × time / 100.", "SI = PRT/100"),
    S("Substitute", "P = ₹6,000, R = 5%, T = 3.", "SI = 6,000×5×3/100 = ₹900"),
  ],
  29: [
    S("Recall train crossing", "Crossing a bridge covers train length plus bridge length.", "Speed = (Ltrain+Lbridge)/t"),
    S("Substitute", "(150 + 250)/20.", "20 m/s"),
  ],
  30: [
    S("Recall cube volume", "Volume is side cubed.", "V = a³"),
    S("Substitute", "Side is 6 cm.", "6³ = 216 cm³"),
  ],
  31: [
    S("Recall the total rule", "Add passenger boarding across all five corridors.", "Total = Σpassengers"),
    S("Add", "300 + 200 + 150 + 250 + 100 (thousands).", "1,000"),
  ],
  32: [
    S("Recall ratio simplification", "Form the revenue ratio and divide by the common factor.", "Ratio = Yellow : Purple"),
    S("Simplify", "150 : 60, divided by 30.", "5 : 2"),
  ],
  33: [
    S("Recall pie-chart angles", "Central angle is the share of the total times 360°.", "Angle = (value/total)×360°"),
    S("Substitute", "Blue Line 180 out of total revenue 600.", "180/600×360° = 108°"),
  ],
  34: [
    S("Recall the conditional percentage", "Restrict the denominator to fast trips (x > 60).", "% = Q-IV/(Q-I+Q-IV)×100"),
    S("Count fast trips", "Quadrants I and IV.", "80 + 120 = 200"),
    S("Calculate", "120 of the 200 fast trips had y ≤ 15.", "120/200×100 = 60%"),
  ],
  35: [
    S("Recall the empirical rule", "About 34% lies in each half between mean and ±1σ, and 47.5% between mean and ±2σ.", "P(μ−σ,μ) ≈ 34%; P(μ,μ+2σ) ≈ 47.5%"),
    S("Convert the bounds", "8 = 10 − 2 = μ − σ; 14 = 10 + 4 = μ + 2σ.", "z from −1 to +2"),
    S("Add the areas", "34% + 47.5%.", "81.5%"),
  ],
  36: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes k uniquely, using positivity.", "Unique value ⇒ sufficient"),
    S("Test statement I", "2k + 5 = 13 gives k = 4.", "I alone is sufficient"),
    S("Test statement II", "k² = 16 with k positive gives k = 4.", "II alone is sufficient; either works"),
  ],
  37: [
    S("Recall the comparison test", "A comparison needs both weights.", "Compare P and Q directly"),
    S("Test each statement", "I gives P = 68 kg only; II gives Q = 62 kg only.", "Neither alone suffices"),
    S("Combine", "68 kg exceeds 62 kg, so P is heavier.", "Both together are sufficient"),
  ],
  38: [
    S("Recall square relations", "Perimeter is 4×side; area is side², so either datum gives the side.", "Perimeter = 4×side; Area = side²"),
    S("Test statement I", "Area 64 cm² gives side 8 cm.", "I alone is sufficient"),
    S("Test statement II", "Side 8 cm gives the perimeter directly.", "II alone is sufficient; either works"),
  ],
  39: [
    S("Recall evenness", "A multiple of 4 or of 6 is necessarily even.", "Divisible by 4 or 6 ⇒ even"),
    S("Test each statement", "Each alone already guarantees m is even.", "Either alone is sufficient"),
  ],
  40: [
    S("Recall stack positions", "Positions 1–4 must each hold one parcel; combine both statements.", "4 parcels, positions 1–4"),
    S("Test each statement", "I fixes 3–4 only; II fixes position 1 only.", "Neither alone suffices"),
    S("Combine", "A4, B3, D1 leave C at position 2.", "Both together are sufficient"),
  ],
  41: [
    S("Recall inclusion–exclusion", "For three sets, union = sum of singles − sum of pairs + triple.", "|A∪B∪C| = ΣA − Σpairs + all"),
    S("Find the union", "Substitute the survey values.", "110+90+70−40−30−20+10 = 190"),
    S("Subtract from the total", "200 staff were surveyed.", "200 − 190 = 10"),
  ],
  42: [
    S("Recall exactly-two regions", "Exactly two = pairwise intersections minus the all-three overlap, summed over the three pairs.", "(AB−all)+(BC−all)+(AC−all)"),
    S("Substitute", "AB = 40, BC = 30, AC = 20, all = 10.", "30 + 20 + 10"),
    S("Add", "Sum the three exclusive-pair counts.", "60"),
  ],
  43: [
    S("Recall circular seating", "Facing the centre, right is anticlockwise and left is clockwise; opposite is three seats away.", "Opposite = +3 seats (6 seats)"),
    S("Place P, Q, R and S", "P opposite S; Q immediate right of P; R immediate left of S.", "P–…–S–R with Q next to P on the right"),
    S("Place T and U", "T immediate right of S, leaving U beside P.", "Order P–U–T–S–R–Q"),
    S("Read opposite Q", "Three seats from Q around the circle:", "T"),
  ],
  44: [
    S("Recall row positions", "Five facing North: extreme left is 1, middle is 3, extreme right is 5.", "Positions 1–5"),
    S("Place C, A, B and D", "C = 5, A = 4 (immediate left), B = 3 (middle), D = 1 (extreme left).", "D–?–B–A–C"),
    S("Read position 2", "The remaining friend at position 2 is:", "E"),
  ],
  45: [
    S("Recall floor numbering", "Immediately above floor 3 is floor 4.", "Above = floor + 1"),
    S("Place D", "D lives immediately above C on floor 3.", "D = floor 4"),
  ],
  46: [
    S("Recall stack positions", "Immediately below position 7 is 6, and immediately below that is 5.", "Below = position − 1"),
    S("Place R and S", "R below P (7) is at 6; S below R is at 5.", "S = position 5"),
  ],
  47: [
    S("Recall month offsets", "Count two months forward from March.", "Mar + 2 months"),
    S("Answer", "Y joins in:", "May"),
  ],
  48: [
    S("Recall day offsets", "Number Mon–Sun 1–7 and subtract the offset.", "Fri = 5"),
    S("Offset L", "Two days before Friday.", "5 − 2 = Wednesday"),
  ],
  49: [
    S("Recall square-table seats", "Eight seats alternate corner and mid-side around the table.", "Corner, mid-side, …"),
    S("Count one place from M", "The seat next to a corner is the neighbouring seat type.", "Mid-side"),
  ],
  50: [
    S("Recall arrival order", "Place first, third and last, then use the remaining clue.", "Positions 1–5"),
    S("Place T2 and T4", "Remaining positions 2 and 4 for T2, T4; T2 arrives before T3 (3rd).", "T2 = 2nd"),
  ],
  51: [
    S("Recall rank conversion", "Position from back = total − position from front + 1.", "Back = N − Front + 1"),
    S("Substitute", "N = 25, front position 10.", "25 − 10 + 1 = 16th"),
  ],
  52: [
    S("Recall north–south order", "P1 is 1st and P3 the middle (3rd) from the North; P2 is North of P3.", "N to S: P1–P2–P3–P4–P5"),
    S("Read 2nd from North", "Second from the North is:", "P2"),
  ],
  53: [
    S("Recall front-to-rear order", "Positions 1, 2, 6 are fixed; the chain C3 ahead of C4 ahead of C5 orders the rest.", "Positions 1–6"),
    S("Read position 4", "C3, C4, C5 take positions 3, 4, 5, so position 4 is:", "C4"),
  ],
  54: [
    S("Recall the vertical stack", "Biology at 1 and Physics at 4 leave positions 2–3 for Maths and Chemistry.", "Bottom = 1, top = 4"),
    S("Use Chemistry above Maths", "Maths takes the lower of the two remaining places.", "Maths is at position 2"),
  ],
  55: [
    S("Recall day assignment", "Mon, Thu, Fri are taken by S1, S4, S5; Tue and Wed remain for S2, S3.", "Remaining: Tue, Wed"),
    S("Use S2 before S3", "S2 takes Tuesday, leaving Wednesday to:", "S3"),
  ],
  56: [
    S("Recall circular neighbours", "In a 4-person circle, neighbours are the two side seats; the opposite seat faces you.", "A's neighbours: B and D"),
    S("Use the right neighbour", "B is immediate right of A, so the other neighbour D is opposite B.", "D"),
  ],
  57: [
    S("Recall floor numbering", "Immediately below floor 4 is floor 3.", "Below = floor − 1"),
    S("Place S", "S lives immediately below R on floor 4.", "S = floor 3"),
  ],
  58: [
    S("Recall ranking positions", "F6 = 1, F5 = 2, F1 = 6 leave ranks 3–5 for F4, F3, F2.", "Remaining ranks 3–5"),
    S("Order the chain", "F4 above F3 above F2 gives ranks 3, 4, 5 in that order.", "4th = F3"),
  ],
  59: [
    S("Recall west–east order", "D1 = 1st, D2 = 2nd, D5 = 5th, D6 = 6th; D3 West of D4 orders the rest.", "D1–D2–D3–D4–D5–D6"),
    S("Count from the East", "From the East: D6 (1st), D5 (2nd), D4 (3rd).", "D4"),
  ],
  60: [
    S("Recall ranking positions", "A is 1st heaviest and E is 5th, leaving ranks 2–4 for B, C, D.", "Remaining ranks 2–4"),
    S("Order the chain", "B heavier than C heavier than D gives ranks 2, 3, 4 in that order.", "3rd heaviest = C"),
  ],
  61: [
    S("Recall the logic rules", "Test each triple against the biconditional R1 ⇔ ¬R2 and the implication R3 ⇒ R2 (R3 = 1 only if R2 = 1).", "R1 ⇔ ¬R2;  R3 ⇒ R2"),
    S("Test the options", "B breaks the implication; C and D break the biconditional.", "Only (0, 1, 1) works"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "\"Some streams are lakes\" converts to \"Some lakes are streams\".", "I follows"),
    S("Test conclusion II", "Lake-streams need not be rivers.", "II does not follow"),
  ],
  63: [
    S("Recall chained statements", "Wood is fuel and no wood is stone, so wood-fuel is fuel that is not stone.", "Wood ⊂ fuel, disjoint from stone"),
    S("Test the conclusions", "I is forced; a stone could be non-wood fuel, so II is not.", "Only I follows"),
  ],
  64: [
    S("Recall chained universals", "Pens ⊂ tools ⊂ items, so every pen is an item.", "Pens ⊂ items"),
    S("Test conclusion II", "\"All pens are items\" converts to \"Some items are pens\".", "Both follow"),
  ],
  65: [
    S("Recall clock angles", "Hour hand moves 30° per hour and minute hand 6° per minute.", "Hour = 30H;  Minute = 6M"),
    S("Find both hands at 6:00", "Hour hand at 180°, minute hand at 0°.", "|180 − 0| = 180°"),
  ],
  66: [
    S("Recall odd days", "The period 1 Mar 2026 to 1 Mar 2027 contains no leap day (2028 is the next leap year).", "Odd days = 1"),
    S("Advance from Sunday", "Sunday + 1 day.", "Monday"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Refill stations only help passengers who carry or can obtain reusable bottles.", "I is implicit"),
    S("Test assumption II", "The statement aims to cut plastic waste by lowering bottle purchases.", "II is implicit; both are implicit"),
  ],
  68: [
    S("Recall the operators", "% father, − brother, + mother: decode the chain left to right.", "M % N − O + P"),
    S("Build the chain", "M is N's father; N is O's brother; O is P's mother.", "M is P's mother's father"),
    S("Answer", "The mother's father is:", "Maternal grandfather"),
  ],
  69: [
    S("Recall the family method", "Brothers share parents, so A is also C's mother.", "A is mother of B and C"),
    S("Relate A to D", "C is D's father, so C's mother is D's father's mother.", "Paternal grandmother"),
  ],
  70: [
    S("Recall stacking positions", "W = 1 and X = 4 leave positions 2–3 for Y and Z.", "Positions 2–3 remain"),
    S("Use Y above Z", "The upper of the pair takes position 3.", "Y is at position 3"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Protected lanes raise ridership; connected networks reduce congestion and improve air quality.", "Connected protected lanes"),
    S("Match", "Connected, protected cycling lanes encourage broader ridership and improve livability.", "Option A"),
  ],
  72: [
    S("Recall the detail rule", "Find what makes diverse groups cycle daily.", "Locate the encouragement"),
    S("Read it", "Physical separation from fast motor traffic using curbs or dividers.", "Option B"),
  ],
  73: [
    S("Recall the application rule", "Apply the passage's network recommendation to isolated strips.", "Connect the strips"),
    S("Match", "Linking the strips into a continuous, protected network.", "Option A"),
  ],
  74: [
    S("Recall the structure question", "Name the function of each part in sequence.", "Ridership → citywide benefits"),
    S("Match", "Protected lanes raise ridership; connecting them brings citywide benefits.", "Option A"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Constructive support for cycling lanes, with no cynicism or alarm.", "Constructive and supportive"),
  ],
  76: [
    S("Recall the central-idea rule", "The idea covers diverting waste and the resulting benefits.", "Idea = diversion + benefits"),
    S("Trace it", "Composting recycles waste locally, strengthens soil and cuts hauling costs.", "Option A"),
  ],
  77: [
    S("Recall the detail rule", "Find why landfill waste emits methane.", "Locate the cause"),
    S("Read it", "It decomposes without oxygen.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Match the passage's reported results to lower bills and better soil.", "Shared compost bin"),
    S("Match", "Starting a shared composting bin for kitchen scraps and fallen leaves.", "Option A"),
  ],
  79: [
    S("Recall the function question", "Ask what the final sentence adds.", "Reported results"),
    S("Read it", "It reports lower waste-hauling costs and healthier trees.", "Option A"),
  ],
  80: [
    S("Recall the tone question", "Judge attitude from practical, encouraging language.", "Tone = attitude"),
    S("Match", "Informative and encouraging.", "Option A"),
  ],
  81: [
    S("Recall the analogy rule", "Find the fixed shifts in the two given pairs.", "Letters +4; number +4"),
    S("Verify", "C→G, E→I, 7→11 and K→O, M→Q, 15→19 all match.", "Consistent"),
    S("Apply to SW 23", "S+4=W, W+4 wraps to A, 23+4=27.", "WA 27"),
  ],
  82: [
    S("Recall the permutation pattern", "Step 1 swaps the first two letters; step 2 uses positions 4–3–1–2 in both examples.", "Step1 [1,0,2,3]; step2 [2,3,0,1]"),
    S("Apply step 1 to LINE", "Swap the first two letters.", "LINE → ILNE"),
    S("Apply step 2", "Use positions 4–3–1–2.", "ILNE → ENIL"),
    S("Answer", "The matching triad is:", "LINE – ILNE – ENIL"),
  ],
  83: [
    S("Recall the number rule", "Compare the two pairs for one operation.", "5→30; 7→56"),
    S("Find the rule", "5 × 6 = 30 and 7 × 8 = 56, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 10", "10 × 11.", "110"),
  ],
  84: [
    S("Recall the set pattern", "Second is the square of the first; third adds the first again.", "x, x², x²+x"),
    S("Verify", "3→9→12 and 5→25→30 both fit.", "Pattern holds"),
    S("Test the options", "7² = 49 and 49 + 7 = 56; the others fail.", "(7, 49, 56)"),
  ],
  85: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current+1"),
    S("Verify", "5→11→23→47→95 each follow ×2+1.", "Confirmed"),
    S("Apply", "95 × 2 + 1 = 191.", "191"),
  ],
  86: [
    S("Recall the cluster rule", "Both letters advance by 1 each step; track the number separately.", "Letters +1; number +4"),
    S("Apply", "DG→EH and 16+4 = 20.", "EH 20"),
  ],
  87: [
    S("Recall the cluster rule", "First letter +1, second −1, number ×3 in each step.", "Letters +1/−1; number ×3"),
    S("Apply", "DW→EV and 108×3 = 324.", "EV 324"),
  ],
  88: [
    S("Recall squares", "169, 144, 121, 100, 81 are 13², 12², 11², 10², 9².", "Descending squares"),
    S("Next square", "8².", "64"),
  ],
  89: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find clear", "Clear is in sentences 1–2; da li po ∩ po mu ke = po.", "po"),
  ],
  90: [
    S("Recall positional coding", "MARE = 4195 places M first, coded 4; RARE confirms A, R, E = 1, 9, 5.", "MARE = 4195"),
    S("Read M", "M's code is:", "4"),
  ],
  91: [
    S("Recall the letter-sum code", "Sum alphabetical positions: ACE = 1+3+5 = 9 and BAD = 2+1+4 = 7 both check.", "Code = Σ positions"),
    S("Apply to BED", "B=2, E=5, D=4.", "2+5+4 = 11"),
  ],
  92: [
    S("Recall positional coding", "NOTE = 6283 places N first, coded 6; TOTE confirms O, T, E = 2, 8, 3.", "NOTE = 6283"),
    S("Read N", "N's code is:", "6"),
  ],
  93: [
    S("Recall shift analogy", "Compare positions: B→E, D→G, F→I gives +3 each.", "Shifts +3, +3, +3"),
    S("Apply to HJL", "H+3=K, J+3=M, L+3=O.", "KMO"),
  ],
  94: [
    S("Recall shift analogy", "Compare positions: C→F, E→H, G→J gives +3 each.", "Shifts +3, +3, +3"),
    S("Apply to IKM", "I+3=L, K+3=N, M+3=P.", "LNP"),
  ],
  95: [
    S("Recall ranking chains", "P above Q above R and S; T is least.", "P > Q > R, S > T"),
    S("Read the top", "Nothing exceeds P.", "P"),
  ],
  96: [
    S("Recall ranking chains", "E = 1, F = 2, D = 5; A faster than B faster than C takes ranks 3, 4, 6.", "E–F–A–B–D–C"),
    S("Read the slowest", "Rank 6 is:", "C"),
  ],
  97: [
    S("Recall day numbering", "Mon=1 … Sun=7; A = Wed = 3.", "A = 3"),
    S("Offset B", "Two days after Wednesday.", "Friday"),
  ],
  98: [
    S("Recall line positions", "W2 is 2nd; W3 immediately right of W2 is one place further.", "3rd from left = W3"),
    S("Answer", "The wagon 3rd from the left is:", "W3"),
  ],
  99: [
    S("Recall west–east order", "Chain the relations: D west of A west of B west of C west of E.", "D–A–B–C–E"),
    S("Middle of five", "The third station is:", "B"),
  ],
  100: [
    S("Recall vertical order", "Immediately below position 6 is position 5.", "Below = position − 1"),
    S("Answer", "Position 5 holds:", "Q"),
  ],
}
