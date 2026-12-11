// Hand-authored, reference-style solutions for Day 4: titled steps, explanatory line, centered working.
const S = (title, text, math) => ({ title, text, math })

export const DAY4_SOLUTIONS = {
  1: [
    S('Recall gravity in free fall', 'A freely falling body is acted on only by gravity, which produces a constant acceleration.', 'a = g (constant)'),
    S('Match the motion type', 'Motion with constant acceleration, even though speed changes, is uniformly accelerated motion.', 'Uniformly accelerated motion'),
    S('Answer', 'Free fall corresponds to:', 'Uniformly accelerated motion'),
  ],
  2: [
    S('Recall the electrical units', 'Volt measures potential difference, ampere measures current and coulomb measures charge.', 'V, A, C are other quantities'),
    S('Identify resistance', 'The unit measuring opposition to current flow is the ohm.', 'Resistance unit = Ω'),
    S('Answer', 'Electrical resistance is measured in:', 'Ohm (Ω)'),
  ],
  3: [
    S('Convert the speed', 'Convert 72 km/h to metres per second.', '72 × 5/18 = 20 m/s'),
    S('Find the retardation', 'Using v² = u² + 2as over 40 m to rest.', 'a = 20² ÷ (2 × 40) = 5 m/s²'),
    S('Retarding force', 'Force equals mass multiplied by retardation.', 'F = 1,500 × 5 = 7,500 N'),
  ],
  4: [
    S('Recall linear expansion', 'Expansion equals original length multiplied by the coefficient of expansion and the temperature rise.', 'ΔL = LαΔT'),
    S('Substitute the values', 'Use L = 20 m, α = 1.2 × 10⁻⁵ per °C and ΔT = 30 °C.', 'ΔL = 20 × 1.2×10⁻⁵ × 30'),
    S('Calculate', 'Evaluate and convert metres to millimetres.', 'ΔL = 0.0072 m = 7.2 mm'),
  ],
  5: [
    S('Use floating equilibrium', 'A floating body displaces water equal in weight to itself, so the submerged fraction equals the density ratio.', 'ρwood / ρwater = submerged fraction'),
    S('Substitute the fraction', 'Seventy-five percent of the volume is submerged in water of density 1000 kg/m³.', 'ρwood = 0.75 × 1000'),
    S('Answer', 'Density of the wood:', '750 kg/m³'),
  ],
  6: [
    S('Ideal machine relation', 'Neglecting friction, effort multiplied by incline length equals weight multiplied by height raised.', 'Effort × 5 = 600 × 1.5'),
    S('Solve for effort', 'Divide the work done against gravity by the incline length, since motion at constant speed needs no net acceleration force.', 'Effort = 900 ÷ 5'),
    S('Answer', 'Effort needed parallel to the incline:', '180 N'),
  ],
  7: [
    S('Recall electrical energy', 'Energy equals power multiplied by time.', 'E = P × t'),
    S('Convert the time', 'Fifteen minutes is 900 seconds.', 't = 15 × 60 = 900 s'),
    S('Calculate the heat', 'Multiply power by time and convert joules to kilojoules.', 'E = 100 × 900 = 90,000 J = 90 kJ'),
  ],
  8: [
    S('Factor the cubes', 'The fraction is the sum of two cubes divided by the matching quadratic form.', '(a³ + b³) / (a² − ab + b²) = a + b'),
    S('Apply the identity', 'Here a = 525 and b = 321, so the fraction equals their sum before the final factor.', '525 + 321 = 846'),
    S('Multiply by the last factor', 'Divide by 96 − 36 = 60.', '846 ÷ 60 = 14.1'),
  ],
  9: [
    S('Scale out the HCF', 'Write X = 13a and Y = 13b with a and b coprime, since their HCF is the full 13.', 'XY = 169ab = 6760'),
    S('Find the product ab', 'Divide the given product by 169.', 'ab = 6760 ÷ 169 = 40'),
    S('Count coprime pairs', 'Factor pairs of 40 that are coprime are (1, 40) and (5, 8), giving two pairs with X greater than Y.', 'Answer: 2 pairs'),
  ],
  10: [
    S('Find the joint interval', 'Bells ringing every 18, 24 and 30 minutes together ring every LCM of the three intervals.', 'LCM(18, 24, 30) = 360 min = 6 hours'),
    S('Count the joint ringings', 'The bells ring together at 6:30 AM (first), then after each 6-hour interval.', '1st 6:30 AM, 2nd 12:30 PM'),
    S('Third joint ringing', 'Add one more 6-hour interval.', '6:30 PM'),
  ],
  11: [
    S('Chain the ratios', 'Make B common between the first two ratios and C common between the last two.', 'A : B : C : D = 16 : 24 : 30 : 35'),
    S('Value of one part', 'The 105 parts total ₹7,770.', '7,770 ÷ 105 = ₹74'),
    S('Share of A', 'A takes 16 parts.', '16 × 74 = ₹1,184'),
  ],
  12: [
    S('Find the investments', 'Z invested 7 parts worth ₹14,000, so one part is ₹2,000.', 'X = ₹10,000, Y = ₹6,000, Z = ₹14,000'),
    S('Capital for the year', 'X withdraws half after 6 months; count capital-months for each partner.', 'X = 90,000; Y = 72,000; Z = 168,000'),
    S('Profit difference', 'Share the ₹55,000 profit in capital-month ratio 90 : 72 : 168 and subtract Y from X.', '₹15,000 − ₹12,000 = ₹3,000'),
  ],
  13: [
    S('Find the total spend', 'Multiply each group size by its average spend and add the three totals.', '12×184 + 73×234 + 80×390 = ₹50,490'),
    S('Count all members', 'Add the three group sizes.', '12 + 73 + 80 = 165 members'),
    S('Overall average', 'Divide total spend by total members.', '50,490 ÷ 165 = ₹306'),
  ],
  14: [
    S('Write the six numbers', 'Six consecutive even numbers from n rise by 2 each time up to n + 10.', 'n, n+2, n+4, n+6, n+8, n+10'),
    S('Use the average', 'The average of an arithmetic sequence is the middle value.', 'Average = n + 5 = 175'),
    S('Smallest number', 'Solve for n.', 'n = 170'),
  ],
  15: [
    S('Find the valid votes', 'Only 84% cast votes and 20% of polled votes were invalid, leaving 80% of polled as valid.', 'Valid = 0.84 × 0.80 × V = 0.672V'),
    S('Use the winning margin', 'The winner took 58% of valid votes and the loser 42%, a margin of 16% of valid votes.', '0.16 × 0.672V = 336'),
    S('Solve for registered voters', 'Divide 336 by 0.10752.', 'V = 3,125 voters'),
  ],
  16: [
    S('Work back from R', 'R paid ₹3,927 after Q sold at a 67% loss, keeping 33% of Q’s cost.', 'Q cost = 3,927 ÷ 0.33 = ₹11,900'),
    S('Work back through P to Q', 'That ₹11,900 was P’s selling price at 70% profit, i.e. 170% of P’s cost.', 'P cost × 1.70 = 11,900'),
    S('Price paid by P', 'Divide by 1.70.', '₹11,900 ÷ 1.70 = ₹7,000'),
  ],
  17: [
    S('Set up the false-weight equation', 'Claiming to sell at a 25% loss means charging 75% of the true value of a claimed kilogram, while actually gaining 70%.', '0.75 / w = 1.70'),
    S('Solve for the weight used', 'Divide 0.75 by 1.70 to get kilograms per claimed kilogram.', 'w = 0.4412 kg'),
    S('Convert to grams', 'Multiply kilograms by 1000 and round to one decimal place.', '441.2 gm'),
  ],
  18: [
    S('Equate the two amounts', 'Vijay’s sum grows for one fewer year at 10%, so his principal is 1.1 times Ajay’s principal.', 'Vijay = 1.1 × Ajay'),
    S('Use the total', 'The two shares add to ₹1,407.', '2.1 × Ajay = 1,407'),
    S('Ajay’s share', 'Divide by 2.1.', 'Ajay = ₹670'),
  ],
  19: [
    S('Distances travelled', 'Multiply each speed by its time.', '20×90 + 72×66 = 1,800 + 4,752 = 6,552 m'),
    S('Total time', 'Add the two travelling times.', '90 + 66 = 156 min'),
    S('Average speed', 'Total distance divided by total time.', '6,552 ÷ 156 = 42 m/min'),
  ],
  20: [
    S('Find the stream speed', 'Upstream speed is 80 km in 4 hours, i.e. 20 km/h, against a still-water speed of 25 km/h.', 'Stream = 25 − 20 = 5 km/h'),
    S('Downstream speed and time', 'Downstream speed is 30 km/h, taking 80 ÷ 30 hours for the return.', 'Return = 2 h 40 min'),
    S('Total time', 'Add upstream and downstream times.', '4 h + 2 h 40 min = 6 hours 40 minutes'),
  ],
  21: [
    S('Work in a two-day pair', 'A does 1/20 in a day and B does 1/25, alternating from A.', 'Pair work = 1/20 + 1/25 = 9/100'),
    S('Complete pairs', 'Eleven pairs take 22 days and finish 99/100 of the work.', 'Remaining = 1/100'),
    S('Final part-day', 'On day 23 A needs one-fifth of a day to finish the last 1/100.', 'Total = 22 1/5 days'),
  ],
  22: [
    S('Rewrite the squares', 'x² + y² expressed through the difference and product.', 'x² + y² = (x − y)² + 2xy'),
    S('Substitute the values', 'Use x − y = 5 and xy = 21.', 'x² + y² = 25 + 42 = 67'),
    S('Add xy', 'Add the product term to complete the expression.', '67 + 21 = 88'),
  ],
  23: [
    S('Write the present ages', 'Let each twin be x; Meena, whose age equals their sum, is 2x.', 'Meena = 2x'),
    S('Use the ratio four years ago', 'Four years earlier the twin-to-Meena ratio was 1 : 3.', '(x − 4) / (2x − 4) = 1/3'),
    S('Solve and project', 'Solving gives x = 8 now, so Trishana will be 12 in four years.', 'Answer: 12 years'),
  ],
  24: [
    S('Find the common difference', 'From the 7th to the 15th term spans 8 common differences.', '8d = 74 − 34 = 40 → d = 5'),
    S('Find the first term', 'Work back from the 7th term.', 'a = 34 − 6×5 = 4'),
    S('Sum of 25 terms', 'Use Sₙ = n/2 · [2a + (n−1)d].', 'S₂₅ = 25/2 × (8 + 120) = 1,600'),
  ],
  25: [
    S('Chord of contact relation', 'For tangent length AB = 30 and chord of contact BC = 24, the chord relates radius, tangent and centre distance.', 'BC = 2r·AB / AO, AO = √(r² + 30²)'),
    S('Solve for the radius', 'Substituting BC = 24 gives 24√(r² + 900) = 60r, i.e. 21r² = 3600.', 'r² = 3600 / 21 ≈ 171.4'),
    S('Radius to nearest integer', 'Take the square root and round.', 'r ≈ 13 cm'),
  ],
  26: [
    S('Find cos A', 'From sin A = √3/7, use sin²A + cos²A = 1 with A acute.', 'cos A = √(1 − 3/49) = √46 / 7'),
    S('Secant and cosecant', 'Take reciprocals.', 'sec A = 7/√46, cosec A = 7/√3'),
    S('Multiply by √23', 'Simplify under the root: 138 = 23 × 6.', '√23 × 49/√138 = 49√6/6'),
  ],
  27: [
    S('Volume delivered', 'Pipe radius is 1 cm and speed is 500 cm/s, flowing for 780 seconds.', 'V = π×1²×500×780 = 390,000π cm³'),
    S('Tank base area', 'The tank radius is 100 cm.', 'Area = π×100² = 10,000π cm²'),
    S('Rise in level', 'Divide delivered volume by base area.', '390,000π ÷ 10,000π = 39 cm'),
  ],
  28: [
    S('Count favourable cards', 'There are 4 kings and 13 spades, with the king of spades counted in both.', 'Favourable = 4 + 13 − 1 = 16'),
    S('Total outcomes', 'A standard deck has 52 cards.', 'Total = 52'),
    S('Probability', 'Divide favourable outcomes by total outcomes.', '16/52 = 4/13'),
  ],
  29: [
    S('Midpoints and fx', 'Class midpoints are 4, 12, 20, 28, 36, 44; multiply each by its frequency.', 'Σfx = 8+48+140+140+108+264 = 708'),
    S('Total frequency', 'Add the six frequencies.', 'Σf = 2+4+7+5+3+6 = 27'),
    S('Mean', 'Divide Σfx by Σf.', '708 ÷ 27 = 26.22'),
  ],
  30: [
    S('Find the mean', 'Add the ten values and divide by 10.', 'Mean = 550 ÷ 10 = 55'),
    S('Absolute deviations', 'Subtract 55 from each value, drop signs and add.', '3+10+13+11+6+4+11+10+7+5 = 80'),
    S('Mean deviation', 'Divide by the number of observations.', '80 ÷ 10 = 8'),
  ],

  31: [
    S('Add the locos at each shed', 'Ghaziabad total is electric plus diesel; likewise for Lallaguda.', 'GZB = 140 + 20 = 160; LGD = 130 + 10 = 140'),
    S('Form the ratio', 'Write the two totals as a ratio.', '160 : 140'),
    S('Simplify', 'Divide both terms by 20.', '8 : 7'),
  ],
  32: [
    S('Total electric locos', 'Add electric overhauls across all five sheds.', '140 + 115 + 90 + 125 + 130 = 600'),
    S('Total locos', 'Electric plus diesel across all sheds: diesel sums to 150.', 'Total = 600 + 150 = 750'),
    S('Electric percentage', 'Electric share of the combined total.', '600 ÷ 750 × 100 = 80%'),
  ],
  33: [
    S('Spares per locomotive', 'Divide spares cost by total locos overhauled at each shed.', 'GZB 0.30, BSL 0.30, ET 0.34, TKD 0.28, LGD ≈0.279'),
    S('Compare the values', 'Itarsi is highest; Lallaguda is just below Tughlakabad as the lowest.', 'Lowest = Lallaguda'),
    S('Answer', 'Lowest average spare-parts expenditure per locomotive:', 'Lallaguda (LGD)'),
  ],
  34: [
    S('Total electric locos', 'Add electric overhauls across all five sheds.', '600'),
    S('Total diesel locos', 'Add diesel overhauls across all five sheds.', '20 + 35 + 60 + 25 + 10 = 150'),
    S('Difference', 'Subtract diesel from electric.', '600 − 150 = 450'),
  ],
  35: [
    S('New Itarsi spend', 'Reduce Itarsi spares cost of ₹51 Crore by 10%.', '51 × 0.90 = ₹45.9 Crore'),
    S('Total budget', 'The total across all sheds remains unchanged at five-shed sum.', '48 + 45 + 51 + 42 + 39 = ₹225 Crore'),
    S('Itarsi share', 'Express new Itarsi spend as a percentage of the unchanged total.', '45.9 ÷ 225 × 100 = 20.4%'),
  ],
  36: [
    S('Commuters on each corridor', 'Apply the percentage shares to 3,60,000.', 'A = 28% → 1,00,800; D = 18% → 64,800'),
    S('Difference in commuters', 'Subtract D from A, equivalently 10% of the total.', '1,00,800 − 64,800'),
    S('Answer', 'More commuters on A than D:', '36,000'),
  ],
  37: [
    S('Combined percentage', 'Add the shares of Corridors B and E.', '22% + 12% = 34%'),
    S('Convert to an angle', 'One percent of a pie chart is 3.6 degrees.', '34 × 3.6°'),
    S('Answer', 'Combined central angle:', '122.4°'),
  ],
  38: [
    S('Commuters on Corridor C', 'Corridor C carries 20% of the daily total.', '0.20 × 3,60,000 = 72,000'),
    S('Single-journey share', 'Sixty percent of them buy single tickets (40% hold passes).', '0.60 × 72,000'),
    S('Answer', 'Single-journey tickets sold daily:', '43,200'),
  ],
  39: [
    S('Express the limit in SD units', '4,200 is 300 below the mean 4,500, i.e. one standard deviation below it.', '4500 − 300 = 4200 (mean − 1 SD)'),
    S('Use the normal curve', 'About 68% lies within ±1 SD, leaving about 16% in each tail.', 'Below mean − 1 SD ≈ 16%'),
    S('Answer', 'Percentage of intervals below 4,200:', '16.0%'),
  ],
  40: [
    S('Technicians with at least one certification', 'Of 160 technicians, 24 hold neither.', '160 − 24 = 136'),
    S('Both certifications', 'Inclusion–exclusion from the two single counts.', 'Both = 92 + 84 − 136 = 40'),
    S('Only Air-Brake', 'Subtract the both-certified technicians from the Air-Brake total.', '92 − 40 = 52'),
  ],
  41: [
    S('Find the non-Coal total', 'Coal rakes are 55% of 800, leaving the rest to split.', 'Remaining = 800 × 0.45 = 360'),
    S('Split Iron Ore : Cement = 5 : 4', 'Cement takes 4 of the 9 shares of 360.', '4/9 × 360'),
    S('Answer', 'Cement rakes monitored:', '160'),
  ],
  42: [
    S('Rakes above 45 km/h by stream', 'Apply each stream percentage to its rake count: Coal 440, Iron Ore 200, Cement 160.', '308 + 120 + 136'),
    S('Breakdown', '70% of Coal, 60% of Iron Ore and 85% of Cement stayed above 45 km/h.', '308 + 120 + 136'),
    S('Answer', 'Total rakes above 45 km/h:', '564'),
  ],
  43: [
    S('Coal rakes above 45 km/h', 'Seventy percent of the 440 Coal rakes.', '0.70 × 440 = 308'),
    S('Iron Ore rakes at or below 45 km/h', 'The remaining 40% of the 200 Iron Ore rakes.', '0.40 × 200 = 80'),
    S('Ratio', 'Simplify 308 : 80.', '77 : 20'),
  ],
  44: [
    S('Test Statement I alone', 'C neighbours A and E, so the immediate right of C could be either of them.', 'Ambiguous alone'),
    S('Test Statement II alone', 'B and C are placed relative to F, but C’s immediate sides still depend on the other seats.', 'Ambiguous alone'),
    S('Combine both statements', 'Together A and E still occupy the two seats beside C in either order, so the right-hand neighbour is not fixed.', 'Answer: NOT sufficient together'),
  ],
  45: [
    S('Test Statement I alone', 'Alpha is below Bravo and Cargo, but Delta and Echo are unplaced and could be lighter.', 'Insufficient alone'),
    S('Test Statement II alone', 'Bravo is below Delta and Echo, but Alpha and Cargo are unplaced.', 'Insufficient alone'),
    S('Combine both statements', 'Alpha < Bravo < Delta < Echo, and Alpha < Bravo < Cargo, so Alpha is lightest.', 'Answer: Both together suffice'),
  ],
  46: [
    S('Test Statement I alone', 'Marked price ₹1,200 is 150% of cost price.', 'CP = 1200 ÷ 1.5 = ₹800'),
    S('Test Statement II alone', 'Selling price is 80% of marked price with a ₹160 profit, fixing cost price directly.', 'SP ₹960 − profit ₹160 = ₹800'),
    S('Answer', 'Cost price follows from:', 'Either statement alone'),
  ],
  47: [
    S('Test Statement I alone', 'Eight technicians in 18 days is 144 technician-days of work.', '12 technicians need 144 ÷ 12 = 12 days'),
    S('Test Statement II alone', 'Four technicians do one-third in 12 days, i.e. the whole project in 36 days: again 144 technician-days.', '12 days for 12 technicians'),
    S('Answer', 'Days for 12 technicians from:', 'Either statement alone'),
  ],
  48: [
    S('Test Statement I alone', 'x² greater than y² means only that the magnitude of x exceeds that of y.', 'Signs unknown'),
    S('Test Statement II alone', 'x − y greater than −2 allows x below y by up to almost 2.', 'Order unknown'),
    S('Combine both statements', 'Examples such as x = 2, y = 1 and x = −0.5, y = 0.4 both fit, with opposite orderings.', 'Answer: NOT sufficient'),
  ],
  49: [
    S('Anchor on A and D', 'D sits immediately to the right of A.', 'A–D pair placed'),
    S('Place G, F and B, E', 'Three between D and G counted leftward and three between A and F counted rightward from F, with E immediately right of B, complete the circle.', 'Clockwise: A-E-B-G-F-C-D'),
    S('Between D and E from D’s right', 'Counting rightward from D passes C, F, G and B before reaching E.', 'Answer: 4'),
  ],
  50: [
    S('Anchor on N', 'Q sits third to the left of N, and N neighbours both L and M.', 'N block formed'),
    S('Complete the circle', 'M second to the left of R and K not neighbouring Q fix the remaining seats.', 'Clockwise: K-M-N-L-P-Q-R'),
    S('Between P and M from P’s right', 'Counting rightward from P passes L and N before reaching M.', 'Answer: Two'),
  ],
  51: [
    S('Anchor on B and S', 'Three people between B and S counted from B’s left place S fourth to the left of B.', 'B and S placed'),
    S('Place Q, O, C, P and R', 'O is third to the left of Q, P is third to the left of C, and R neighbours both C and O.', 'Clockwise: B-O-R-C-S-Q-P'),
    S('Between B and R from R’s left', 'Counting leftward from R passes C, S, Q and P before reaching B.', 'Answer: Four'),
  ],
  52: [
    S('Anchor on B, P and R', 'One between P and B counted from B’s left, and one between B and R, fix that arc.', 'B-O-P block formed'),
    S('Complete the circle', 'One between P and D, two between O and R, and one between Q and D complete the order.', 'Clockwise: B-O-P-C-D-R-Q'),
    S('Neighbours of C', 'On the right of C sits P and on the left sits D.', 'Answer: P and D'),
  ],
  53: [
    S('Place E, A and C', 'A sits at a side middle second to the left of E, and C sits three places from E around the table.', 'E, A and C placed'),
    S('Place B, G, D and F', 'B sits second to the right of C, G neighbours both B and D, and F is not at a corner; the completed square fixes H and D.', 'Square arrangement completed'),
    S('Between H and D from H’s left', 'Counting leftward from H reaches D after the intervening seats.', 'Answer: Two'),
  ],
  54: [
    S('Place B at the bottom', 'No box is kept below B, so B is at the very bottom of the stack.', 'B = bottom'),
    S('Place D, G and E', 'Two boxes between D and B put D fourth from the bottom; only E above G puts G second from top and E at the top.', 'D = 4th, G = 6th, E = 7th'),
    S('Between B and G', 'F, A, D and C sit between them in the completed stack B-F-A-D-C-G-E.', 'Answer: 4'),
  ],
  55: [
    S('Place E, N, A and R', 'Only E below N puts E at the bottom and N second; only R above A puts R at the top and A second from top.', 'Bottom pair and top pair fixed'),
    S('Place S, P and T', 'Two boxes between A and S, T not immediately above S, complete the stack.', 'Bottom to top: E, N, S, P, T, A, R'),
    S('Between P and E', 'N and S sit between P (fourth from bottom) and E (bottom).', 'Answer: Two'),
  ],
  56: [
    S('Place N and H', 'Only three boxes sit above N, so N is fourth from the bottom; one box between H and N puts H second from the bottom.', 'H = 2, N = 4'),
    S('Place A and R', 'Three boxes between H and A, A above N and R immediately below A give A sixth and R fifth from the bottom.', 'R = 5, A = 6'),
    S('Count above H', 'C is third from the bottom and J is topmost; from H, five boxes sit above: C, N, R, A, J.', 'Answer: 5'),
  ],
  57: [
    S('Place N and Z', 'N is odd and not floor 5, and the N and Z floors sum to 5, giving N on floor 3 and Z on floor 2.', 'N = 3, Z = 2'),
    S('Place X, C and V', 'Three people between Z and X puts X on floor 6; C immediately above V takes floors 4 and 5 in order.', 'V = 4, C = 5, X = 6, B = 1'),
    S('Live below Z', 'Only floor 1 lies below Z on floor 2.', 'Answer: 1'),
  ],
  58: [
    S('Place L, E, D, N and F', 'L is even and not on floor 4; D is odd and not on floor 1, with F immediately below D and two people between D and N.', 'D = 5, F = 4 forced'),
    S('Complete the floors', 'The remaining clues give L on floor 6, E on floor 3 and N on floor 2, leaving M on floor 1.', 'Floors 1–6: M, N, E, F, D, L'),
    S('Immediately above M', 'Floor 2, directly above M on floor 1, is occupied by:', 'N'),
  ],
  59: [
    S('Place M and K', 'M is even and below floor 5; two officials between M and K fix both ends of that span.', 'M = 4, K = 1 in the completed arrangement'),
    S('Place O, P, L and N', 'O immediately above P, L odd-numbered above M, and N not on floor 1 complete the block.', 'Floors 1–6: K, P, O, M, L, N'),
    S('Floor number 3', 'The official on floor 3 is:', 'O'),
  ],
  60: [
    S('Place E and G', 'E immediately before G in adjacent 31-day months: among Jan, Feb, Apr, May, Jul, Sep, Nov the only adjacent 31-day pair is May–July.', 'E = May, G = July'),
    S('Place B and F', 'B is born in a 30-day month (Apr, Sep or Nov), three engineers away from F in the month order.', 'B placed three from F'),
    S('Who was born in May', 'The May slot is taken by:', 'E'),
  ],

  61: [
    S('Translate the conditions', 'R1 active exactly when R2 is faulty means R1 and R2 have opposite states.', 'R1 = NOT R2'),
    S('Test the combinations', '(1,0,1) and (0,1,0) both satisfy the equivalence, the at-least-one condition, and the implication from R3 to R1; (1,1,0) breaks the equivalence.', 'Two combinations work'),
    S('Answer', 'Combinations satisfying all conditions:', 'Both (1, 0, 1) and (0, 1, 0)'),
  ],
  62: [
    S('Chain the universals', 'All liquid is water and all water is juice, so every liquid is juice.', 'All liquid is juice'),
    S('Test the second conclusion', 'Some juices are syrup, but those syrup juices need not overlap the liquid subset of juice.', 'No syrup–liquid link forced'),
    S('Answer', 'Conclusions that follow:', 'Only conclusion (I)'),
  ],
  63: [
    S('Test conclusion I', 'Some cements are mud, but those mud cements need not be among the sand cements.', 'No mud–sand link forced'),
    S('Test conclusion II', 'All sand is stone and all sand is cement, so the sand portion shows some cements are stone.', 'Some cements are stone'),
    S('Answer', 'Conclusions that follow:', 'Only conclusion (II)'),
  ],
  64: [
    S('Oppositions in 12 hours', 'The minute hand gains a full lap every hour; the hands are opposite once in most hours, 11 times in 12 hours.', '11 times per 12 hours'),
    S('Double for a full day', 'A continuous 24-hour day contains two 12-hour cycles.', '11 × 2'),
    S('Answer', 'Oppositions in 24 hours:', '22'),
  ],
  65: [
    S('Odd days to 1869', 'Count odd days for complete years before 1869, including leap years.', 'Odd days ≡ 4 (mod 7) to 1 Jan 1869'),
    S('Day of year for 2 October', '1869 is not a leap year; 2 October is the 275th day.', 'Offset from 1 Jan = 274 days ≡ 1 (mod 7)'),
    S('Weekday', '1 January 1869 was a Friday; adding one weekday gives Saturday.', 'Answer: Saturday'),
  ],
  66: [
    S('Read assumption I', 'Increasing fines and deploying magistrate squads assumes penalties and surprise checks will deter ticketless travel.', 'Implicit'),
    S('Read assumption II', 'Action to curb ticketless travel assumes it currently costs significant revenue.', 'Implicit'),
    S('Answer', 'Assumptions implicit:', 'Both assumptions (I) and (II)'),
  ],
  67: [
    S('Decode the chain', 'G is the daughter of N; N is the daughter of V; V is the mother of K; K is the daughter of T.', 'G–N–V maternal line; T father of K'),
    S('Link T to the family', 'V, mother of K, and T, the other parent of K, are the parents of N and K, making T the father of G’s mother N.', 'T = father of G’s mother'),
    S('Answer', 'T is related to G as:', "Mother's father"),
  ],
  68: [
    S('Build the family', 'Lg is Dv’s daughter and Pd is Dv’s wife; Qb, brother of Lg, is therefore Dv’s son.', 'Qb is son of Dv'),
    S('Continue to Jq', 'Jq is the daughter of Qb, Dv’s son.', 'Jq = daughter of Dv’s son'),
    S('Answer', 'Jq is related to Dv as:', "Son's daughter"),
  ],
  69: [
    S('Track south–north', 'Manan drives south 42 km, north 54 km and south 12 km (each left turn from east, then north, then west, then south).', 'Net north–south = 0'),
    S('Track east–west', 'East 40 km then west 48 km leaves him west of the start.', 'Net = 8 km west'),
    S('Return leg', 'From 8 km west of A, driving back means heading east.', '8 km to the east'),
  ],
  70: [
    S('Rewrite the operators', 'Replace each symbol with its coded operation: minus becomes times, division becomes plus, plus becomes minus, times becomes division.', '57 × 7 + 119 − 288 ÷ 2'),
    S('Evaluate with BODMAS', 'Multiplication and division first, then addition and subtraction.', '399 + 119 − 144'),
    S('Answer', 'Value of the expression:', '374'),
  ],
  71: [
    S('Find the central idea', 'DFCs segregate freight from passenger traffic, raising freight speeds and freeing trunk lines.', 'Segregation improves both'),
    S('Eliminate the options', 'Container danger, mixed-traffic economy and halting passenger trains contradict the passage.', 'Option B remains'),
    S('Answer', 'Central idea:', 'Dedicated freight corridors separate traffic, improving efficiency and punctuality for both'),
  ],
  72: [
    S('Locate the cause', 'Slow freight trains are repeatedly looped onto sidings to let faster passenger trains pass, inflating transit times.', 'Sidings cause delays'),
    S('Match to options', 'Welded rails, axle limits and communication gaps are not the stated cause.', 'Option B'),
    S('Answer', 'Transit times increase because:', 'Freight trains must repeatedly wait on sidings for faster passenger trains'),
  ],
  73: [
    S('Identify the bottleneck', 'Container exports lose priority to daytime suburban trains on a shared line.', 'Shared-line bottleneck'),
    S('Match the remedy', 'The passage solution is a dedicated heavy-haul corridor with high axle-load capacity.', 'Dedicated freight corridor'),
    S('Answer', 'Direct intervention:', 'Developing a dedicated freight corridor with high axle-load capacity'),
  ],
  74: [
    S('Track the opening', 'The first sentence states the DFC solution directly.', 'Solution stated first'),
    S('Track the middle and end', 'The mixed-traffic problem is then explained, followed by the dual benefits for freight and passenger operations.', 'Problem, then dual benefits'),
    S('Answer', 'Organisation:', 'Solution, underlying problem, then summary of dual benefits'),
  ],
  75: [
    S('Judge tone from wording', 'Operational facts are presented analytically without drama, sarcasm or personal anecdote.', 'Informative and pragmatic'),
    S('Match to options', 'Dramatic, sarcastic and informal-autobiographical styles do not fit.', 'Option A'),
    S('Answer', 'Style and tone:', 'Informative, analytical, and pragmatic'),
  ],
  76: [
    S('Find the main point', 'SCADA telemetry plus remote isolators pinpoint faults in seconds and isolate only the damaged sector, cutting outage time.', 'Fast localisation, fast isolation'),
    S('Eliminate the options', 'Manual patrolling, rare short circuits and removing engineers are not the passage claim.', 'Option B remains'),
    S('Answer', 'Main point:', 'SCADA and remote isolators drastically reduce outage durations'),
  ],
  77: [
    S('Locate the earlier cause', 'Fault localisation required field engineers to patrol track segments manually after a trip.', 'Manual patrolling prolonged outages'),
    S('Match to options', 'Isolator overheating, excess SCADA voltage and missing transformers are not stated.', 'Option B'),
    S('Answer', 'Earlier prolonged interruptions were caused by:', 'Manual patrolling by field engineers to locate faults'),
  ],
  78: [
    S('Apply the SCADA method', 'Pinpoint the short circuit, remotely isolate only Sector 4, and restore adjacent healthy sectors.', 'Isolate Sector 4 only'),
    S('Eliminate the options', 'Zone-wide shutdown, heating the transformer and disabling telemetry would worsen disruption.', 'Option B'),
    S('Answer', 'Disruption is minimised by:', 'Remotely isolating Sector 4 while restoring adjacent healthy sectors'),
  ],
  79: [
    S('Compare the two halves', 'Earlier manual fault-finding is contrasted with automated SCADA diagnostics and remote isolation.', 'Before-and-after contrast'),
    S('Eliminate the options', 'No rhetorical questions, ocean metaphor or cost breakdown appears.', 'Option A'),
    S('Answer', 'Structural device:', 'Before-and-after comparison of manual fault-finding with automated remote isolation'),
  ],
  80: [
    S('Use context clues', 'Motorized isolators are “remotely actuated” from the control room, i.e. activated into motion.', 'Activated or set in motion'),
    S('Test the options', 'Dismantled, insulated and manually inspected do not fit remote operation.', 'Option B'),
    S('Answer', '“Actuated” most nearly means:', 'Activated or set into mechanical motion'),
  ],

  81: [
    S('Find the shifts', 'Each letter of TN advances to WR by +3 and +4; KE to NI follows the same shifts, and the number rises by 3.', 'Shifts: +3, +4; number +3'),
    S('Apply it to VP 26', 'Shift V by +3, P by +4 and add 3 to 26.', 'V→Y, P→T, 26→29'),
    S('Answer', 'VP 26 is related to:', 'YT 29'),
  ],
  82: [
    S('Find the pattern', 'DASH becomes ASHD then SHDA: each step moves the first letter to the end.', 'Left rotation by one'),
    S('Test the options', 'BALD → ALDB → LDBA performs exactly those two left rotations; IRON’s triad breaks the second rotation.', 'BALD triad matches'),
    S('Answer', 'The matching triad is:', 'BALD - ALDB - LDBA'),
  ],
  83: [
    S('Find the rule', 'Both given pairs follow the same rule.', '144 = 52 + 92; 173 = 81 + 92'),
    S('Apply it to 63', 'Add 92.', '63 + 92'),
    S('Answer', '63 is related to:', '155'),
  ],
  84: [
    S('Find the operations', 'Each set adds 5, then adds 10, then halves the result.', '+5, +10, ÷2'),
    S('Test the options', 'Only 185 → 190 → 200 → 100 follows all three operations.', '185 set matches'),
    S('Answer', 'The matching set is:', '185 - 190 - 200 - 100'),
  ],
  85: [
    S('Find the differences', 'Subtract consecutive terms.', '1, 8, 27, 64'),
    S('Spot the pattern', 'Differences are successive cubes, so the next difference is 125.', 'Next difference = 125'),
    S('Next term', 'Add the next cube to 119.', '119 + 125 = 244'),
  ],
  86: [
    S('Track each letter slot', 'Every letter advances by 3 places (wrapping past Z) at each step.', 'P→S→V→Y→B; M→P→S→V→Y; O→R→U→X→A'),
    S('Track the numbers', 'The cluster number falls by 5 each time.', '51, 46, 41, 36, 31'),
    S('Answer', 'Next cluster:', 'BYA 31'),
  ],
  87: [
    S('Track each letter slot', 'Every letter falls by 1 place at each step.', 'E→D→C→B→A; G→F→E→D→C; E→D→C→B→A'),
    S('Track the numbers', 'The cluster number rises by 5 each time.', '85, 90, 95, 100, 105'),
    S('Answer', 'Next cluster:', 'ACA 105'),
  ],
  88: [
    S('Find the differences', 'Subtract consecutive terms.', '−125, −64, −27, −8'),
    S('Spot the pattern', 'Differences are negative cubes falling in magnitude, so the next difference is −1.', 'Next difference = −1'),
    S('Next term', 'Add the next difference to 101.', '101 − 1 = 100'),
  ],
  89: [
    S('Find the common word', '“mobile” is the word common to both sentences.', 'Common word: mobile'),
    S('Find its common code', 'The code common to both code groups is gf.', 'mobile = gf'),
    S('Answer', 'Code for mobile:', 'gf'),
  ],
  90: [
    S('Compare the two codes as sets', 'MILE and TIME share the letters M, I and E, and their codes share the digits 9, 5 and 4.', 'Common digits: 9, 5, 4'),
    S('Isolate T', 'T appears only in TIME, and 2 is the only digit in its code not shared with MILE.', 'T = 2'),
    S('Answer', 'Code for T:', '2'),
  ],
  91: [
    S('Find the common word', '“kids” is the word common to both sentences.', 'Common word: kids'),
    S('Find its common code', 'The code common to both code groups is rs.', 'kids = rs'),
    S('Answer', 'Code for kids:', 'rs'),
  ],
  92: [
    S('Compare the two codes as sets', 'LITE and EDIT share the letters I, T and E, and their codes share the digits 1, 5 and 2.', 'Common digits: 1, 5, 2'),
    S('Isolate D', 'D appears only in EDIT, and 4 is the only digit in its code not shared with LITE.', 'D = 4'),
    S('Answer', 'Code for D:', '4'),
  ],
  93: [
    S('Scan the series in order', 'Check each symbol’s immediate neighbours on both sides.', 'Letter – Symbol – Symbol'),
    S('Count qualifying symbols', 'Only @, preceded by O and followed by $, satisfies both conditions.', '1 symbol'),
    S('Answer', 'How many such symbols:', '1'),
  ],
  94: [
    S('Identify highest and lowest', 'Sort the five three-digit numbers once.', 'Highest = 825, Lowest = 149'),
    S('Read the required digits', 'Third digit of 825 is 5; second digit of 149 is 4.', 'Digits: 5 and 4'),
    S('Add them', '5 + 4 = 9.', '9'),
  ],
  95: [
    S('Place the bottom pair', 'T3 carries more than only T6, so T3 is second lightest and T6 lightest; T2 sits above T3.', 'T6 < T3 < T2'),
    S('Chain the rest', 'T1 sits above T2 but below T4, and T5 sits above T4.', 'T5 > T4 > T1 > T2 > T3 > T6'),
    S('Third highest', 'Counting from the top: T5 first, T4 second, then:', 'T1'),
  ],
  96: [
    S('Chain the heavy crates', 'B3 exceeds B6, which exceeds B1, which exceeds B4.', 'B3 > B6 > B1 > B4'),
    S('Place the light crates', 'B4 exceeds both B2 and B5, and B5 is not the lightest, so B2 is lightest and B5 second lightest.', 'Lightest B2, then B5'),
    S('Answer', 'Second lightest crate:', 'B5'),
  ],
  97: [
    S('Place R, S and Q', 'R scored more than only two trainees; S below R and Q below S are those two.', 'Q < S < R at the bottom'),
    S('Chain the top half', 'P below U below V below T fills the four places above R.', 'T > V > U > P > R > S > Q'),
    S('More than U', 'Only T and V scored more than U.', 'Answer: Two'),
  ],
  98: [
    S('Place Shatabdi, Humsafar and Duronto', 'Shatabdi is on line 3; two trains between it and Humsafar put Humsafar on line 6, and Duronto immediately west of Humsafar takes line 5.', 'Shatabdi 3, Duronto 5, Humsafar 6'),
    S('Place Rajdhani and Garib Rath', 'Garib Rath is east of Rajdhani and neither is on line 1, so they take lines 2 and 4 in that order and Sampark Kranti takes line 1.', 'Lines: Sampark, Rajdhani, Shatabdi, Garib Rath, Duronto, Humsafar'),
    S('Line 1', 'The train parked on line 1 is:', 'Sampark Kranti'),
  ],
  99: [
    S('Place W, U and Y', 'W was born in 1998; two candidates between W and U counted along the year list, and Y immediately before U, fix the upper end of the order.', 'W = 1998 fixed'),
    S('Place V and the rest', 'V was born after W and before Z in the completed year order, with K not born in 1991.', 'Years in order: 1991, 1994, 1996, 1998, 2000, 2002, 2005'),
    S('Year for X', 'In the completed arrangement X falls in the third slot:', '1996'),
  ],
  100: [
    S('Place G, C and F', 'C sits third to the right of G, neither at an end, and F sits three places away from C toward the right end.', 'G and C placed, F near right end'),
    S('Complete the row', 'A sits second to the left of F, E neighbours G at the extreme left end, and B sits immediately left of D.', 'West to East: E, G, B, D, C, A, H, F'),
    S('Third to the left of H', 'Counting leftward from H passes A and C before reaching D.', 'Answer: D'),
  ],
}
