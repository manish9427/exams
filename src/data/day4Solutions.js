// Formula-first, reference-style solutions for Day 4.
// Every calculation-led solution begins with the governing formula/rule,
// then substitution, then the calculated result.
const S = (title, text, math) => ({ title, text, math })

export const DAY4_SOLUTIONS = {
  1: [
    S('Recall the formula', 'In free fall the only acceleration is the constant acceleration due to gravity, so velocity changes by the same amount every second.', 'a = g = constant;  v = u + gt'),
    S('Identify the motion type', 'Constant acceleration means the motion is uniformly accelerated, even though speed itself keeps changing.', 'a ≠ 0 and a is constant'),
    S('Answer', 'Free fall is therefore:', 'Uniformly accelerated motion'),
  ],
  2: [
    S('Recall the formula', 'Resistance is potential difference divided by current, and its unit follows from that ratio.', 'R = V / I;  unit(R) = volt / ampere = Ω'),
    S('Match the units', 'Volt measures potential difference, ampere measures current and coulomb measures charge, leaving the ohm for resistance.', 'R → Ohm (Ω)'),
    S('Answer', 'Electrical resistance is measured in:', 'Ohm (Ω)'),
  ],
  3: [
    S('Recall the formulas', 'Use the equation of motion for the retardation, then Newton’s second law for the braking force. First convert the speed to m/s.', 'v² = u² + 2as;  F = ma;  72 km/h × 5/18 = 20 m/s'),
    S('Substitute the values', 'Here u = 20 m/s, v = 0, s = 40 m and m = 1,500 kg.', 'a = (0² − 20²) / (2 × 40) = −5 m/s²'),
    S('Calculate the force', 'The negative sign shows retardation; the magnitude of the retarding force is mass multiplied by retardation.', 'F = 1,500 × 5 = 7,500 N'),
  ],
  4: [
    S('Recall the formula', 'Linear expansion is the original length multiplied by the expansion coefficient and the temperature rise.', 'ΔL = L α ΔT'),
    S('Substitute the values', 'Use L = 20 m, α = 1.2 × 10⁻⁵ per °C and ΔT = 30 °C.', 'ΔL = 20 × 1.2 × 10⁻⁵ × 30'),
    S('Calculate', 'Evaluate in metres, then convert to millimetres.', 'ΔL = 0.0072 m = 7.2 mm'),
  ],
  5: [
    S('Recall the floating formula', 'For a floating body, weight equals buoyant force, so the submerged volume fraction equals the density ratio.', 'ρobject / ρliquid = Vsubmerged / Vtotal'),
    S('Substitute the values', 'The submerged fraction is 75% and the density of fresh water is 1000 kg/m³.', 'ρwood = 0.75 × 1000'),
    S('Calculate', 'Multiply the submerged fraction by the density of water.', 'ρwood = 750 kg/m³'),
  ],
  6: [
    S('Recall the work formula', 'With friction neglected, work input equals work output. Effort moves along the whole incline while the load rises only through the height.', 'Effort × length = Load × height'),
    S('Substitute the values', 'Use effort arm = 5 m, load = 600 N and height = 1.5 m.', 'Effort = (600 × 1.5) / 5'),
    S('Calculate', 'Divide the load moment by the incline length.', 'Effort = 900 / 5 = 180 N'),
  ],
  7: [
    S('Recall the formula', 'Electrical energy is power multiplied by time.', 'E = P × t'),
    S('Substitute the values', 'Power is 100 W and 15 minutes is 900 seconds.', 'E = 100 × 900 s'),
    S('Calculate', 'Evaluate in joules and convert to kilojoules.', 'E = 90,000 J = 90 kJ'),
  ],
  8: [
    S('Recall the identity', 'The numerator is a sum of cubes and the denominator is its matching quadratic factor.', '(a³ + b³) / (a² − ab + b²) = a + b'),
    S('Substitute the values', 'Here a = 525 and b = 321, and the final factor divides by 96 − 36 = 60.', 'Value = (525 + 321) / 60'),
    S('Calculate', 'Add first, then divide.', 'Value = 846 / 60 = 14.1'),
  ],
  9: [
    S('Recall the HCF scaling formula', 'If HCF(X, Y) = h, write X = ha and Y = hb with a and b coprime. Then XY = h²ab.', 'ab = XY / h²;  gcd(a, b) = 1'),
    S('Substitute the values', 'Use XY = 6760 and h = 13.', 'ab = 6760 / 13² = 6760 / 169 = 40'),
    S('Count the coprime pairs', 'Coprime factor pairs of 40 are (1, 40) and (5, 8).', 'Pairs = 2'),
  ],
  10: [
    S('Recall the LCM rule', 'Events repeating at different intervals coincide again after the least common multiple of the intervals.', 'Joint interval = LCM(18, 24, 30)'),
    S('Substitute the values', 'Find the LCM of 18, 24 and 30 minutes.', 'LCM = 360 minutes = 6 hours'),
    S('Count the ringings', 'The first joint ringing is at 6:30 AM; add 6 hours twice for the third.', '6:30 AM → 12:30 PM → 6:30 PM'),
  ],
  11: [
    S('Recall the ratio-share formula', 'Chain the linked ratios into one combined ratio, then each share is total money multiplied by its part divided by total parts.', 'Share = Total × part / (sum of parts)'),
    S('Form the combined ratio and substitute', 'Making B and then C common gives the combined ratio below; the parts total 105 for ₹7,770.', 'A : B : C : D = 16 : 24 : 30 : 35;  7770 / 105 = ₹74 per part'),
    S('Calculate the share of A', 'A takes 16 parts.', 'Share of A = 16 × 74 = ₹1,184'),
  ],
  12: [
    S('Recall the partnership formula', 'Profit is shared in proportion to capital multiplied by time.', 'Profit share ∝ Capital × Months'),
    S('Substitute the investments', 'Z invested 7 parts = ₹14,000, so one part is ₹2,000. X then withdraws half after 6 months.', 'X = 10,000×6 + 5,000×6 = 90,000;  Y = 6,000×12 = 72,000;  Z = 14,000×12 = 168,000'),
    S('Calculate the shares and difference', 'Total capital-months are 330,000. Share the ₹55,000 profit in the ratio 90 : 72 : 168.', 'X − Y = 55,000 × (90,000 − 72,000) / 330,000 = ₹3,000'),
  ],
  13: [
    S('Recall the weighted-average formula', 'The overall average is total spend divided by total members, where each group total is group size multiplied by its average.', 'Average = Σ(nᵢ × avgᵢ) / Σnᵢ'),
    S('Substitute the values', 'Use group sizes 12, 73 and 80 and averages ₹184, ₹234 and ₹390.', 'Total spend = 12×184 + 73×234 + 80×390 = ₹50,490;  members = 165'),
    S('Calculate', 'Divide total spend by total members.', 'Average = 50,490 / 165 = ₹306'),
  ],
  14: [
    S('Recall the AP-average formula', 'For an arithmetic sequence, the average equals the average of the first and last terms.', 'Average = (first + last) / 2'),
    S('Substitute and form the equation', 'Six consecutive even numbers from n end at n + 10, so their average is n + 5.', '(n + (n + 10)) / 2 = 175  →  n + 5 = 175'),
    S('Solve', 'Subtract 5 from both sides.', 'n = 170'),
  ],
  15: [
    S('Recall the vote formulas', 'Valid votes are polled votes multiplied by the valid fraction, and the winning margin is the percentage-point gap applied to valid votes.', 'Valid = Registered × 0.84 × 0.80;  Margin = Valid × (58% − 42%)'),
    S('Substitute the values', 'The margin is 336 votes and the percentage-point gap is 16%.', '0.16 × 0.672V = 336  →  0.10752V = 336'),
    S('Solve for registered voters', 'Divide 336 by 0.10752.', 'V = 3,125 voters'),
  ],
  16: [
    S('Recall the successive-price formula', 'Working backwards, each earlier price is the later price divided by its selling factor: profit adds a factor above 1 and loss keeps only the remaining fraction.', 'Later price = Earlier price × (1 ± rate)'),
    S('Substitute, working backwards', 'Q sold to R at a 67% loss, so Q’s cost was kept at 33%; then P sold to Q at 70% profit.', 'Q cost = 3927 / 0.33 = ₹11,900;  P cost × 1.70 = 11,900'),
    S('Calculate', 'Divide by 1.70.', 'P paid = 11,900 / 1.70 = ₹7,000'),
  ],
  17: [
    S('Recall the false-weight formula', 'Charging a claimed fraction of the true value while actually gaining a stated profit fixes the actual weight used for one claimed kilogram.', 'Actual weight w = claimed price factor / (1 + actual gain)'),
    S('Substitute the values', 'A professed 25% loss means charging 75% of true value, while the actual gain is 70%.', 'w = 0.75 / 1.70 kg'),
    S('Calculate and convert', 'Evaluate in kilograms, convert to grams and round to one decimal place.', 'w = 0.4412 kg = 441.2 gm'),
  ],
  18: [
    S('Recall the compound-amount formula', 'Amount after t years at rate r is principal multiplied by (1 + r) raised to t. Equal amounts with a one-year gap fix the principal ratio.', 'A = P(1 + r)ᵗ;  P₁ / P₂ = (1 + r)'),
    S('Substitute the values', 'At r = 10%, Vijay’s 17-year amount equals Ajay’s 18-year amount, and the principals total ₹1,407.', 'Vijay = 1.1 × Ajay;  Vijay + Ajay = 1407'),
    S('Solve', 'Substitute the first relation into the total.', '2.1 × Ajay = 1407  →  Ajay = ₹670'),
  ],
  19: [
    S('Recall the average-speed formula', 'Average speed is total distance divided by total time, never a plain average of speeds.', 'Average speed = Total distance / Total time'),
    S('Substitute the legs', 'Distances are speed × time for each leg; times are 90 min and 66 min.', 'Distance = 20×90 + 72×66 = 6,552 m;  Time = 156 min'),
    S('Calculate', 'Divide total distance by total time.', 'Average speed = 6,552 / 156 = 42 m/min'),
  ],
  20: [
    S('Recall the boat formulas', 'Upstream speed is boat speed minus stream speed; downstream speed is boat speed plus stream speed. Time is distance divided by speed.', 'Upstream = B − S;  Downstream = B + S;  t = d / speed'),
    S('Substitute the upstream leg', 'Upstream speed is 80 km in 4 hours against a still-water speed of 25 km/h.', 'Upstream = 80 / 4 = 20 km/h  →  Stream = 25 − 20 = 5 km/h'),
    S('Calculate the return and total', 'Downstream speed is 30 km/h for the same 80 km, then add the 4-hour upstream time.', 'Return = 80 / 30 = 2 h 40 min;  Total = 6 hours 40 minutes'),
  ],
  21: [
    S('Recall the work-rate formula', 'Daily work is the reciprocal of days alone; alternate-day work is summed over one two-day cycle.', 'Rate = 1 / days;  Cycle work = rateA + rateB'),
    S('Substitute the rates', 'A alone takes 20 days and B alone takes 25 days, starting with A.', 'Cycle work = 1/20 + 1/25 = 9/100 per 2 days'),
    S('Finish the remaining fraction', 'Eleven cycles (22 days) complete 99/100. On day 23, A supplies the last 1/100.', 'Time for last 1/100 = (1/100) / (1/20) = 1/5 day;  Total = 22 1/5 days'),
  ],
  22: [
    S('Recall the identity', 'Square the difference and rearrange to express the sum of squares through the difference and product.', '(x − y)² = x² + y² − 2xy  →  x² + y² = (x − y)² + 2xy'),
    S('Substitute the values', 'Use x − y = 5 and xy = 21.', 'x² + y² = 5² + 2×21 = 67'),
    S('Add the xy term', 'The required expression adds xy once more.', 'x² + y² + xy = 67 + 21 = 88'),
  ],
  23: [
    S('Recall the age-ratio setup', 'Let each twin be x. Meena’s age is the sum of the twins, and the earlier ratio is written with both ages reduced by 4.', 'Twins = x each;  Meena = 2x;  (x − 4)/(2x − 4) = 1/3'),
    S('Substitute and cross-multiply', 'Cross-multiplication turns the ratio into a linear equation.', '3(x − 4) = 2x − 4  →  x = 8'),
    S('Project four years ahead', 'Add 4 years to the present twin age.', 'Trishana in 4 years = 8 + 4 = 12 years'),
  ],
  24: [
    S('Recall the AP formulas', 'The nth term and the sum of n terms are given by the standard AP relations.', 'Tn = a + (n − 1)d;  Sn = n/2 × [2a + (n − 1)d]'),
    S('Substitute to find d and a', 'The 15th minus the 7th term spans 8 common differences; then work back to a.', '8d = 74 − 34 = 40 → d = 5;  a = 34 − 6×5 = 4'),
    S('Calculate the sum', 'Apply the sum formula with n = 25.', 'S₂₅ = 25/2 × [2×4 + 24×5] = 1,600'),
  ],
  25: [
    S('Recall the tangent formulas', 'Radius to a tangent is perpendicular to it, forming a right triangle with OA as hypotenuse. The chord of contact BC is bisected by OA.', 'OA² = r² + AB²;  BC = 2r·AB / OA'),
    S('Substitute the values', 'Use AB = 30 cm and BC = 24 cm.', '24 = 2r×30 / √(r² + 900)  →  21r² = 3600'),
    S('Calculate the radius', 'Take the square root and round to the nearest integer.', 'r = √(3600/21) ≈ 13.09 ≈ 13 cm'),
  ],
  26: [
    S('Recall the trig identities', 'Use the Pythagorean identity first, then reciprocals for secant and cosecant.', 'sin²A + cos²A = 1;  sec A = 1/cos A;  cosec A = 1/sin A'),
    S('Substitute sin A = √3/7', 'A is acute, so cos A is positive.', 'cos A = √(1 − 3/49) = √46/7;  sec A·cosec A = 49/√138'),
    S('Multiply by √23', 'Simplify under the root using 138 = 23 × 6.', '√23 × 49/√138 = 49/√6 = 49√6/6'),
  ],
  27: [
    S('Recall the volume and rise formulas', 'Delivered volume is pipe cross-section multiplied by speed multiplied by time; rise in level is delivered volume divided by tank base area.', 'V = πr² × speed × time;  Rise = V / (πR²)'),
    S('Substitute the values', 'Pipe radius r = 1 cm, speed = 500 cm/s, time = 780 s; tank radius R = 100 cm.', 'V = π×1²×500×780 = 390,000π cm³;  Base = 10,000π cm²'),
    S('Calculate the rise', 'Divide delivered volume by base area; π cancels.', 'Rise = 390,000π / 10,000π = 39 cm'),
  ],
  28: [
    S('Recall the probability and ‘or’ formulas', 'Probability is favourable outcomes divided by total outcomes. For ‘or’, add the two counts and subtract the overlap counted twice.', 'P(E) = Favourable / Total;  n(A or B) = n(A) + n(B) − n(A∩B)'),
    S('Substitute the card counts', 'There are 4 kings and 13 spades, with 1 king of spades in the overlap, out of 52 cards.', 'Favourable = 4 + 13 − 1 = 16;  Total = 52'),
    S('Calculate', 'Divide favourable cards by total cards.', 'P = 16/52 = 4/13'),
  ],
  29: [
    S('Recall the grouped-mean formula', 'For grouped data, multiply each class midpoint by its frequency, sum the products, and divide by total frequency.', 'Mean = Σ(fx) / Σf'),
    S('Substitute the values', 'Midpoints are 4, 12, 20, 28, 36, 44 with frequencies 2, 4, 7, 5, 3, 6.', 'Σfx = 8 + 48 + 140 + 140 + 108 + 264 = 708;  Σf = 27'),
    S('Calculate', 'Divide Σfx by Σf, correct to two decimal places.', 'Mean = 708 / 27 = 26.22'),
  ],
  30: [
    S('Recall the mean-deviation formula', 'Mean deviation from the mean is the average of absolute deviations from the mean.', 'Mean deviation = Σ|x − mean| / n'),
    S('Substitute the mean', 'The ten values sum to 550, so the mean is 55; deviations from 55 sum as shown.', 'Deviations: 3+10+13+11+6+4+11+10+7+5 = 80'),
    S('Calculate', 'Divide the deviation sum by n = 10.', 'Mean deviation = 80 / 10 = 8'),
  ],

  31: [
    S('Recall the ratio formula', 'Add electric and diesel locos at each shed, form the ratio, then divide both terms by their greatest common divisor.', 'Total = Electric + Diesel;  Ratio = Total₁ : Total₂'),
    S('Substitute the table values', 'Use Ghaziabad 140 and 20, and Lallaguda 130 and 10.', 'GZB = 160;  LGD = 140  →  160 : 140'),
    S('Simplify', 'Divide both terms by 20.', 'Ratio = 8 : 7'),
  ],
  32: [
    S('Recall the percentage formula', 'Percentage share is part divided by whole, multiplied by 100.', '% share = (Part / Whole) × 100'),
    S('Substitute the table totals', 'Add electric locos across all sheds and add diesel locos for the whole.', 'Electric = 600;  Whole = 600 + 150 = 750'),
    S('Calculate', 'Divide electric total by grand total and multiply by 100.', '600 / 750 × 100 = 80%'),
  ],
  33: [
    S('Recall the per-unit formula', 'Average spares expenditure per locomotive is spares cost divided by total locos overhauled at that shed.', 'Per loco = Spares cost / (Electric + Diesel)'),
    S('Substitute each shed', 'Compute the quotient for all five sheds and compare.', 'GZB 48/160 = 0.30;  BSL 45/150 = 0.30;  ET 51/150 = 0.34;  TKD 42/150 = 0.28;  LGD 39/140 ≈ 0.279'),
    S('Answer', 'The smallest quotient belongs to:', 'Lallaguda (LGD)'),
  ],
  34: [
    S('Recall the difference setup', 'Total each type across all sheds first; the required difference is electric total minus diesel total.', 'Difference = ΣElectric − ΣDiesel'),
    S('Substitute the table totals', 'Add all electric figures and all diesel figures.', 'ΣElectric = 600;  ΣDiesel = 150'),
    S('Calculate', 'Subtract diesel total from electric total.', 'Difference = 600 − 150 = 450'),
  ],
  35: [
    S('Recall the percentage-share formula', 'New share is new Itarsi spend divided by the unchanged total budget, multiplied by 100.', 'Share % = (New spend / Total budget) × 100'),
    S('Substitute the values', 'Itarsi spares fall 10% from ₹51 Crore; the unchanged total is the five-shed sum ₹225 Crore.', 'New Itarsi = 51 × 0.90 = ₹45.9 Crore'),
    S('Calculate', 'Express ₹45.9 Crore as a percentage of ₹225 Crore.', '45.9 / 225 × 100 = 20.4%'),
  ],
  36: [
    S('Recall the percentage formula', 'Commuters on a corridor are its percentage share of the daily total; the difference is the percentage-point gap applied to the total.', 'Difference = (ShareA − ShareD)% × Total'),
    S('Substitute the values', 'Shares are 28% and 18% of 3,60,000.', '(28 − 18)% × 3,60,000 = 10% × 3,60,000'),
    S('Calculate', 'Evaluate ten percent of the daily total.', 'Difference = 36,000 commuters'),
  ],
  37: [
    S('Recall the pie-angle formula', 'Central angle for a percentage share is that percentage of the full 360° circle.', 'Angle = (% share / 100) × 360° = % × 3.6°'),
    S('Substitute the combined share', 'Corridors B and E together hold 22% + 12% = 34%.', 'Angle = 34 × 3.6°'),
    S('Calculate', 'Multiply the combined percentage by 3.6 degrees per percent.', 'Angle = 122.4°'),
  ],
  38: [
    S('Recall the percentage-of-percentage formula', 'Single-ticket commuters are the non-pass fraction of Corridor C commuters, themselves a percentage of the daily total.', 'Single tickets = Total × ShareC × (1 − pass fraction)'),
    S('Substitute the values', 'Corridor C holds 20% of 3,60,000 and 40% hold passes, leaving 60%.', '72,000 × 0.60'),
    S('Calculate', 'Multiply Corridor C commuters by the single-ticket fraction.', 'Single-journey tickets = 43,200'),
  ],
  39: [
    S('Recall the empirical rule', 'In a normal distribution about 68% lies within one standard deviation of the mean, leaving about 16% in each tail.', 'Within mean ± SD ≈ 68%;  each tail ≈ 16%'),
    S('Substitute the values', 'The limit 4,200 is exactly one SD below the mean 4,500 (SD = 300).', '4500 − 300 = 4200  →  mean − 1 SD'),
    S('Answer', 'Percentage of intervals below 4,200:', '16.0%'),
  ],
  40: [
    S('Recall the inclusion–exclusion formula', 'For two sets, both = A + B − at-least-one; only-A then follows by subtracting both from A.', 'n(A∪B) = n(A) + n(B) − n(A∩B);  Only A = n(A) − n(A∩B)'),
    S('Substitute the values', 'At least one certification covers 160 − 24 = 136 technicians.', 'Both = 92 + 84 − 136 = 40'),
    S('Calculate only-Air-Brake', 'Subtract the both-certified count from the Air-Brake total.', 'Only Air-Brake = 92 − 40 = 52'),
  ],
  41: [
    S('Recall the ratio-share formula', 'Each stream count is its share of the remaining total: part divided by total parts, multiplied by the remaining rakes.', 'Cement = Remaining × 4 / (5 + 4)'),
    S('Substitute the caselet values', 'Coal takes 55% of 800, leaving 45% to split between Iron Ore and Cement.', 'Remaining = 800 × 0.45 = 360'),
    S('Calculate', 'Apply the Cement share 4/9 to the remaining 360 rakes.', 'Cement = 4/9 × 360 = 160'),
  ],
  42: [
    S('Recall the percentage-count formula', 'Rakes above 45 km/h in each stream are that stream percentage multiplied by its rake count; add the three streams.', 'Above = Σ(stream count × stream %)'),
    S('Substitute the stream counts', 'Coal 440 at 70%, Iron Ore 200 at 60% and Cement 160 at 85%.', '308 + 120 + 136'),
    S('Calculate', 'Add the three above-45 counts.', 'Total above 45 km/h = 564'),
  ],
  43: [
    S('Recall the ratio formula', 'Form the ratio of the two required counts, then divide both terms by their greatest common divisor.', 'Ratio = Coal-above : IronOre-at-or-below'),
    S('Substitute the counts', 'Coal above is 70% of 440; Iron Ore at or below is the remaining 40% of 200.', '308 : 80'),
    S('Simplify', 'Divide both terms by 4.', 'Ratio = 77 : 20'),
  ],
  44: [
    S('Apply the sufficiency rule', 'A statement is sufficient only if it fixes a unique person in the asked seat; for a circular table facing the centre, left is clockwise and right is anticlockwise.', 'Unique seat ⇒ sufficient'),
    S('Test each statement', 'Statement I leaves C’s right neighbour as A or E; Statement II also leaves C’s immediate sides dependent on unsettled seats.', 'I alone: no;  II alone: no'),
    S('Combine both statements', 'Together A and E still occupy the two seats beside C in either order, so the right-hand neighbour is not fixed.', 'Answer: NOT sufficient together'),
  ],
  45: [
    S('Apply the ordering rule', 'Chain the inequalities from both statements; the lightest parcel is the one below every other parcel in the combined chain.', 'Chain all inequalities → lightest'),
    S('Test each statement', 'Statement I gives Alpha < Bravo < Cargo with Delta and Echo unplaced; Statement II gives Bravo < Delta < Echo with Alpha and Cargo unplaced.', 'Neither alone suffices'),
    S('Combine both statements', 'Alpha lies below Bravo, and Bravo lies below Cargo, Delta and Echo.', 'Answer: Both together suffice — Alpha is lightest'),
  ],
  46: [
    S('Recall the price formulas', 'Marked price relates to cost price by markup, and selling price after discount relates to cost price through profit.', 'MP = CP × (1 + markup);  CP = SP − Profit'),
    S('Test Statement I alone', 'Marked price ₹1,200 is 50% above cost price, i.e. 150% of cost price.', 'CP = 1200 / 1.5 = ₹800'),
    S('Test Statement II alone and conclude', 'After a 20% discount the selling price is ₹960, and subtracting the ₹160 profit gives the same cost price.', 'CP = 960 − 160 = ₹800;  Either statement alone suffices'),
  ],
  47: [
    S('Recall the man-days formula', 'Total work is constant in technician-days: technicians multiplied by days. Days for a new crew are total technician-days divided by crew size.', 'Technician-days = men × days'),
    S('Test Statement I alone', 'Eight technicians in 18 days fix the total work.', 'Total = 8 × 18 = 144 technician-days'),
    S('Test Statement II alone and conclude', 'Four technicians do one-third in 12 days, i.e. the whole project in 36 days — the same 144 technician-days.', 'Days for 12 = 144 / 12 = 12;  Either statement alone suffices'),
  ],
  48: [
    S('Apply the comparison rule', 'x > y is settled only if every pair satisfying the statements has that order; one valid counter-pair in each direction proves insufficiency.', 'Find x>y and x<y examples'),
    S('Test Statement I alone', 'x² > y² compares magnitudes only and says nothing about signs or order.', '|x| > |y| does not fix order'),
    S('Combine both statements', 'Both orderings occur: x = 2, y = 1 and x = −0.5, y = 0.4 each satisfy x² > y² and x − y > −2.', 'Answer: NOT sufficient together'),
  ],
  49: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; ‘k between’ means the target is k+1 steps away in the stated direction.', 'Left = +step;  Right = −step;  k between ⇒ offset k+1'),
    S('Substitute the offsets and complete', 'D is right of A; G is fourth left of D; A is fourth right of F; E is right of B.', 'Clockwise order: A-E-B-G-F-C-D'),
    S('Count from D’s right', 'Moving rightward from D passes C, F, G and B before reaching E.', 'Answer: 4 people between'),
  ],
  50: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; neighbours are one step away.', 'Left = +step;  Right = −step'),
    S('Substitute the offsets and complete', 'Q is third left of N; M is second left of R; N neighbours L and M; K does not neighbour Q.', 'Clockwise order: K-M-N-L-P-Q-R'),
    S('Count from P’s right', 'Moving rightward from P passes L and N before reaching M.', 'Answer: Two people between'),
  ],
  51: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; ‘k between’ means offset k+1 in the stated direction.', 'Left = +step;  Right = −step'),
    S('Substitute the offsets and complete', 'S is fourth left of B; O is third left of Q; P is third left of C; R neighbours C and O.', 'Clockwise order: B-O-R-C-S-Q-P'),
    S('Count from R’s left', 'Moving leftward from R passes C, S, Q and P before reaching B.', 'Answer: Four people between'),
  ],
  52: [
    S('Apply the seat-offset and between rules', 'Facing the centre, left is clockwise and right is anticlockwise; ‘one between’ means the persons are two seats apart.', 'Distance for one between = 2 seats'),
    S('Substitute all spacings and complete', 'Apply one-between spacings for P–B (from B’s left), B–R, P–D and Q–D, plus two between O and R.', 'Clockwise order: B-O-P-C-D-R-Q'),
    S('Read the neighbours of C', 'The seat anticlockwise (right) of C is P; the seat clockwise (left) of C is D.', 'Answer: P and D'),
  ],
  53: [
    S('Apply the square-table offset rule', 'Seats alternate corner–side around the square; left steps move clockwise and right steps anticlockwise from the facing-centre direction.', 'Left = +step;  Right = −step;  corners/sides alternate'),
    S('Substitute the offsets', 'A is second left of E at a side middle; C is three seats from E; B is second right of C; G sits between B and D; F is not at a corner.', 'Offsets placed in the completed square'),
    S('Count from H’s left', 'Counting leftward from H in the completed arrangement reaches D after the intervening seats.', 'Answer: Two people between'),
  ],
  54: [
    S('Apply the position rule', 'Number boxes from the bottom (1 = bottom). ‘k between’ means the position difference is k+1, and ‘only X above’ fixes the top positions.', 'Position difference = boxes between + 1'),
    S('Substitute the positions', 'No box below B puts B at position 1; only E above G puts G sixth and E seventh; two between D and B puts D fourth.', 'Stack bottom→top: B-F-A-D-C-G-E'),
    S('Count between B and G', 'Positions strictly between B (1st) and G (6th) are F, A, D and C.', 'Answer: 4 boxes between'),
  ],
  55: [
    S('Apply the position rule', 'Number boxes from the bottom. ‘Only E below N’ and ‘only R above A’ fix the bottom pair and top pair respectively.', 'Only one below ⇒ positions 1–2;  only one above ⇒ positions 6–7'),
    S('Substitute the spacings and complete', 'Two boxes between A and S gives their positions four apart; T not immediately above S removes the remaining ambiguity.', 'Stack bottom→top: E-N-S-P-T-A-R'),
    S('Count between P and E', 'Strictly between E (1st) and P (4th) sit N and S.', 'Answer: Two boxes between'),
  ],
  56: [
    S('Apply the position rule', 'Number boxes from the bottom of seven. ‘Three above’ fixes a position from the top; immediate neighbours differ by one position.', 'From-bottom position = 7 − (boxes above)'),
    S('Substitute the spacings', 'Three above N puts N fourth from bottom; one between H and N puts H second; three between H and A with A above N puts A sixth and R fifth.', 'Stack bottom→top: G-H-C-N-R-A-J'),
    S('Count above H', 'Boxes above the second-from-bottom box are C, N, R, A and J.', 'Answer: 5 boxes above'),
  ],
  57: [
    S('Apply the floor-position rules', 'Floors run 1 (lowest) to 6 (topmost). Use the parity condition, the floor-sum equation fN + fZ = 5, and spacing differences.', 'fN + fZ = 5;  |fZ − fX| = 4 for three between'),
    S('Substitute and solve', 'N is odd and not 5, so with the sum condition N = 3 and Z = 2; three between Z and X puts X on floor 6, and C immediately above V fills floors 4–5.', 'Floors 1–6: B, Z, N, V, C, X'),
    S('Count below Z', 'Floors below floor 2 number exactly one (floor 1).', 'Answer: 1 person below'),
  ],
  58: [
    S('Apply the floor-position rules', 'Floors run 1 (lowest) to 6 (topmost); ‘two between’ means a floor difference of 3, and ‘immediately below’ means a difference of 1.', 'Two between ⇒ |Δfloor| = 3'),
    S('Substitute the clues', 'L is even but not 4; D is odd but not 1; F is one floor below D; D and N are three floors apart.', 'Forced: D = 5, F = 4, L = 6, E = 3, N = 2, M = 1'),
    S('Read above M', 'The floor immediately above M on floor 1 is floor 2.', 'Answer: N'),
  ],
  59: [
    S('Apply the floor-position rules', 'Floors run 1 (bottom) to 6 (top); ‘two between’ means a floor difference of 3 and ‘immediately above’ means a difference of +1.', 'Two between ⇒ |Δfloor| = 3;  immediately above ⇒ +1'),
    S('Substitute the clues and complete', 'M is even below floor 5 and three floors from K; O is immediately above P; L is odd and above M; N is not on floor 1.', 'Floors 1–6: K, P, O, M, L, N'),
    S('Read floor 3', 'The third floor from the bottom holds:', 'O'),
  ],
  60: [
    S('Apply the month-position rule', 'List the months in calendar order and classify them by length: 31-day months are Jan, May, Jul; 30-day months are Apr, Sep, Nov.', 'Months: Jan, Feb, Apr, May, Jul, Sep, Nov'),
    S('Substitute the E–G clue', 'E immediately before G in adjacent 31-day months can only be the May–July pair in this list.', 'E = May;  G = July'),
    S('Answer', 'The engineer born in May is:', 'E'),
  ],

  61: [
    S('Recall the logic formulas', '‘If and only if’ is equivalence, ‘at least one’ is inclusive or, and ‘if … then’ is implication. Test each option against all three.', 'R1 ↔ ¬R2;  R2 ∨ R3;  R3 → R1'),
    S('Test the combinations', '(1,0,1): equivalence holds, R3 is active, and R3→R1 holds. (0,1,0): equivalence holds and R2 is active. (1,1,0): equivalence fails.', 'Two combinations satisfy all three'),
    S('Answer', 'Combinations satisfying all conditions:', 'Both (1, 0, 1) and (0, 1, 0)'),
  ],
  62: [
    S('Recall the subset-chain rule', 'All-A-are-B and All-B-are-C give All-A-are-C. A ‘some’ link proves overlap only between the two sets it directly connects (in either direction).', 'A ⊆ B ⊆ C  ⇒  A ⊆ C'),
    S('Substitute the statements', 'Liquid ⊆ water ⊆ juice proves conclusion (I). Some juices are syrup overlaps juice with syrup, but need not touch the liquid subset.', '(I) follows;  (II) not forced'),
    S('Answer', 'Conclusions that follow:', 'Only conclusion (I)'),
  ],
  63: [
    S('Recall the syllogism rules', 'A set contained in two sets overlaps both of them. A ‘some’ statement proves overlap only for the sets it links; it cannot be chained through a third set.', 'Sand ⊆ Stone and Sand ⊆ Cement'),
    S('Substitute the statements', 'Sand cements that are also stone prove (II). Mud overlaps only some cements, which need not be the sand cements, so (I) is unforced.', '(II) follows;  (I) not forced'),
    S('Answer', 'Conclusions that follow:', 'Only conclusion (II)'),
  ],
  64: [
    S('Recall the clock formula', 'The minute hand gains 360° on the hour hand every 12/11 hours, producing one opposition per such interval in each 12-hour cycle.', 'Oppositions per 12 h = 11;  interval = 12/11 h'),
    S('Substitute the full day', 'A continuous 24-hour day contains two 12-hour cycles.', '24 h = 2 × 12 h'),
    S('Calculate', 'Double the 12-hour count.', 'Oppositions = 11 × 2 = 22'),
  ],
  65: [
    S('Recall the odd-days formula', 'Weekday shifts add 1 odd day per ordinary year and 2 per leap year; reduce the total modulo 7, then add the day-of-year offset.', 'Shift ≡ years + leap years (mod 7)'),
    S('Substitute up to 1869', 'From year 1 to the end of 1868 there are 1868 years including 453 leap years; 2 October 1869 is day 275 of a non-leap year.', 'Odd days to 1 Jan 1869 ≡ 4;  offset 274 ≡ 1 (mod 7)'),
    S('Calculate the weekday', '1 January 1869 was a Friday; one further weekday gives Saturday.', 'Answer: Saturday'),
  ],
  66: [
    S('Apply the assumption rule', 'An assumption is implicit if the statement cannot work without it: the action must be both needed (a real problem) and expected to work (a deterrent).', 'Needed + expected to work ⇒ implicit'),
    S('Test assumption I', 'Higher fines and magistrate squads are chosen because they are expected to deter ticketless travel.', 'Implicit'),
    S('Test assumption II and conclude', 'Action ‘to curb’ ticketless travel presupposes it currently causes significant revenue loss; both premises are required.', 'Answer: Both assumptions (I) and (II)'),
  ],
  67: [
    S('Apply the relation-chain rule', 'Decode left to right: each symbol relates the person on its left to the person on its right, building one family chain.', 'G # N # V + K # T'),
    S('Substitute the meanings', 'G is N’s daughter; N is V’s daughter; V is K’s mother; K is T’s daughter. Hence V and T are the parents of N and K.', 'T = father of N and K'),
    S('Relate T to G', 'N is G’s mother, so N’s father is G’s maternal grandfather.', "Answer: Mother's father"),
  ],
  68: [
    S('Apply the relation-chain rule', 'Combine the stated relations into one family tree, then read Jq’s branch against Dv.', 'Lg daughter of Dv;  Qb brother of Lg'),
    S('Substitute the relations', 'Pd, wife of Dv, is Lg’s mother, so her brother Qb is Dv’s son. Jq is Qb’s daughter.', 'Jq = daughter of Dv’s son'),
    S('Answer', 'Jq is related to Dv as:', "Son's daughter"),
  ],
  69: [
    S('Recall the displacement formula', 'Resolve the route into east–west and north–south sums; facing directions rotate at each left turn (south → east → north → west → south).', 'Δeast = Σeast − Σwest;  Δnorth = Σnorth − Σsouth'),
    S('Substitute the five legs', 'South 42, east 40, north 54, west 48, south 12.', 'Δnorth = 54 − 42 − 12 = 0;  Δeast = 40 − 48 = −8 km'),
    S('Return direction', 'The endpoint is 8 km west of the start, so the return leg heads east.', '8 km to the east'),
  ],
  70: [
    S('Recall the substitution and BODMAS rules', 'Replace each coded symbol by its meaning, then evaluate division/multiplication before addition/subtraction.', '+→−,  −→×,  ×→÷,  ÷→+'),
    S('Substitute into the equation', 'Apply the replacements to 57 − 7 ÷ 119 + 288 × 2.', '57 × 7 + 119 − 288 ÷ 2'),
    S('Calculate', 'Multiplication and division first: 399 and 144.', '399 + 119 − 144 = 374'),
  ],
  71: [
    S('Use the central-idea test', 'The central idea is the claim the whole passage supports: subject plus author’s main claim, stated in the opening and closing sentences.', 'Main claim must cover the whole passage'),
    S('Eliminate the options', 'Container danger, mixed-traffic economy and halting passenger trains contradict the passage; segregation improving both services matches every sentence.', 'Only the segregation option survives'),
    S('Answer', 'Central idea:', 'Dedicated freight corridors separate goods and passenger traffic, improving efficiency and punctuality for both'),
  ],
  72: [
    S('Use the evidence-location rule', 'Find the sentence giving the cause of rising transit times, then match it word-for-word in meaning to an option.', 'Cause stated for mixed traffic'),
    S('Substitute the passage evidence', 'Slow freight trains are repeatedly looped onto sidings so faster passenger trains can pass, inflating transit times.', 'Sidings → delays'),
    S('Answer', 'Transit times increase because:', 'Freight trains must repeatedly wait on sidings for faster passenger trains'),
  ],
  73: [
    S('Apply the passage-solution rule', 'The remedy must remove the exact bottleneck named: freight losing priority on a shared suburban line.', 'Remove sharing of the line'),
    S('Substitute the passage solution', 'Heavy-haul corridors engineered for higher axle loads segregate freight from passenger services.', 'Dedicated freight corridor'),
    S('Answer', 'Direct intervention:', 'Developing a dedicated freight corridor with high axle-load capacity'),
  ],
  74: [
    S('Use the structure test', 'Identify the job of each part: opening claim, supporting problem, closing benefit summary.', 'Solution → problem → benefits'),
    S('Substitute the passage order', 'Sentence one states the DFC solution; the middle explains mixed-traffic delays; the end summarises gains for freight and passenger operations.', 'Matches option A'),
    S('Answer', 'Organisation:', 'Statement of a solution, explanation of the underlying problem, and summary of dual operational benefits'),
  ],
  75: [
    S('Use the tone test', 'Tone follows word choice: neutral technical vocabulary with balanced claims is informative and analytical, not dramatic or sarcastic.', 'Neutral technical wording'),
    S('Test the options', 'Suspense, sarcasm and autobiography require language that is absent from the passage.', 'Option A remains'),
    S('Answer', 'Style and tone:', 'Informative, analytical, and pragmatic'),
  ],
  76: [
    S('Use the main-point test', 'The main point joins the new method (SCADA telemetry) to its effect (rapid localisation and isolation, hence shorter outages).', 'Method + effect = main point'),
    S('Substitute the passage claims', 'Control-room engineers pinpoint faults in seconds, isolate only the damaged sub-section, and restore adjacent sectors at once.', 'Fast isolation cuts outage time'),
    S('Answer', 'Main point:', 'SCADA telemetry and remote isolators drastically reduce power-outage durations by enabling rapid fault localization and isolation'),
  ],
  77: [
    S('Use the evidence-location rule', 'Find the sentence describing the earlier system’s weakness, then match its cause to an option.', 'Earlier weakness stated directly'),
    S('Substitute the evidence', 'Fault localisation required engineers to patrol track segments manually after a substation tripped, prolonging interruptions.', 'Manual patrolling caused delays'),
    S('Answer', 'Earlier prolonged interruptions were caused by:', 'The need for field engineers to patrol tracks manually to locate faults after a trip'),
  ],
  78: [
    S('Apply the passage-method rule', 'Apply the three-step SCADA method to the scenario: pinpoint, isolate only the faulted sector, restore the rest.', 'Pinpoint → isolate → restore'),
    S('Substitute Sector 4', 'The branch short-circuits Sector 4 only, so only Sector 4 is remotely isolated while adjacent healthy sectors are restored.', 'Sector 4 isolated; neighbours restored'),
    S('Answer', 'Disruption is minimised by:', 'Remotely isolating Sector 4 while restoring power to adjacent healthy sectors'),
  ],
  79: [
    S('Use the contrast test', 'A structural device is shown by what the two halves of the passage do: the first describes the old manual method, the second its automated replacement.', 'Old method vs new method'),
    S('Substitute the passage halves', 'Manual patrolling after a trip is contrasted with seconds-fast SCADA diagnostics and remote isolators.', 'Before-and-after comparison'),
    S('Answer', 'Structural device:', 'A before-and-after comparison contrasting manual fault-finding with automated remote isolation'),
  ],
  80: [
    S('Use the context-clue rule', 'A remotely actuated motorized isolator is operated from the control room, so ‘actuated’ must mean activated into mechanical motion.', 'Remote operation ⇒ activated'),
    S('Test the options', 'Dismantled, insulated and manually inspected contradict remote actuation from the control room.', 'Option B remains'),
    S('Answer', '“Actuated” most nearly means:', 'Activated or set into mechanical motion'),
  ],

  81: [
    S('Recall the shift rule', 'Letter positions advance by fixed amounts and the number increases by a fixed amount; verify the rule on both given pairs.', 'Shift pattern: +3, +4;  number +3'),
    S('Substitute VP 26', 'Apply +3 to V, +4 to P and +3 to 26.', 'V→Y, P→T, 26→29'),
    S('Answer', 'VP 26 is related to:', 'YT 29'),
  ],
  82: [
    S('Recall the permutation rule', 'Each step moves the first letter to the end and shifts every other letter one place left (left rotation by one).', 'ABCD → BCDA → CDAB'),
    S('Substitute the given triads', 'DASH → ASHD → SHDA and GAME → AMEG → MEGA both follow left rotation twice.', 'Rule verified on both pairs'),
    S('Test the options', 'BALD → ALDB → LDBA rotates left twice; IRON’s second step (RONI → ONRI) breaks the rotation.', 'Answer: BALD - ALDB - LDBA'),
  ],
  83: [
    S('Recall the linear-rule form', 'Assume the relation is output = input + constant, since both given pairs increase by the same amount.', 'Output = Input + c'),
    S('Substitute the given pairs', 'Find the constant from each pair.', '144 − 52 = 92;  173 − 81 = 92  →  c = 92'),
    S('Apply and calculate', 'Add the constant 92 to 63.', '63 + 92 = 155'),
  ],
  84: [
    S('Recall the operation-sequence rule', 'Read each set as successive operations on the previous number: add, add, then divide.', 'Operations: +5, +10, ÷2'),
    S('Substitute the given sets', 'Verify: 157→162→172→86 and 93→98→108→54.', 'Rule verified on both sets'),
    S('Test the options', 'Only 185 → 190 → 200 → 100 applies +5, +10 and ÷2 in order.', 'Answer: 185 - 190 - 200 - 100'),
  ],
  85: [
    S('Recall the difference rule', 'For a series, list successive differences and look for a known sequence (here cubes).', 'Differences: 1, 8, 27, 64, … = n³'),
    S('Substitute the next difference', 'The next cube after 4³ = 64 is 5³ = 125.', 'Next difference = 125'),
    S('Calculate the next term', 'Add the next difference to the last term.', '119 + 125 = 244'),
  ],
  86: [
    S('Recall the cluster rule', 'Treat letters and number separately: each letter advances by a fixed number of places (mod 26) and the number changes by a fixed step.', 'Letters +3 (mod 26);  number −5'),
    S('Substitute and continue', 'Advance each letter of YVX by +3 with wrap-around, and reduce 36 by 5.', 'Y→B, V→Y, X→A;  36−5 = 31'),
    S('Answer', 'Next cluster:', 'BYA 31'),
  ],
  87: [
    S('Recall the cluster rule', 'Each letter moves by a fixed step and the number by a fixed step; read both patterns from the given clusters.', 'Letters −1;  number +5'),
    S('Substitute and continue', 'Move each letter of BDB back one place and add 5 to 100.', 'B→A, D→C, B→A;  100+5 = 105'),
    S('Answer', 'Next cluster:', 'ACA 105'),
  ],
  88: [
    S('Recall the difference rule', 'List successive differences and recognise the sequence before extrapolating.', 'Differences: −125, −64, −27, −8 = −5³, −4³, −3³, −2³'),
    S('Substitute the next difference', 'The next term in the cube pattern is −1³ = −1.', 'Next difference = −1'),
    S('Calculate the next term', 'Add the next difference to the last term.', '101 − 1 = 100'),
  ],
  89: [
    S('Recall the common-code rule', 'In sentence codes, a word common to both sentences takes the code common to both code groups.', 'Common word ↔ common code'),
    S('Substitute the two sentences', '‘mobile’ occurs in both sentences; the shared code token is gf.', 'mobile = gf'),
    S('Answer', 'Code for mobile:', 'gf'),
  ],
  90: [
    S('Recall the set-intersection rule', 'Common letters take the common digits; the letter occurring in only one word takes the digit occurring in only that word’s code.', 'Unique letter ↔ unique digit'),
    S('Substitute MILE and TIME', 'Common letters M, I, E share digits 9, 5, 4; T is unique to TIME.', 'T = 2 (the digit unique to TIME = 5429)'),
    S('Answer', 'Code for T:', '2'),
  ],
  91: [
    S('Recall the common-code rule', 'A word common to both coded sentences carries the code token common to both groups.', 'Common word ↔ common code'),
    S('Substitute the two sentences', '‘kids’ occurs in both; the shared code token is rs.', 'kids = rs'),
    S('Answer', 'Code for kids:', 'rs'),
  ],
  92: [
    S('Recall the set-intersection rule', 'Common letters take the common digits; a letter unique to one word takes that word’s unique digit.', 'Unique letter ↔ unique digit'),
    S('Substitute LITE and EDIT', 'Common letters I, T, E share digits 1, 5, 2; D is unique to EDIT.', 'D = 4 (the digit unique to EDIT = 5124)'),
    S('Answer', 'Code for D:', '4'),
  ],
  93: [
    S('Recall the pattern rule', 'Count a symbol only when its left neighbour is a letter AND its right neighbour is a symbol: pattern Letter–Symbol–Symbol.', 'Letter – Symbol – Symbol'),
    S('Scan the series', 'Testing each symbol: @ is preceded by O and followed by $; every other symbol fails at least one side.', 'Only @ qualifies'),
    S('Answer', 'Number of such symbols:', '1'),
  ],
  94: [
    S('Recall the digit-extraction rule', 'Find the highest and lowest numbers, read the specified digit positions (third digit = units, second digit = tens), then add.', 'Sum = (3rd digit of highest) + (2nd digit of lowest)'),
    S('Substitute the numbers', 'Highest is 825 and lowest is 149.', '3rd digit of 825 = 5;  2nd digit of 149 = 4'),
    S('Calculate', 'Add the two extracted digits.', '5 + 4 = 9'),
  ],
  95: [
    S('Recall the ordering rule', 'Chain all heavier/lighter statements into one descending order, then read off the asked rank.', 'Build one chain, then count ranks'),
    S('Substitute the statements', 'T3 exceeds only T6; T2 exceeds T3; T1 exceeds T2 but is below T4; T5 exceeds T4.', 'T5 > T4 > T1 > T2 > T3 > T6'),
    S('Read the third rank', 'Descending ranks: T5 first, T4 second, then:', 'T1'),
  ],
  96: [
    S('Recall the ordering rule', 'Chain the inequalities into one descending order and use the ‘not lightest’ clue to order the bottom two.', 'Build one chain, then count from the bottom'),
    S('Substitute the statements', 'B3 > B6 > B1 > B4, with B2 and B5 both below B4; B5 is not lightest, so B2 sits below B5.', 'B3 > B6 > B1 > B4 > B5 > B2'),
    S('Read the second-lightest rank', 'From the bottom: B2 lightest, then:', 'B5'),
  ],
  97: [
    S('Recall the rank rule', '‘More than only two’ fixes a person’s rank from the bottom; chain the remaining inequalities above and below that rank.', 'Rank from bottom = (number below) + 1'),
    S('Substitute the statements', 'R has exactly two below (S, then Q); above R the chain P < U < V < T fills the rest.', 'T > V > U > P > R > S > Q'),
    S('Count above U', 'Only T and V stand above U in the chain.', 'Answer: Two'),
  ],
  98: [
    S('Recall the line-position rule', 'Number lines 1 (West) to 6 (East); ‘two between’ means a line difference of 3 and ‘immediately west’ means one line less.', 'Two between ⇒ Δline = 3;  immediate west ⇒ −1'),
    S('Substitute the clues', 'Shatabdi on line 3 with two trains between it and Humsafar puts Humsafar on line 6; Duronto immediate west of Humsafar takes line 5.', 'Shatabdi = 3;  Duronto = 5;  Humsafar = 6'),
    S('Complete line 1', 'Garib Rath east of Rajdhani with neither on line 1 fills lines 2 and 4, leaving line 1 to the remaining train.', 'Answer: Sampark Kranti'),
  ],
  99: [
    S('Recall the position-difference rule', 'Number the birth years in order (1991 = 1st … 2005 = 7th); ‘two between’ means a position difference of 3, and ‘immediately before’ means one position earlier.', 'Two between ⇒ Δposition = 3'),
    S('Substitute the fixed positions', 'W is 1998 (4th). Two between W and U with Y immediately before U fixes the upper end of the order; V lies after W, and K is not in 1991.', 'Year order: 1991, 1994, 1996, 1998, 2000, 2002, 2005'),
    S('Read the position of X', 'In the completed arrangement X occupies the third slot:', '1996'),
  ],
  100: [
    S('Recall the row-position rule', 'Facing north, right steps move east and left steps move west along the row; ‘third to the right’ is a +3 position shift and ‘two between’ is a difference of 3.', 'Right = +3 seats;  Left = −step'),
    S('Substitute the clues and complete', 'C is three right of G with neither at an end; F is three from C; A is two left of F; E neighbours G at the west end; B is immediately left of D.', 'West→East: E, G, B, D, C, A, H, F'),
    S('Count third to the left of H', 'Leftward from H: A is first, C second, D third.', 'Answer: D'),
  ],
}
