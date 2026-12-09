// Hand-authored, reference-style solutions for Day 1: titled steps, explanatory line, centered working.
const S = (title, text, math) => ({ title, text, math })

export const DAY1_SOLUTIONS = {
  1: [
    S('Recall hydrostatic pressure', 'Pressure at depth h in a liquid depends on density, gravity and depth.', 'P = ρgh'),
    S('Substitute the values', 'Use ρ = 1000 kg/m³, g = 9.8 m/s² and h = 20 m.', 'P = 1000 × 9.8 × 20'),
    S('Calculate the pressure', 'Multiply the three factors.', 'P = 1,96,000 Pa'),
  ],
  2: [
    S('Find the volume', 'Convert the dimensions to metres and multiply them.', 'V = 0.30 × 0.20 × 0.05 = 0.003 m³'),
    S('Find the density', 'Density is mass divided by volume.', 'ρ = 8.1 ÷ 0.003 = 2,700 kg/m³'),
    S('Relative density', 'Divide by the density of water, 1000 kg/m³.', '2,700 ÷ 1,000 = 2.7'),
  ],
  3: [
    S('Convert the speeds', 'Convert both speeds from km/h to m/s by multiplying by 5/18.', '36 km/h = 10 m/s, 72 km/h = 20 m/s'),
    S('Write the change in kinetic energy', 'The increase is final kinetic energy minus initial kinetic energy.', 'ΔKE = ½m(v₂² − v₁²)'),
    S('Substitute and calculate', 'Insert m = 500 kg, v₁ = 10 m/s and v₂ = 20 m/s.', 'ΔKE = ½ × 500 × (400 − 100) = 75,000 J = 75 kJ'),
  ],
  4: [
    S('Recall limiting friction', 'On a horizontal surface the normal reaction equals the weight, and limiting friction is μ times that reaction.', 'f = μmg'),
    S('Substitute the values', 'Use μ = 0.40, m = 25 kg and g = 9.8 m/s².', 'f = 0.40 × 25 × 9.8'),
    S('Calculate the friction', 'Multiply the three factors.', 'f = 98 N'),
  ],
  5: [
    S('Add the speeds', 'For objects moving toward each other, relative speed is the sum of their speeds.', 'v_rel = 72 + 54 = 126 km/h'),
    S('Convert to m/s', 'Multiply km/h by 5/18 to get metres per second.', '126 × 5/18 = 35 m/s'),
    S('Answer', 'The magnitude of the relative velocity is:', '35 m/s'),
  ],
  6: [
    S('Set the readings equal', 'Let the common reading be x and equate the two scale formulas.', 'x = (9/5)x + 32'),
    S('Solve for x', 'Move the x terms to one side and then divide.', '(4/5)x = −32'),
    S('Answer', 'Both scales coincide at:', 'x = −40°'),
  ],
  7: [
    S('Halve the resistance', 'Cutting the wire into two equal pieces halves the length, and resistance is proportional to length.', 'R_half = 10 ÷ 2 = 5 Ω'),
    S('Combine in parallel', 'Two equal 5 Ω resistors in parallel give half of 5 Ω.', 'R_eq = 5 ÷ 2'),
    S('Answer', 'The equivalent resistance is:', '2.5 Ω'),
  ],
  8: [
    S('Find the effort arm', 'Since the load is 0.4 m from the fulcrum, the remaining length of the crowbar acts as the effort arm.', 'Effort arm = 2.4 m − 0.4 m = 2.0 m'),
    S('Apply the principle of moments', 'To balance the lever, the effort multiplied by the effort arm equals the load multiplied by the load arm.', 'Effort × 2.0 m = 900 N × 0.4 m'),
    S('Solve for the effort', 'Divide the turning effect by the effort arm.', 'Effort = 360 N·m ÷ 2.0 m = 180 N'),
  ],
  9: [
    S('Convert the recurring decimals', 'Write each recurring decimal as a vulgar fraction.', '2.3666... = 71/30 and 5.4666... = 164/30'),
    S('Isolate 3x', 'Subtract the first fraction from the second.', '3x = 164/30 − 71/30 = 93/30 = 31/10'),
    S('Divide by 3', 'Divide both sides by 3 to get x.', 'x = 31/30'),
  ],
  10: [
    S('Find the LCM', 'The number must be a multiple of LCM(8, 7, 11) plus remainder 4.', 'LCM = 616'),
    S('Largest four-digit multiple', '616 × 16 = 9,856 is the largest four-digit multiple of 616.', '616 × 16 = 9,856'),
    S('Add the remainder', 'Add 4 to satisfy the remainder condition.', '9,856 + 4 = 9,860'),
  ],
  11: [
    S('Factor the given LCMs', 'Write each LCM in prime factors to see the smallest possible numbers.', '24 = 2³×3, 36 = 2²×3², 72 = 2³×3²'),
    S('Assign the smallest values', 'Choose A, B and C with the smallest exponents satisfying all three LCMs.', 'A = 8, B = 12, C = 9'),
    S('Add them', 'Add the three smallest possible numbers.', '8 + 12 + 9 = 29'),
  ],
  12: [
    S('Let the common value be k', 'Half of the first, a quarter of the second and an eighth of the third are equal, so the parts are in ratio 2 : 4 : 8.', 'Parts = 2k, 4k, 8k'),
    S('Use the total', 'The three parts sum to ₹3,059.', '14k = 3,059'),
    S('Find the third part', 'The third part is 8k.', '8 × (3,059/14) = ₹1,748'),
  ],
  13: [
    S('Find each group total', 'Multiply each group size by its average spend and add the three totals.', '53×424 + 86×337 + 57×122 = ₹58,408'),
    S('Count all members', 'Add the three group sizes.', '53 + 86 + 57 = 196 members'),
    S('Overall average', 'Divide total spend by total members.', '58,408 ÷ 196 = ₹298'),
  ],
  14: [
    S('Find the valid votes', 'Only 90% of polled votes are valid, and 80% of voters polled.', 'Valid = 0.80 × 0.90 × V = 0.72V'),
    S('Use the winning margin', '89% versus 11% gives a margin of 78% of valid votes.', '0.78 × 0.72V = 351'),
    S('Solve for V', 'Divide 351 by 0.5616.', 'V = 625 voters'),
  ],
  15: [
    S('Write the saving equation', 'The price drop is 15% of P; after paying ₹150 travel the buyer still saves ₹150.', '0.15P − 150 = 150'),
    S('Solve for P', 'Add 150 to both sides and divide by 0.15.', '0.15P = 300 → P = ₹2,000'),
    S('Percentage saving', 'Saving compared with buying at P is ₹150 out of ₹2,000.', '150 ÷ 2,000 × 100 = 7.5%'),
  ],
  16: [
    S('Set up the false-weight ratio', 'The claimed selling price is 40% of the nominal price, while the actual gain is 90%.', '(1 − 0.60) ÷ w = 1 + 0.90'),
    S('Solve for w', 'Divide 0.40 by 1.90 to get the weight used per claimed kilogram.', 'w = 0.40 ÷ 1.90 = 0.2105 kg'),
    S('Convert to grams', 'Multiply kilograms by 1000.', '0.2105 × 1000 = 210.5 gm'),
  ],
  17: [
    S('Find the marked price from X', 'Successive discounts of 50% and 28% leave 0.50 × 0.72 = 0.36 of MP, and profit is ₹958 on a ₹500 cost.', '0.36 × MP = 500 + 958 = 1,458'),
    S('Calculate MP', 'Divide the selling price by 0.36.', 'MP = 1,458 ÷ 0.36 = ₹4,050'),
    S('Profit on Y', 'Y sells at 77% discount, i.e. 0.23 × MP; compare with the ₹500 cost.', '(0.23×4,050 − 500) ÷ 500 × 100 ≈ 86.3%'),
  ],
  18: [
    S('Equate the two amounts', 'Anil’s sum grows for one extra year at 10%, so Anil’s principal is 1.1 times Ashok’s.', 'Anil = 1.1 × Ashok'),
    S('Use the total', 'The two shares add to ₹1,407.', '2.1 × Ashok = 1,407'),
    S('Ashok’s share', 'Divide by 2.1.', 'Ashok = ₹670'),
  ],
  19: [
    S('Find laps in the common-return time', 'Both return together after LCM(100, 80) = 400 seconds.', '400 s common period'),
    S('Count laps completed', 'In 400 s Sushant does 4 laps and Varun does 5 laps.', '4 + 5 = 9 meetings'),
    S('Answer', 'They meet before returning together:', '9 times'),
  ],
  20: [
    S('Convert leads to speed ratios', 'A lead of 10 m in 750 m gives the speed ratio from the covered distances.', 'X/Y = 750/740'),
    S('Chain the ratios', 'Y beats Z by 6 m in 444 m, so Y/Z = 444/438.', 'X/Z = (750/740) × (444/438) ≈ 1.0274'),
    S('Lead in 150 m', 'The excess fraction times 150 m gives the winning margin.', '0.0274 × 150 ≈ 4 m'),
  ],
  21: [
    S('Work done in the first 9 hours', 'In 9 hours the turn pattern P-Q-R repeats three times.', '3 × (1/8 + 1/16 + 1/24) = 11/16'),
    S('Work remaining', 'Subtract the completed fraction from the whole job.', '1 − 11/16 = 5/16'),
    S('Time for Q and R', 'One Q-R pair (2 hours) completes 1/16 + 1/24 = 5/48; three such pairs finish the rest.', '3 pairs = 6 hours'),
  ],
  22: [
    S('Recall the cube expansion', 'Expand (a + b)³ and match coefficients with the given expression.', '(a + b)³ = a³ + 3a²b + 3ab² + b³'),
    S('Match the terms', '27x³ gives a = 3x, and 343y³ gives b = 7y; check the middle terms.', '3x³→189x²y and 441xy² match'),
    S('Answer', 'The expression is the cube of:', '(3x + 7y)³'),
  ],
  23: [
    S('Condition for infinite solutions', 'The two equations must be proportional in every coefficient, including the constant.', 'a/3 = b/7 = 30/15'),
    S('Apply the ratio', 'The constant ratio is 30/15 = 2.', 'a = 6, b = 14'),
    S('Answer', 'The required values are:', 'a = 6, b = 14'),
  ],
  24: [
    S('Find the common difference', 'Subtract the 6th term from the 13th term; the gap is 7 common differences.', '7d = 64 − 29 = 35 → d = 5'),
    S('Find the first term', 'Work back from the 6th term.', 'a = 29 − 5×5 = 4'),
    S('Sum of 20 terms', 'Use Sₙ = n/2[2a + (n−1)d].', 'S₂₀ = 10 × (8 + 95) = 1,030'),
  ],
  25: [
    S('Find the tangent length', 'The radius to a tangent is perpendicular to it, so use Pythagoras in the right triangle.', 'PQ = √(41² − 9²) = 40 cm'),
    S('Use the 60° angle', 'Two equal tangents from an external point with a 60° included angle form an equilateral triangle.', 'ΔPRQ equilateral, side 40 cm'),
    S('Perimeter', 'Add the three equal sides.', '3 × 40 = 120 cm'),
  ],
  26: [
    S('Find the kite height', 'Amit’s string makes 30° with the ground.', 'h = 100 × sin30° = 50 m'),
    S('Height above Nitin’s roof', 'Subtract the 10 m roof height.', '50 − 10 = 40 m'),
    S('Nitin’s string length', 'His string makes 45° with the horizontal.', 'L = 40 ÷ sin45° = 40√2 m'),
  ],
  27: [
    S('Count the cylinders', 'An 8 m cube fits 8 × 8 bases and 2 layers of 4 m-high cylinders.', '8 × 8 × 2 = 128 cylinders'),
    S('Surface of one cylinder', 'Total surface area is curved surface plus two circular ends.', '2πr(r + h) = 99/7 m²'),
    S('Painting cost', 'Multiply total surface area by ₹14 per m².', '128 × (99/7) × 14 ≈ ₹25,344'),
  ],
  28: [
    S('Count favourable pairs', 'Both flags must be the same colour: choose 2 from reds, blues or greens.', 'C(5,2)+C(4,2)+C(6,2) = 10+6+15 = 31'),
    S('Count total pairs', 'Choose any 2 of the 15 flags.', 'C(15,2) = 105'),
    S('Probability', 'Divide favourable pairs by total pairs.', '31/105'),
  ],
  29: [
    S('Find the mean', 'Add the five values and divide by 5.', '(5+10+15+20+25)/5 = 15'),
    S('Sum absolute deviations', 'Subtract the mean from each value, drop signs and add.', '10+5+0+5+10 = 30'),
    S('Mean deviation', 'Divide by the number of observations.', '30 ÷ 5 = 6'),
  ],
  30: [
    S('Use the empirical relation', 'Mode = 3Median − 2Mean, so Mode − Median = 2(Median − Mean).', 'Mode − Median = 61.54'),
    S('Solve for the difference', 'Divide 61.54 by 2.', '(Median − Mean) = 61.54 ÷ 2'),
    S('Answer', 'The median exceeds the mean by:', '30.77'),
  ],

  31: [
    S('Add each zone total', 'Add the four quarterly revenues for WR and for SR separately.', 'WR = 2,000, SR = 1,640'),
    S('Form the ratio', 'Write the totals as a ratio and simplify.', '2,000 : 1,640'),
    S('Simplify', 'Divide both terms by 40.', '50 : 41'),
  ],
  32: [
    S('Add Q1 and Q3 totals', 'Add all five zones for each quarter.', 'Q1 = 2,000, Q3 = 2,400'),
    S('Percentage increase', 'Compute the rise over the Q1 base.', '(2,400 − 2,000) ÷ 2,000 × 100'),
    S('Answer', 'The percentage increase is:', '20%'),
  ],
  33: [
    S('Check annual revenue', 'Add the four quarters for each zone and compare with ₹1,850 crore.', 'NR = 1,860, WR = 2,000'),
    S('Check punctuality', 'Both qualifying revenue zones also meet the 88% condition.', 'NR 88%, WR 90%'),
    S('Answer', 'The qualifying zones are:', 'Northern and Western only'),
  ],
  34: [
    S('Average CR quarterly revenue', 'Add CR quarters and divide by 4.', '1,850 ÷ 4 = 462.5'),
    S('Average ER quarterly revenue', 'Add ER quarters and divide by 4.', '1,400 ÷ 4 = 350'),
    S('Difference', 'Subtract the ER average from the CR average.', '462.5 − 350 = ₹112.5 Cr'),
  ],
  35: [
    S('Add Q4 revenues', 'Add the Q4 revenue of all five zones.', '480+420+370+510+470 = 2,250'),
    S('Take 15%', 'The modernization fund is 15% of that total.', '0.15 × 2,250'),
    S('Answer', 'Total modernization fund:', '₹337.5 Crore'),
  ],
  36: [
    S('Convert angles to wagons', 'Each wagon is 360/2,400 = 0.15°, so angle ÷ 0.15 gives wagons; more directly use shares.', 'Coal 108° = 720, Cement 54° = 360'),
    S('Subtract', 'Coal exceeds Cement by the difference in counts.', '720 − 360'),
    S('Answer', 'More Coal wagons per month:', '360'),
  ],
  37: [
    S('Add the angles', 'Food Grains and Fertilizers each occupy 63°.', '63° + 63° = 126°'),
    S('Convert to percentage', 'Divide by the full circle, 360°.', '126 ÷ 360 × 100'),
    S('Answer', 'Combined share:', '35%'),
  ],
  38: [
    S('Count wagons by commodity', 'Coal is 108/360 of 2,400 and Iron Ore is 72/360 of 2,400.', 'Coal = 720, Iron Ore = 480'),
    S('Compute tonnage', 'Multiply wagons by tonnes carried per wagon.', '720×60 = 43,200; 480×65 = 31,200'),
    S('Ratio', 'Simplify 43,200 : 31,200.', '18 : 13'),
  ],
  39: [
    S('Express the range in SD units', '13.3 and 15.7 are each 1.2 hours (1 SD) from the mean 14.5.', '14.5 ± 1.2'),
    S('Use the empirical rule', 'About 68% of a normal distribution lies within one standard deviation of the mean.', '68% within ±1 SD'),
    S('Answer', 'Percentage of trains in the interval:', '68%'),
  ],
  40: [
    S('Apply inclusion–exclusion', 'Add the three single-mode counts, subtract pairwise overlaps, add back the triple overlap.', '140+110+80 −45−35−30 +15 = 235'),
    S('Subtract from the survey total', 'Commuteres using at least one mode: 235 out of 250.', '250 − 235'),
    S('Answer', 'Commuteres using none:', '15'),
  ],
  41: [
    S('Find the non-Electrical total', 'Electrical candidates are 45% of 600.', '600 × 0.55 = 330'),
    S('Split Mechanical : Civil = 6 : 5', 'Civil gets 5 of the 11 shares of 330.', '5/11 × 330'),
    S('Answer', 'Civil candidates screened:', '150'),
  ],
  42: [
    S('Count above-benchmark candidates by stream', 'Apply each stream percentage to its candidate count.', '108 + 90 + 30 = 228'),
    S('Breakdown', 'Electrical 40% of 270, Mechanical 50% of 180, Civil 20% of 150.', '108 + 90 + 30'),
    S('Answer', 'Total above 75 marks:', '228'),
  ],
  43: [
    S('Electrical above 75', '40% of 270 Electrical candidates score above 75.', '0.40 × 270 = 108'),
    S('Civil at or below 75', '80% of 150 Civil candidates score 75 or below.', '0.80 × 150 = 120'),
    S('Ratio', 'Simplify 108 : 120.', '9 : 10'),
  ],
  44: [
    S('Test Statement I alone', 'Gauri is right of Lovely and Ragini is left of Kajal; Lovely’s left neighbour is still not fixed.', 'Insufficient alone'),
    S('Test Statement II alone', 'Navya and Gauri’s positions relative to Kajal and Lovely still leave ambiguity.', 'Insufficient alone'),
    S('Combine both statements', 'Together the circular order is fixed, with Kajal immediately left of Lovely.', 'Answer: Both together suffice'),
  ],
  45: [
    S('Test Statement I alone', 'It gives K > J > H and J > I, but says nothing about L.', 'Insufficient alone'),
    S('Test Statement II alone', 'It gives K > L > J, but H and I are unconstrained.', 'Insufficient alone'),
    S('Combine both statements', 'Together K is taller than J, L, H and I.', 'Answer: K is tallest'),
  ],
  46: [
    S('Combine the rankings', 'Both statements give Nisha > Priti > Meenal > Isha, with Kavita unplaced.', 'Order partly fixed'),
    S('Check the second-highest place', 'Kavita could slot above or below Priti, changing the second-highest scorer.', 'Not uniquely fixed'),
    S('Answer', 'Statements together are:', 'NOT sufficient'),
  ],
  47: [
    S('Test each statement', 'Each statement leaves C’s immediate right neighbour as either A or E.', 'Ambiguous alone'),
    S('Combine the statements', 'Combining still allows two mirror-image arrangements for C’s neighbours.', 'Still ambiguous'),
    S('Answer', 'Statements together are:', 'not sufficient'),
  ],
  48: [
    S('Combine the weight clues', 'Echo > Delta > Bravo, and Cargo > Bravo > Alpha.', 'Alpha/Cargo lowest'),
    S('Check for a unique lightest parcel', 'Both Alpha and Cargo can be below Bravo, so either could be lightest.', 'Two possibilities'),
    S('Answer', 'Statements together are:', 'NOT sufficient'),
  ],
  49: [
    S('Place H and the fixed neighbours', 'Use B second-right-of-H at a corner, D third-to-left-of-H, and F between E and B to fix the square order.', 'Square order fixed'),
    S('Count from D’s left', 'Moving left from D passes the intervening people before reaching A.', 'Five intervening seats'),
    S('Answer', 'People between D and A:', 'Five'),
  ],
  50: [
    S('Place J and W first', 'Three people between J and W with J not at a corner, plus I third-to-left-of-W, fix most seats.', 'Order forming'),
    S('Place the remaining people', 'H second-to-left-of-J, V next to W and H, U next to J, and X second-to-left-of-W complete the table.', 'K left unplaced until the end'),
    S('Count from K’s left to H', 'Counting clockwise from K, four people lie between K and H.', 'Answer: Four'),
  ],
  51: [
    S('Anchor on U and P', 'One person between U and P counted from U’s right, and one between P and R, fix that chain.', 'U … P … R chain'),
    S('Add Q, V and T', 'One between U and Q, two between V and R, and one between T and Q complete the circle consistent with all clues.', 'Circle completed'),
    S('Count from T’s left', 'Moving left from T reaches V after two people.', 'Answer: 2'),
  ],
  52: [
    S('Anchor on W, I and F', 'I is second-right-of-W and third-to-left-of-F, while G neighbours both W and F.', 'W–G–F block formed'),
    S('Place the remaining people', 'V third-to-left-of-X and the H-I spacing fix the rest of the circle.', 'Circle completed'),
    S('Count from H’s left', 'Moving left from H to G passes three people.', 'Answer: Three'),
  ],
  53: [
    S('Anchor on N, Q and M', 'Two people between N and Q from N’s right and two between Q and M fix that arc.', 'N … Q … M arc'),
    S('Add P, R and L', 'Three people between N and P, with L immediately left of R, complete the consistent circle.', 'Circle completed'),
    S('Count from K', 'The person third to the left of K in this arrangement is R.', 'Answer: R'),
  ],
  54: [
    S('Place the extremes', 'Only five above D puts D on floor 1; only two above A puts A on floor 4.', 'D = 1, A = 4'),
    S('Place C and F', 'C is below F but above A, so C = 5 and F = 6; B is odd and not on floor 1.', 'C = 5, F = 6, B = 3'),
    S('Count below C', 'Floors 1 to 4 are below floor 5.', 'Answer: Four'),
  ],
  55: [
    S('Place C', 'Only two people live below C, so C is on floor 3.', 'C = 3'),
    S('Place B, A and E', 'Two between B and C puts B on floor 6; A is below C and above E, giving A = 2 and E = 1.', 'B = 6, A = 2, E = 1'),
    S('Person below B', 'F does not live above D, leaving D on floor 5, immediately below B.', 'Answer: D'),
  ],
  56: [
    S('Place U and Z', 'Only Z lives above U, so Z is floor 6 and U floor 5.', 'Z = 6, U = 5'),
    S('Place T and S', 'T is immediately below U (floor 4); only Y below S forces S above Y with the remaining floors.', 'T = 4'),
    S('Answer', 'Floor 4 is occupied by:', 'T'),
  ],
  57: [
    S('Place L, K and J', 'L is on floor 1; one person between L and K with J above K gives K on floor 3 and J on floor 6.', 'L = 1, K = 3, J = 6'),
    S('Place T and S', 'Two between J and T puts T on floor 3 is taken, so work through the remaining floors consistently with two between S and K.', 'Remaining floors assigned'),
    S('Count between R and S', 'In the completed arrangement only one person lies between R and S.', 'Answer: One'),
  ],
  58: [
    S('Place A', 'Only two boxes are kept below A, so A is third from the bottom.', 'A = 3rd from bottom'),
    S('Place E, F, B, D and G', 'Two between E and A, F immediately above B, and D above G but below A fix the stack order.', 'Stack completed'),
    S('Count below C, above B', 'The boxes strictly between C (above) and B (below) number four.', 'Answer: Four'),
  ],
  59: [
    S('Place B at the bottom', 'No box is kept below B, so B is at the very bottom.', 'B = bottom'),
    S('Place E, G, D, A, F and C', 'Only E above G, two between D and B, and A below C but above F complete a consistent stack.', 'Stack completed'),
    S('Count between B and G', 'Three boxes lie between B and G in that stack.', 'Answer: 3'),
  ],
  60: [
    S('Place D', 'D is fifth from the bottom in a stack of seven.', 'D = 5th from bottom'),
    S('Place H, I and E', 'Two between D and H, I above D but below E, fix the upper part of the stack.', 'Upper stack formed'),
    S('Third from bottom', 'Completing the clues with G-F spacing puts J third from the bottom.', 'Answer: J'),
  ],

  61: [
    S('Test Arjun as Truth-teller', 'If Arjun tells the truth, Bhavna is an Alternator and the line is clear; Bhavna’s and Chirag’s statements then fit an Alternator/Truth-teller pattern consistently.', 'Consistent assignment'),
    S('Check the other options', 'Making Bhavna a Truth-teller or all three Alternators contradicts at least one statement.', 'Options excluded'),
    S('Answer', 'Definitely true:', 'Arjun is a Truth-teller and the line is clear'),
  ],
  62: [
    S('Chain the statements', 'Each link is only a “some” statement, so no universal link between ponds and rivers or oceans and canals is forced.', 'Some → Some → Some'),
    S('Test each conclusion', 'All ponds are rivers and all oceans are canals both go beyond what is given.', 'Neither forced'),
    S('Answer', 'Conclusions that follow:', 'Neither (I) nor (II)'),
  ],
  63: [
    S('Chain the universals', 'Oranges are apples, and no apple is a banana, so no orange can be a banana.', 'All oranges ⊆ apples; apples ∩ bananas = ∅'),
    S('Test the second conclusion', 'Apples are not restricted from being kiwis; only bananas are excluded from kiwis.', 'No apple as kiwi not forced'),
    S('Answer', 'Conclusions that follow:', 'Only (I)'),
  ],
  64: [
    S('Use the clock-angle formula', 'θ = |30H − 5.5M|; right angles occur when θ = 90° between 4 and 5.', '|120 − 5.5M| = 90'),
    S('Solve both times', 'Solving gives the two right-angle times in that hour.', '4:05 5/11 and 4:38 2/11'),
    S('Second time', 'The later of the two is:', '4 : 38 2/11'),
  ],
  65: [
    S('Count odd days', '2026 ordinary (1), 2027 ordinary (1), 2028 leap (2), 2029 ordinary (1): total 5.', '1+1+2+1 = 5 odd days'),
    S('Shift the weekday', 'Five days after Saturday is Thursday.', 'Saturday + 5 = Thursday'),
    S('Answer', '15 August 2030 is:', 'Thursday'),
  ],
  66: [
    S('Read assumption I', 'The advice assumes smart-card gates are actually faster than manual counters.', 'Implicit ✓'),
    S('Read assumption II', 'The advice also assumes commuters read notices and may act on them.', 'Implicit ✓'),
    S('Answer', 'Assumptions implicit:', 'Both (I) and (II)'),
  ],
  67: [
    S('Build the family chain', 'L → M → O/H are successive maternal links: M is O’s mother and H’s mother.', 'L–M–O/H chain'),
    S('Continue to F', 'H is P’s wife and P is F’s father, so H is F’s mother and M is H’s mother.', 'M = F’s maternal grandmother'),
    S('Answer', 'M is related to F as:', "Mother's mother"),
  ],
  68: [
    S('Decode the expression from the right', 'S − K: S is K’s wife. K ÷ T: K is T’s father.', 'S wife of K; K father of T'),
    S('Continue the chain', 'T × V: T is V’s sister. V + P: V is P’s mother.', 'V mother of P'),
    S('Answer', 'S is P’s:', "Mother's mother"),
  ],
  69: [
    S('Track Omaira’s coordinates', 'From F: 45 m south, 30 m east (left from southbound is east), then 20 m north to C.', 'C = (30 E, 25 S) from F'),
    S('Track Anjan to U', 'Start 15 m north of C, go 30 m east, then 10 m north to U.', 'U = (60 E, 0) from F'),
    S('Distance FU', 'The straight-line separation is purely east-west.', '60 m'),
  ],
  70: [
    S('Swap the operators', 'Replace + with −, − with +, × with ÷ and ÷ with ×, respecting brackets.', '11÷9×14 + 2 − (60÷6)×3 + 49 − 15'),
    S('Evaluate with BODMAS', 'Division/multiplication first, then addition/subtraction.', '≈ 32'),
    S('Answer', 'Value of the expression:', '32'),
  ],
  71: [
    S('Find the main idea', 'The passage contrasts one-train-per-block signalling with moving-block ATP and ends on fail-safe needs.', 'Capacity + safeguards'),
    S('Eliminate the options', 'Cost comparison and abolition/criticism are not the passage’s purpose.', 'Options A, C, D excluded'),
    S('Answer', 'Primary purpose:', 'Explain capacity gains with fail-safe safeguards'),
  ],
  72: [
    S('Locate the limitation in the passage', 'Absolute block allows only one train in a section at a time.', 'One train per block'),
    S('Match to options', 'That spatial-separation rule is exactly the stated capacity limit.', 'Option C'),
    S('Answer', 'Principal limitation:', 'One train per block section'),
  ],
  73: [
    S('Identify the design principle', 'Faults such as latency require fail-safe redundancy.', 'Default to danger'),
    S('Apply it to latency', 'On unexpected latency the signal aspect must default to danger rather than assuming safety.', 'Fail-safe response'),
    S('Answer', 'Governing principle:', 'Revert to fail-safe redundancy'),
  ],
  74: [
    S('Track the passage structure', 'It begins with the older method, contrasts the newer method, then discusses risks and safeguards.', 'Contrast → risks → safeguards'),
    S('Match to options', 'No biography, anecdote, table or experiment structure is present.', 'Option C'),
    S('Answer', 'Logical organisation:', 'Contrast, then risks and safeguards'),
  ],
  75: [
    S('Judge tone from wording', 'Facts about capacity, latency and redundancy are presented without emotional or humorous language.', 'Factual, technical'),
    S('Eliminate other tones', 'Satire, polemic and nostalgia require language that is absent.', 'Options B–D excluded'),
    S('Answer', 'Tone and style:', 'Objective, analytical, technical'),
  ],
  76: [
    S('Find the central thesis', 'Rail cuts emissions only when its trunks connect to clean last-mile delivery.', 'Rail + last-mile condition'),
    S('Eliminate extremes', 'Banning trucks outright and dismissing logistics parks contradict the passage.', 'Option B remains'),
    S('Answer', 'Central thesis:', 'Electrified rail benefits need last-mile connection'),
  ],
  77: [
    S('Locate the energy explanation', 'Steel wheels on steel rails face far less rolling resistance than tyres on asphalt.', 'Lower rolling resistance'),
    S('Link to energy intensity', 'Less resistance means less energy per tonne-kilometre for rail haulage.', 'Lower energy intensity'),
    S('Answer', 'Reason rail is more efficient:', 'Lower rolling resistance'),
  ],
  78: [
    S('Use the passage condition', 'Full benefit requires multimodal parks integrating rail with clean last-mile fleets.', 'Missing last-mile link'),
    S('Match to the scenario', 'A corridor alone without those parks leaves city-centre pollution high.', 'Option B'),
    S('Answer', 'Most likely missing link:', 'Multimodal logistics parks'),
  ],
  79: [
    S('Read the final sentence in context', 'It begins “Nevertheless” and adds the doorstep/last-mile qualification to the preceding benefit claim.', 'Qualifying sentence'),
    S('Determine its function', 'It does not contradict physics or introduce fares; it sets the condition for the claimed benefit.', 'Qualification'),
    S('Answer', 'Function:', 'Qualifies the claim with its condition'),
  ],
  80: [
    S('Use context clues', '“Urban agglomerations” expand and have carbon footprints and air-quality problems.', 'City clusters'),
    S('Test each option', 'Villages, deposits and ports do not fit the urban context.', 'Urban clusters'),
    S('Answer', '“Agglomerations” means:', 'Extended urban clusters'),
  ],

  81: [
    S('Spot the letter shifts', 'Each letter of CM moves +5 and the number rises by 2.', 'C→H, M→R, 24→26'),
    S('Check with AT15', 'The same rule sends A→F, T→Y and 15→17.', 'A→F, T→Y, 15→17'),
    S('Apply to CR12', 'Shift C and R by +5 and add 2 to 12.', 'CR12 → HW14'),
  ],
  82: [
    S('Find the interval pattern', 'Each pair advances +4 between letters, then +3 to the next pair.', 'CF–GI–KL: +4, +3'),
    S('Check the example triads', 'MP–QS–UV follows the same +4, +3 progression.', 'MP–QS–UV ✓'),
    S('Test the options', 'Only OR–SU–WX keeps the +4, +3 steps throughout.', 'OR–SU–WX'),
  ],
  83: [
    S('Find the multiplier', 'Both given pairs multiply by the same factor.', '117 ÷ 9 = 13; 156 ÷ 12 = 13'),
    S('Apply it to 17', 'Multiply 17 by 13.', '17 × 13'),
    S('Answer', '17 is related to:', '221'),
  ],
  84: [
    S('Find the set rule', 'The middle number is twice the first plus three times the third.', 'Mid = 2×First + 3×Third'),
    S('Check the examples', '2×20+3×2 = 46 and 2×32+3×24 = 136.', 'Rule verified'),
    S('Apply to options', 'Only (6, 42, 10) satisfies it: 2×6+3×10 = 42.', 'Answer: (6, 42, 10)'),
  ],
  85: [
    S('Find the differences', 'Subtract consecutive terms.', '112, 226, 454, 910'),
    S('Spot the pattern', 'Each difference is twice the previous plus an odd increment pattern leading to the next term by ×2 + 9 at the end.', '×2 + 1, 3, 5, 7, 9'),
    S('Next term', '1813 × 2 + 9 = 3,635.', '3,635'),
  ],
  86: [
    S('Track letters and numbers separately', 'Letters advance by 1 each; numbers rise by 11 each time.', 'L→M→N→O→P; 25→36→47→58'),
    S('Continue the sequences', 'Next letters are P, X, T and the next number is 69.', 'PXT 69'),
    S('Answer', 'Next cluster:', 'PXT69'),
  ],
  87: [
    S('Track the letters', 'Each letter advances by 3 positions.', 'K→N→Q→T→W, etc.'),
    S('Track the numbers', 'The number gaps double each time: 10, 20, 40, 80, so the next gap is 160.', '175 + 160 = 335'),
    S('Answer', 'Next cluster:', 'ZSL 335'),
  ],
  88: [
    S('Find the common difference', 'Subtract consecutive terms.', '13, 13, 13, 13'),
    S('Continue the series', 'Add 13 to the last term.', '91 + 13'),
    S('Answer', 'Next term:', '104'),
  ],
  89: [
    S('Find “wishing”', '“wishing” is common to the first two sentences; its code is common to their code sets.', 'wishing = lh'),
    S('Find “everyone” and “happy”', '“everyone” is common to sentences 1 and 3; “happy” appears only in sentence 2 with code fv/fz.', 'everyone = cv, happy = fv'),
    S('Answer', 'Code for happy everyone:', 'fv cv'),
  ],
  90: [
    S('Match letters to digits by position', 'In EVIL, the letters and digits pair in order.', 'E-9, V-6, I-5, L-3'),
    S('Find V', 'V is the second letter, so its digit is the second digit of the code.', 'V = 6'),
    S('Answer', 'Code for V:', '6'),
  ],
  91: [
    S('Compare the two codes as sets', 'Common letters C, A, R correspond to the shared digits of 4628 and 3574.', 'Common digits: 4, 2'),
    S('Isolate A', 'A is the shared letter whose digit is forced by the remaining common digit.', 'A = 6'),
    S('Answer', 'Code for A:', '6'),
  ],
  92: [
    S('Discover the code rule', 'Each letter value is twice its alphabetical position.', 'Code = 2 × position sum'),
    S('Sum ZELW positions', 'Add the positions of Z, E, L and W.', '26+5+12+23 = 66'),
    S('Double it', 'Multiply the sum by 2.', '66 × 2 = 132'),
  ],
  93: [
    S('Scan the series in order', 'Check each number’s immediate neighbours.', 'Letter – Number – Symbol'),
    S('Count qualifying numbers', 'Only the 5 after Z and before @ satisfies both conditions.', '1 number'),
    S('Answer', 'How many such numbers:', 'One'),
  ],
  94: [
    S('Identify highest and lowest', 'Sort the five numbers once.', 'Highest = 961, Lowest = 127'),
    S('Read the required digits', 'Third digit of 961 is 1; second digit of 127 is 2.', '1 and 2'),
    S('Add them', '1 + 2 = 3.', '3'),
  ],
  95: [
    S('Place M from the elder clue', 'Only two people are elder than M, so M is third in birth order.', 'M = 3rd'),
    S('Place L, U, O, V, T and N', 'Two born between L and M, only U elder than O, and V > T > N fix the remaining order consistently.', 'Order completed'),
    S('Count between T and U', 'In that order three people lie between T and U.', 'Answer: Three'),
  ],
  96: [
    S('Place E and F', 'Seven people between the ends E and F puts F ninth from the left.', 'E = 1, F = 9'),
    S('Place C, A, B and D', 'C midway between E and F is fifth; A third right of F is twelfth; four between C and B and four between B and D with D at an extreme end complete the row.', 'D = 15th'),
    S('Total people', 'The rightmost person is at position 15.', '15'),
  ],
  97: [
    S('Place Y from its rank', 'Only two scored more than Y, so Y is third highest.', 'Y = 3rd highest'),
    S('Place P, S, T, Q and Z', 'Only S is below P, so P is fifth. With Z > T > Q, the remaining ranks give Z first and T second.', 'Z > T > Y > Q > P > S'),
    S('Count above T', 'Only Z scored more than T.', 'Answer: One'),
  ],
  98: [
    S('Place O and B', 'No one below O makes O lowest; only two below B puts B third from the bottom.', 'O lowest, B 3rd from bottom'),
    S('Place M, C, A and N', 'C immediately above M, two between M and O, and A above N complete the order A > C > M > B > N > O.', 'Order fixed'),
    S('Count above N', 'A, C, M and B are all above N.', 'Four'),
  ],
  99: [
    S('Place the months in order', 'List Jan, Feb, Apr, May, Jun, Sep, Dec in birth order.', '7 months'),
    S('Apply the fixed clues', 'D is June, U is February, only S is younger than B, and A > C > T fix the remaining people.', 'Order completed'),
    S('Count between B and A', 'Four people lie between B and A in that order.', 'Answer: Four'),
  ],
  100: [
    S('Place V and T', 'Five people between V and T in a 7-day week forces them to the two ends.', 'V and T at ends'),
    S('Place R, Q, S and P', 'Two between R and T, Q immediately after R, and S immediately before P but after T fix the week order.', 'Week order built'),
    S('Count between P and U', 'Two people lie between P and U in that order.', 'Answer: Two'),
  ],
}
