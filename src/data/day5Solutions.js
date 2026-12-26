// Formula-first, reference-style solutions for Day 5: titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY5_SOLUTIONS = {
  1: [
    S("Recall average power", "Power is work done divided by time; lifting work is mgh.", "P = mgh/t"),
    S("Find the work", "Use m = 500 kg, g = 10 m/s² and h = 12 m.", "W = 500×10×12 = 60,000 J"),
    S("Divide by time", "The lift takes 10 seconds; convert watts to kilowatts.", "6,000 W = 6 kW"),
  ],
  2: [
    S("Recall the unit", "Luminous intensity, the SI base quantity for light, is measured in candela.", "Intensity unit = candela (cd)"),
    S("Compare the options", "Lumen is luminous flux, lux is illuminance and steradian is solid angle.", "Only candela fits"),
    S("Answer", "The SI unit of luminous intensity is:", "Candela"),
  ],
  3: [
    S("Recall the conversion", "Fahrenheit equals 9/5 times Celsius plus 32.", "F = 9C/5+32"),
    S("Set the scales equal", "Put F = C and solve for the common value.", "C = 9C/5+32;  −4C/5 = 32"),
    S("Answer", "The common reading is:", "−40°"),
  ],
  4: [
    S("Recall density", "Density is mass divided by volume.", "ρ = m/V"),
    S("Find the volume", "0.5 × 0.4 × 0.2.", "V = 0.04 m³"),
    S("Divide", "Mass is 6 kg.", "6/0.04 = 150 kg/m³"),
  ],
  5: [
    S("Recall kinetic friction", "At constant velocity the push balances friction μk times weight.", "F = μk·mg"),
    S("Rearrange", "Solve for μk with F = 80 N, m = 20 kg, g = 10 m/s².", "μk = 80/(20×10)"),
    S("Answer", "The coefficient is:", "0.4"),
  ],
  6: [
    S("Recall opposite directions", "Separation speed is the sum of speeds.", "vrel = v₁+v₂;  t = distance/vrel"),
    S("Find the time", "Relative speed 108 km/h covers 90 km.", "t = 90/108 h"),
    S("Convert to minutes", "Multiply hours by 60.", "50 mins"),
  ],
  7: [
    S("Recall electric power", "Power dissipated in a resistor is V²/R.", "P = V²/R  ⇒  R = V²/P"),
    S("Substitute", "Use V = 250 V and P = 1,500 W.", "R = 62,500/1,500 ≈ 41.7 Ω"),
  ],
  8: [
    S("Recall efficiency", "Efficiency is mechanical advantage divided by velocity ratio.", "Efficiency = MA/VR"),
    S("Rearrange and substitute", "MA = 0.75 × 4.", "MA = 3.0"),
  ],
  9: [
    S("Recall unit-digit cycles", "Unit digits repeat every 4 powers: 3^65 → 3, 6^59 → 6, 7^71 → 3.", "Cycles of 4"),
    S("Multiply the unit digits", "3 × 6 × 3 = 54.", "Unit digit = 4"),
  ],
  10: [
    S("Recall the LCM rule", "Bells meet again after the least common multiple of their intervals.", "LCM(12, 18, 24)"),
    S("Find the LCM", "LCM = 72 seconds.", "72 s = 1 min 12 s"),
    S("Add to the start time", "8:00:00 AM plus 72 seconds.", "8:01:12 AM"),
  ],
  11: [
    S("Recall ratio chaining", "A/C is the product of A/B and B/C.", "A/C = (A/B)×(B/C)"),
    S("Substitute and simplify", "(3/4) × (8/9) = 24/36.", "2 : 3"),
  ],
  12: [
    S("Recall totals from averages", "Total age = average × count, before and after the manager joins.", "Total = average × count"),
    S("Find both totals", "Old: 15 × 32 = 480; new: 16 × 34 = 544.", "480 and 544"),
    S("Subtract", "The difference is the manager's age.", "544 − 480 = 64 years"),
  ],
  13: [
    S("Recall the expenditure rule", "To keep spending fixed when price rises by r%, cut consumption by r/(100+r).", "Reduction% = [r/(100+r)]×100"),
    S("Substitute r = 20", "20/120 × 100.", "16⅔%"),
  ],
  14: [
    S("Recall the CP–SP equality", "Cost of 20 pens equals selling price of 16 pens, so one pen's SP/CP is 20/16.", "SP = (20/16)·CP"),
    S("Find the profit percent", "Excess over CP per pen is 1/4 of CP.", "25%"),
  ],
  15: [
    S("Recall boat and current speeds", "Downstream speed is boat + current; upstream is boat − current.", "Current = (downstream−upstream)/2"),
    S("Find both speeds", "Downstream 18/3 = 6 km/h; upstream 12/4 = 3 km/h.", "6 and 3 km/h"),
    S("Halve the difference", "(6 − 3)/2.", "1.5 km/h"),
  ],
  16: [
    S("Recall worker-hours", "Total work in worker-hours is conserved: workers × days × hours/day.", "M₁D₁H₁ = M₂D₂H₂"),
    S("Find the total work", "12 × 15 × 8 = 1,440 worker-hours.", "1,440 worker-hours"),
    S("Divide by the new team", "18 workers at 10 hours a day.", "1,440/(18×10) = 8 days"),
  ],
  17: [
    S("Recall the squaring identity", "Square x − 1/x; the cross term is −2.", "(x−1/x)² = x²+1/x²−2"),
    S("Substitute", "Use x − 1/x = 5.", "x²+1/x²−2 = 25"),
    S("Answer", "Add 2 to both sides.", "27"),
  ],
  18: [
    S("Recall infinite solutions", "Two lines coincide when coefficients are proportional, including constants.", "a₁/a₂ = b₁/b₂ = c₁/c₂"),
    S("Match the ratios", "4/2 = 2 and 14/7 = 2, so k/3 must equal 2.", "k = 6"),
  ],
  19: [
    S("Recall the nth-term formula", "Last term = first term plus (n − 1) common differences.", "l = a+(n−1)d"),
    S("Solve for n", "205 = 13 + (n − 1)×6 gives n − 1 = 32.", "n = 33"),
  ],
  20: [
    S("Recall the chord triangle", "Radius to a chord end, half-chord and perpendicular distance form a right triangle.", "d = √(r²−(chord/2)²)"),
    S("Substitute", "Half-chord is 8 cm, radius 10 cm.", "d = √(100−64) = 6 cm"),
  ],
  21: [
    S("Recall trig values", "sin²θ + cos²θ = 1 for any θ, and tan 45° = 1.", "sin²30°+cos²30° = 1;  tan²45° = 1"),
    S("Add", "1 + 1.", "2"),
  ],
  22: [
    S("Recall cube formulas", "Volume gives the edge as a cube root; total surface area is 6×edge².", "TSA = 6a²"),
    S("Find the edge", "a = ∛343 = 7 cm.", "a = 7 cm"),
    S("Find the surface area", "6 × 49.", "294 cm²"),
  ],
  23: [
    S("Recall semicircle perimeter", "Perimeter is the semicircular arc plus the diameter.", "P = πr+2r"),
    S("Substitute", "Use r = 7 cm and π = 22/7.", "P = 22+14 = 36 cm"),
  ],
  24: [
    S("Recall combinations of heads", "At least two heads means exactly 2 or exactly 3 heads.", "Favourable = C(3,2)+C(3,3)"),
    S("Divide by all outcomes", "3 + 1 favourable of 8 equally likely outcomes.", "4/8 = 1/2"),
  ],
  25: [
    S("Recall the mode rule", "The mode is the most frequently occurring value.", "Count each value"),
    S("Count frequencies", "7 appears 2, 9 appears 2, 11 appears 3, others once.", "Mode = 11"),
  ],
  26: [
    S("Recall the empirical relation", "Mode = 3 Median − 2 Mean for moderately skewed data.", "Mode = 3·Median−2·Mean"),
    S("Substitute", "Mean 20, median 22.", "66 − 40 = 26"),
  ],
  27: [
    S("Recall standard deviation", "Standard deviation is the square root of variance.", "σ = √variance"),
    S("Substitute", "Variance is 64.", "σ = 8"),
  ],
  28: [
    S("Recall the CI–SI gap (2 years)", "For two years the gap is P(r/100)².", "CI−SI = P(r/100)²"),
    S("Substitute", "P = ₹5,000 and r = 8%.", "5,000×0.08² = ₹32"),
  ],
  29: [
    S("Recall the pole crossing", "Crossing a pole covers exactly the train's length.", "Length = speed×time"),
    S("Convert and multiply", "54 km/h = 15 m/s, times 12 s.", "180 m"),
  ],
  30: [
    S("Recall sphere volumes", "Volume is (4/3)πr³, so volumes follow the cube of radii.", "V ∝ r³"),
    S("Cube the ratio", "2³ : 3³.", "8 : 27"),
  ],
  31: [
    S("Recall the total rule", "Add freight tonnage across all five terminals.", "Total = Σtonnage"),
    S("Add", "200 + 250 + 150 + 300 + 100 (thousand tonnes).", "1,000"),
  ],
  32: [
    S("Recall ratio simplification", "Form the revenue ratio and divide by the common factor.", "Ratio = WH : EH"),
    S("Simplify", "210 : 105, divided by 105.", "2 : 1"),
  ],
  33: [
    S("Recall pie-chart angles", "Central angle is the share of the total times 360°.", "Angle = (value/total)×360°"),
    S("Substitute", "North Hub 140 out of total revenue 700.", "140/700×360° = 72°"),
  ],
  34: [
    S("Recall the conditional percentage", "Restrict the denominator to crowded services (x > 80).", "% = Q-I/(Q-I+Q-IV)×100"),
    S("Count crowded services", "Quadrants I and IV.", "160 + 90 = 250"),
    S("Calculate", "160 of the 250 crowded services had y > 45.", "160/250×100 = 64%"),
  ],
  35: [
    S("Recall the empirical rule", "About 34% lies in each half between mean and ±1σ, and 47.5% between mean and ±2σ.", "P(μ−σ,μ) ≈ 34%; P(μ,μ+2σ) ≈ 47.5%"),
    S("Convert the bounds", "105 = 120 − 15 = μ − σ; 150 = 120 + 30 = μ + 2σ.", "z from −1 to +2"),
    S("Add the areas", "34% + 47.5%.", "81.5%"),
  ],
  36: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes y uniquely, using positivity.", "Unique value ⇒ sufficient"),
    S("Test statement I", "3y − 4 = 11 gives y = 5.", "I alone is sufficient"),
    S("Test statement II", "y² = 25 with y positive gives y = 5.", "II alone is sufficient; either works"),
  ],
  37: [
    S("Recall speed = distance/time", "Compare both speeds; one speed alone settles nothing.", "Speed = distance/time"),
    S("Test each statement", "I gives X = 60 km/h only; II gives Y = 50 km/h only.", "Neither alone suffices"),
    S("Combine", "60 km/h exceeds 50 km/h, so yes, X is faster.", "Both together are sufficient"),
  ],
  38: [
    S("Recall circumference", "Circumference fixes the radius through 2πr.", "C = 2πr"),
    S("Test statement I", "44 = 2πr with π = 22/7 gives r = 7 cm.", "I alone is sufficient"),
    S("Test statement II", "\"Diameter is twice the radius\" is true of every circle and gives no size.", "II alone is not sufficient"),
  ],
  39: [
    S("Recall parity rules", "Adding 3 flips parity; 2p + 1 is odd for every integer p.", "p+3 even ⇔ p odd"),
    S("Test statement I", "2p + 1 is odd whether p is even or odd, so it decides nothing.", "I alone is not sufficient"),
    S("Test statement II", "p + 3 even forces p to be odd.", "II alone is sufficient"),
  ],
  40: [
    S("Recall stack positions", "Positions 1–5 must each hold one book; combine both statements.", "5 books, positions 1–5"),
    S("Test each statement", "I fixes 4–5 only; II fixes 1–2 only, leaving position 3 open.", "Neither alone suffices"),
    S("Combine", "The only remaining book C takes position 3.", "Both together are sufficient"),
  ],
  41: [
    S("Recall circular seating", "Facing the centre, left is clockwise and right is anticlockwise; opposite is three seats away.", "Opposite = +3 seats (6 seats)"),
    S("Place A, B, C and D", "A opposite D; B immediate left of A; C immediate right of D.", "A–B–C–D–…"),
    S("Place E and F", "E immediate left of D fills the next clockwise seat, leaving F beside A.", "A–B–C–D–E–F"),
    S("Read opposite B", "Three seats from B around the circle:", "E"),
  ],
  42: [
    S("Recall row positions", "Five facing North: extreme left is 1, middle is 3, extreme right is 5.", "Positions 1–5"),
    S("Place P, Q, R and S", "P = 1, Q = 2, R = 3 (middle), S = 4.", "P–Q–R–S–?"),
    S("Read the right end", "The remaining person at position 5 is:", "T"),
  ],
  43: [
    S("Recall floor numbering", "Immediately below floor 4 is floor 3.", "Below = floor − 1"),
    S("Place O", "O is immediately below N on floor 4.", "O = floor 3"),
  ],
  44: [
    S("Recall stack positions", "Immediately below position 5 is position 4.", "Below = position − 1"),
    S("Place D", "D is immediately below C at position 5.", "D = position 4"),
  ],
  45: [
    S("Recall month offsets", "Count two months forward from August.", "Aug + 2 months"),
    S("Answer", "L joins in:", "Oct"),
  ],
  46: [
    S("Recall day offsets", "Number Mon–Sun 1–7 and subtract the offset.", "Thu = 4"),
    S("Offset Q", "Two days before Thursday.", "4 − 2 = Tuesday"),
  ],
  47: [
    S("Recall square-table seats", "Eight seats alternate corner and mid-side around the table.", "Corner, mid-side, corner, …"),
    S("Count two places from A", "Two steps from a mid-side lands on the same seat type.", "Mid-side"),
  ],
  48: [
    S("Recall departure order", "Place first and last, then the immediate neighbours.", "Positions 1–5"),
    S("Place T2 and T4", "T2 immediately after T1 is 2nd; T4 immediately before T5 is 4th.", "T1–T2–?–T4–T5"),
    S("Read 3rd", "The remaining train departing 3rd is:", "T3"),
  ],
  49: [
    S("Recall rank conversion", "Position from back = total − position from front + 1.", "Back = N − Front + 1"),
    S("Substitute", "N = 20, front position 8.", "20 − 8 + 1 = 13th"),
  ],
  50: [
    S("Recall north–south order", "Place both ends and their immediate neighbours.", "N to S: five platforms"),
    S("Fill the middle", "P1, P2 from the North and P4, P5 from the South leave P3 in the middle.", "P1–P2–P3–P4–P5"),
  ],
  51: [
    S("Recall front-to-rear order", "Positions 1, 2, 5, 6 are fixed; C3 ahead of C4 orders the rest.", "Positions 1–6"),
    S("Read position 4", "C3 takes position 3 and C4 follows at:", "4"),
  ],
  52: [
    S("Recall the vertical stack", "Red at 1, Green just above it, Blue at 4 (top).", "Bottom = 1, top = 4"),
    S("Fill the remaining folder", "Yellow takes the only remaining place.", "Red–Green–Yellow–Blue"),
    S("Read position 3", "Position 3 holds:", "Yellow"),
  ],
  53: [
    S("Recall day assignment", "Mon, Tue, Thu, Fri are taken by T1, T2, T4, T5.", "Remaining day: Wed"),
    S("Answer", "Wednesday's team is:", "T3"),
  ],
  54: [
    S("Recall circular neighbours", "In a 4-person circle, opposite pairs are the two diagonals.", "W opposite Y"),
    S("Place X and Z", "X is one neighbour of W; the other neighbour Z is opposite X.", "Z"),
  ],
  55: [
    S("Recall free floors", "Floors 1, 2, 3, 5 are taken by A, B, C, E.", "Free floor: 4"),
    S("Answer", "D lives on floor:", "4"),
  ],
  56: [
    S("Recall ranking positions", "A = 1, B = 2, E = 5, F = 6 leave ranks 3–4 for C and D.", "Remaining ranks 3–4"),
    S("Use C above D", "The higher-ranked of the pair takes rank 3.", "C is 3rd"),
  ],
  57: [
    S("Recall ranking positions", "P = 1st, Q = 2nd, R = 3rd, U = 6th leave ranks 4–5 for S and T.", "Remaining ranks 4–5"),
    S("Use S heavier than T", "S takes rank 4 and T follows at:", "5th heaviest = T"),
  ],
  58: [
    S("Recall west–east order", "S1 = 1st, S2 = 2nd, S4 = 4th, S5 = 5th from the West.", "S1–S2–?–S4–S5"),
    S("Read 3rd from West", "The remaining station is:", "S3"),
  ],
  59: [
    S("Recall month order", "Jul–Dec are positions 1–6 with W1–W6 in order.", "5th = Nov"),
    S("Match the workshop", "The November workshop is:", "W5"),
  ],
  60: [
    S("Recall day order", "C is on Wednesday; right after is the next day.", "Wed + 1 = Thu"),
    S("Answer", "Thursday's train is:", "D"),
  ],
  61: [
    S("Recall the logic rules", "Test each triple against the biconditional S1 ⇔ S3 and the implication S2 ⇒ ¬S1 (S2 = 1 only if S1 = 0).", "S1 ⇔ S3;  S2 ⇒ ¬S1"),
    S("Test the options", "B breaks the implication; C and D break the biconditional.", "Only (1, 0, 1) works"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "\"Some junctions are depots\" converts to \"Some depots are junctions\".", "I follows"),
    S("Test conclusion II", "Depot-junctions need not be stations.", "II does not follow"),
  ],
  63: [
    S("Recall chained statements", "Trains are express and disjoint from buses, so train-express services are express that are not buses.", "Trains ⊂ express, disjoint from buses"),
    S("Test the conclusions", "I is forced; a bus could be a non-train express, so II is not.", "Only I follows"),
  ],
  64: [
    S("Recall universal chains", "The rails that are steel are also alloy, since all steel is alloy.", "Some rails ⊂ steel ⊂ alloy"),
    S("Test the conclusions", "I is forced; alloy need not be steel, so II is not.", "Only I follows"),
  ],
  65: [
    S("Recall clock angles", "Hour hand moves 0.5°/min and minute hand 6°/min.", "Hour = 30H+0.5M;  Minute = 6M"),
    S("Find both hands at 3:30", "Hour = 90 + 15 = 105°; minute = 180°.", "|180 − 105| = 75°"),
  ],
  66: [
    S("Recall odd days", "2026 is not a leap year, so the year adds 1 odd day.", "Odd days = 1"),
    S("Advance from Thursday", "Thursday + 1 day.", "Friday"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Kiosks only help if passengers can operate them.", "I is implicit"),
    S("Test assumption II", "The statement aims to cut queues by issuing tickets faster than counters.", "II is implicit; both are implicit"),
  ],
  68: [
    S("Recall the operators", "% father, − brother: decode the chain left to right.", "A % B − C % D"),
    S("Build the chain", "A is B's father; B is C's brother; C is D's father.", "C is A's child; D is C's child"),
    S("Relate A to D", "The father's father on the paternal side is:", "Paternal grandfather"),
  ],
  69: [
    S("Recall the family method", "Follow the father link to the children of Q.", "R and S are Q's children"),
    S("Relate P to S", "P is the sister of S's father Q.", "Paternal aunt"),
  ],
  70: [
    S("Recall stacking positions", "P = 1 and R immediately above P gives R = 2; Q = 4.", "P1, R2, ?, Q4"),
    S("Fill position 3", "The remaining parcel at position 3 is:", "S"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Parks filter dust, shade streets and host mixed-income interaction; neglecting them loses these buffers.", "Vital benefits to preserve"),
    S("Match", "Parks provide vital benefits growing cities should preserve.", "Option A"),
  ],
  72: [
    S("Recall the detail rule", "Find how green corridors cool streets.", "Locate the mechanism"),
    S("Read it", "They cool adjacent streets through shade.", "Option B"),
  ],
  73: [
    S("Recall the application rule", "Apply the passage's warning about pocket parks to the redesign.", "Preserve pocket parks"),
    S("Match", "Preserving small pocket parks alongside new housing.", "Option A"),
  ],
  74: [
    S("Recall the structure question", "Name the function of each part in sequence.", "Benefits → warning"),
    S("Match", "Benefits of parks, then a warning against neglecting them.", "Option A"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Appreciative of parks with a caution against neglect; no sarcasm or aggression.", "Appreciative and cautionary"),
  ],
  76: [
    S("Recall the central-idea rule", "The idea covers both flooding relief and groundwater recharge.", "Idea = flood + recharge"),
    S("Trace it", "Capturing runoff recharges aquifers and eases shortages and flooding.", "Option A"),
  ],
  77: [
    S("Recall the detail rule", "Find what filtered rooftop water is directed into.", "Locate the destination"),
    S("Read it", "Underground recharge pits.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Match the passage's mandated-recharge outcomes to the flooding and falling borewells.", "Harvesting + recharge pits"),
    S("Match", "Mandating rooftop harvesting with recharge pits on large buildings.", "Option A"),
  ],
  79: [
    S("Recall the function question", "Ask what the final sentence adds.", "Observed outcome"),
    S("Read it", "It reports reduced flooding and stable groundwater in mandate cities.", "Option A"),
  ],
  80: [
    S("Recall the tone question", "Judge attitude from practical, instructional language.", "Tone = attitude"),
    S("Match", "Practical and informative.", "Option A"),
  ],
  81: [
    S("Recall the analogy rule", "Find the fixed shifts in the two given pairs.", "Letters +4; number +4"),
    S("Verify", "D→H, F→J, 6→10 and L→P, N→R, 14→18 all match.", "Consistent"),
    S("Apply to TV 22", "T+4=X, V+4=Z, 22+4=26.", "XZ 26"),
  ],
  82: [
    S("Recall the permutation pattern", "Step 1 swaps the first two letters; step 2 uses positions 4–3–1–2 in both examples.", "Step1 [1,0,2,3]; step2 [2,3,0,1]"),
    S("Apply step 1 to LAMP", "Swap the first two letters.", "LAMP → ALMP"),
    S("Apply step 2", "Use positions 4–3–1–2.", "ALMP → PMAL"),
    S("Answer", "The matching triad is:", "LAMP – ALMP – PMAL"),
  ],
  83: [
    S("Recall the number rule", "Compare the two pairs for one operation.", "6→42; 9→90"),
    S("Find the rule", "6 × 7 = 42 and 9 × 10 = 90, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 11", "11 × 12.", "132"),
  ],
  84: [
    S("Recall the set pattern", "Second is the square of the first; third adds the first again.", "x, x², x²+x"),
    S("Verify", "4→16→20 and 6→36→42 both fit.", "Pattern holds"),
    S("Test the options", "8² = 64 and 64 + 8 = 72; the others fail.", "(8, 64, 72)"),
  ],
  85: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current+1"),
    S("Verify", "4→9→19→39→79 each follow ×2+1.", "Confirmed"),
    S("Apply", "79 × 2 + 1 = 159.", "159"),
  ],
  86: [
    S("Recall the cluster rule", "Track the letter pair and the number separately.", "Letters +2; number +4"),
    S("Apply", "HI→JK and 17+4 = 21.", "JK 21"),
  ],
  87: [
    S("Recall the cluster rule", "First letter +1, second −1, number ×3 in each step.", "Letters +1/−1; number ×3"),
    S("Apply", "DW→EV and 81×3 = 243.", "EV 243"),
  ],
  88: [
    S("Recall squares", "144, 121, 100, 81, 64 are 12², 11², 10², 9², 8².", "Descending squares"),
    S("Next square", "7².", "49"),
  ],
  89: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find signal", "Signal is in sentences 1–2; la ti mo ∩ ti ku pe = ti.", "ti"),
  ],
  90: [
    S("Recall positional coding", "STAR = 1234 places T second, coded 2; RATS = 4321 confirms T = 2 in third place.", "STAR = 1234"),
    S("Read T", "T's code is:", "2"),
  ],
  91: [
    S("Recall the letter-sum code", "Sum alphabetical positions: BAD = 2+1+4 = 7 and BED = 2+5+4 = 11 both check.", "Code = Σ positions"),
    S("Apply to CAB", "C=3, A=1, B=2.", "3+1+2 = 6"),
  ],
  92: [
    S("Recall positional coding", "GOLD = 5124 places G first, coded 5; BOLD confirms O, L, D = 1, 2, 4.", "GOLD = 5124"),
    S("Read G", "G's code is:", "5"),
  ],
  93: [
    S("Recall shift analogy", "Compare positions: A→D, C→F, E→H gives +3 each.", "Shifts +3, +3, +3"),
    S("Apply to GIK", "G+3=J, I+3=L, K+3=N.", "JLN"),
  ],
  94: [
    S("Recall shift analogy", "Compare positions: B→E, D→G, G→J gives +3 each.", "Shifts +3, +3, +3"),
    S("Apply to JMP", "J+3=M, M+3=P, P+3=S.", "MPS"),
  ],
  95: [
    S("Recall ranking chains", "A above B above C and D; E is slowest.", "A > B > C, D > E"),
    S("Read the top", "Nothing exceeds A.", "A"),
  ],
  96: [
    S("Recall ranking chains", "U = 1, T = 2, Q = 5; P above S above R takes ranks 3, 4, 6.", "U–T–P–S–Q–R"),
    S("Read the lowest", "Rank 6 is:", "R"),
  ],
  97: [
    S("Recall day numbering", "Mon=1 … Sun=7; P = Tue = 2.", "P = 2"),
    S("Offset Q", "Three days after Tuesday.", "Friday"),
  ],
  98: [
    S("Recall line positions", "W2 is 2nd; immediately right is one place further.", "3rd from left = W2+1"),
    S("Answer", "That wagon is:", "W4"),
  ],
  99: [
    S("Recall north–south order", "Chain the relations: D north of A north of B north of C north of E.", "D–A–B–C–E"),
    S("Middle of five", "The third station is:", "B"),
  ],
  100: [
    S("Recall vertical order", "Immediately below position 5 is position 4.", "Below = position − 1"),
    S("Answer", "Position 4 holds:", "B"),
  ],
}
