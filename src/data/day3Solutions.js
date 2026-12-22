// Formula-first, reference-style solutions for Day 3: titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY3_SOLUTIONS = {
  1: [
    S("Recall momentum conservation", "In a perfectly inelastic collision the sticking bodies share momentum, so the common speed follows from the initial momentum.", "m₁v₁ = (m₁+m₂)v"),
    S("Find the common speed", "Substitute m₁ = 4 kg, v₁ = 15 m/s and total mass 10 kg.", "v = 4×15/10 = 6 m/s"),
    S("Find the kinetic energies", "KE before uses the moving body alone; KE after uses the combined mass at the common speed.", "KEᵢ = ½×4×15² = 450 J;  KEբ = ½×10×6² = 180 J"),
    S("Subtract", "The loss is the initial minus final kinetic energy.", "450 − 180 = 270 J"),
  ],
  2: [
    S("Recall the unit", "Electric conductance, the reciprocal of resistance, is measured in siemens.", "Conductance unit = siemens (S)"),
    S("Compare the options", "Henry is inductance, weber is magnetic flux and tesla is magnetic flux density.", "Only siemens fits"),
    S("Answer", "The SI unit of conductance is:", "Siemens"),
  ],
  3: [
    S("Recall apparent weight", "Apparent weight equals true weight minus buoyant force; buoyancy is the weight of displaced liquid.", "W_app = mg − ρVg"),
    S("Find the volume", "Radius 10 cm = 0.1 m; use π = 3 as instructed.", "V = (4/3)×3×(0.1)³ = 0.004 m³"),
    S("Find weight and buoyancy", "True weight is mg; buoyancy is ρVg.", "W = 3.2×10 = 32 N;  Buoyancy = 1200×0.004×10 = 48 N"),
    S("Compare", "Buoyancy exceeds weight, so the sphere rises; the apparent-weight magnitude is the difference.", "48 − 32 = 16 N"),
  ],
  4: [
    S("Recall limiting friction", "Static friction rises to meet the applied force up to a limiting value μₛ times the normal reaction.", "f_max = μₛmg"),
    S("Find the limiting friction", "Use μₛ = 0.25, m = 500 kg and g = 10 m/s².", "f_max = 0.25×500×10 = 1,250 N"),
    S("Compare with the pull", "The 1,000 N pull is below the 1,250 N limit, so the wagon does not slip and friction balances the pull.", "Friction = 1,000 N"),
  ],
  5: [
    S("Recall the crossing relation", "For opposite directions, relative speed is the sum of speeds and the distance covered is the sum of lengths.", "vrel = v₁+v₂;  (L₁+L₂) = vrel×t"),
    S("Find the relative speed", "Add 54 and 36 km/h and convert to m/s.", "(54+36)×5/18 = 25 m/s"),
    S("Find the crossing time", "Total length is 180 + 220 = 400 m.", "t = 400/25 = 16 s"),
  ],
  6: [
    S("Recall power in parallel", "Each resistor sees the full battery voltage, so total power is the sum of V²/R over the branches.", "P = V²/R₁ + V²/R₂"),
    S("Substitute", "Use V = 24 V with R₁ = 6 Ω and R₂ = 12 Ω.", "P = 576/6 + 576/12"),
    S("Add", "Compute each branch and total them.", "96 + 48 = 144 W"),
  ],
  7: [
    S("Recall average power", "Average power is total energy divided by total time.", "P = E/t"),
    S("Substitute", "Energy is 900 kWh over 1.5 hours; the distance is not needed.", "P = 900/1.5"),
    S("Answer", "The average power is:", "600 kW"),
  ],
  8: [
    S("Recall mechanical advantage", "For a lever, mechanical advantage is the effort arm divided by the load arm.", "MA = effort arm/load arm"),
    S("Substitute", "The arms are 1.5 m and 0.3 m.", "MA = 1.5/0.3"),
    S("Answer", "The mechanical advantage is:", "5"),
  ],
  9: [
    S("Recall the remainder rule", "A number leaving remainder 5 for 6, 9 and 15 is 5 more than a common multiple of them.", "N = LCM×k + 5"),
    S("Find the LCM", "LCM(6, 9, 15) = 90.", "LCM = 90"),
    S("Find the smallest four-digit multiple", "90 × 11 = 990 is three digits, so use the next multiple.", "90×12 = 1080;  N = 1080 + 5 = 1085"),
  ],
  10: [
    S("Recall the HCF–LCM product rule", "For two numbers, product equals HCF times LCM.", "a×b = HCF×LCM"),
    S("Substitute", "HCF = 24, LCM = 720 and one number is 144.", "Other = 24×720/144"),
    S("Answer", "The other number is:", "120"),
  ],
  11: [
    S("Recall the ratio setup", "Write incomes as 7k and 5k and expenditures as 3m and 4m; savings are income minus expenditure.", "7k−3m = 2400;  5k−4m = 2400"),
    S("Solve the pair", "Multiply to eliminate m: 4×first − 3×second gives 13k = 2400×1, so k = 2400.", "k = 2400 (m = 4800)"),
    S("Find P's income", "P's income is 7k.", "7×2400 = ₹16,800"),
  ],
  12: [
    S("Recall the total rule", "Totals are average × count; adding parcels updates the total and count together.", "Total = average × count"),
    S("Find the old and new totals", "Old: 18 × 42; new: 20 × 43.5.", "Old = 756 kg;  New = 870 kg"),
    S("Find the two new parcels", "Subtract to get their combined weight.", "870 − 756 = 114 kg"),
    S("Subtract the known parcel", "One new parcel weighs 54 kg.", "114 − 54 = 60 kg"),
  ],
  13: [
    S("Recall the percentage relation", "Write X as a multiple of Y, then invert to express the excess of Y over X.", "X = (1−p)Y"),
    S("Write X in terms of Y", "37.5% less means X retains 62.5% of Y.", "X = 0.625Y"),
    S("Invert", "Divide by 0.625 to relate Y to X.", "Y = X/0.625 = 1.6X"),
    S("Convert to percent", "Y exceeds X by 0.6 of X.", "60%"),
  ],
  14: [
    S("Recall successive discounts", "Selling price after successive discounts is MP × (1−d₁)(1−d₂); compare with CP for profit.", "SP = MP(1−d₁)(1−d₂)"),
    S("Write SP in terms of CP", "MP = 1.5 CP; successive discounts leave 0.8 × 0.9 = 0.72 of MP.", "SP = 1.5×0.72 CP = 1.08 CP"),
    S("Find the profit percent", "SP exceeds CP by 0.08 CP.", "8% profit"),
  ],
  15: [
    S("Recall the race ratio", "When A beats B by d in L metres, speeds are in ratio L : (L−d).", "v₁/v₂ = L/(L−d)"),
    S("Find A : B and B : C", "A:B = 1000:900 = 10:9; B:C = 600:540 = 10:9.", "A : B : C = 100 : 90 : 81"),
    S("Scale to 500 m", "When A runs 500 m, C runs 500×81/100.", "C = 405 m;  margin = 500 − 405 = 95 m"),
  ],
  16: [
    S("Recall pipe rates", "Filling rates are positive and emptying rates negative; net rate is their sum.", "Net rate = 1/t_fill − 1/t_empty"),
    S("Find the net rate", "Pipe A fills in 16 h; pipe B empties in 24 h.", "1/16 − 1/24 = 1/48 per hour"),
    S("Find the remaining work", "The tank is one-third full, so 2/3 remains.", "Time = (2/3)/(1/48)"),
    S("Answer", "The time needed is:", "32 hours"),
  ],
  17: [
    S("Recall the squaring identity", "Square x + 1/x to get x² + 1/x², then square again for x⁴ + 1/x⁴.", "(x+1/x)² = x²+1/x²+2"),
    S("Square once", "Use x + 1/x = 4.", "x²+1/x² = 16−2 = 14"),
    S("Square again", "Apply the same identity to x² + 1/x².", "x⁴+1/x⁴ = 14²−2 = 194"),
  ],
  18: [
    S("Recall elimination", "Subtract equations to remove variables, then substitute back.", "Eliminate one variable at a time"),
    S("Subtract the second from the first", "(x+y+z) − (2x−y+z) = 6−3 gives −x+2y = 3.", "−x + 2y = 3"),
    S("Combine the first and third", "Adding the first and third gives 2x+3y = 8 with the corrected third equation.", "2x + 3y = 8 → x = 1, y = 2"),
    S("Find z and check", "z = 6−x−y = 3, which checks in all three equations.", "(1, 2, 3)"),
  ],
  19: [
    S("Recall the AP sum formula", "Sum of n terms is n/2 times twice the first term plus (n−1) times the common difference.", "Sₙ = n/2[2a+(n−1)d]"),
    S("Identify a, d, n", "a = 7, d = 4, n = 25.", "S₂₅ = 25/2[14+24×4]"),
    S("Calculate", "Evaluate the bracket and multiply.", "25/2 × 110 = 1,375"),
  ],
  20: [
    S("Recall tangent length", "The tangent is perpendicular to the radius, so TP² = OT² − r².", "TP = √(OT²−r²)"),
    S("Find TP", "Use OT = 25 cm and r = 7 cm.", "TP = √(625−49) = 24 cm"),
    S("Recall the chord formula", "The chord of contact is 2r·(tangent)/distance from centre.", "PQ = 2r·TP/OT"),
    S("Substitute", "Insert r = 7, TP = 24 and OT = 25.", "PQ = 2×7×24/25 = 336/25 cm"),
  ],
  21: [
    S("Recall tan 30°", "tan 30° = 1/√3, so tan²30° = 1/3.", "tan²30° = 1/3"),
    S("Substitute", "Insert 1/3 in numerator and denominator.", "(1−1/3)/(1+1/3)"),
    S("Simplify", "Divide 2/3 by 4/3.", "1/2"),
  ],
  22: [
    S("Recall volume conservation", "Melting preserves total volume, so divide cylinder volume by sphere volume.", "n = V_cyl/V_sph"),
    S("Write the volumes", "Cylinder πR²h; sphere (4/3)πr³.", "V_cyl = π×36×15 = 540π;  V_sph = (4/3)π×27 = 36π"),
    S("Divide", "540π/36π = 15 spheres.", "15"),
  ],
  23: [
    S("Recall the area ratio", "Number of tiles is floor area divided by tile area; convert units consistently.", "N = Area_floor/Area_tile"),
    S("Convert the tile side", "60 cm = 0.6 m, so each tile covers 0.36 m².", "Tile area = 0.36 m²"),
    S("Divide the areas", "Floor area is 12 × 9 = 108 m².", "108/0.36 = 300"),
  ],
  24: [
    S("Recall combinations without replacement", "Count same-colour pairs over all two-ball pairs.", "P = [C(r,2)+C(b,2)+C(g,2)]/C(n,2)"),
    S("Count favourable pairs", "Red C(5,2)=10, blue C(4,2)=6, green C(3,2)=3.", "Favourable = 19"),
    S("Count all pairs", "12 balls give C(12,2) = 66 pairs.", "P = 19/66"),
  ],
  25: [
    S("Recall the median rule", "Sort the data; for an even count the median averages the two middle values.", "Median = mean of middle pair (even n)"),
    S("Sort the data", "Arrange the eight values in ascending order.", "9, 12, 15, 18, 21, 27, 30, 33"),
    S("Average the middle pair", "The middle values are 18 and 21.", "(18+21)/2 = 19.5"),
  ],
  26: [
    S("Recall the mode rule", "The mode is the most frequent value; check whether x+3 ties or beats 15.", "Count each value's frequency"),
    S("Count the fixed values", "Without x+3: 12 appears 2, 15 appears 3, 18 appears 2, 21 appears 1.", "15 leads with 3"),
    S("Test each x", "x=12→15 (4, mode ok); x=15→18 (tie 3–3, not unique); x=18→21 (2, ok); x=20→23 (1, ok).", "x = 15 cannot keep 15 as the mode"),
  ],
  27: [
    S("Recall variance", "Variance is the mean of squared deviations from the mean.", "σ² = Σ(x−mean)²/n"),
    S("Find the mean", "The mean of 4, 6, 8, 10, 12 is 8.", "Mean = 8"),
    S("Average the squared deviations", "Deviations −4,−2,0,2,4 square to 16,4,0,4,16.", "(16+4+0+4+16)/5 = 8"),
  ],
  28: [
    S("Recall compound interest", "Amount grows by factor (1+r) each year: A = P(1+r)ⁿ.", "A = P(1+r)ⁿ"),
    S("Form the ratio", "Divide the amount by the principal.", "13310/10000 = 1.331"),
    S("Match the power", "1.1³ = 1.331.", "n = 3 years"),
  ],
  29: [
    S("Recall boat speeds", "Upstream and downstream speeds are still-water speed minus/plus current; times are distance/speed.", "t = d_up/u + d_down/d"),
    S("Set up the equations", "Let u and d be the upstream and downstream speeds.", "30/u + 44/d = 10;  40/u + 55/d = 13"),
    S("Solve for the speeds", "Solve the reciprocal system: 1/u = 1/5 and 1/d = 1/11.", "u = 5 km/h;  d = 11 km/h"),
    S("Average for still water", "Still-water speed is the mean of upstream and downstream speeds.", "(5+11)/2 = 8 km/h"),
  ],
  30: [
    S("Recall cone CSA", "Curved surface area of a cone is π times radius times slant height.", "CSA = πrl"),
    S("Substitute", "Use r = 5 cm, l = 13 cm and π = 22/7.", "CSA = (22/7)×5×13"),
    S("Answer", "Multiply through.", "1430/7 cm²"),
  ],
  31: [
    S("Recall the damaged count", "Damaged wagons = wagons dispatched × damaged rate.", "Damaged = wagons × rate"),
    S("Find each zone's damaged wagons", "SWR 2.5% of 1,200; SR 2% of 1,000; ER 4% of 1,600.", "30 + 20 + 64"),
    S("Add", "Total the three zones.", "114"),
  ],
  32: [
    S("Recall ratio simplification", "Form the revenue ratio and divide by the greatest common divisor.", "Ratio = SCR : SR"),
    S("Substitute and simplify", "620 : 410 divide by 10.", "62 : 41"),
  ],
  33: [
    S("Recall the total rule", "Add the dispatched wagons across all five zones.", "Total = Σwagons"),
    S("Add", "1200 + 1500 + 1000 + 1800 + 1600.", "7,100"),
  ],
  34: [
    S("Recall percentage change", "Revised value = old × (1 ± change).", "New = Old×(1±change)"),
    S("Revise both revenues", "CR +12%; SCR −5%.", "CR = 750×1.12 = 840;  SCR = 620×0.95 = 589"),
    S("Subtract", "Difference between revised revenues (₹ Cr).", "840 − 589 = 251.0"),
  ],
  35: [
    S("Recall the conditional percentage", "Restrict the denominator to heavy-load trips (x > 35).", "% = QIV/(QI+QIV) × 100"),
    S("Count heavy-load trips", "Quadrants I and IV.", "110 + 150 = 260"),
    S("Count the y ≤ 12 group", "Quadrant IV lies at y ≤ 12.", "150"),
    S("Calculate", "150/260 × 100 ≈ 57.7%.", "57.7%"),
  ],
  36: [
    S("Recall the ratio setup", "Group by y relative to 12 and form the ratio.", "y>12 : y≤12"),
    S("Count y > 12", "Quadrants I and II.", "110 + 140 = 250"),
    S("Count y ≤ 12 and simplify", "Quadrants III and IV.", "100 + 150 = 250 → 1 : 1"),
  ],
  37: [
    S("Recall the fraction rule", "Use the y ≤ 12 total as the denominator.", "Fraction = QIII/(QIII+QIV)"),
    S("Substitute", "QIII = 100, QIV = 150.", "100/250"),
    S("Simplify", "Divide numerator and denominator by 50.", "2/5"),
  ],
  38: [
    S("Recall the quadrant shift", "Trips improving to y ≤ 12 at the same load move from Quadrant II to Quadrant III.", "QIII_new = QIII + 30"),
    S("Substitute", "Quadrant III starts at 100 trips.", "100 + 30 = 130"),
  ],
  39: [
    S("Recall the empirical rule", "About 68% lies within μ ± σ and 95% within μ ± 2σ; 34% lies in each half-interval.", "P(μ−σ,μ) ≈ 34%;  P(μ−2σ,μ−σ) ≈ 13.5%"),
    S("Convert the bounds", "16 s = 24 − 2×4 = μ − 2σ; 28 s = 24 + 4 = μ + σ.", "z from −2 to +1"),
    S("Add the areas", "47.5% (mean to +1σ side up to −2σ on the left is 47.5% total left of mean within 2σ) — use symmetry: area(−2σ to mean) = 47.5%, area(mean to +1σ) = 34%.", "47.5 + 34 = 81.5%"),
  ],
  40: [
    S("Recall the empirical tail", "About 2.5% lies below μ − 2σ.", "Tail below −2σ ≈ 2.5%"),
    S("Locate 16 seconds", "16 = 24 − 2×4 = μ − 2σ.", "z = −2"),
    S("Apply to 2,000 bookings", "Take 2.5% of 2000.", "50"),
  ],
  41: [
    S("Recall the central 95% interval", "It is mean ± 2σ.", "Interval = μ ± 2σ"),
    S("Find the new mean", "Catching lowers μ by 2 s: 24 − 2 = 22 s.", "μ_new = 22 s"),
    S("Find the lower bound", "Subtract 2σ = 8 s.", "22 − 8 = 14 s"),
  ],
  42: [
    S("Recall inclusion–exclusion", "For three sets, union = sum of singles − sum of pairs + triple.", "|A∪B∪C| = ΣA − Σpairs + all"),
    S("Find the union", "Substitute the survey values.", "260+240+180−110−80−70+40 = 460"),
    S("Subtract from the total", "500 staff were surveyed.", "500 − 460 = 40"),
  ],
  43: [
    S("Recall exactly-two regions", "Exactly two = pairwise intersections minus the all-three overlap, summed over the three pairs.", "(HE−all)+(EK−all)+(HK−all)"),
    S("Substitute", "HE = 110, EK = 80, HK = 70, all = 40.", "70 + 40 + 30"),
    S("Add", "Sum the three exclusive-pair counts.", "140"),
  ],
  44: [
    S("Recall only-one regions", "Only E = E − (HE only) − (EK only) − all three.", "Only E = |E| − (HE−all) − (EK−all) − all"),
    S("Find only E and only K", "Only E = 240−70−40−40 = 90; only K = 180−30−40−40 = 70.", "90 : 70"),
    S("Simplify", "Divide both terms by 10.", "9 : 7"),
  ],
  45: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes the tallest person.", "Tallest = unique maximum"),
    S("Test statement I", "It orders A > B > C, D but leaves E unplaced, so E could be tallest.", "I alone is not sufficient"),
    S("Test statement II", "II puts E above A, hence above everyone.", "II alone is sufficient"),
  ],
  46: [
    S("Recall the linear-arrangement method", "Place the fixed end first, then the relative positions.", "6 seats, positions 1–6"),
    S("Test statement I", "R = 6 and Q second to R's left gives Q = 4, but position 3 is still free.", "I alone is not sufficient"),
    S("Test statement II", "T left of Q with Q unplaced leaves position 3 free.", "II alone is not sufficient"),
    S("Combine", "Q = 4 forces T = 3, so third from the left is T.", "Both together are sufficient"),
  ],
  47: [
    S("Recall discount arithmetic", "Selling price after discount is MP × (1 − discount%).", "SP = 0.9 × MP"),
    S("Use statement I", "SP = ₹1,350 is 90% of MP.", "MP = 1350/0.9 = ₹1,500"),
    S("Test statement II", "A profit percentage alone gives no absolute price.", "I alone is sufficient"),
  ],
  48: [
    S("Recall odd multiples of 5", "An odd multiple of 5 ends in 5; an even multiple ends in 0.", "n = 5×odd ⇔ ends in 5"),
    S("Test statement I", "Ending in 5 guarantees the multiplier is odd.", "I alone is sufficient"),
    S("Test statement II", "Divisible by 15 allows 30, which is an even multiple of 5.", "II alone is not sufficient"),
  ],
  49: [
    S("Recall circular positions", "Opposite in a 6-person circle is three seats away.", "Opposite = +3 seats"),
    S("Test statement I alone", "Y and Z are fixed relative to X, but the seat opposite X is unnamed.", "I alone is not sufficient"),
    S("Combine with statement II", "W immediately right of Y lands exactly three seats from X.", "W sits opposite X; both needed"),
  ],
  50: [
    S("Recall circular seating", "Place A, then B to its left, D opposite A, and C between D and E.", "Left = clockwise (facing centre)"),
    S("Build the order", "A–B–F–D–E–C around the table.", "Order fixed"),
    S("Read right of F", "Moving right (anticlockwise) from F reaches B.", "B"),
  ],
  51: [
    S("Recall underdetermined arrangements", "Count completions that satisfy every clue; if P's neighbour varies, the clue set is insufficient.", "Check all valid orders"),
    S("Place the fixed trio", "P is third right of S, T is left of S, R is second left of P.", "S, T, P, R fixed relatively"),
    S("Vary the rest", "Q, U and V fill the remaining seats in several orders.", "P's immediate right can be Q, U or V"),
    S("Answer", "Immediate right of P is:", "Cannot be uniquely determined"),
  ],
  52: [
    S("Recall square-table seats", "Seats alternate corner and mid-side; opposite seats differ by 4.", "8 alternating seats"),
    S("Place M, N and O", "M is a corner; N third to its right is a mid-side; O opposite M is the far corner.", "M corner, N mid-side, O corner"),
    S("Place P", "Immediately left of N is the next seat around the table, a corner.", "P is at a corner"),
  ],
  53: [
    S("Recall platform numbering", "Platform 1 is northmost; south increases the number.", "Positions 1–6"),
    S("Place T3", "T3 is on platform 4.", "T3 = 4"),
    S("Place T5", "Immediately south of T3 is the next platform.", "T5 = 5"),
  ],
  54: [
    S("Recall position arithmetic", "Three people between A and B put B four places right of A.", "B_pos = A_pos + 4"),
    S("Locate B", "A is 5th from left, so B is 9th from left.", "B = 9th from left"),
    S("Use B's right rank", "B is also 6th from the right.", "Total = 9 + 6 − 1 = 14"),
  ],
  55: [
    S("Recall stacking positions", "Number 1 at the bottom; 'two between' means a difference of three positions.", "Position difference = boxes between + 1"),
    S("Place M and K", "M = 5; two boxes between M and K put K = 2.", "M5, K2"),
    S("Place J, L and N", "Remaining positions 1, 3, 4 with J immediately above L (J = L+1) force L = 3, J = 4.", "N1, K2, L3, J4, M5"),
    S("Answer", "Position 1 holds:", "N"),
  ],
  56: [
    S("Recall floor numbering", "Floor 1 is lowest; immediately below/above differ by one.", "Floors 1–6"),
    S("Place S, P and U", "S = 2; P immediately below S gives P = 1; U is topmost.", "P1, S2, U6"),
    S("Place R, T and Q", "T immediately above R with R above S: R = 3, T = 4, leaving Q = 5.", "P1 S2 R3 T4 Q5 U6"),
    S("Answer", "Floor 4 holds:", "T"),
  ],
  57: [
    S("Recall stacked order", "Bottom is position 1; immediately above differs by one.", "Bottom = 1"),
    S("Place Economics and History", "Economics is at the bottom; History is immediately above it.", "History = 2nd from bottom"),
  ],
  58: [
    S("Recall positions from the top", "Two crates between G and B put B three places below the top.", "B = 4th from top"),
    S("Place D", "B is immediately above D, so D is one place lower.", "D = 5th from top"),
  ],
  59: [
    S("Recall month ordering", "Months run Jan–Jun; place the fixed months first.", "Jan=1 … Jun=6"),
    S("Place S, R and Q", "S = Jan, R = Mar, Q = Jun.", "S1, R3, Q6"),
    S("Place P, V and T", "Feb, Apr, May hold P, V, T with P before V; April can be P or T depending on T.", "April = P or T"),
  ],
  60: [
    S("Recall day numbering", "Number Mon–Sun 1–7 and offset from the fixed days.", "Mon=1 … Sun=7"),
    S("Place K, J, M and L", "K = Wed (3); J immediately before K is Tue; M two days after K is Fri; L = Sun.", "M = Friday"),
  ],
  61: [
    S("Recall the logic rules", "Test each triple against the biconditional, the implication and the at-least-one condition.", "C1 ⇔ ¬C2;  C3 ⇒ ¬C1"),
    S("Test the options", "A satisfies both; B breaks the implication; C and D break the biconditional.", "Only (0, 1, 0) works"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "Culverts are disjoint from viaducts but need not overlap bridges.", "I does not follow"),
    S("Test conclusion II", "Viaduct-tunnels need not be bridges.", "II does not follow"),
  ],
  63: [
    S("Recall universal chains", "Some pens are pencils and all pencils are scales, so those pens are scales.", "Some pens ⊂ pencils ⊂ scales"),
    S("Test the conclusions", "I is forced; the eraser-scales need not be pencils.", "Only I follows"),
  ],
  64: [
    S("Recall 'no' statements", "No engine is a coach means no coach is an engine; coaches are wagons.", "Coaches ⊂ wagons, disjoint from engines"),
    S("Test conclusion I", "Engines could still be (non-coach) wagons.", "I does not follow"),
    S("Test conclusion II", "Coach-wagons are wagons that are not engines.", "II follows"),
  ],
  65: [
    S("Recall clock angles", "Hour hand moves 0.5°/min and minute hand 6°/min.", "Hour = 30H + 0.5M;  Minute = 6M"),
    S("Find the smaller angle", "At 2:30: hour = 75°, minute = 180°.", "|180 − 75| = 105°"),
    S("Take the reflex", "Reflex = 360° minus the smaller angle.", "360 − 105 = 255°"),
  ],
  66: [
    S("Recall odd days", "Each year adds 1 odd day, plus 1 extra for each leap day in between.", "Odd days = years + leap days"),
    S("Count the period", "26 Jan 2024 to 26 Jan 2025 includes 29 Feb 2024.", "1 + 1 = 2 odd days"),
    S("Advance", "Friday plus two days.", "Sunday"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Solar lamps require sufficient sunlight to function.", "I is implicit"),
    S("Test assumption II", "Nothing in the statement assumes lamps are cheaper than diesel generators.", "II is not implicit"),
  ],
  68: [
    S("Recall the operators", "+ mother, − brother, % father: decode the chain left to right.", "A + B − C % M"),
    S("Build the chain", "A is B's mother; B is C's brother; C is M's father.", "M is A's grandchild via C"),
    S("Check gender", "M's gender is nowhere fixed, so son/daughter cannot be decided.", "Cannot determine M's gender"),
  ],
  69: [
    S("Recall the family method", "Follow parent links to S, then the spouse link to R.", "S is T's son; R is S's wife"),
    S("Relate T to R", "A spouse's parent is a parent-in-law; T's gender is unstated.", "Parent-in-law (gender unspecified)"),
  ],
  70: [
    S("Recall stacking positions", "C = 3; below it sit positions 1–2 with E below C and B immediately above E.", "B = E+1 below C"),
    S("Force the pair", "B cannot be position 3 (taken by C), so E = 1 and B = 2.", "E1, B2, C3"),
    S("Answer", "Position 1 holds:", "E"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Cultural role → neglect → restoration as water buffers and courtyards.", "Heritage + modern water use"),
    S("Match", "Restored stepwells combining water management with heritage.", "Option B"),
  ],
  72: [
    S("Recall the detail rule", "Find the sentence giving the cause of neglect.", "Locate the decline cause"),
    S("Read it", "Piped municipal supplies expanded and silt accumulated.", "Option B"),
  ],
  73: [
    S("Recall the application rule", "Apply the passage's revival model to the commissioner's goals.", "Restore as buffer + plaza"),
    S("Match", "Rehabilitating a stepwell for storage and public access.", "Option A"),
  ],
  74: [
    S("Recall the structure question", "Name the function of each part in sequence.", "Role → decline → revival"),
    S("Match", "Cultural role → historical decline → adaptive revival.", "Option A"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Measured praise of heritage and revival, without satire or alarm.", "Measured and appreciative"),
  ],
  76: [
    S("Recall the central-claim rule", "The claim covers the whole passage including its qualification.", "Claim = remedy + caution"),
    S("Trace it", "Cooling measures help provided species and moisture fit local limits.", "Option B"),
  ],
  77: [
    S("Recall the detail rule", "Find why nights stay warmer.", "Locate the cause"),
    S("Read it", "Asphalt and roofs absorb heat by day and release it slowly at night.", "Option B"),
  ],
  78: [
    S("Recall the caution rule", "Use the passage's warning about drought-intolerant planting.", "Species + irrigation needed"),
    S("Match", "High-albedo roofs with drought-tolerant species and irrigation planning.", "Option A"),
  ],
  79: [
    S("Recall the function question", "Ask what the final sentence adds.", "Qualification"),
    S("Read it", "It qualifies the cooling measures with operational conditions.", "Option A"),
  ],
  80: [
    S("Recall the tone question", "Judge attitude from balanced benefit-and-caution language.", "Tone = attitude"),
    S("Match", "Pragmatic and cautious.", "Option A"),
  ],
  81: [
    S("Recall the analogy rule", "Find the fixed shifts in the two given pairs.", "Letters +4; number +4"),
    S("Verify", "B→F, D→H, 4→8 and J→N, L→P, 12→16 all match.", "Consistent"),
    S("Apply to PR 20", "P+4=T, R+4=V, 20+4=24.", "TV 24"),
  ],
  82: [
    S("Recall the permutation pattern", "Step 1 swaps the first two letters in both examples; step 2 follows the RAIL triad's permutation.", "Step1 [1,0,2,3]; step2 [2,3,0,1]"),
    S("Apply step 1 to CALM", "Swap the first two letters.", "CALM → ACLM"),
    S("Apply step 2", "Use positions 3–4–1–2.", "ACLM → MLAC"),
    S("Answer", "The matching triad is:", "CALM – ACLM – MLAC"),
  ],
  83: [
    S("Recall the number rule", "Compare the two pairs for one operation.", "7→63; 11→99"),
    S("Find the rule", "Both are ×9.", "Rule = 9n"),
    S("Apply to 15", "15 × 9 = 135.", "135"),
  ],
  84: [
    S("Recall the set pattern", "Second = first²; then subtract constants.", "x², x²−8, x²−20"),
    S("Verify", "8²=64, 64−8=56, 64−20=44; 12²=144, 136, 124 matches.", "Pattern holds"),
    S("Test the options", "Only (9, 81, 73, 61) fits: 81−8=73, 81−20=61.", "(9, 81, 73, 61)"),
  ],
  85: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current + 1"),
    S("Verify", "3→7→15→31→63 each follow ×2+1.", "Confirmed"),
    S("Apply", "63 × 2 + 1 = 127.", "127"),
  ],
  86: [
    S("Recall the cluster rule", "Track letters and number separately.", "Letters +1; number +11"),
    S("Apply the letters", "D→E, F→G, H→I.", "EGI"),
    S("Apply the number", "45 + 11 = 56.", "EGI 56"),
  ],
  87: [
    S("Recall the cluster rule", "First letter +1, second −1, number doubles.", "Letters +1/−1; number ×2"),
    S("Apply", "D→E, W→V, 80→160.", "EV 160"),
  ],
  88: [
    S("Recall differences", "Subtract consecutive terms: −5, −10, −15, −20.", "Differences grow by 5"),
    S("Next difference", "−25.", "50 − 25 = 25"),
  ],
  89: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find signal", "Signal is in sentences 1–2; ka mo pe ∩ pe ru ti = pe.", "pe"),
  ],
  90: [
    S("Recall positional coding", "LATE and TALE are anagrams with anagrammed codes, so letter positions are preserved.", "LATE = 3185;  TALE = 8135"),
    S("Read L", "L is first in LATE, coded 3 (and TALE's L is third, code 3).", "L = 3"),
  ],
  91: [
    S("Recall the letter-sum code", "Sum alphabetical positions: CAT = 3+1+20 = 24 checks.", "Code = Σ positions"),
    S("Apply to FOX", "F=6, O=15, X=24.", "6+15+24 = 45"),
  ],
  92: [
    S("Recall common letters/digits", "Letters in both words take the digits common to both codes.", "Common ↔ common"),
    S("Isolate K", "P, A, R common take 4, 7, 2; K appears only in PARK with leftover digit 9.", "K = 9"),
  ],
  93: [
    S("Recall shift analogy", "Compare positions: A→F, C→J, E→H gives +5, +7, +3.", "Shifts +5, +7, +3"),
    S("Apply to PRT", "P+5=U, R+7=Y, T+3=W.", "UYW"),
  ],
  94: [
    S("Recall shift analogy", "B→G, D→I, F→L gives +5, +5, +6.", "Shifts +5, +5, +6"),
    S("Apply to MOQ", "M+5=R, O+5=T, Q+6=W.", "RTW"),
  ],
  95: [
    S("Recall ranking chains", "A above C above B, D; E lowest.", "A > C > B, D > E"),
    S("Read the top", "Nothing exceeds A.", "A"),
  ],
  96: [
    S("Recall ranking chains", "S6 top; S3 > S5 > S1; S2 second lowest.", "Place by rank"),
    S("Find the bottom", "The remaining station S4 must sit below S2.", "S4 is lowest"),
  ],
  97: [
    S("Recall day numbering", "Mon=1 … Sun=7; A=Tue=2.", "A = 2"),
    S("Offset C", "Two days after Tuesday is Thursday.", "C = Thursday"),
  ],
  98: [
    S("Recall line positions", "H4 is 2nd; immediately right is one place further.", "3rd from left = H4+1"),
    S("Answer", "That coach is:", "H2"),
  ],
  99: [
    S("Recall north–south order", "Chain the relations: T north of P north of R north of Q north of S.", "T–P–R–Q–S"),
    S("Middle of five", "The third cabin is:", "R"),
  ],
  100: [
    S("Recall vertical order", "Immediately above position 5 is position 4.", "Above = position − 1"),
    S("Answer", "Position 4 holds:", "Y"),
  ],
}
