// Formula-first, reference-style solutions for Day 1 (SM-2026-MOCK-DAY-1): titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY1_SOLUTIONS = {
  1: [
    S("Recall the modular rule", "Since 7 ≡ 1 (mod 6), every power of 7 is also ≡ 1 (mod 6).", "7^45 ≡ 1^45 (mod 6)"),
    S("Answer", "The remainder is:", "1"),
  ],
  2: [
    S("Recall the HCF–LCM product rule", "For two numbers, product equals HCF times LCM.", "a×b = HCF×LCM"),
    S("Find the other number", "Other = 12 × 240/48.", "60;  sum = 48+60 = 108"),
  ],
  3: [
    S("Recall the ratio method", "Write the numbers as 5k and 7k and apply the new ratio.", "(5k−9)/(7k−9) = 7/11"),
    S("Solve for k", "55k − 99 = 49k − 63 gives 6k = 36.", "k = 6"),
    S("Answer", "Larger number = 7k:", "42"),
  ],
  4: [
    S("Recall overlapping totals", "The 5th observation is counted in both groups, so add the group totals and subtract the grand total.", "5th = 190+235−378"),
    S("Substitute", "(5×38) + (5×47) − (9×42).", "47"),
  ],
  5: [
    S("Recall successive change", "Multiply the factors for increase then decrease.", "1.25×0.80"),
    S("Answer", "Net factor 1.00 means:", "0% (no change)"),
  ],
  6: [
    S("Recall marked-price arithmetic", "SP = MP × (1 − discount) with MP = 1.4 × CP.", "SP = 700×0.85"),
    S("Find the profit percent", "Profit 95 on cost 500.", "95/500×100 = 19%"),
  ],
  7: [
    S("Recall train crossing", "Crossing covers train length plus platform length.", "Speed = (180+220)/20"),
    S("Convert to km/h", "20 m/s × 18/5.", "72 km/h"),
  ],
  8: [
    S("Recall boat speeds", "Downstream and upstream speeds are still-water speed plus/minus current.", "Still = (downstream+upstream)/2"),
    S("Find both speeds and average", "36/3 = 12 and 36/6 = 6 km/h.", "(12+6)/2 = 9 km/h"),
  ],
  9: [
    S("Recall net pipe rate", "Filling and emptying rates subtract when both pipes are open.", "Net = 1/12−1/18"),
    S("Invert the net rate", "Net rate 1/36 per hour.", "36 hours"),
  ],
  10: [
    S("Recall the cube identity", "Cube the sum and subtract three times the sum.", "x³+1/x³ = (x+1/x)³−3(x+1/x)"),
    S("Substitute", "5³ − 3×5.", "110"),
  ],
  11: [
    S("Recall the infinite-solutions condition", "All three coefficient ratios must be equal.", "2/(k+1) = 3/(2k−1) = 7/(4k+1)"),
    S("Solve", "2/(k+1) = 3/(2k−1) gives k = 5, which also satisfies the third ratio.", "k = 5"),
  ],
  12: [
    S("Recall the AP term formula", "Terms differ by a common difference d; a₄ = 15 and a₁₀ = 33.", "6d = 33−15"),
    S("Find a and d", "d = 3 and a = 15 − 3×3 = 6.", "a = 6; d = 3"),
    S("Recall the sum formula and apply", "Sum of the first n terms with n = 15.", "15/2×(6+48) = 405"),
  ],
  13: [
    S("Recall the Basic Proportionality Theorem", "A line parallel to BC divides AB and AC proportionally.", "AE/EC = AD/DB"),
    S("Substitute", "AE = 6 and AD/DB = 3/5.", "EC = 6×5/3 = 10 cm"),
  ],
  14: [
    S("Recall the 3-4-5 triangle", "sin θ = 3/5 with θ acute gives cos θ = 4/5.", "tan θ = 3/4;  sec θ = 5/4"),
    S("Add", "3/4 + 5/4.", "2.0"),
  ],
  15: [
    S("Recall area subtraction", "Path area = outer rectangle minus the inner rectangle (inset 3 m each side).", "48×36 − 42×30"),
    S("Answer", "1728 − 1260.", "468 sq m"),
  ],
  16: [
    S("Recall volume conservation", "Melting preserves total volume, so divide cylinder volume by sphere volume.", "V = π×6²×16 ÷ (4/3)π×3³"),
    S("Answer", "576π ÷ 36π.", "16 spheres"),
  ],
  17: [
    S("Recall classical probability", "Probability = favourable outcomes over total outcomes.", "P = favourable/36"),
    S("Count sum-9 outcomes", "(3,6), (4,5), (5,4), (6,3).", "4/36 = 1/9"),
  ],
  18: [
    S("Recall the empirical relation", "Mode = 3(Median) − 2(Mean) for a moderately skewed distribution.", "18 = 3M−24"),
    S("Solve", "3M = 42.", "M = 14"),
  ],
  19: [
    S("Recall fractional indices", "Fourth root of 81 is 3; cube root of 27 is 3; dividing by 3^−1 multiplies by 3.", "81^0.25 = 3;  27^(1/3) = 3"),
    S("Simplify", "3 × 3 × 3.", "27"),
  ],
  20: [
    S("Recall compound interest", "Amount = principal × (1 + r)² over two years.", "(1+r)² = 1+1680/8000"),
    S("Solve", "(1+r)² = 1.21, so 1 + r = 1.1.", "r = 10%"),
  ],
  21: [
    S("Recall derived-unit expansions", "Newton = kg·m·s⁻², Joule = kg·m²·s⁻², Watt = kg·m²·s⁻³, Pascal = kg·m⁻¹·s⁻².", "J = kg m² s⁻²"),
    S("Compare the options", "Only the Joule pair matches its base-unit expression.", "Joule — kg m² s⁻²"),
  ],
  22: [
    S("Recall mass vs weight", "Mass is intrinsic and unchanged; weight = mg and g falls to one-sixth on the Moon.", "Mass = 72 kg;  W = 72×9.8/6"),
    S("Answer", "Moon weight:", "117.6 N"),
  ],
  23: [
    S("Recall power output", "Useful power is work done against gravity divided by time.", "P = mgh/t"),
    S("Substitute", "500×10×12/10.", "6,000 W = 6.0 kW"),
  ],
  24: [
    S("Recall the KE–momentum relation", "KE expressed through momentum p and mass m.", "KE = p²/2m"),
    S("Double p", "The square makes the factor 2².", "Four times"),
  ],
  25: [
    S("Recall friction mechanisms", "Sliding involves micro-weld shearing and plowing; rolling largely avoids both.", "Rolling < Sliding"),
    S("Answer", "Rolling friction is smaller because it:", "avoids micro-weld shearing and surface plowing"),
  ],
  26: [
    S("Recall average velocity", "Average velocity uses displacement, not distance travelled.", "vavg = displacement/time"),
    S("Find the displacement", "One full lap returns the cyclist to the start.", "0 m/s"),
  ],
  27: [
    S("Recall relative speed", "For opposite directions the relative speed is the sum.", "vrel = 72+54"),
    S("Answer", "Relative speed:", "126 km/h"),
  ],
  28: [
    S("Recall the conversion formula", "F = 9C/5 + 32; set the two readings equal.", "C = 9C/5+32"),
    S("Solve", "(2/5)C = −32 gives C.", "−40"),
  ],
  29: [
    S("Recall parallel circuits", "Each branch sees the full voltage; branch currents add.", "Itotal = 12/6+12/12"),
    S("Add", "2 + 1.", "3 A"),
  ],
  30: [
    S("Recall lever classes", "Load between fulcrum and effort defines a Class II lever (fulcrum = wheel axle, effort = handles).", "Load in the middle"),
    S("Answer", "A wheelbarrow is a:", "Class II lever"),
  ],
  31: [
    S("Recall percentage comparison", "Compute on-time percentage division-wise.", "On-time% = on-time/scheduled×100"),
    S("Compare", "North 88%, South 92.5%, East 85%, West 92%.", "South"),
  ],
  32: [
    S("Recall combined totals", "Add freight for East+West and scheduled trains for North+South, then simplify.", "370 : 450"),
    S("Answer", "Divide by 10:", "37 : 45"),
  ],
  33: [
    S("Recall the overall percentage", "Overall rate uses grand totals, not an average of percentages.", "798/900×100"),
    S("Answer", "Rounded to one decimal:", "88.7%"),
  ],
  34: [
    S("Recall percentage reduction", "East delays fall by 25% of 18.", "18×0.75 : 8"),
    S("Simplify", "13.5 : 8.", "27 : 16"),
  ],
  35: [
    S("Recall pie-chart angles", "Central angle is the percentage share of 360°.", "Angle = 30%×360°"),
    S("Answer", "Track Renewal angle:", "108 degrees"),
  ],
  36: [
    S("Recall percentage of a total", "Apply each share to Rs. 120 crore.", "25%×120 − 10%×120"),
    S("Answer", "Difference (Rs. crore):", "18"),
  ],
  37: [
    S("Recall budget reallocation", "Total stays 120; Amenities gain the Rs. 6 crore cut from Yard Automation.", "(24+6)/120×100"),
    S("Answer", "New Amenities share:", "25%"),
  ],
  38: [
    S("Recall percentage of a part", "Compare (Signaling + Yard) with Track Renewal.", "(30+18)/36×100"),
    S("Answer", "Percentage:", "133.33%"),
  ],
  39: [
    S("Recall weighted subtotals", "Kiosks take 40% at A,B and 25% at C,D.", "0.4×1080+0.25×920"),
    S("Answer", "Total kiosk sales (thousand Rs.):", "662"),
  ],
  40: [
    S("Recall non-kiosk sales", "B counter = 60% of 600 = 360; C counter = 75% of 360 = 270.", "360 vs 270"),
    S("Recall percentage-more", "Excess over C, as a percentage of C.", "90/270×100 = 33.33%"),
  ],
  41: [
    S("Recall the average rule", "Average the four terminal totals.", "2000/4"),
    S("Answer", "Average daily sale (thousand Rs.):", "500"),
  ],
  42: [
    S("Recall fraction of a combined total", "Compare D with A + C combined.", "560/(480+360)"),
    S("Simplify", "560/840.", "2/3"),
  ],
  43: [
    S("Recall percentage growth", "Growth over 2023, as a percentage of the 2023 value.", "(150−132)/132×100"),
    S("Answer", "YoY growth:", "13.64%"),
  ],
  44: [
    S("Recall the average rule", "Sum the five Suburban values and divide by 5.", "1049/5"),
    S("Answer", "Average Suburban occupancy (thousand):", "209.8"),
  ],
  45: [
    S("Recall absolute difference", "Subtract Express from Suburban year by year.", "170−120; 198−132; 210−150; 231−165; 240−180"),
    S("Find the minimum", "50, 66, 60, 66, 60 thousand.", "2022"),
  ],
  46: [
    S("Recall percentage growth", "Growth from 2022 to 2026 over the 2022 base.", "(180−120)/120×100"),
    S("Answer", "Growth:", "50%"),
  ],
  47: [
    S("Recall inclusion–exclusion", "For three sets, union = sum of singles − sum of pairs + triple.", "|S∪T∪F| = Σ singles − Σ pairs + all"),
    S("Find the union and subtract", "175 certified in at least one module out of 200.", "200−175 = 25"),
  ],
  48: [
    S("Recall only-one regions", "Only Signals = Signals − (S∩T only) − (S∩F only) − all three.", "90 − 20 − 10 − 10"),
    S("Answer", "Only-Signals staff:", "50"),
  ],
  49: [
    S("Recall exactly-two regions", "Exactly two = pairwise intersections minus the all-three overlap, summed over the three pairs.", "(30−10)+(25−10)+(20−10)"),
    S("Answer", "Exactly-two staff:", "45"),
  ],
  50: [
    S("Recall only-one regions", "Only-one total is only-Signals + only-Tracks + only-Safety.", "50+35+35"),
    S("Express as a percentage", "120 out of 200.", "60%"),
  ],
  51: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes the tallest person.", "Unique maximum ⇒ sufficient"),
    S("Test statement I", "T > Q > R, S but P is unranked, so I alone fails; II alone (P > T) leaves Q unranked.", "Neither alone suffices"),
    S("Combine", "P > T > Q > R, S makes P tallest.", "Both together are necessary"),
  ],
  52: [
    S("Recall position arithmetic", "Five students between Anil and Bina puts them 6 places apart.", "Distance = 6"),
    S("Test both together", "Bina 6 right of Anil (14th left) totals 38; Bina 6 left totals 26.", "Two possible totals"),
    S("Answer", "Even together the row size is not fixed:", "Data inadequate"),
  ],
  53: [
    S("Recall the sufficiency test", "One equation linking X and Y cannot fix X; the three-age sum still leaves Z free.", "Two unknowns remain"),
    S("Test together", "Y is free and Z absorbs any remainder.", "Data inadequate even together"),
  ],
  54: [
    S("Recall circular seating", "In a six-seat circle, three steps either way lands opposite.", "Third to left = opposite"),
    S("Test statement I", "N sits third to the left of M, so N is opposite M.", "I alone suffices"),
  ],
  55: [
    S("Recall ranking chains", "I gives A, D < C; II gives A < B < C.", "A < B < C;  D < C"),
    S("Test together", "D versus A/B is still unknown, so the lightest could be A or D.", "Data inadequate even together"),
  ],
  56: [
    S("Recall floor positions", "D = 1; C even above 2 with E on 5 forces C = 6 in the fixed order.", "Floors D–B–A–F–E–C"),
    S("Answer", "Topmost floor (6) holds:", "C"),
  ],
  57: [
    S("Recall adjacent pairs", "B is not on floor 3 and A sits immediately above B; the fixed order puts them on 2 and 3.", "B = 2;  A = 3"),
    S("Answer", "A lives on:", "Floor 3"),
  ],
  58: [
    S("Recall floor positions", "D is on floor 1 and C on floor 6 in the fixed order.", "Floors 2–5 between"),
    S("Answer", "Officers between D and C:", "Four"),
  ],
  59: [
    S("Recall floor positions", "E is on floor 5 and F on floor 4 in the fixed order.", "Floor 4 = F"),
    S("Answer", "Immediately below E lives:", "F"),
  ],
  60: [
    S("Recall adjacent floors", "Check each listed pair against the fixed order D–B–A–F–E–C.", "F = 4;  E = 5"),
    S("Answer", "Adjacent pair:", "F and E"),
  ],
  61: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "The bells that are lights need not be signals.", "I does not follow"),
    S("Test conclusion II", "\"Some lights are bells\" converts to \"Some bells are lights\".", "Only II follows"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if forced by the statements.", "Check all overlaps"),
    S("Test conclusion I", "A ticket is not a pass but could still be a (non-pass) voucher.", "I does not follow"),
    S("Test conclusion II", "\"All passes are vouchers\" converts to \"Some vouchers are passes\".", "Only II follows"),
  ],
  63: [
    S("Recall the family method", "The only son of Ravi's paternal grandfather is Ravi's father.", "Father's daughter"),
    S("Answer", "Father's daughter is Ravi's:", "Sister"),
  ],
  64: [
    S("Recall sibling method", "N (M's child) is P's sister, so P is also M's child; O is P's mother.", "O = M's wife"),
    S("Answer", "O is related to M as his:", "Wife"),
  ],
  65: [
    S("Recall platform placements", "Gamma–Delta occupy consecutive platforms with Delta ≠ 4: try (1,2) then (2,3).", "Pairs (1,2) or (2,3)"),
    S("Test each pair", "(2,3) forces Beta onto platform 1 (odd), contradicting the even clue; (1,2) works with Alpha 3, Beta 4.", "Platform 1 = Gamma"),
  ],
  66: [
    S("Recall arrangement testing", "Try assignments satisfying X ≠ night and Y later than Z.", "Two valid rosters"),
    S("Build both rosters", "Z morning, X afternoon, Y night works; so does X morning, Z afternoon, Y night.", "Afternoon = X or Z"),
    S("Answer", "The afternoon clerk:", "Cannot be determined"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the directive's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Installing barriers presupposes they reduce track falls.", "I is implicit"),
    S("Test assumption II", "Installing at all high-density junctions presupposes sufficient funding.", "II is implicit; both are implicit"),
  ],
  68: [
    S("Recall the assumption test", "An assumption is implicit if publishing reasons needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Publishing presupposes passengers prefer transparency over silence.", "I is implicit"),
    S("Test assumption II", "The \"only way\" claim is an unjustified extreme, not a necessary premise.", "II is not implicit"),
  ],
  69: [
    S("Recall clock angles", "Hour hand moves 0.5°/min and minute hand 6°/min.", "Hour = 30H+0.5M;  Minute = 6M"),
    S("Find both hands at 3:30", "Hour = 90 + 15 = 105°; minute = 180°.", "|180 − 105| = 75 degrees"),
  ],
  70: [
    S("Recall odd days", "15 Aug 2025 to 15 Aug 2026 contains February 2026 (not a leap year), i.e. 1 odd day.", "Odd days = 1"),
    S("Step back from Saturday", "Saturday − 1 day.", "Friday"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Railway time reshaped scheduling and social coordination down to punctuality as a moral metric.", "Option B"),
  ],
  72: [
    S("Recall the supporting-idea rule", "Find why pre-railway towns posed operational difficulties.", "Locate the cause"),
    S("Read it", "Communities kept differing local times based on solar noon.", "Option B"),
  ],
  73: [
    S("Recall the application rule", "Pick the modern initiative that mirrors standardization reshaping behaviour.", "Parallel = change habits"),
    S("Match", "Interoperable digital transit cards altering commuting habits.", "Option B"),
  ],
  74: [
    S("Recall the tone-shift rule", "Tone shift is tracked through the final sentences' word choice.", "Tone = attitude"),
    S("Check the ending", "From technical history to a reflective, nuanced assessment of cultural costs.", "Option B"),
  ],
  75: [
    S("Recall vocabulary in context", "\"Pragmatic measure\" describes railway time adopted for practical scheduling reasons.", "Plug in each option"),
    S("Match", "Practical.", "Option B"),
  ],
  76: [
    S("Recall the main-idea rule", "The passage primarily advocates protecting wetlands for flood and drought resilience.", "Main idea = central claim"),
    S("Answer", "Option B protects wetlands as buffers against both drought and deluge.", "Option B"),
  ],
  77: [
    S("Recall the supporting-idea rule", "Find how wetlands help in dry months.", "Locate the dry-season detail"),
    S("Read it", "Evaporation and seepage moderate microclimates.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Apply the passage's prevention-before-disaster logic to the ring-road debate.", "Value avoided damage first"),
    S("Match", "Assess avoided flood-damage costs of keeping the marsh.", "Option A"),
  ],
  79: [
    S("Recall the structure rule", "The argument contrasts ecological function with short-sighted planning.", "Structure = contrast"),
    S("Answer", "Option A names that contrast.", "Option A"),
  ],
  80: [
    S("Recall vocabulary in context", "\"Buffers against drought and deluge\" soften extremes.", "Plug in each option"),
    S("Match", "Shock absorbers.", "Option B"),
  ],
  81: [
    S("Recall support analogies", "Match each item to its supporting/working counterpart.", "Item : counterpart"),
    S("Apply", "Track–Sleeper, so Signal–Semaphore.", "Semaphore"),
  ],
  82: [
    S("Recall the number rule", "Compare the pair for one operation.", "12→156"),
    S("Find and apply the rule", "12 × 13 = 156, i.e. n × (n+1); so 15 × 16.", "240"),
  ],
  83: [
    S("Recall letter shifts", "Compare positions: B→H, D→J, F→L all advance by 6.", "Shift +6"),
    S("Apply to PRT", "P→V, R→X, T→Z.", "VXZ"),
  ],
  84: [
    S("Recall instrument analogies", "Match each instrument to what it measures.", "Instrument : quantity measured"),
    S("Apply", "Thermometer–Temperature, so Anemometer–Wind speed.", "Wind speed"),
  ],
  85: [
    S("Recall the number rule", "Compare the pair for one operation.", "7→343"),
    S("Find and apply the rule", "7³ = 343, i.e. cubing; so 9³.", "729"),
  ],
  86: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current+1"),
    S("Verify and apply", "5→11→23→47→95, so next is 95×2+1.", "191"),
  ],
  87: [
    S("Recall differences", "Subtract consecutive terms: −4, −8, −12, −16.", "Differences grow by 4"),
    S("Next difference", "−20.", "60−20 = 40"),
  ],
  88: [
    S("Recall gap patterns", "Letter gaps are +3, +4, +5, +6.", "Gaps +3,+4,+5,+6"),
    S("Apply the next gap", "+7 from T wraps past Z.", "A"),
  ],
  89: [
    S("Recall the cluster rule", "Letters advance +3 each step; numbers grow by +4, +6, +8.", "Letters +3; gaps +4,+6,+8,+10"),
    S("Apply", "J→M, 20+10 = 30, L→O.", "M30O"),
  ],
  90: [
    S("Recall the geometric rule", "Each term is the previous term multiplied by 3.", "×3"),
    S("Apply", "54 × 3.", "162"),
  ],
  91: [
    S("Recall Caesar coding", "Compare positions: T→W, R→U, A→D, I→L, N→Q all advance by 3.", "Shift +3"),
    S("Apply to COACH", "C→F, O→R, A→D, C→F, H→K.", "FRDFK"),
  ],
  92: [
    S("Recall the letter-sum code", "Sum alphabetical positions: RAIL = 18+1+9+12 = 40 confirms the rule.", "Code = Σ positions"),
    S("Apply to GATE", "G=7, A=1, T=20, E=5.", "7+1+20+5 = 33"),
  ],
  93: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find safe", "'Safe' is in the first two sentences; ko pa ri ∩ ri su me = ri.", "ri"),
  ],
  94: [
    S("Recall reversal coding", "PLATFORM reversed gives MROFTALP, so the code reverses the word.", "Reverse the word"),
    S("Apply to JUNCTION", "Reverse JUNCTION.", "NOITCNUJ"),
  ],
  95: [
    S("Recall row positions", "P = 1st, R = 2nd, T = 5th; S between R and Q then forces S = 3rd, Q = 4th.", "P–R–S–Q–T"),
    S("Answer", "The exact middle is:", "S"),
  ],
  96: [
    S("Recall stack positions", "Box 4 bottom, Box 2 above it, Box 1 top leaves Box 3 third from bottom.", "Order 4–2–3–1"),
    S("Answer", "Second from the top is:", "Box 3"),
  ],
  97: [
    S("Recall circular seating", "A opposite D fixes the diagonals; B right of A and C left of D fix two side seats.", "Remaining seats E, F"),
    S("Check opposite B", "The seat opposite B holds E or F — either arrangement satisfies every clue.", "Cannot be determined"),
  ],
  98: [
    S("Recall day placements", "M = Wednesday forces L = Tuesday; K = Friday leaves Monday/Thursday for N and O.", "Days: ?–L–M–?–K"),
    S("Apply N's clue", "N is not on Monday, so N = Thursday and O = Monday.", "Monday"),
  ],
  99: [
    S("Recall rank conversion", "Rank from right = total − rank from left + 1.", "Right = N − Left + 1"),
    S("Substitute", "N = 48, left rank 17.", "48−17+1 = 32nd"),
  ],
  100: [
    S("Recall interchange ranks", "After swapping, A takes B's place: 21st from front and 18th from back.", "Total = 21+18−1"),
    S("Answer", "People in the queue:", "38"),
  ],
}
