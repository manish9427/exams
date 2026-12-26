// Formula-first, reference-style solutions for Day 4: titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY4_SOLUTIONS = {
  1: [
    S("Recall kinetic energy", "KE depends on mass and the square of speed; the acceleration time is not needed once the final speed is given.", "KE = ½mv²"),
    S("Substitute", "Use m = 1,000 kg and v = 10 m/s.", "KE = ½×1,000×10²"),
    S("Convert to kilojoules", "Divide joules by 1,000.", "50,000 J = 50 kJ"),
  ],
  2: [
    S("Recall the unit", "Magnetic flux is measured in webers in the SI system.", "Flux unit = weber (Wb)"),
    S("Compare the options", "Tesla is flux density, henry is inductance and gauss is the CGS unit of flux density.", "Only weber fits"),
    S("Answer", "The SI unit of magnetic flux is:", "Weber"),
  ],
  3: [
    S("Recall heat capacity", "Heat to raise temperature is mass times specific heat times temperature rise.", "Q = mcΔT"),
    S("Find the rise", "ΔT = 75 − 25 = 50 °C.", "ΔT = 50 °C"),
    S("Substitute", "Use m = 2 kg and c = 4,200 J/kg·°C.", "Q = 2×4,200×50 = 420,000 J"),
    S("Convert", "Divide by 1,000 for kilojoules.", "420 kJ"),
  ],
  4: [
    S("Recall density", "Density is mass divided by volume; relative density compares it with water.", "ρ = m/V"),
    S("Find the volume and density", "Edge 10 cm = 0.1 m, so V = 0.001 m³ and ρ = 7.8/0.001.", "ρ = 7,800 kg/m³"),
    S("Divide by water density", "Water density is 1,000 kg/m³.", "7,800/1,000 = 7.8"),
  ],
  5: [
    S("Recall limiting friction", "Just to start moving, the applied force must reach limiting static friction μs times weight.", "Fmin = μs·mg"),
    S("Substitute", "Use μs = 0.4, m = 10 kg and g = 10 m/s².", "F = 0.4×10×10"),
    S("Answer", "The minimum force is:", "40 N"),
  ],
  6: [
    S("Recall relative speed", "Same direction: relative speed is the difference, and crossing distance is the sum of lengths.", "vrel = v₁−v₂;  (L₁+L₂) = vrel×t"),
    S("Find the relative speed", "72 − 36 = 36 km/h = 10 m/s.", "vrel = 10 m/s"),
    S("Find the time", "Total length is 150 + 250 = 400 m.", "t = 400/10 = 40 s"),
  ],
  7: [
    S("Recall series resistance", "Series resistances add; the same current flows through each.", "R = R₁+R₂+R₃;  I = V/R"),
    S("Add and divide", "R = 3 + 6 + 9 = 18 Ω.", "I = 36/18 = 2 A"),
    S("Answer", "Current through the 6 Ω resistor is:", "2 A"),
  ],
  8: [
    S("Recall lever balance", "For 100% efficiency, effort moment equals load moment.", "Effort×effort arm = Load×load arm"),
    S("Substitute", "Effort arm 2 m, load arm 0.5 m, load 800 N.", "Effort = 800×0.5/2"),
    S("Answer", "The effort required is:", "200 N"),
  ],
  9: [
    S("Recall the LCM rule", "A number divisible by all three is a multiple of their LCM.", "N = LCM×k"),
    S("Find the LCM", "LCM(12, 15, 18) = 180.", "LCM = 180"),
    S("Take the largest 3-digit multiple", "180 × 5 = 900; 180 × 6 exceeds three digits.", "900"),
  ],
  10: [
    S("Recall the ratio–HCF setup", "Numbers in ratio 4 : 5 with HCF 12 are 4×12 and 5×12.", "Numbers = 48, 60"),
    S("Find their LCM", "LCM(48, 60) = 240 (equivalently HCF × 4 × 5).", "240"),
  ],
  11: [
    S("Recall ratio parts", "Share each part equally: total divided by sum of ratio parts.", "1 part = total/(2+3+4)"),
    S("Find one part", "3,600/9 = 400.", "1 part = ₹400"),
    S("Subtract C and A", "C has 4 parts, A has 2 parts.", "(4−2)×400 = ₹800"),
  ],
  12: [
    S("Recall totals from averages", "Total = average × count, before and after exclusion.", "Total = average × count"),
    S("Find both totals", "12 × 25 = 300; 11 × 24 = 264.", "300 and 264"),
    S("Subtract", "The difference is the excluded number.", "300 − 264 = 36"),
  ],
  13: [
    S("Recall successive change", "Multiply the factors instead of adding percentages.", "Net factor = (1+a)(1−b)"),
    S("Substitute", "Increase 25%, then decrease 20%.", "1.25×0.80 = 1.00"),
    S("Answer", "Net percentage change is:", "0%"),
  ],
  14: [
    S("Recall discount on marked price", "Selling price is the marked price after removing the discount percent.", "SP = MP×(1−d)"),
    S("Substitute", "SP = ₹1,380 is 92% of MP.", "MP = 1,380/0.92"),
    S("Answer", "The marked price is:", "₹1,500"),
  ],
  15: [
    S("Recall average speed", "Average speed is total distance over total time, not the mean of speeds.", "vavg = total distance/total time"),
    S("Find the times", "120/40 = 3 h and 120/60 = 2 h.", "Times 3 h and 2 h"),
    S("Divide", "240 km in 5 hours.", "240/5 = 48 km/h"),
  ],
  16: [
    S("Recall work rates", "Daily work is the reciprocal of days; add rates for together work.", "Rate = 1/days"),
    S("Find work in 4 days", "Combined rate 1/15 + 1/10 = 1/6 per day.", "4×(1/6) = 2/3 done"),
    S("Find remaining time for B", "Remaining 1/3 at B's rate 1/10 per day.", "(1/3)/(1/10) = 3⅓ days"),
  ],
  17: [
    S("Recall the sum-of-cubes identity", "Cube the sum and remove the cross term 3ab(a + b).", "a³+b³ = (a+b)³−3ab(a+b)"),
    S("Substitute", "a + b = 10 and ab = 21.", "1,000 − 3×21×10"),
    S("Answer", "The value is:", "370"),
  ],
  18: [
    S("Recall elimination", "Express y from the second equation and substitute in the first.", "y = 2x−6"),
    S("Substitute", "3x + 2(2x − 6) = 16 gives 7x = 28.", "x = 4"),
    S("Find y", "Back-substitute in y = 2x − 6.", "y = 2"),
  ],
  19: [
    S("Recall the nth-term formula", "AP term: first term plus (n − 1) common differences.", "Tn = a+(n−1)d"),
    S("Identify and substitute", "a = 4, d = 5, n = 15.", "T₁₅ = 4+14×5"),
    S("Answer", "The 15th term is:", "74"),
  ],
  20: [
    S("Recall polygon angles", "Sum of interior angles of an n-gon is (n − 2) × 180°.", "Sum = (n−2)×180°"),
    S("Substitute n = 8", "An octagon has 8 sides.", "(8−2)×180° = 1,080°"),
  ],
  21: [
    S("Recall the tangent ratio", "tan θ = opposite/adjacent = 3/4, so the hypotenuse is 5.", "Hyp = √(3²+4²) = 5"),
    S("Find sin and cos", "sin = 3/5 and cos = 4/5 for the acute angle.", "sin θ + cos θ = 7/5"),
  ],
  22: [
    S("Recall cylinder volume", "Volume is π times radius squared times height.", "V = πr²h"),
    S("Substitute", "Use r = 7 cm, h = 10 cm and π = 22/7.", "V = (22/7)×49×10"),
    S("Answer", "The volume is:", "1,540 cm³"),
  ],
  23: [
    S("Recall rhombus diagonals", "Diagonals bisect each other at right angles, forming a right triangle with the side.", "Side = √((d₁/2)²+(d₂/2)²)"),
    S("Find the side", "Half-diagonals are 8 cm and 6 cm.", "Side = √(64+36) = 10 cm"),
    S("Perimeter", "Four equal sides.", "4×10 = 40 cm"),
  ],
  24: [
    S("Recall probability", "Face cards are Jack, Queen and King in any suit: 3 × 4 = 12 cards.", "P = favourable/total"),
    S("Divide", "12 face cards out of 52.", "12/52 = 3/13"),
  ],
  25: [
    S("Recall range", "Range is maximum minus minimum.", "Range = max − min"),
    S("Identify extremes", "Maximum 51, minimum 9.", "51 − 9 = 42"),
  ],
  26: [
    S("Recall the mean total", "Sum = mean × count.", "Sum = mean × n"),
    S("Find the total", "15 × 5 = 75.", "Total = 75"),
    S("Subtract known values", "10 + 12 + 18 + 20 = 60.", "x = 75 − 60 = 15"),
  ],
  27: [
    S("Recall variance", "Variance is the square of the standard deviation.", "Variance = σ²"),
    S("Substitute", "σ = 5.", "25"),
  ],
  28: [
    S("Recall simple interest", "SI = principal × rate × time / 100.", "SI = PRT/100"),
    S("Substitute", "P = ₹8,000, R = 7.5%, T = 4.", "SI = 8,000×7.5×4/100"),
    S("Answer", "The simple interest is:", "₹2,400"),
  ],
  29: [
    S("Recall train crossing", "Crossing a platform covers train length plus platform length.", "Speed = (Ltrain+Lplatform)/t"),
    S("Substitute", "(200 + 300)/25 = 20 m/s.", "20 m/s"),
    S("Convert", "Multiply by 18/5 for km/h.", "72 km/h"),
  ],
  30: [
    S("Recall hemisphere surface area", "A solid hemisphere has curved area 2πr² plus base πr², total 3πr².", "TSA = 3πr²"),
    S("Substitute", "Use r = 7 cm and π = 22/7.", "TSA = 3×(22/7)×49"),
    S("Answer", "The surface area is:", "462 cm²"),
  ],
  31: [
    S("Recall the total rule", "Add daily passengers across all five stations.", "Total = Σpassengers"),
    S("Add", "120 + 150 + 90 + 180 + 160 (thousands).", "700"),
  ],
  32: [
    S("Recall ratio simplification", "Form the revenue ratio and divide by the common factor.", "Ratio = BET : DEL"),
    S("Simplify", "105 : 126, divided by 21.", "5 : 6"),
  ],
  33: [
    S("Recall pie-chart angles", "Central angle is the share of the total times 360°.", "Angle = (value/total)×360°"),
    S("Substitute", "Gamma 63 out of total revenue 490.", "63/490×360° ≈ 46.3°"),
  ],
  34: [
    S("Recall the conditional percentage", "Restrict the denominator to heavy runs (x > 30).", "% = Q-I/(Q-I+Q-IV)×100"),
    S("Count heavy runs", "Quadrants I and IV.", "140 + 60 = 200"),
    S("Calculate", "140 of the 200 heavy runs used y > 4.", "140/200×100 = 70%"),
  ],
  35: [
    S("Recall the empirical rule", "About 34% lies in each half between mean and ±1σ, and 47.5% between mean and ±2σ.", "P(μ−σ,μ) ≈ 34%; P(μ,μ+2σ) ≈ 47.5%"),
    S("Convert the bounds", "35 = 40 − 5 = μ − σ; 50 = 40 + 10 = μ + 2σ.", "z from −1 to +2"),
    S("Add the areas", "34% + 47.5%.", "81.5%"),
  ],
  36: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes a unique value.", "Unique value ⇒ sufficient"),
    S("Test statement I", "2x + 3 = 11 gives x = 4.", "I alone is sufficient"),
    S("Test statement II", "x² = 16 gives x = ±4, not unique.", "II alone is not sufficient"),
  ],
  37: [
    S("Recall ordering", "Chain the two comparisons to order all three.", "A > B > C"),
    S("Test each statement", "I leaves C unplaced; II leaves A unplaced.", "Neither alone suffices"),
    S("Combine", "A exceeds B, which exceeds C, so A is oldest.", "Both together are sufficient"),
  ],
  38: [
    S("Recall rectangle relations", "Perimeter gives length + breadth; area needs both sides.", "l+b = perimeter/2;  Area = l×b"),
    S("Test each statement", "Perimeter alone or length alone leaves the other side free.", "Neither alone suffices"),
    S("Combine", "Breadth = 14 − 8 = 6 cm.", "Area = 8×6 = 48 cm²"),
  ],
  39: [
    S("Recall divisibility by 12", "A number divisible by both 3 and 4 is divisible by 12.", "3|n and 4|n ⇒ 12|n"),
    S("Test each statement", "Divisible by 4 alone allows 8; by 3 alone allows 6.", "Neither alone suffices"),
    S("Combine", "Both together guarantee divisibility by 12.", "Both together are sufficient"),
  ],
  40: [
    S("Recall position fixing", "Fix both ends, then check the middle position.", "5 seats: middle = position 3"),
    S("Combine the statements", "I gives P1–Q2, II gives S4–R5, leaving position 3 unnamed.", "P–Q–?–S–R"),
    S("Answer", "The middle person's identity is not given, so:", "Neither statement is sufficient"),
  ],
  41: [
    S("Recall circular seating", "Facing the centre, right is anticlockwise and left is clockwise; opposite is three seats away.", "Opposite = +3 seats (6 seats)"),
    S("Place P, S and Q", "P opposite S; Q immediate right of P.", "P–…–S with Q next to P on the right"),
    S("Place T, U and R", "T between S and U (immediate neighbours), leaving R opposite P's other side.", "Order P–U–T–S–R–Q"),
    S("Read opposite Q", "Three seats from Q around the circle:", "T"),
  ],
  42: [
    S("Recall row positions", "Five facing North: centre is position 3, immediate left is position 2.", "Centre = 3rd"),
    S("Place C and A", "C = 3 and A immediately left of C.", "A = 2nd from left"),
  ],
  43: [
    S("Recall floor numbering", "Immediately above floor 3 is floor 4.", "Above = floor + 1"),
    S("Place B", "B is immediately above D on floor 3.", "B = floor 4"),
  ],
  44: [
    S("Recall stack positions", "Immediately below position 7 is position 6.", "Below = position − 1"),
    S("Place Q", "Q is immediately below P at position 7.", "Q = position 6"),
  ],
  45: [
    S("Recall month order", "Months run Jan–Jun in sequence.", "Feb = 2"),
    S("Offset N", "N joins immediately after M in Feb.", "Mar"),
  ],
  46: [
    S("Recall day offsets", "Number Mon–Sun 1–7 and add the offset.", "Tue = 2"),
    S("Offset B", "Three days after Tuesday.", "2 + 3 = Friday"),
  ],
  47: [
    S("Recall square-table seats", "Eight seats alternate corner and mid-side around the table.", "Corner, mid-side, corner, …"),
    S("Count from K", "Second to the right is two seats away, landing on the same seat type.", "Corner"),
  ],
  48: [
    S("Recall arrival order", "Place first and last, then the immediate pair.", "Positions 1–5"),
    S("Place T2, T3 and T4", "T1 first, T5 last; T3 immediately after T2 leaves T2–T3–T4 in positions 2–4.", "T1–T2–T3–T4–T5"),
    S("Read 3rd", "The third arrival is:", "T3"),
  ],
  49: [
    S("Recall rank conversion", "Rank from right = total − rank from left + 1.", "Right = N − Left + 1"),
    S("Substitute", "N = 15, left rank 6.", "15 − 6 + 1 = 10th"),
  ],
  50: [
    S("Recall north–south order", "C3 is the middle of five; each end and the northern neighbour fix the rest.", "N to S: C1–C2–C3–C4–C5"),
    S("Read North of C3", "Immediately North of the middle cabin:", "C2"),
  ],
  51: [
    S("Recall left-to-right order", "Place both ends, then the immediate neighbours.", "6 coaches, positions 1–6"),
    S("Place B, E, C and D", "B = 2 and E = 5; C between B and D fills positions 3–4 as C then D.", "A–B–C–D–E–F"),
    S("Read 4th", "4th from the left is:", "D"),
  ],
  52: [
    S("Recall the vertical stack", "Science top, Art bottom, Maths just below Science.", "Top-down order"),
    S("Fill the remaining book", "History takes the only remaining place.", "Science–Maths–History–Art"),
    S("Read 3rd from top", "Third from the top is:", "History"),
  ],
  53: [
    S("Recall day numbering", "Mon–Fri are positions 1–5 with S1, S3, S5 fixed.", "Mon=1 … Fri=5"),
    S("Place Tuesday", "Tuesday precedes Wednesday's S3 and follows Monday's S1.", "S2"),
  ],
  54: [
    S("Recall circular neighbours", "In a 4-person circle, neighbours are the two side seats; the opposite seat faces you.", "P's neighbours: Q and S"),
    S("Use the right neighbour", "Q is immediate right, so the other neighbour is the immediate left.", "S"),
  ],
  55: [
    S("Recall free floors", "Floors above 3 are 4 and 5; floor 5 is taken by X.", "Free above Z: floor 4"),
    S("Answer", "W lives on:", "4"),
  ],
  56: [
    S("Recall remaining positions", "F1, F2, F3 and F6 fix positions 1, 2, 3, 6.", "Remaining: 4 and 5"),
    S("Order F4 before F5", "The earlier of the pair takes position 4.", "F4 is 4th"),
  ],
  57: [
    S("Recall ranking positions", "P = 1st, R = 2nd, S = 6th, Q = 7th heaviest.", "Remaining ranks 3–5"),
    S("Order the middle three", "T > U > V fills ranks 3, 4, 5 in that order.", "3rd heaviest = T"),
  ],
  58: [
    S("Recall west–east order", "A = 1st, B = 2nd, D = 4th, E = 5th.", "A–B–?–D–E"),
    S("Middle of five", "The remaining station C is 3rd.", "C"),
  ],
  59: [
    S("Recall month numbering", "Jan = 1, Feb = 2, Mar = 3, Apr = 4.", "4th month = Apr"),
    S("Match the person", "April holds:", "D"),
  ],
  60: [
    S("Recall day order", "X = Mon, Z = Wed, Y = Fri; W is after Wed.", "After Wed: Thu, Fri"),
    S("Exclude Friday", "Friday is taken by Y, leaving Thursday.", "Thursday"),
  ],
  61: [
    S("Recall the logic rules", "Test each triple against the biconditional G1 ⇔ ¬G2 and the implication G3 ⇒ ¬G1 (G3 = 1 only if G1 = 0).", "G1 ⇔ ¬G2;  G3 ⇒ ¬G1"),
    S("Test the options", "B breaks the implication; C and D break the biconditional.", "Only (0, 1, 1) works"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "Signals are lamps, but the LED lamps need not be signals.", "I does not follow"),
    S("Test conclusion II", "\"Some lamps are LEDs\" converts to \"Some LEDs are lamps\".", "Only II follows"),
  ],
  63: [
    S("Recall universal chains", "Roads are highways and no road is a track, so road-highways are highways that are not tracks.", "Roads ⊂ highways, disjoint from tracks"),
    S("Test the conclusions", "I is forced; tracks could be non-road highways, so II is not.", "Only I follows"),
  ],
  64: [
    S("Recall chained universals", "Coaches ⊂ trains ⊂ assets, so every coach is an asset.", "Coaches ⊂ assets"),
    S("Test conclusion II", "\"All coaches are assets\" converts to \"Some assets are coaches\".", "Both follow"),
  ],
  65: [
    S("Recall clock angles", "Hour hand moves 0.5°/min and minute hand 6°/min.", "Hour = 30H+0.5M;  Minute = 6M"),
    S("Find both hands at 5:20", "Hour = 150 + 10 = 160°; minute = 120°.", "|160 − 120| = 40°"),
  ],
  66: [
    S("Recall odd days", "A non-leap year adds 1 odd day; neither intervening year (2026, 2027 spans) contains a leap day.", "Odd days = 1 + 1 = 2"),
    S("Advance from Friday", "Friday + 2 days.", "Sunday"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Outstation passengers facing a language they may not read is the premise for bilingual signs.", "I is implicit"),
    S("Test assumption II", "The statement aims to help passengers navigate by reading signs in two languages.", "II is implicit; both are implicit"),
  ],
  68: [
    S("Recall the operators", "% father, − brother, # daughter: decode the chain left to right.", "P % Q − R # T"),
    S("Build the chain", "P is Q's father; Q is R's brother; R is T's daughter.", "Q and R are P's and T's children"),
    S("Relate T to P", "T is the other parent of P's children, i.e. P's spouse.", "Wife"),
  ],
  69: [
    S("Recall the family method", "Follow the mother link to D before relating A.", "B is mother of C and D"),
    S("Relate A to D", "A is the brother of D's mother B.", "Maternal uncle"),
  ],
  70: [
    S("Recall stacking positions", "D = 1 and C = 4 leave positions 2–3 for A and B.", "Positions 2–3 remain"),
    S("Order A above B", "The upper of the pair takes position 3.", "A is at position 3"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Libraries lend books, serve as study halls and workshops, and remain equalizers in the digital age.", "Vital alongside technology"),
    S("Match", "Community libraries remain vital equalizers alongside digital technology.", "Option B"),
  ],
  72: [
    S("Recall the detail rule", "Find the sentence giving why libraries stay important.", "Locate the reason"),
    S("Read it", "Free internet access, curated references and trained librarians.", "Option B"),
  ],
  73: [
    S("Recall the application rule", "Apply the passage's study-hall role to students lacking quiet space.", "Extend library study access"),
    S("Match", "Extending evening hours and study seating at the library.", "Option A"),
  ],
  74: [
    S("Recall the structure question", "Name the function of each part in sequence.", "Role → digital-age value"),
    S("Match", "Broader social role, then continuing value in a digital age.", "Option A"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Supportive praise of libraries' equalizing role, with no hostility or satire.", "Supportive and reflective"),
  ],
  76: [
    S("Recall the central-idea rule", "The idea covers both protection and the restoration recommendation.", "Idea = protection + restoration"),
    S("Trace it", "Mangroves buffer coasts and shelter fisheries; restoring them complements sea walls.", "Option A"),
  ],
  77: [
    S("Recall the detail rule", "Find how roots prevent erosion.", "Locate the mechanism"),
    S("Read it", "Roots slow storm surges and trap sediment.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Match the passage's remedy to erosion plus declining catches.", "Restore mangrove belts"),
    S("Match", "Restoring native mangroves alongside engineered defences.", "Option A"),
  ],
  79: [
    S("Recall the function question", "Ask what the third sentence adds.", "Consequence of clearing"),
    S("Read it", "When mangroves are cleared, communities lose buffering and livelihoods.", "Option A"),
  ],
  80: [
    S("Recall the tone question", "Judge attitude from balanced natural-plus-engineered language.", "Tone = attitude"),
    S("Match", "Informative and advocating balance.", "Option A"),
  ],
  81: [
    S("Recall the analogy rule", "Find the fixed shifts in the two given pairs.", "Letters +4; number +4"),
    S("Verify", "A→E, C→G, 5→9 and I→M, K→O, 13→17 all match.", "Consistent"),
    S("Apply to QS 21", "Q+4=U, S+4=W, 21+4=25.", "UW 25"),
  ],
  82: [
    S("Recall the permutation pattern", "Step 1 swaps the first two letters; step 2 uses positions 4–3–1–2 in both examples.", "Step1 [1,0,2,3]; step2 [2,3,0,1]"),
    S("Apply step 1 to PART", "Swap the first two letters.", "PART → APRT"),
    S("Apply step 2", "Use positions 4–3–1–2.", "APRT → TRAP"),
    S("Answer", "The matching triad is:", "PART – APRT – TRAP"),
  ],
  83: [
    S("Recall the number rule", "Compare the two pairs for one operation.", "8→72; 12→156"),
    S("Find the rule", "8 × 9 = 72 and 12 × 13 = 156, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 15", "15 × 16.", "240"),
  ],
  84: [
    S("Recall the set pattern", "Second is the square of the first; third adds the first again.", "x, x², x²+x"),
    S("Verify", "5→25→30 and 7→49→56 both fit.", "Pattern holds"),
    S("Test the options", "9² = 81 and 81 + 9 = 90; the others fail.", "(9, 81, 90)"),
  ],
  85: [
    S("Recall the recurrence", "Test doubling-plus-two between consecutive terms.", "Next = 2×current+2"),
    S("Verify", "2→6→14→30→62 each follow ×2+2.", "Confirmed"),
    S("Apply", "62 × 2 + 2 = 126.", "126"),
  ],
  86: [
    S("Recall the cluster rule", "Track the letter pair and the number separately.", "Letters +2; number +4"),
    S("Apply", "GH→IJ and 15+4 = 19.", "IJ 19"),
  ],
  87: [
    S("Recall the cluster rule", "First letter −1, second +1, number ×3 in each step.", "Letters −1/+1; number ×3"),
    S("Apply", "WD→VE and 54×3 = 162.", "VE 162"),
  ],
  88: [
    S("Recall differences", "Subtract consecutive terms: −21, −19, −17, −15.", "Differences increase by 2"),
    S("Next difference", "−13.", "48 − 13 = 35"),
  ],
  89: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find train", "Train is in sentences 1–2; bo ra te ∩ te mi ku = te.", "te"),
  ],
  90: [
    S("Recall positional coding", "MINT = 4157 places M first, coded 4; TINT confirms I, N, T = 1, 5, 7.", "MINT = 4157"),
    S("Read M", "M is the first letter.", "M = 4"),
  ],
  91: [
    S("Recall the letter-sum code", "Sum alphabetical positions: BAT = 2+1+20 = 23 checks.", "Code = Σ positions"),
    S("Apply to FAN", "F=6, A=1, N=14.", "6+1+14 = 21"),
  ],
  92: [
    S("Recall positional coding", "RING and GRIN are anagrams with anagrammed codes, so positions are preserved.", "RING = 6283; GRIN = 3628"),
    S("Read G", "G is last in RING (code 3) and first in GRIN (code 3).", "G = 3"),
  ],
  93: [
    S("Recall shift analogy", "Compare positions: D→I, F→K, H→M gives +5 each.", "Shifts +5, +5, +5"),
    S("Apply to LNP", "L+5=Q, N+5=S, P+5=U.", "QSU"),
  ],
  94: [
    S("Recall shift analogy", "Compare positions: C→F, E→H, G→J gives +3 each.", "Shifts +3, +3, +3"),
    S("Apply to KMO", "K+3=N, M+3=P, O+3=R.", "NPR"),
  ],
  95: [
    S("Recall ranking chains", "P above R above Q and S; T is least.", "P > R > Q, S > T"),
    S("Read the top", "Nothing exceeds P.", "P"),
  ],
  96: [
    S("Recall ranking chains", "F = 1, C = 2, B = 5; A faster than D faster than E takes ranks 3, 4, 6.", "F–C–A–D–B–E"),
    S("Read the slowest", "Rank 6 is:", "E"),
  ],
  97: [
    S("Recall day numbering", "Mon=1 … Sun=7; X = Wed = 3.", "X = 3"),
    S("Offset Y", "Two days after Wednesday.", "Friday"),
  ],
  98: [
    S("Recall line positions", "W3 is 3rd; immediately left is one place earlier.", "2nd from left = W3 − 1"),
    S("Answer", "That wagon is:", "W5"),
  ],
  99: [
    S("Recall west–east order", "Chain the relations: D west of A west of B west of C west of E.", "D–A–B–C–E"),
    S("Middle of five", "The third station is:", "B"),
  ],
  100: [
    S("Recall vertical order", "Immediately below position 4 is position 3.", "Below = position − 1"),
    S("Answer", "Position 3 holds:", "L"),
  ],
}
