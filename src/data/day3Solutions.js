// Hand-authored, reference-style solutions for Day 3: titled steps, explanatory line, centered working.
const S = (title, text, math) => ({ title, text, math })

export const DAY3_SOLUTIONS = {
  1: [
    S('Recall work and energy units', 'Work is force multiplied by distance, so the joule combines the units of force and length.', 'J = N·m = (kg·m/s²)·m'),
    S('Expand the force unit', 'One newton is kg·m/s²; multiplying by metres gives the energy unit.', '1 J = 1 kg·m²·s⁻²'),
    S('Answer', 'The SI derived unit equivalent to 1 Joule is:', '1 kg·m²·s⁻²'),
  ],
  2: [
    S('Recall density', 'Density is mass divided by volume.', 'ρ = m / V'),
    S('Substitute the values', 'Use m = 17.0 kg and V = 0.002 m³.', 'ρ = 17.0 ÷ 0.002'),
    S('Calculate', 'Divide mass by volume.', 'ρ = 8,500 kg/m³'),
  ],
  3: [
    S('Use the work–energy principle', 'Net work done equals the change in kinetic energy. The engine starts from rest, so only final kinetic energy remains.', 'W = ½mv² − 0'),
    S('Substitute the values', 'Use m = 1,200 kg and v = 15 m/s.', 'W = ½ × 1,200 × 15²'),
    S('Calculate', 'Evaluate the square and multiply.', 'W = 135,000 J = 135 kJ'),
  ],
  4: [
    S('Find the equivalent resistance', 'For resistors in parallel, reciprocals add.', '1/R = 1/6 + 1/12 = 1/4'),
    S('Equivalent resistance', 'So R = 4 Ω across a 12 V battery.', 'R = 4 Ω'),
    S('Find the current', 'Total current is voltage divided by equivalent resistance.', 'I = 12 / 4 = 3.0 A'),
  ],
  5: [
    S('Locate the three points', 'In a wheelbarrow the wheel is the fulcrum, the load sits between the wheel and the handles, and effort is applied at the handles.', 'Fulcrum — Load — Effort'),
    S('Match the lever class', 'When the load lies between the fulcrum and the effort, the lever is of the second class.', 'Second-class lever'),
    S('Answer', 'A wheelbarrow belongs to:', 'Second-class lever'),
  ],
  6: [
    S('Recall the two kinds of friction', 'Sliding friction arises when surfaces slide over each other; rolling friction is far smaller.', 'Rolling friction < sliding friction'),
    S('Apply it to axle boxes', 'Ball bearings let the axle roll rather than slide against its housing.', 'Sliding → rolling'),
    S('Answer', 'Ball bearings are used because they:', 'Convert sliding friction into much smaller rolling friction'),
  ],
  7: [
    S('Recall the Celsius–Kelvin relation', 'Kelvin temperature is obtained by adding 273.15 to the Celsius temperature.', 'K = °C + 273.15'),
    S('Substitute the boiling point', 'Water boils at 100 °C at standard atmospheric pressure.', '100 + 273.15'),
    S('Answer', 'The normal boiling point is:', '373.15 K'),
  ],
  8: [
    S('Convert the mixed number', 'Write 5 1/6 as an improper fraction, then divide by 6.2.', '31/6 ÷ 6.2 = 5/6'),
    S('Multiply by 0.75', 'Three-quarters of 5/6 is 5/8.', '5/6 × 0.75 = 5/8'),
    S('Divide by the bracket', 'The bracket equals 8, and dividing 5/8 by 8 gives 5/64.', '5/8 ÷ 8 = 5/64'),
  ],
  9: [
    S('Let the HCF be h', 'The HCF is one-fifth of the first number and one-third of the second, so the numbers are 5h and 3h.', 'Numbers = 5h and 3h'),
    S('Scale the numbers', 'Three times the first is 15h, and five times the second is also 15h, so their HCF is 15h.', 'HCF = 15h = 3 × 5 × h'),
    S('Count the prime factors', 'h is a two-digit prime, distinct from 3 and 5, giving three prime factors in all.', 'Answer: three prime numbers'),
  ],
  10: [
    S('Find the cost of one ratio set', 'One set contains 4 P, 2 Q and 5 R articles at the given prices.', '4×280 + 2×180 + 5×115 = ₹2,055'),
    S('Find the number of sets', 'Divide the total spend by the cost of one set.', '6,165 ÷ 2,055 = 3 sets'),
    S('Count the Q articles', 'Each set contains 2 Q articles, and there are 3 sets.', '2 × 3 = 6'),
  ],
  11: [
    S('Write the profit parts', 'Profit shares follow the investment ratio 31 : 34 across 65 parts in total.', '31 + 34 = 65 parts'),
    S('Value of one part', 'Divide the total profit by the number of parts.', '44,850 ÷ 65 = ₹690'),
    S('Difference in shares', 'The shares differ by 3 parts.', '3 × 690 = ₹2,070'),
  ],
  12: [
    S('Find the total spend', 'Multiply each group size by its average spend and add the three totals.', '72×404 + 12×316 + 87×424 = ₹69,768'),
    S('Count all members', 'Add the three group sizes.', '72 + 12 + 87 = 171 members'),
    S('Overall average', 'Divide total spend by total members.', '69,768 ÷ 171 = ₹408'),
  ],
  13: [
    S('Runs scored so far', 'Add the runs from the first three spells of overs.', '15×5 + 15×8 + 10×4 = 75 + 120 + 40 = 235 runs'),
    S('Runs still needed', 'The target is 300, and 10 overs remain.', '300 − 235 = 65 runs in 10 overs'),
    S('Required rate', 'Divide the runs needed by the overs remaining.', '65 ÷ 10 = 6.5 runs per over'),
  ],
  14: [
    S('Find the valid votes', 'Only 84% cast votes and 20% of polled votes were invalid, leaving 80% of polled as valid.', 'Valid = 0.84 × 0.80 × V = 0.672V'),
    S('Use the winning margin', 'The winner took 58% of valid votes and the loser 42%, a margin of 16% of valid votes.', '0.16 × 0.672V = 336'),
    S('Solve for registered voters', 'Divide 336 by 0.10752.', 'V = 3,125 voters'),
  ],
  15: [
    S('Take 100 goods at unit cost', 'Half sell at 16% profit, 40% of the remaining 50 (that is 20) at 35% profit, and the last 30 at 25% loss.', 'Revenue = 50×1.16 + 20×1.35 + 30×0.75'),
    S('Compute the revenue', 'Add the three sale values against a cost of 100.', '58 + 27 + 22.5 = 107.5'),
    S('Overall profit', 'Revenue exceeds cost by 7.5 on 100, so profit is 7.5%.', 'x = 7.5'),
  ],
  16: [
    S('Set the cost price to 100', 'Marked price is 180% above cost, so it is 280. A 12% gain requires a selling price of 112.', 'MP = 280, required SP = 112'),
    S('Find the discount amount', 'Discount is marked price minus required selling price.', '280 − 112 = 168'),
    S('Discount percent', 'Express the discount as a percentage of marked price.', '168 ÷ 280 × 100 = 60%'),
  ],
  17: [
    S('Write the first discount', 'A discount of d% on ₹880 is worth 8.8d rupees.', 'First discount = ₹8.8d'),
    S('Apply the second discount', 'The second discount has the same nominal value, so subtract it again.', '880 − 8.8d − 8.8d = 132'),
    S('Solve for d', 'Collect the discount terms and divide.', '17.6d = 748 → d = 42.5'),
  ],
  18: [
    S('Equate the two amounts', 'Piyush’s sum grows for one fewer year at 10%, so his principal is 1.1 times Manoj’s principal.', 'Piyush = 1.1 × Manoj'),
    S('Use the total', 'The two shares add to ₹1,407.', '2.1 × Manoj = 1,407'),
    S('Manoj’s share', 'Divide by 2.1.', 'Manoj = ₹670'),
  ],
  19: [
    S('Split the distance', 'Distances in ratio 2 : 3 : 1 over 480 km give 160 km, 240 km and 80 km.', 'Distances = 160, 240, 80 km'),
    S('Find the times', 'Divide each distance by its speed.', '160/48 + 240/72 + 80/96 = 3⅓ + 3⅓ + ⅚ = 7.5 hours'),
    S('Average speed', 'Total distance divided by total time.', '480 ÷ 7.5 = 64 km/h'),
  ],
  20: [
    S('First overtaking', 'Relative speed is 225 − 180 = 45 m/min, and A must gain a full 900 m lap.', '900 ÷ 45 = 20 min'),
    S('Speeds fall by 5% each time', 'After the first overtaking the relative speed is 45 × 0.95, and after the second it is 45 × 0.95².', 'Intervals: 20, 21.05, 22.16 min'),
    S('Third overtaking time', 'Add the three intervals.', '20 + 21.05 + 22.16 ≈ 63.21 min'),
  ],
  21: [
    S('Find the rate of A', 'Subtract B and C together from all three together.', 'a = 1/54 − 1/56 = 1/1512'),
    S('Find the rate of B', 'B is 75% more efficient than A, that is 1.75 times as fast.', 'b = 1.75 × 1/1512'),
    S('Remaining work and time', 'Working 52 of the 54 days leaves 1/27 of the work; B alone needs 32 days for it.', 'Time = (1/27) ÷ b = 32 days'),
  ],
  22: [
    S('Build the sequence', 'Use Sₙ = aⁿ + 1/aⁿ, where each term follows from the previous two multiplied by 4.', 'Sₙ = 4Sₙ₋₁ − Sₙ₋₂'),
    S('Compute the terms', 'Start from S₁ = 4 and S₀ = 2.', 'S₂ = 14, S₃ = 52, S₄ = 194'),
    S('Fifth term', 'Apply the recurrence once more.', 'S₅ = 4×194 − 52 = 724'),
  ],
  23: [
    S('Write the two age equations', 'Let the present ages be F and S; six years hence and six years ago give one equation each.', 'F + 6 = 3(S + 6); F − 6 = 7(S − 6)'),
    S('Solve the equations', 'Solve the pair simultaneously.', 'S = 12, F = 48'),
    S('Answer', 'The present ages are:', 'Father 48 years, son 12 years'),
  ],
  24: [
    S('Find the common difference', 'The gap from the 9th to the 16th term spans 7 common differences.', '7d = 78 − 43 = 35 → d = 5'),
    S('Find the first term', 'Work back from the 9th term.', 'a = 43 − 8×5 = 3'),
    S('Sum of 22 terms', 'Use Sₙ = n/2 · [2a + (n−1)d].', 'S₂₂ = 11 × (6 + 105) = 1,221'),
  ],
  25: [
    S('Use the semicircle angles', 'Angles in a semicircle are right angles, so triangles ACB and ADB are right-angled at C and D.', '∠ACB = ∠ADB = 90°'),
    S('Find the remaining angles', 'In each right triangle the acute angles sum to 90°.', '∠CBA = 90° − 48° = 42°; ∠BAD = 90° − 55° = 35°'),
    S('Difference of the two angles', 'C and D lie on opposite sides of AB, so the required angles split across AB and add.', '∠CBD − ∠CAD = (42° + 55°) − (48° + 35°) = 14°'),
  ],
  26: [
    S('Find sin A and cos A', 'cot A = 3/4 gives a 3-4-5 triangle, so sin A = 4/5 and cos A = 3/5.', 'sin A = 4/5, cos A = 3/5'),
    S('Double and triple angles', 'Use sin2A = 2 sin A cos A and cos3A = 4cos³A − 3cos A.', 'sin2A = 24/25; cos3A = −117/125'),
    S('Subtract', 'sin2A minus cos3A, noting cos3A is negative here.', '120/125 + 117/125 = 237/125'),
  ],
  27: [
    S('Volume of the sphere', 'The sphere has radius 12 cm, so its volume is four-thirds pi times the cube of the radius.', 'V = (4/3)π(12)³ = 2,304π cm³'),
    S('Volume per centimetre of wire', 'The wire has radius 0.2 cm, so each centimetre of length holds a small cylinder of volume 0.04π cm³.', 'Cross-section = π(0.2)² = 0.04π cm²'),
    S('Length of wire', 'Divide the sphere volume by the wire cross-section and convert centimetres to metres.', 'L = 2,304π ÷ 0.04π = 57,600 cm = 576 m'),
  ],
  28: [
    S('Count the favourable tokens', 'Neither white nor yellow means black, and there are 5 black tokens.', 'Favourable = 5'),
    S('Count all tokens', 'Add the three colours.', 'Total = 6 + 5 + 4 = 15'),
    S('Probability', 'Divide favourable outcomes by total outcomes.', 'P = 5/15 = 1/3'),
  ],
  29: [
    S('Find the median position', 'Total patients number 138, so the median lies at the 69th observation.', 'N/2 = 69'),
    S('Locate the median class', 'Cumulative frequencies run 11, 29, 57, 72, so the 69th patient falls in class 50–60.', 'Median class = 50–60'),
    S('Apply the median formula', 'Use the lower limit, the gap to the median position, class frequency and width.', 'Median = 50 + (69 − 57)/15 × 10 = 58'),
  ],
  30: [
    S('Use the mean formula', 'With class midpoints 15, 25, 35, 45, 55 and frequencies 42, 26, 45, 46, X, the mean is 35.', 'Mean = Σ(fx) / Σf = 35'),
    S('Set up the equation', 'Total frequency is 159 + X and Σ(fx) is 4,925 + 55X.', '(4,925 + 55X) = 35(159 + X)'),
    S('Solve for X', 'Collect the X terms and divide.', '20X = 640 → X = 32'),
  ],

  31: [
    S('Add the trains at CSMT', 'Suburban plus express trains handled at CSMT.', 'CSMT = 640 + 80 = 720'),
    S('Add the trains at Secunderabad', 'Suburban plus express trains handled at Secunderabad.', 'SC = 250 + 150 = 400'),
    S('Form and simplify the ratio', 'Write the two totals as a ratio and divide by 80.', '720 : 400 = 9 : 5'),
  ],
  32: [
    S('Total express trains', 'Add express trains across all five junctions.', '120 + 190 + 80 + 130 + 150 = 670'),
    S('Total trains', 'Add suburban and express totals: suburban sum to 1,900.', 'Total = 1,900 + 670 = 2,570'),
    S('Express percentage', 'Express share of the combined total.', '670 ÷ 2,570 × 100 ≈ 26.1%'),
  ],
  33: [
    S('Trains per platform', 'Divide total daily trains by platforms for each junction.', 'CSMT = 720/18 = 40; SC = 400/10 = 40'),
    S('Compare the junctions', 'CSMT and Secunderabad share the highest average, ahead of the others.', 'Highest = 40 per platform'),
    S('Answer', 'The junction named first at the highest average is:', 'Chhatrapati Shivaji (CSMT)'),
  ],
  34: [
    S('EMUs at Howrah', 'Fifteen percent of Howrah suburban trains become EMUs.', '0.15 × 480 = 72'),
    S('EMUs at Chennai Central', 'Twenty percent of Chennai suburban trains become EMUs.', '0.20 × 320 = 64'),
    S('Total EMUs', 'Add the two junction figures.', '72 + 64 = 136'),
  ],
  35: [
    S('Average suburban trains', 'Total suburban trains divided by five junctions.', '1,900 ÷ 5 = 380'),
    S('Average express trains', 'Total express trains divided by five junctions.', '670 ÷ 5 = 134'),
    S('Difference', 'Subtract the express average from the suburban average.', '380 − 134 = 246'),
  ],
  36: [
    S('Add the two angles', 'Traction Power and Safety Gear angles together.', '126° + 27° = 153°'),
    S('Convert angle to money', 'The full 360° represents ₹720 Crore, so each degree is ₹2 Crore.', '153 × 2'),
    S('Combined expenditure', 'Multiply the combined angle by the value per degree.', '₹306 Crore'),
  ],
  37: [
    S('Compare the angles', 'Expenditure is proportional to pie-chart angles.', 'Rolling Stock 90°, Track Tools 45°'),
    S('Find the excess', 'Rolling Stock exceeds Track Tools by 45°, which equals the Track Tools share itself.', 'Excess = 90° − 45° = 45°'),
    S('As a percentage', 'Express the excess relative to Track Tools expenditure.', '45 ÷ 45 × 100 = 100%'),
  ],
  38: [
    S('Increase Staff Allowances', 'A 10% rise multiplies the present angle by 1.10.', '72° × 1.10'),
    S('Compute the new angle', 'Multiply out the increase.', '79.2°'),
    S('Answer', 'The new central angle is:', '79.2°'),
  ],
  39: [
    S('Express the range in standard deviations', '750 m and 930 m are each 90 m from the mean of 840 m, and 90 m is two standard deviations.', '840 ± 2×45 = 750 to 930'),
    S('Use the empirical rule', 'About 95% of a normal distribution lies within two standard deviations of the mean.', '±2 SD ≈ 95%'),
    S('Answer', 'Percentage stopping in the range:', '95%'),
  ],
  40: [
    S('Candidates choosing at least one medium', 'Of 300 candidates, 35 chose neither language.', '300 − 35 = 265'),
    S('Apply inclusion–exclusion', 'Both-medium candidates equal the two single counts less the at-least-one count.', '175 + 145 − 265'),
    S('Answer', 'Candidates choosing both media:', '55'),
  ],
  41: [
    S('Find the LHB total', 'LHB coaches form 75% of the 400 overhauled.', '0.75 × 400 = 300'),
    S('Split LHB AC : Non-AC = 3 : 2', 'Non-AC coaches take 2 of the 5 shares of 300.', '2/5 × 300'),
    S('Answer', 'LHB Non-AC coaches overhauled:', '120'),
  ],
  42: [
    S('ICF coaches over 12 days', 'ICF coaches number 100, and 60% needed more than 12 days.', '0.60 × 100 = 60'),
    S('LHB coaches over 12 days', 'Apply 20% to 180 LHB AC and 25% to 120 LHB Non-AC coaches.', '36 + 30 = 66'),
    S('Total over 12 days', 'Add the ICF and LHB figures.', '60 + 66 = 126'),
  ],
  43: [
    S('Coaches taking 12 days or fewer', 'Subtract the 126 coaches needing more than 12 days from 400.', '400 − 126 = 274'),
    S('Percentage of 400', 'Express 274 as a percentage of the total.', '274 ÷ 400 × 100'),
    S('Answer', 'Percentage taking 12 days or fewer:', '68.5%'),
  ],
  44: [
    S('Test Statement I alone', 'L is taller than only two trees, so L stands third. M is below L and T is below M, fixing T at the bottom.', 'I alone suffices'),
    S('Test Statement II alone', 'V taller than N gives no shortest tree.', 'II alone insufficient'),
    S('Answer', 'The data are sufficient in:', 'Statement I alone'),
  ],
  45: [
    S('Test Statement I alone', 'M is taller than V, shorter than N, and shorter than only one tree, so M is second tallest and N is tallest.', 'I alone suffices'),
    S('Test Statement II alone', 'V taller than T says nothing about the tallest tree.', 'II alone insufficient'),
    S('Answer', 'The data are sufficient in:', 'Statement I alone'),
  ],
  46: [
    S('Test Statement I alone', 'Digits summing to 11 could be 29, 38, 47, 56, 65, 74, 83 or 92.', 'Many possibilities'),
    S('Test Statement II alone', 'A reversal gain of 27 fixes the digit difference at 3, but not the digits themselves.', 'Still ambiguous'),
    S('Combine both statements', 'Sum 11 and difference 3 give digits 7 and 4, so N = 47.', 'Answer: Both together suffice'),
  ],
  47: [
    S('Test Statement I alone', 'S is fixed relative to P, but Q is not mentioned.', 'Q unknown'),
    S('Test Statement II alone', 'Q is fixed relative to S, but P is not mentioned.', 'P unknown'),
    S('Combine both statements', 'S is 12 km east and 12 km south of P; Q, 12 km west of S, ends due south of P.', 'Answer: Both together suffice'),
  ],
  48: [
    S('Test Statement I alone', 'Curved surface area gives one equation relating radius and height.', 'r and h linked, not fixed'),
    S('Test Statement II alone', 'Radius plus height equals 13 gives a second relation, but two solutions remain possible.', 'Two cylinders fit'),
    S('Combine both statements', 'r = 6, h = 7 and r = 7, h = 6 both fit, giving different volumes.', 'Answer: NOT sufficient'),
  ],
  49: [
    S('Anchor on Q', 'Place Q, then P third to its left and B second to its right (one person between them).', 'P = Q+3, B = Q−2'),
    S('Place O, C and D', 'Two people between O and C counted from O’s left puts C third to the left of O, and D neighbours O.', 'Clockwise order completes'),
    S('Third to the right of R', 'In the completed circle clockwise B-R-Q-O-D-P-C, counting right from R lands on P.', 'Answer: P'),
  ],
  50: [
    S('Anchor on N', 'Q sits third to the left of N, and N neighbours both L and M.', 'N block formed'),
    S('Complete the circle', 'M second to the left of R and K not neighbouring Q fix the remaining seats.', 'Clockwise: K-M-N-L-P-Q-R'),
    S('Between P and M from P’s right', 'Counting rightward from P passes L and N before reaching M.', 'Answer: Two'),
  ],
  51: [
    S('Anchor on C and D', 'D is immediately to the right of C, and E lies fourth to the right of C.', 'C–D pair placed'),
    S('Place B, A and F', 'D is third to the right of B and F is immediately to the right of A.', 'Clockwise: A-D-C-G-B-E-F'),
    S('Immediate left neighbours', 'The person to the left of G is B, and the person to the left of A is D.', 'Answer: B and D'),
  ],
  52: [
    S('Anchor on G and V', 'V sits fourth to the left of G.', 'G and V placed'),
    S('Place F, I, H and W', 'F is fourth to the right of I, H is immediately to the right of F, and W neighbours both I and V.', 'Clockwise: F-U-V-W-I-G-H'),
    S('Third to the left of U', 'Counting leftward from U passes V and W before reaching I.', 'Answer: I'),
  ],
  53: [
    S('Place R and P', 'R sits at a corner, third to the right of P, and Q sits second to the left of R.', 'Corner block formed'),
    S('Place T, U, W and S', 'T sits opposite Q, U neighbours both P and W, and S is not at a corner; the consistent order is Q-P-U-W-T-V-R-S.', 'Square completed'),
    S('Between V and W from V’s right', 'Counting rightward from V reaches W after passing T alone.', 'Answer: One'),
  ],
  54: [
    S('Place P and Q', 'P sits at the extreme right end of Row 1 and Q sits second to its left, leaving one seat between them.', 'P — neighbour — Q in Row 1'),
    S('Locate P’s neighbour', 'W sits at an extreme end facing R, so R takes the far-end seat of Row 1 and the neighbour seat belongs to S.', 'Neighbour of P is S'),
    S('Opposite seat', 'V sits opposite the immediate neighbour of P, that seat is S’s seat.', 'Answer: V sits opposite S'),
  ],
  55: [
    S('Place L, E, D, N and F', 'L is even and not on floor 4; D is odd and not on floor 1, with F immediately below D and two people between D and N.', 'D = 5, F = 4 forced'),
    S('Complete the floors', 'The remaining clues give L on floor 6, E on floor 3 and N on floor 2, leaving M on floor 1.', 'Floors 1–6: M, N, E, F, D, L'),
    S('Immediately above M', 'Floor 2, directly above M on floor 1, is occupied by:', 'N'),
  ],
  56: [
    S('Place E, S and R', 'E lives on floor 4 and S immediately below E on floor 3; two people between E and R put R on floor 1.', 'R = 1, S = 3, E = 4'),
    S('Place P and Q', 'Only P lives between E and Q, so P is on floor 5 and Q on floor 6.', 'P = 5, Q = 6'),
    S('Floor number 2', 'The only seat left, floor 2, is occupied by:', 'F'),
  ],
  57: [
    S('Place E and M', 'E lives on the topmost floor and three people live between E and M, so M is on floor 2.', 'E = 6, M = 2'),
    S('Place O, N and P', 'O lives below M on floor 1; N is even and P is odd but not floor 5, completing floors 3 to 5.', 'O = 1, P = 3, N = 4, F = 5'),
    S('Between F and M', 'Floors 3 and 4 lie between M on floor 2 and F on floor 5.', 'Answer: Two'),
  ],
  58: [
    S('Place N and H', 'Only three boxes sit above N, so N is fourth from the bottom; one box between H and N puts H second from the bottom.', 'H = 2, N = 4'),
    S('Place A and R', 'Three boxes between H and A, A above N and R immediately below A give A sixth and R fifth from the bottom.', 'R = 5, A = 6'),
    S('Count above H', 'C is third and J is topmost; from H at second from bottom, five boxes sit above: C, N, R, A, J.', 'Answer: 5'),
  ],
  59: [
    S('Place N and J', 'Only three boxes lie below N, so N is fourth from the bottom; two boxes between N and J put J at the top.', 'N = 4, J = 7'),
    S('Place H, G, A, C and R', 'G is immediately above H at the bottom pair, and C sits below R and above A in the remaining seats.', 'Bottom to top: H, G, A, N, C, R, J'),
    S('Count above C', 'Above C, the fifth box from the bottom, sit only R and J.', 'Answer: 2'),
  ],
  60: [
    S('Place A and E', 'Only two boxes lie below A, so A is third from the bottom; two boxes between E and A put E sixth.', 'A = 3, E = 6'),
    S('Place D, G, B, F and C', 'D sits above G but below A, giving G first and D second; F immediately above B then takes floors 4 and 5, leaving C at the top.', 'Bottom to top: G, D, A, B, F, E, C'),
    S('Between C and B', 'The boxes below C and above B are F and E.', 'Answer: Two'),
  ],

  61: [
    S('Test Dev', 'If Dev were a Knave, his statement would lie and no one would be a Knave — impossible, since he himself would be one. So Dev is a Knight and at least one Knave exists.', 'Dev is a Knight'),
    S('Test Farhan', 'Farhan calling Esha a Knave then holds as a statement of fact in the intended assignment, with Dev a Knight.', 'Farhan is a Knight'),
    S('Answer', 'The intended identification is:', 'Dev Knight, Esha Knave, Farhan Knight'),
  ],
  62: [
    S('Chain the statements', 'Some ants are lizards and all lizards are spiders, so those ants are spiders.', 'Some ants are spiders'),
    S('Test the conclusions', 'Spiders include those ants, so some spiders are ants; but no spider is a rat, so no rat can be a lizard.', 'Only (II) follows'),
    S('Answer', 'Conclusions that follow:', 'Only conclusion (II)'),
  ],
  63: [
    S('Chain the universals', 'Rabbits are yaks and yaks are whales, so every rabbit is a whale; no whale is a shark, so no rabbit is a shark.', 'No rabbit is a shark'),
    S('Convert the universal', 'All rabbits are whales also gives some whales that are rabbits.', 'Some whales are rabbits'),
    S('Answer', 'Conclusions that follow:', 'Both conclusions (I) and (II)'),
  ],
  64: [
    S('Elapsed shown time', 'From 8:00 AM Monday to 2:10 PM Thursday is 3 days and 6 hours 10 minutes on the faulty clock.', 'Shown elapsed = 78 h 10 min'),
    S('Gain over that span', 'The clock gains 4 minutes per day, so over about 3¼ days it gains roughly 13 minutes.', 'Gain ≈ 13 min'),
    S('True time', 'Subtract the gain from the shown time.', '2:10 PM − 13 min = 1:57 PM'),
  ],
  65: [
    S('Count the days back', 'From 26 January to 9 March in leap year 2024 there are 43 days.', '31 − 26 = 5, plus 29 (Feb) plus 9 = 43 days'),
    S('Reduce modulo seven', '43 days is one day beyond a whole number of weeks.', '43 mod 7 = 1'),
    S('Shift the weekday', '9 March is a Saturday; one day earlier than that weekday, counted back 43 days, is Friday.', 'Answer: Friday'),
  ],
  66: [
    S('Read assumption I', 'Warning passengers off unauthorised crossings assumes such crossing is hazardous.', 'Implicit'),
    S('Read assumption II', 'Directing passengers to foot overbridges assumes they provide a safe alternative.', 'Implicit'),
    S('Answer', 'Assumptions implicit:', 'Both assumptions (I) and (II)'),
  ],
  67: [
    S('Decode the chain from the left', 'H − V: H is the brother of V. V ÷ K: V is the daughter of K.', 'H brother of V; V daughter of K'),
    S('Continue the chain', 'K × T: K is the husband of T. T + R: T is the mother of R, so H and R are both children of the same mother.', 'H and R are siblings'),
    S('Answer', 'H is related to R as:', 'Brother'),
  ],
  68: [
    S('Decode the chain from the left', 'E % R: E is the father of R. R # D: R is the sister of D, so E is also father of D. D + N: D is the wife of N, and N @ B: N is the son of B.', 'E father of D; D wife of N; N son of B'),
    S('Relate E to B', 'N is B’s son and D is that son’s wife; E is D’s father.', 'E = father of son’s wife'),
    S('Answer', 'E is related to B as:', "Son's wife's father"),
  ],
  69: [
    S('Track the west–east movement', 'Start west 18 km, then (right turn from south) west 12 km, finally (right turn from north) east 5 km.', 'Net west = 18 + 12 − 5 = 25 km'),
    S('Track the south–north movement', 'Left turn from west heads south 15 km, then a right turn heads north 15 km.', 'Net south–north = 0'),
    S('Return direction', 'Point P is 25 km west of the start, so driving back means heading east.', '25 km towards east'),
  ],
  70: [
    S('Rewrite the operators', 'Replace each letter with its operation.', '9 × 4 ÷ 6 − 45 + 5'),
    S('Evaluate in order', 'Division and multiplication first, then the subtraction and addition; the value is −34, whose magnitude is listed.', '6 − 45 + 5 = −34'),
    S('Answer', 'Value listed in the options:', '34'),
  ],
  71: [
    S('Find the main idea', 'The passage presents specialised climbing engineering and then insists on continued geological upkeep.', 'Engineering plus maintenance'),
    S('Eliminate the options', 'Winter cost, wheel superiority and glacial power are not the theme.', 'Option B remains'),
    S('Answer', 'Central theme:', 'Special engineering for steep grades, with continuous geological maintenance'),
  ],
  72: [
    S('Locate the mechanism in the passage', 'Rack systems engage a toothed cogwheel beneath the locomotive with a central rack rail.', 'Cogwheel engages rack rail'),
    S('Match to options', 'That engagement is what prevents slipping where adhesion fails.', 'Option B'),
    S('Answer', 'Rack railways overcome steep gradients by:', 'Engaging a toothed cogwheel with a central rack rail'),
  ],
  73: [
    S('Apply the 10% gradient condition', 'A gradient above seven percent needs rack traction rather than adhesion alone.', 'Rack traction required'),
    S('Apply the rainfall condition', 'Heavy seasonal rainfall demands slope anchoring and drainage protection against destabilised slopes.', 'Slope anchoring plus drainage'),
    S('Answer', 'Essential combination:', 'Rack-and-pinion traction with slope anchoring and drainage protection'),
  ],
  74: [
    S('Track the passage structure', 'Engineering solutions come first, then hazards are introduced.', 'Solutions, then challenges'),
    S('Find the shift word', '“Yet” begins the “persistent geological hazards” part, while “Unlike” only contrasts two traction types.', 'Yet'),
    S('Answer', 'Transition signalling the shift:', 'Yet'),
  ],
  75: [
    S('Judge tone from wording', 'The passage praises ingenuity yet stresses real geological risks: appreciative and pragmatic.', 'Appreciative yet pragmatic'),
    S('Eliminate other tones', 'Dismissive, alarmist and lighthearted tones do not match the balanced wording.', 'Option A'),
    S('Answer', 'Author’s tone:', 'Appreciative of engineering ingenuity yet pragmatic about geological risks'),
  ],
  76: [
    S('Find the primary purpose', 'The passage contrasts fixed-interval servicing with sensor-driven intervention at a wear threshold.', 'Old method versus new method'),
    S('Eliminate the options', 'Cheap breakdown repair, detector manufacture and criticising technicians are not its purpose.', 'Option B remains'),
    S('Answer', 'Primary purpose:', 'Explain how sensor-driven predictive maintenance improves on fixed-interval servicing'),
  ],
  77: [
    S('Locate the drawbacks', 'Fixed servicing discards serviceable parts early and can miss sudden defects between checks.', 'Premature replacement; missed defects'),
    S('Match to options', 'Both drawbacks are stated in the passage in those terms.', 'Option B'),
    S('Answer', 'The two drawbacks are:', 'Premature replacement of serviceable parts, and missed sudden defects'),
  ],
  78: [
    S('Use the predictive principle', 'Intervention happens precisely when incipient wear crosses a statistical threshold.', 'Act at the threshold'),
    S('Apply it to the flagged wagon', 'An abnormal signature months ahead of overhaul should trigger targeted inspection now, not waiting or disabling sensors.', 'Targeted intervention'),
    S('Answer', 'What should happen next:', 'Schedule targeted inspection and intervention before failure'),
  ],
  79: [
    S('Track the structure', 'Trend first, then critique of the older method, then the sensor technology that resolves its limits.', 'Trend → critique → solution'),
    S('Eliminate other structures', 'No unrelated definitions, steam timeline or manufacturer debate appears.', 'Option A'),
    S('Answer', 'Structure of the passage:', 'Trend, critique of old limits, new technology resolving them'),
  ],
  80: [
    S('Use context clues', '“Incipient wear” is wear just crossing a threshold — beginning to develop.', 'Beginning to develop'),
    S('Test the options', 'Catastrophic, repaired and concealed do not fit the threshold context.', 'Option B'),
    S('Answer', '“Incipient” most nearly means:', 'Beginning to develop or appear'),
  ],

  81: [
    S('Find the shift pattern', 'Each letter of FKEP moves back by 1, 2, 3 and 4 places to give EIBL; JMHT to IKEP follows the same shifts.', 'Shifts: −1, −2, −3, −4'),
    S('Apply it to PQNW', 'Shift P by −1, Q by −2, N by −3 and W by −4.', 'P→O, Q→O, N→K, W→S'),
    S('Answer', 'PQNW is related to:', 'OOKS'),
  ],
  82: [
    S('Find the transformation', 'BALD becomes BADL by swapping the last two letters, then ABLD by swapping the first two; EPIC follows the same steps.', 'Swap 3–4, then swap 1–2'),
    S('Test the options', 'Only HIKE → HIEK → IHKE performs exactly those two swaps.', 'HIKE triad matches'),
    S('Answer', 'The matching triad is:', 'HIKE – HIEK – IHKE'),
  ],
  83: [
    S('Find the rule', 'Both given pairs follow the same linear rule.', '59 = 3×18 + 5; 86 = 3×27 + 5'),
    S('Apply it to 37', 'Multiply by 3 and add 5.', '3 × 37 + 5'),
    S('Answer', '37 is related to:', '116'),
  ],
  84: [
    S('Find the differences', 'In each given set the first gap is 120 and the second gap is 60.', '336−216=120, 216−156=60'),
    S('Test the options', 'Only one option keeps gaps of exactly 120 and then 60.', '412−292=120, 292−232=60'),
    S('Answer', 'The matching set is:', '(412, 292, 232)'),
  ],
  85: [
    S('Track each letter slot', 'Every letter advances by 9 places (wrapping past Z) at each step.', 'C→L→U→D→M; L→U→D→M→V; W→F→O→X→G'),
    S('Track the numbers', 'The cluster number rises by 2 each time.', '31, 33, 35, 37, 39'),
    S('Answer', 'Next cluster:', 'MVG 39'),
  ],
  86: [
    S('Find the differences', 'Subtract consecutive terms.', '7, 14, 21, 28'),
    S('Spot the pattern', 'Differences increase by 7 each time, so the next difference is 35.', 'Next difference = 35'),
    S('Next term', 'Add the next difference to 103.', '103 + 35 = 138'),
  ],
  87: [
    S('Track the letters', 'Each letter advances by 8 places (wrapping past Z) at each step.', 'J→R→Z→H→P; H→P→X→F→N; F→N→V→D→L'),
    S('Track the numbers', 'The number gaps grow by one each time: 2, 3, 4, so the next gap is 5.', '12 + 5 = 17'),
    S('Answer', 'Next cluster:', 'PNL 17'),
  ],
  88: [
    S('Find the differences', 'Subtract consecutive terms.', '20, 16, 12, 8'),
    S('Spot the pattern', 'Differences fall by 4 each time, so the next difference is 4.', 'Next difference = 4'),
    S('Next term', 'Add the next difference to 101.', '101 + 4 = 105'),
  ],
  89: [
    S('Compare the two codes as sets', 'ROAD and DORM share the letters R, O and D, and their codes share the digits 9, 1 and 6.', 'Common digits: 9, 1, 6'),
    S('Isolate M', 'M appears only in DORM, and 3 is the only digit in its code not shared with ROAD.', 'M = 3'),
    S('Answer', 'Code for M:', '3'),
  ],
  90: [
    S('Compare the two codes as sets', 'WAND and GNAW share the letters W, A and N, and their codes share the digits 1, 4 and 6.', 'Common digits: 1, 4, 6'),
    S('Isolate G', 'G appears only in GNAW, and 5 is the only digit in its code not shared with WAND.', 'G = 5'),
    S('Answer', 'Code for G:', '5'),
  ],
  91: [
    S('Compare the two codes as sets', 'LIME and TIME share the letters I, M and E, and their codes share the digits 9, 3 and 4.', 'Common digits: 9, 3, 4'),
    S('Isolate T', 'T appears only in TIME, and 2 is the only digit in its code not shared with LIME.', 'T = 2'),
    S('Answer', 'Code for T:', '2'),
  ],
  92: [
    S('Compare the two codes as sets', 'WEAR and CAST share only the letter A, and their codes share only the digit 8.', 'Common letter A; common digit 8'),
    S('Match them', 'The single common letter takes the single common digit.', 'A = 8'),
    S('Answer', 'Code for A:', '8'),
  ],
  93: [
    S('Drop every number', 'Removing all digits from the series leaves only letters and symbols.', 'J, W, L, £, D, Z, C, #, R, C, %, Y'),
    S('Count from the left', 'The entries run J first, W second, L third, £ fourth and D fifth.', 'Fifth from left = D'),
    S('Answer', 'Fifth from the left after dropping numbers:', 'D'),
  ],
  94: [
    S('Arrange in descending order', 'Sort the digits of 52697148 from largest to smallest.', '9, 8, 7, 6, 5, 4, 2, 1'),
    S('Read the required digits', 'Third from the left is 7; second from the right is 2.', 'Digits: 7 and 2'),
    S('Product', 'Multiply the two digits.', '7 × 2 = 14'),
  ],
  95: [
    S('Place Q, V and S', 'Two people before Q puts Q on Wednesday; three after V puts V on Thursday; three between S and Q puts S on Sunday.', 'Q = Wed, V = Thu, S = Sun'),
    S('Place P, T, R and U', 'P immediately before T (not Monday) forces P on Friday and T on Saturday; R not on Tuesday then takes Monday and U Tuesday.', 'Mon R, Tue U, Fri P, Sat T'),
    S('Between R and T', 'Tuesday, Wednesday, Thursday and Friday exams lie strictly between Monday and Saturday.', 'Answer: Four'),
  ],
  96: [
    S('Place G, M and F', 'G is on Friday; two people between M and G put M on Tuesday; four people between F and M put F on Sunday.', 'M = Tue, G = Fri, F = Sun'),
    S('Place O, N, L and H', 'N immediately after O forces O on Wednesday and N on Thursday; L not on Monday then takes Saturday and H Monday.', 'Mon H, Wed O, Thu N, Sat L'),
    S('Between L and H', 'Tuesday, Wednesday, Thursday and Friday lie between Monday and Saturday.', 'Answer: Four'),
  ],
  97: [
    S('Place S, R and Q', 'S flies on the third-last day (Friday); two people between R and S put R on Tuesday; four people between R and Q put Q on Sunday.', 'R = Tue, S = Fri, Q = Sun'),
    S('Place N, P, M and O', 'P immediately after N forces N on Wednesday and P on Thursday; M not on Monday then takes Saturday and O Monday.', 'Mon O, Wed N, Thu P, Sat M'),
    S('Day for M', 'The remaining unassigned day for M is:', 'Saturday'),
  ],
  98: [
    S('Place K, O and L', 'K scored more than only two candidates, so exactly two people fall below K: O, and L below O.', 'L < O < K, three lowest'),
    S('Chain the rest', 'J < M < P < N, and all four must sit above K since both places below K are taken.', 'Above K: N, P, M, J'),
    S('Above M', 'Only N and P scored more than M.', 'Answer: Two'),
  ],
  99: [
    S('Place C2 and C1–C3', 'C2 is at the extreme West end, and C3 sits immediately East of C1.', 'C2 = 1st from West'),
    S('Place C5 and C4, C6', 'Two cabins between C3 and C5, plus C4 east of C3 and west of C6, complete the line West to East as C2, C1, C3, C4, C6, C5.', 'Line completed'),
    S('Extreme East end', 'The easternmost cabin in the completed line is:', 'C5'),
  ],
  100: [
    S('Fix the Northern zone', 'P works in Northern with only T, so Northern holds exactly P and T.', 'Northern = {P, T}'),
    S('Place the remaining zones', 'R and V share a non-Western zone, and Northern is full, so R and V are in Southern; Q is not in Southern and S works with Q, so Q and S are in Western.', 'Southern has R, V; Western has Q, S'),
    S('Count Southern', 'U can fall in either Western or Southern while keeping at least two in each zone, so the Southern count is not fixed.', 'Answer: Cannot be determined'),
  ],
}
