// Formula-first, reference-style solutions for Day 2.
// Every calculation-led solution begins with the governing formula/rule,
// then substitution, then the calculated result.
const S = (title, text, math) => ({ title, text, math })

export const DAY2_SOLUTIONS = {
  1: [
    S('Recall the formula', 'Pressure is force divided by area. Expanding the newton into base units derives the unit of the pascal.', 'P = F / A = N / m² = kg·m⁻¹·s⁻²'),
    S('Substitute the unit relation', 'One newton is kg·m/s²; dividing by m² reduces the length power by two.', '1 Pa = 1 kg·m·s⁻² / m²'),
    S('Answer', '1 Pascal is equivalent to:', '1 kg·m⁻¹·s⁻²'),
  ],
  2: [
    S('Recall the formula', 'Density is mass divided by volume.', 'ρ = m / V'),
    S('Substitute the values', 'Use mass 16.2 kg and volume 0.006 m³.', 'ρ = 16.2 / 0.006'),
    S('Calculate', 'Divide mass by volume.', 'ρ = 2,700 kg/m³'),
  ],
  3: [
    S('Recall the formulas', 'Work against gravity is weight multiplied by height, and average power is work divided by time.', 'W = mgh;  P = W / t'),
    S('Substitute the values', 'Use m = 800 kg, g = 10 m/s², h = 15 m and t = 20 s.', 'W = 800 × 10 × 15 = 1,20,000 J'),
    S('Calculate the power', 'Divide work by time and convert watts to kilowatts.', 'P = 1,20,000 / 20 = 6,000 W = 6.0 kW'),
  ],
  4: [
    S('Recall the formula', 'Dissipated kinetic energy is the initial kinetic energy minus the final kinetic energy. Convert speeds by multiplying km/h by 5/18.', 'ΔKE = ½m(v₁² − v₂²)'),
    S('Substitute the values', 'Speeds are 54 km/h = 15 m/s and 18 km/h = 5 m/s, with m = 40,000 kg.', 'ΔKE = ½ × 40,000 × (15² − 5²)'),
    S('Calculate', 'Evaluate the squares and multiply, converting joules to megajoules.', 'ΔKE = ½ × 40,000 × 200 = 4.0 MJ'),
  ],
  5: [
    S('Recall the formula', 'Heat required is mass multiplied by specific heat multiplied by temperature rise.', 'Q = mcΔT'),
    S('Substitute the values', 'Use m = 2.5 kg, c = 390 J/kg·K and ΔT = 65 − 25 = 40 K.', 'Q = 2.5 × 390 × 40'),
    S('Calculate', 'Multiply mass, specific heat and rise.', 'Q = 39,000 J'),
  ],
  6: [
    S('Recall the formulas', 'Power is voltage multiplied by current, and energy is power multiplied by time.', 'P = VI;  E = P × t'),
    S('Substitute the values', 'Use V = 240 V, I = 0.5 A and t = 2 hours.', 'P = 240 × 0.5 = 120 W = 0.12 kW'),
    S('Calculate the energy', 'Multiply power in kilowatts by hours to get kilowatt-hours.', 'E = 0.12 × 2 = 0.24 kWh'),
  ],
  7: [
    S('Recall the formulas', 'Velocity ratio for a wheel-and-axle is wheel radius divided by axle radius, and actual mechanical advantage is efficiency multiplied by velocity ratio.', 'VR = R / r;  Actual MA = efficiency × VR'),
    S('Substitute the values', 'Wheel and axle radii are 45 cm and 9 cm, with efficiency 80%.', 'VR = 45 / 9 = 5'),
    S('Calculate', 'Multiply efficiency by velocity ratio.', 'Actual MA = 0.80 × 5 = 4.0'),
  ],
  8: [
    S('Recall the method', 'Simplify each radical separately by expressing the radicand as a perfect power, then combine the resulting integers with the given operations.', 'Reduce radicals first, then combine'),
    S('Substitute the radical values', 'The radicals in the expression reduce to the integers 14 and 4.', 'Radicals → 14 and 4'),
    S('Calculate', 'Combining the reduced integers with the expression operations gives:', '10'),
  ],
  9: [
    S('Recall the formula', 'For two numbers, product equals HCF multiplied by LCM.', 'X × Y = HCF × LCM'),
    S('Substitute the values', 'Use HCF = 186, LCM = 1116 and one number = 372.', 'Other number = (186 × 1116) / 372'),
    S('Calculate', 'Multiply the HCF and LCM, then divide by the known number.', 'Other number = 558'),
  ],
  10: [
    S('Recall the sum–difference formulas', 'The difference is the given fraction of the sum; the numbers are then (sum ± difference)/2, and their LCM follows from prime factors.', 'Numbers = (S ± D)/2'),
    S('Substitute the values', 'Sum = 56 and difference = 56/7 = 8.', 'Numbers = (56 + 8)/2 = 32 and (56 − 8)/2 = 24'),
    S('Calculate the LCM', 'Find the LCM of 32 and 24 from prime factors.', 'LCM(32, 24) = 96'),
  ],
  11: [
    S('Recall the percentage-translation rule', '“Increased by 25%” multiplies by 1.25 and “20% less than” multiplies by 0.80; equate the two expressions for the same amount.', '1.25 × first = 0.80 × third'),
    S('Substitute and rearrange', 'Divide both sides to isolate the required ratio.', 'first / third = 0.80 / 1.25'),
    S('Calculate and simplify', 'Evaluate the decimal ratio and reduce it.', '0.80 / 1.25 = 16/25  →  16 : 25'),
  ],
  12: [
    S('Recall the partnership formula', 'Profit shares are proportional to capital multiplied by time. A withdrawal changes the capital for the later period.', 'Share ∝ Capital × Months'),
    S('Substitute the investments', 'Investments in ratio 4 : 2 : 5 with Z = ₹23,000 give one part = ₹4,600. X withdraws half after 6 months.', 'Capital-months: X = 1,65,600;  Y = 1,10,400;  Z = 2,76,000'),
    S('Calculate the difference', 'Share ₹37,000 in the capital-month ratio and subtract Y’s share from X’s.', 'X = ₹11,100;  Y = ₹7,400;  Difference = ₹3,700'),
  ],
  13: [
    S('Recall the weighted-average formula', 'Overall average is total spend divided by total members, with each group total equal to members multiplied by its average.', 'Average = Σ(members × avg) / Σmembers'),
    S('Substitute the values', 'Groups are 78, 22 and 34 members with averages ₹136, ₹383 and ₹457.', 'Total spend = 78×136 + 22×383 + 34×457 = ₹34,572;  Members = 134'),
    S('Calculate', 'Divide total spend by total members.', 'Average = 34,572 / 134 = ₹258'),
  ],
  14: [
    S('Recall the overlapping-totals formula', 'When the first 6 and last 6 of 11 results overlap at the 6th result, that result is counted twice in the two subtotals but once in the grand total.', '6th = (first 6 total) + (last 6 total) − grand total'),
    S('Substitute the totals', 'Grand total = 11 × 61; first six = 6 × 64; last six = 6 × 61.', '6th = 384 + 366 − 671'),
    S('Calculate', 'Add the two subtotals and subtract the grand total.', '6th result = 79'),
  ],
  15: [
    S('Recall the successive-change formula', 'Successive percentage changes multiply as factors (1 ± change), they do not add.', 'Net factor = Π(1 ± changeᵢ)'),
    S('Substitute the factors', 'Falls of 40%, 60%, 60% keep 60%, 40%, 40%; a rise of 70% multiplies by 1.70.', 'Net factor = 0.60 × 0.40 × 0.40 × 1.70 = 0.1632'),
    S('Calculate the net change', 'Net change is (factor − 1) expressed as a percentage.', 'Decrease = (1 − 0.1632) × 100 = 83.68%'),
  ],
  16: [
    S('Recall the false-weight formula', 'Claiming a loss means charging a fraction of true value, while actual gain compares that charge with the true value of the reduced weight used.', 'Claimed fraction / actual weight = 1 + gain fraction'),
    S('Substitute the values', 'A claimed 60% loss charges 40% of true value; actual gain is 90%.', '0.40 / w = 1.90'),
    S('Solve and convert', 'Divide to get kilograms, then convert to grams.', 'w = 0.2105 kg = 210.5 gm'),
  ],
  17: [
    S('Recall the fractional-selling formulas', 'Selling at a fraction of actual SP in loss relates that fraction of SP to the loss-discounted cost; profit percent is then (new SP − CP)/CP × 100.', 'Fraction × S = (1 − loss) × C;  Profit% = (SP − C)/C × 100'),
    S('Substitute and find actual SP', 'Selling at 6/15 = 40% of actual SP gives a 28% loss.', '0.4S = 0.72C  →  S = 1.8C'),
    S('Calculate the new profit', 'At 89% of actual SP, compare with cost C.', 'New SP = 0.89 × 1.8C = 1.602C  →  Profit = 60.2%'),
  ],
  18: [
    S('Recall the compound-amount formula', 'Amount equals principal multiplied by (1 + rate) raised to the number of years.', 'A = P(1 + R/100)ᵗ'),
    S('Substitute the values', 'Use P = ₹28,450, R = 20% and t = 2 years.', 'A = 28,450 × 1.2²'),
    S('Calculate', 'Square 1.2 and multiply by the principal.', 'A = ₹40,968'),
  ],
  19: [
    S('Recall the train-crossing formula', 'Opposite-direction trains close at the sum of speeds; during crossing the relative speed covers the sum of both lengths.', 'Length sum = (v₁ + v₂) × t'),
    S('Substitute the values', 'Relative speed is 230 km/h; convert to m/s with × 5/18 for the 12-second crossing.', 'Total length = 230 × 5/18 × 12 = 766.67 m'),
    S('Calculate the other length', 'Subtract the known 450 m train from the total length.', 'Other train = 766.67 − 450 = 316.67 m'),
  ],
  20: [
    S('Recall the circular-meeting formula', 'Meeting time is the gap to be closed (half a round from opposite ends of a diameter) divided by relative speed in rounds per minute.', 't = Gap / Relative speed'),
    S('Substitute the speeds in rounds', 'P does 5 rounds in 40 min (1/8 round/min). R does 7 rounds in the time P takes for 6 rounds (48 min), i.e. 7/48 round/min.', 'Relative speed = 7/48 − 1/8 = 1/48 round/min'),
    S('Calculate', 'Divide the half-round gap by relative speed.', 't = (1/2) / (1/48) = 24 minutes'),
  ],
  21: [
    S('Recall the work-rate formula', 'Daily work is the reciprocal of days alone; alternate-day work repeats as one two-day cycle.', 'Cycle work = rateA + rateB;  Time = cycles × 2'),
    S('Substitute the rates', 'Reema takes 12 days and Juhi 36 days, starting with Reema.', 'Two-day work = 1/12 + 1/36 = 1/9'),
    S('Calculate', 'Nine cycles complete the whole work.', 'Time = 9 × 2 = 18 days'),
  ],
  22: [
    S('Recall the sum-of-cubes identity', 'The numerator factors with the same quadratic form as the expanded denominator (up to the decimal scaling).', '(a³ + b³) / (a² − ab + b²) = a + b'),
    S('Substitute and account for scaling', 'Numerator uses 732 and 268 (×10 scale); denominator uses 73.2 and 26.8, giving an extra factor of 100.', 'Ratio = 100 × (73.2 + 26.8)'),
    S('Calculate', 'Add the two bases and multiply by the scale factor.', 'Ratio = 100 × 100 = 1,00,000'),
  ],
  23: [
    S('Recall the elimination method', 'Solve a linear system by eliminating one variable at a time until single-variable equations remain, then back-substitute.', 'Eliminate → solve → back-substitute'),
    S('Substitute the equations', 'Use x − 3z = −5; 2x − y + 2z = 16; 7x − 3y − 5z = 19.', 'Elimination gives z = 3, then y = −2, then x = 4'),
    S('Answer', 'The solution satisfying all three equations is:', 'x = 4, y = −2, z = 3'),
  ],
  24: [
    S('Recall the common-roots rule', 'If both roots are common, the two quadratics are proportional: every coefficient keeps the same ratio.', 'Coefficient ratios equal for common roots'),
    S('Substitute the proportionality', 'Comparing the given equations fixes the second as 3/4 of the first, so K = 3B/4.', 'K = 3B/4'),
    S('Calculate', 'Substitute K into the required expression.', '9B² − 16K² = 9B² − 16×(9B²/16) = 0'),
  ],
  25: [
    S('Recall the AP formulas', 'The nth term and the sum of n terms follow the standard AP relations.', 'Tn = a + (n − 1)d;  Sn = n/2 × [2a + (n − 1)d]'),
    S('Substitute to find d and a', 'The 11th minus the 4th term spans 7 common differences; then work back to a.', '7d = 54 − 19 = 35 → d = 5;  a = 19 − 3×5 = 4'),
    S('Calculate the sum', 'Apply the sum formula with n = 18.', 'S₁₈ = 9 × [2×4 + 17×5] = 9 × 93 = 837'),
  ],
  26: [
    S('Recall the incentre-angle formula', 'The angle at the incentre subtending side QR is 90° plus half the opposite vertex angle.', '∠QOR = 90° + ∠QPR / 2'),
    S('Substitute the values', 'Use ∠QOR = 130°.', '130° = 90° + ∠QPR / 2'),
    S('Solve', 'Subtract 90° and double the remainder.', '∠QPR = 2 × 40° = 80°'),
  ],
  27: [
    S('Recall the rearrangement rule', 'Collect sin A terms on one side, then tan A is the reciprocal of the remaining cos A coefficient when expressed through sin A.', 'tan A = sin A / cos A'),
    S('Substitute the given equation', '10 sin A + cos A = √6 sin A gives cos A in terms of sin A.', 'cos A = (√6 − 10) sin A  →  tan A = 1/(√6 − 10)'),
    S('Rationalise the denominator', 'Multiply numerator and denominator by (√6 + 10); the denominator becomes 6 − 100 = −94.', 'tan A = −(10 + √6)/94'),
  ],
  28: [
    S('Recall the hexagon-area formula', 'A regular hexagon is six equilateral triangles of the side length.', 'Area = (3√3 / 2) × side²'),
    S('Substitute the values', 'Side a = 14√3 cm, so a² = 196 × 3 = 588.', 'Area = (3√3 / 2) × 588'),
    S('Calculate', 'Multiply the coefficient by 588.', 'Area = 882√3 cm²'),
  ],
  29: [
    S('Recall the probability formula', 'Probability is favourable outcomes divided by total outcomes.', 'P = Favourable / Total'),
    S('Substitute the dice outcomes', 'Two dice have 36 outcomes. Sum 7 has 6 outcomes and sum 11 has 2 outcomes.', 'Favourable = 6 + 2 = 8;  Total = 36'),
    S('Calculate', 'Divide favourable outcomes by total outcomes and simplify.', 'P = 8/36 = 2/9'),
  ],
  30: [
    S('Recall the mode formula', 'For grouped data, mode is estimated from the modal class using the neighbouring frequencies.', 'Mode = L + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h'),
    S('Substitute the values', 'Modal class is 70–80 with f₁ = 38, f₀ = 18, f₂ = 26 and h = 10.', 'Mode = 70 + [(38 − 18) / (76 − 18 − 26)] × 10'),
    S('Calculate', 'Evaluate the fraction and add to the lower limit.', 'Mode = 70 + 6.25 = 76.25'),
  ],

  31: [
    S('Recall the total formula', 'Quarterly total for a division is the sum of its three monthly loadings; the required answer adds the two division totals.', 'Q1 total = April + May + June'),
    S('Substitute the table values', 'Add the three months for Dhanbad and for Bilaspur from the freight table.', 'DHN = 46.5 MT;  BSP = 46.0 MT'),
    S('Calculate', 'Add the two quarterly totals.', 'Total = 46.5 + 46.0 = 92.5 MT'),
  ],
  32: [
    S('Recall the percentage-change formula', 'Percentage growth is change divided by the original value, multiplied by 100.', '% change = [(New − Old) / Old] × 100'),
    S('Substitute the CKP values', 'April loading is 12.0 MT and June loading is 13.2 MT.', 'Growth = (13.2 − 12.0) / 12.0 × 100'),
    S('Calculate', 'Evaluate the change over the April base.', 'Growth = 10%'),
  ],
  33: [
    S('Recall the ratio formula', 'Form each quarterly total, write the ratio, then divide both terms by their greatest common divisor.', 'Ratio = TotalKUR : TotalSBP'),
    S('Substitute the table values', 'Add the three months for Khurda Road and for Sambalpur.', 'KUR = 36 MT;  SBP = 25.5 MT  →  36 : 25.5'),
    S('Simplify', 'Multiply by 2 to clear decimals, then divide by 3.', 'Ratio = 24 : 17'),
  ],
  34: [
    S('Recall the per-unit formula', 'The required measure is quarterly total freight divided by turnaround days for each division; compare the quotients.', 'Measure = Quarterly total / Turnaround days'),
    S('Substitute the table values', 'Use each division quarterly total and its turnaround time.', 'DHN = 46.5 / 3.0 = 15.5 (highest)'),
    S('Answer', 'The highest value is achieved by:', 'Dhanbad'),
  ],
  35: [
    S('Recall the total-and-difference formulas', 'Add all divisions for each month first; the answer is June total minus April total.', 'Difference = June total − April total'),
    S('Substitute the monthly totals', 'Add the five divisions for April and for June from the table.', 'April = 61 MT;  June = 67 MT'),
    S('Calculate', 'Subtract the April total from the June total.', 'Difference = 6.0 MT'),
  ],
  36: [
    S('Recall the pie-angle formula', 'Central angle is percentage share multiplied by 360°/100.', 'Angle = % × 3.6°'),
    S('Substitute the share', 'Signalling and Telecom holds 18% of the capital pie chart.', 'Angle = 18 × 3.6°'),
    S('Calculate', 'Multiply the percentage by 3.6 degrees per percent.', 'Angle = 64.8°'),
  ],
  37: [
    S('Recall the percentage-difference formula', 'Money difference is the percentage-point gap multiplied by the total budget.', 'Difference = Δ% × Total'),
    S('Substitute the shares', 'Track Doubling exceeds Station Redevelopment by 16 percentage points of ₹1,800 Crore.', 'Difference = 16% × 1800'),
    S('Calculate', 'Evaluate sixteen percent of the budget.', 'Difference = ₹288 Cr'),
  ],
  38: [
    S('Recall the transfer rule', 'Diverting 25% of Electrification (24%) moves 6 percentage points to Rolling Stock; then form the new ratio.', 'New shares: Electrification 24 − 6 = 18%;  Rolling Stock 10 + 6 = 16%'),
    S('Substitute the new shares', 'Use the pie-chart shares for Electrification and Rolling Stock after the transfer.', 'Ratio = 18 : 16'),
    S('Simplify', 'Divide both terms by 2.', 'Ratio = 9 : 8'),
  ],
  39: [
    S('Recall the empirical rule', 'For a normal distribution nearly 95% lies within ±2 SD, leaving about 2.5% above mean + 2 SD.', 'Above mean + 2 SD ≈ 2.5%'),
    S('Substitute the values', 'Mean is 12,000 and SD is 800, so mean + 2 SD is 13,600.', '12,000 + 2×800 = 13,600'),
    S('Answer', 'Percentage exceeding 13,600:', '2.5%'),
  ],
  40: [
    S('Recall the inclusion–exclusion formula', 'Both = A + B − at-least-one, where at-least-one is total minus neither.', 'Both = A + B − (Total − Neither)'),
    S('Substitute the values', 'Signal 105, Track 95, neither 30, total 180.', 'At least one = 150;  Both = 105 + 95 − 150'),
    S('Calculate', 'Add the two single counts and subtract at-least-one.', 'Both passed = 50'),
  ],
  41: [
    S('Recall the ratio-share formula', 'Shed X share comes off the total first; the remainder is then split in the given ratio Y : Z.', 'Z = Remaining × Z-part / (Y + Z parts)'),
    S('Substitute the caselet values', 'Shed X handles 36% of 500; the rest splits 9 : 7.', 'Remaining = 500 × 0.64 = 320;  Z = 7/16 × 320'),
    S('Calculate', 'Apply the Z share (7 of 16 parts) to the remaining locomotives.', 'Shed Z audited = 140'),
  ],
  42: [
    S('Recall the percentage-count formula', 'Failures in each shed are its failure percentage multiplied by its shed count; add the three counts.', 'Failures = Σ(shed count × failure %)'),
    S('Substitute the shed counts and rates', 'Shed counts are X 180, Y 180 and Z 140 (from the 36% and 9 : 7 caselet), with failure rates 25%, 20% and 30%.', '45 + 36 + 42'),
    S('Calculate', 'Add the three failure counts.', 'Locomotives with failures = 123'),
  ],
  43: [
    S('Recall the ratio formula', 'Failure-free count is shed count multiplied by (1 − failure rate); then form and simplify the ratio.', 'Failure-free = Count × (1 − failure %)'),
    S('Substitute the values', 'Shed X: 180 at 25% failure; Shed Y: 180 at 20% failure.', 'X = 180 × 0.75 = 135;  Y = 180 × 0.80 = 144'),
    S('Simplify the ratio', 'Write 135 : 144 and divide both terms by 9.', 'Ratio = 15 : 16'),
  ],
  44: [
    S('Apply the sufficiency rule', 'A statement set is sufficient only if the asked rank is the same in every ordering satisfying the statements; an unplaced person who can move the rank breaks sufficiency.', 'Unique rank ⇒ sufficient'),
    S('Test each statement', 'Statement I places Ishan between Lokesh and Gaurav; Statement II places Mukul between Lokesh and Ishan. Together they fix Lokesh > Mukul > Ishan > Gaurav.', 'Chain formed together'),
    S('Combine and conclude', 'Himanshu is unplaced in both statements and can sit above or below Ishan, changing the third-oldest person.', 'Answer: Both together are NOT sufficient'),
  ],
  45: [
    S('Apply the sufficiency rule', 'Chain the inequalities from both statements; the asked rank is fixed only if no unplaced person can enter above it.', 'Chain both statements → test the rank'),
    S('Substitute the statements', 'I: Alok and Bharti below Darpan below Celine. II: Darpan below Ema below Celine.', 'Together: Celine > Ema > Darpan > Alok, Bharti'),
    S('Read the rank', 'Darpan is below exactly Celine and Ema in every completion.', 'Answer: Both together are sufficient — Darpan is third'),
  ],
  46: [
    S('Apply the sufficiency rule', 'The lowest scorer is fixed only if every other named person is shown above the candidate and no unplaced person can go below.', 'Unique lowest ⇒ sufficient'),
    S('Substitute the statements', 'Together: Charu > Bhavna > Anita and Bhavna > Deepa > Anita, so Anita is below Charu, Bhavna and Deepa.', 'Anita below three others'),
    S('Conclude', 'Esha is unplaced and could score below Anita, so the lowest is not fixed even together.', 'Answer: Both together are NOT sufficient'),
  ],
  47: [
    S('Apply the set-elimination rule', 'Combine the day restrictions from both statements; sufficiency requires exactly one weekday to survive.', 'Intersect the allowed sets'),
    S('Substitute the statements', 'Statement I allows Thursday, Friday or Saturday (after Wednesday, before Sunday). Statement II removes Thursday and Saturday.', 'Remaining day: Friday'),
    S('Answer', 'Both statements together leave a unique rest day:', 'Friday'),
  ],
  48: [
    S('Recall the area and Pythagoras formulas', 'For a right triangle, area is half the product of the legs, and with hypotenuse h and perimeter p the legs satisfy leg-sum = p − h.', 'Area = (leg₁ × leg₂)/2;  leg₁² + leg₂² = h²'),
    S('Substitute the values', 'Hypotenuse is 13 and perimeter is 30, so the legs sum to 17 and their squares sum to 169.', 'Legs are 5 and 12 (5 + 12 = 17; 25 + 144 = 169)'),
    S('Calculate', 'Half the product of the legs gives the area.', 'Area = (5 × 12)/2 = 30 cm²'),
  ],
  49: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; ‘k between’ means offset k+1 in the stated direction.', 'Left = +step;  Right = −step;  k between ⇒ offset k+1'),
    S('Substitute the offsets', 'Two between N and Q from N’s right; two between Q and M; three between N and P; L immediately left of R. Applying these offsets in order completes the circle.', 'Offsets applied consistently'),
    S('Count from K’s left', 'In the completed circle the third seat to the left of K holds:', 'R'),
  ],
  50: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; ‘only S between’ means the two people are two seats apart.', 'Left = +step;  Right = −step'),
    S('Substitute the offsets', 'Two between P and B from P’s right; only S between O and P; Q immediately left of B; C not a neighbour of P. Applying these offsets completes the circle.', 'Offsets applied consistently'),
    S('Count from R’s left', 'In the completed circle the third seat to the left of R holds:', 'O'),
  ],
  51: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; immediate neighbours are one step apart.', 'Left = +step;  Right = −step'),
    S('Substitute the offsets', 'V immediately left of T; U immediately left of R; R second left of S; Q third left of T. Applying these offsets completes the circle.', 'Offsets applied consistently'),
    S('Count from S’s right', 'In the completed circle the second seat to the right of S holds:', 'T'),
  ],
  52: [
    S('Apply the seat-offset rule', 'Facing the centre, left steps are clockwise and right steps are anticlockwise; ‘k between’ means offset k+1.', 'Left = +step;  Right = −step'),
    S('Substitute the offsets', 'G second left of X; V third left of G; two between H and I from I’s right; F neighbours H. Applying these offsets completes the circle.', 'Offsets applied consistently'),
    S('Count from W’s right', 'In the completed circle the fourth seat to the right of W holds:', 'F'),
  ],
  53: [
    S('Apply the row-offset rule', 'In a row facing north, right steps move east and left steps move west; ‘k between’ means a position difference of k+1.', 'Right = +step;  Left = −step'),
    S('Substitute the offsets', 'D third left of H with neither at an end; two between H and B; C second right of B; A neighbours D at an end; G immediately right of E.', 'Offsets applied consistently across the row'),
    S('Count from F’s right', 'In the completed row the third seat to the right of F holds:', 'G'),
  ],
  54: [
    S('Apply the square-table offset rule', 'Seats are numbered around the square (corners and side middles alternating); left steps move clockwise and right steps anticlockwise facing the centre. Opposite seats are four steps apart.', 'Opposite = 4 steps in 8 seats'),
    S('Substitute the offsets', 'M at a corner second right of P; O third left of M; Q neighbours O and R; T opposite P; N does not neighbour M.', 'Offsets applied consistently around the square'),
    S('Count clockwise from S', 'In the completed arrangement the seats between S and Q counted clockwise number:', 'Two'),
  ],
  55: [
    S('Apply the floor-position rule', 'Floors run 1 (bottom) to 6 (top); ‘k between’ means a floor difference of k+1.', 'k between ⇒ |Δfloor| = k+1'),
    S('Substitute the positions', 'Two between J and T; two between S and K; one between L and K; L on floor 1; J above K.', 'Floors 1–6: L, T, K, R, J, S'),
    S('Count between R and S', 'Floors strictly between R (4th) and S (6th) number:', 'One'),
  ],
  56: [
    S('Apply the floor-position rule', 'Floors run 1 (bottom) to 6 (top); ‘only P above Y’ fixes Y second from top, and ‘k between’ means a floor difference of k+1.', 'Only one above ⇒ second from top'),
    S('Substitute the positions', 'Three between Y and Z; only P above Y; R on an odd floor; Q immediately below Y.', 'Floors 1–6: Z, S, R, Q, Y, P'),
    S('Read floor 2', 'The second floor from the bottom holds:', 'S'),
  ],
  57: [
    S('Apply the floor-position rule', 'Floors run 1 (bottom) to 6 (top); ‘only U below Y’ fixes Y on floor 2 and U on floor 1, and an even floor is 2, 4 or 6.', 'Only one below ⇒ floor 2'),
    S('Substitute the positions', 'S is on floor 5 and X is above S (floor 6); Z is even among the remaining floors 3 and 4, so Z is on floor 4.', 'Z on floor 4'),
    S('Count below Z', 'Floors 1, 2 and 3 lie below floor 4.', 'Answer: Three people below'),
  ],
  58: [
    S('Apply the box-position rule', 'Number boxes from the bottom of seven. ‘k between’ means a position difference of k+1; ‘nothing below’ fixes the bottom box, and ‘only E above’ fixes the top two.', 'k between ⇒ Δposition = k+1'),
    S('Substitute the positions', 'Nothing below B puts B at the bottom; two between D and B puts D fourth; only E above G puts G sixth and E seventh; A sits below C and above F.', 'Stack bottom→top: B, F, A, D, C, G, E'),
    S('Count between B and G', 'Boxes strictly between B (1st) and G (6th) are F, A, D and C.', 'Answer: 4 boxes between'),
  ],
  59: [
    S('Apply the box-position rule', 'Number boxes from the bottom of seven. ‘Only E below’ fixes the bottom pair and ‘only R above’ fixes the top pair.', 'Only one below ⇒ positions 1–2;  only one above ⇒ positions 6–7'),
    S('Substitute the positions', 'Two between A and S with T not immediately above S complete the stack.', 'Stack bottom→top: E, N, S, P, T, A, R'),
    S('Count between P and E', 'Boxes strictly between E (1st) and P (4th) are N and S.', 'Answer: Two boxes between'),
  ],
  60: [
    S('Apply the box-position rule', 'Number boxes from the bottom of seven. ‘Three above’ fixes a position from the top; ‘k between’ means a position difference of k+1; ‘immediately below’ differs by one.', 'Position from bottom = 7 − (boxes above)'),
    S('Substitute the positions', 'Three above N puts N fourth from bottom; one between H and N puts H second; three between H and A with A above N puts A sixth and R fifth.', 'Stack bottom→top: G, H, C, N, R, A, J'),
    S('Count above H', 'Boxes above the second-from-bottom box H are C, N, R, A and J.', 'Answer: 5 boxes above'),
  ],

  61: [
    S('Recall the truth-teller/layer rule', 'A truth-teller’s statement is true and a liar’s statement is false; test assignments until every statement matches its speaker’s type.', 'Truth-teller ⇒ true;  Liar ⇒ false'),
    S('Substitute the statements', 'Kabir calls Leela a liar; Leela calls Mohan a liar; Mohan calls both Kabir and Leela liars.', 'Test each assignment of types'),
    S('Answer', 'The only consistent assignment is:', 'Only Leela is a Truth-teller'),
  ],
  62: [
    S('Recall the subset-chain rules', 'All-A-are-B chained into All-B-are-C gives All-A-are-C. A subset shown inside a set proves ‘some’ in the reverse direction.', 'A ⊆ B ⊆ C  ⇒  A ⊆ C;  some B are A'),
    S('Substitute the statements', 'All tea is snack and all tea is brunch, and all brunches are dinner, so tea is dinner. The tea part of brunch is also snack, so some brunches are snacks.', 'Both conclusions follow'),
    S('Answer', 'Conclusions that follow:', 'Both follow'),
  ],
  63: [
    S('Recall the syllogism rules', 'A ‘no’ statement excludes only the sets it names; subsets outside the named set may still overlap the excluded set.', 'No A is B excludes A–B only'),
    S('Substitute the statements', 'Gardens ⊆ forests ⊆ meadows and no garden is a park. Forests outside gardens, and meadows outside forests, could still be parks.', 'Neither conclusion is forced'),
    S('Answer', 'Conclusions that follow:', 'Neither follows'),
  ],
  64: [
    S('Recall the clock-angle formula', 'The hands separate at 5.5° per minute for the minute hand against 0.5° per minute for the hour hand.', 'Angle = |30H − 5.5M|'),
    S('Substitute the time', 'At 7:20, H = 7 and M = 20.', 'Angle = |30×7 − 5.5×20| = |210 − 110|'),
    S('Calculate', 'The smaller angle between the hands is:', '100°'),
  ],
  65: [
    S('Recall the calendar-repeat rule', 'An ordinary year repeats after 11 years when the accumulated odd days bring the same weekday to 1 January, except across leap-year patterns that reset earlier.', 'Same calendar ⇔ same 1-Jan weekday + same leap status'),
    S('Substitute 2026', '2026 is an ordinary year. Counting odd days forward, the next ordinary year beginning on the same weekday is 2037.', 'Ordinary repeat after 11 years here'),
    S('Answer', 'Year with the same calendar as 2026:', '2037'),
  ],
  66: [
    S('Apply the assumption rule', 'An assumption is implicit if the restriction cannot be justified without it: both the hazard it addresses and the benefit it relies on.', 'Needed hazard + relied-on benefit ⇒ implicit'),
    S('Test assumption I', 'A 40 km/h ghat limit in heavy rain presupposes rain raises washout or accident risk.', 'Implicit'),
    S('Test assumption II and conclude', 'The limit also presupposes lower speed gives enough braking distance; both premises support the restriction.', 'Answer: Both are implicit'),
  ],
  67: [
    S('Apply the relation-chain rule', 'Decode left to right with the code: + daughter, − mother, × wife, ÷ father.', 'G + R × W ÷ D − M'),
    S('Substitute the meanings', 'G is R’s daughter; R is W’s wife; W is D’s father; D is M’s mother. So G and D are sisters (both daughters of R and W).', 'G is sister of M’s mother'),
    S('Answer', 'G is related to M as:', "Mother's sister"),
  ],
  68: [
    S('Apply the relation-chain rule', 'Decode left to right with the code: + father, − daughter, × mother, # husband.', 'G # A − R + K'),
    S('Substitute the meanings', 'G is A’s husband; A is R’s daughter; R is K’s father. So G is the husband of R’s daughter.', 'G = husband of R’s daughter'),
    S('Answer', 'G is related to R as:', "Daughter's husband"),
  ],
  69: [
    S('Recall the displacement formulas', 'Resolve the walk into north–south and east–west sums: Δnorth = north − south and Δwest = west − east.', 'ΔN = ΣN − ΣS;  ΔW = ΣW − ΣE'),
    S('Substitute the legs', 'North 11 km, west 7 km, south 11 km, west 2 km.', 'ΔN = 11 − 11 = 0;  ΔW = 7 + 2 = 9 km'),
    S('Answer', 'Final position from the start:', '9 km West'),
  ],
  70: [
    S('Recall the substitution and BODMAS rules', 'Interchanging + with − and × with ÷ rewrites every operator; then division/multiplication are evaluated before addition/subtraction.', '+ ↔ −;  × ↔ ÷;  BODMAS order applies'),
    S('Substitute into the expression', 'Apply the swaps to 156 × 12 − 13 ÷ 8 + 71.', '156÷12 + 13×8 − 71'),
    S('Calculate', 'Evaluate division/multiplication first, then subtract.', '13 + 104 − 71 = 46'),
  ],
  71: [
    S('Use the central-idea test', 'The main idea is the claim supported by the whole passage: railways forced standardized time for scheduling and coordination.', 'Main claim must cover the whole passage'),
    S('Eliminate the options', 'Opposition to railways, superiority of local time and municipal invention contradict the passage.', 'Option B remains'),
    S('Answer', 'Main idea:', 'Railway expansion necessitated standardized time for civil and industrial coordination'),
  ],
  72: [
    S('Use the evidence-location rule', 'Find the sentence describing the hazard under local solar time, then match it to an option.', 'Hazard stated for local time'),
    S('Substitute the evidence', 'Dozens of conflicting timetables on one corridor created acute head-on collision risks on single-track lines.', 'Conflicting timetables → collisions'),
    S('Answer', 'Hazard that arose:', 'Conflicting timetables risked head-on collisions'),
  ],
  73: [
    S('Apply the principle-transfer rule', 'The principle is abandoning local standards for a uniform standard; the matching modern case adopts one global standard (UTC).', 'Local → uniform standard'),
    S('Test the options', 'Museum sundials, seasonal farming and clock-tower painting do not involve adopting a uniform standard.', 'Airlines adopting UTC matches'),
    S('Answer', 'Best modern illustration:', 'Airlines adopting UTC globally'),
  ],
  74: [
    S('Use the structure test', 'Track the passage arc: historical problem caused by rail expansion, then institutional adoption of standardized time.', 'Problem → adoption'),
    S('Substitute the passage order', 'Local-time conflicts come first; railway time then becoming civil law closes the passage.', 'Cause-and-effect to adoption'),
    S('Answer', 'Structure:', 'Historical cause-and-effect to institutional adoption'),
  ],
  75: [
    S('Use the tone test', 'Factual, analytical wording without bitterness, humour or speculation marks a matter-of-fact tone.', 'Factual, analytical wording'),
    S('Test the options', 'Bitter, humorous and speculative tones require emotive or conjectural language absent here.', 'Option A remains'),
    S('Answer', 'Author’s attitude:', 'Analytical and matter-of-fact'),
  ],
  76: [
    S('Use the central-idea test', 'The central idea joins the benefit (energy recovery, less wear) to its condition (a receptive grid or storage).', 'Benefit + qualifying condition'),
    S('Substitute the passage claims', 'Regenerative braking feeds power to the catenary and cuts shoe wear, but only when the grid can absorb the power or storage banks exist.', 'Benefits qualified by receptivity'),
    S('Answer', 'Central idea:', 'Regenerative braking saves energy and wear but needs a receptive grid or storage'),
  ],
  77: [
    S('Use the evidence-location rule', 'Find the sentence listing regenerative braking benefits, then match both benefits to one option.', 'Benefits stated together'),
    S('Substitute the evidence', 'Lower net traction energy consumption and reduced mechanical (brake-shoe) maintenance are stated side by side.', 'Energy + maintenance benefits'),
    S('Answer', 'Dual benefit mentioned:', 'Lower traction energy use and lower brake-shoe maintenance'),
  ],
  78: [
    S('Apply the constraint rule', 'Recovery fails when regenerated power cannot be absorbed; on a light branch line no nearby train may be drawing power at braking time.', 'No draw ⇒ no absorption'),
    S('Substitute the scenario', 'Without simultaneous power draw and without storage or reversible substations, regenerated electricity cannot be taken up.', 'Low receptivity limits recovery'),
    S('Answer', 'Why it underperforms there:', 'Low grid receptivity with no nearby trains drawing power'),
  ],
  79: [
    S('Use the sentence-function test', 'A final sentence that adds a condition and required infrastructure functions as a qualifier, not a dismissal or new topic.', 'Qualifying final sentence'),
    S('Substitute the final sentence', 'It states the grid-receptivity constraint and the storage/substation solutions that answer it.', 'Constraint + needed infrastructure'),
    S('Answer', 'Function of the final sentence:', 'Introduces a constraint and needed infrastructure'),
  ],
  80: [
    S('Use the context-clue rule', 'Friction braking ‘dissipates’ kinetic energy as waste heat, so the word means the energy is dispersed and wasted.', 'Dissipate = waste away as heat'),
    S('Test the options', 'Stored, amplified and torque-converted contradict the waste-heat context.', 'Option B remains'),
    S('Answer', '“Dissipates” most nearly means:', 'Disperses or wastes away'),
  ],

  81: [
    S('Recall the shift rule', 'Verify both given pairs with the same letter shifts before applying the rule to the target.', 'EGC +3 → HJF;  QSO −3 → NPL'),
    S('Substitute the pair pattern', 'The first pair shifts forward by 3 and the analogous pair shifts back by 3.', '# = HJF;  % = NPL'),
    S('Answer', 'The correct pair is:', '# = HJF;  % = NPL'),
  ],
  82: [
    S('Recall the positional-shift rule', 'Each letter position has its own fixed shift; read the shifts from the first pair and verify them on the second.', 'Shifts by position: +4, +5, −4, −5'),
    S('Substitute TCWK', 'Apply the four positional shifts to T, C, W and K.', 'T→X, C→H, W→S, K→F'),
    S('Answer', 'TCWK is coded as:', 'XHSF'),
  ],
  83: [
    S('Recall the set-rule form', 'Express the third number through the first two and verify the same formula on both given sets.', 'Third = 4 × First − Second'),
    S('Substitute the given sets', 'Verify: 4×19 − 21 = 55 and 4×8 − 9 = 23.', 'Rule verified'),
    S('Test the options', 'Only (22, 21, 67) satisfies 4×22 − 21 = 67.', 'Answer: 22, 21, 67'),
  ],
  84: [
    S('Recall the set-rule form', 'Express the middle number through the outer two and verify the same formula on both given sets.', 'Middle = First × Third'),
    S('Substitute the given sets', 'Verify: 44 × 22 = 968 and 26 × 25 = 650.', 'Rule verified'),
    S('Test the options', 'Only (18, 108, 6) satisfies 18 × 6 = 108.', 'Answer: 18, 108, 6'),
  ],
  85: [
    S('Recall the difference rule', 'List successive differences and recognise the sequence before extrapolating.', 'Differences: 2, 3, 5, 7, … (primes)'),
    S('Substitute the next difference', 'The next prime after 7 is 11.', 'Next difference = 11'),
    S('Calculate the next term', 'Add the next prime difference to 37.', '37 + 11 = 48'),
  ],
  86: [
    S('Recall the cluster rule', 'Letters advance by a fixed step (mod 26) and the number by a fixed step; read both steps from the series.', 'Letters +4;  number +4'),
    S('Substitute and continue', 'Advance each letter of CUX by +4 with wrap-around and add 4 to 26.', 'C→G, U→Y, X→B;  26+4 = 30'),
    S('Answer', 'Next cluster:', 'GYB 30'),
  ],
  87: [
    S('Recall the cluster rule', 'Letters advance by a fixed step and the number by a fixed step; read both steps from the series.', 'Letters +3;  number +11'),
    S('Substitute and continue', 'Advance each letter of SVX by +3 and add 11 to 83.', 'S→V, V→Y, X→A;  83+11 = 94'),
    S('Answer', 'Next cluster:', 'VYA 94'),
  ],
  88: [
    S('Recall the difference rule', 'List successive differences; here they increase by a constant amount each time.', 'Differences: 7, 14, 21, 28, … (+7 each)'),
    S('Substitute the next difference', 'The next difference is 28 + 7 = 35.', 'Next difference = 35'),
    S('Calculate the next term', 'Add the next difference to 73.', '73 + 35 = 108'),
  ],
  89: [
    S('Recall the set-intersection rule', 'Common letters take the common digits; a letter unique to one word takes that word’s unique digit.', 'Unique letter ↔ unique digit'),
    S('Substitute ALIT and HILT', 'Common letters I, L, T share digits 9, 1, 2; H is unique to HILT.', 'H = 6 (digit unique to HILT = 6912)'),
    S('Answer', 'Code for H:', '6'),
  ],
  90: [
    S('Recall the set-intersection rule', 'Common letters take the common digits; a letter unique to one word takes that word’s unique digit.', 'Unique letter ↔ unique digit'),
    S('Substitute APES and PEAT', 'Common letters A, P, E share digits 4, 3, 8; S is unique to APES.', 'S = 5 (digit unique to APES = 4583)'),
    S('Answer', 'Code for S:', '5'),
  ],
  91: [
    S('Recall the set-intersection rule', 'Common letters take the common digits; a letter unique to one word takes that word’s unique digit.', 'Unique letter ↔ unique digit'),
    S('Substitute TIER and TIME', 'Common letters T, I, E share digits 3, 7, 5; M is unique to TIME.', 'M = 4 (digit unique to TIME = 3475)'),
    S('Answer', 'Code for M:', '4'),
  ],
  92: [
    S('Recall the Caesar-shift rule', 'Each letter advances by one place in the alphabet to give the coded word.', 'Code letter = next letter (+1)'),
    S('Substitute PLATFORM', 'Advance P, L, A, T, F, O, R, M each by one place.', 'P→Q, L→M, A→B, T→U, F→G, O→P, R→S, M→N'),
    S('Answer', 'PLATFORM is written as:', 'QMBUGPSN'),
  ],
  93: [
    S('Recall the pattern rule', 'Count a letter only when an immediately neighbouring symbol stands on both sides: Symbol–Letter–Symbol.', 'Symbol – Letter – Symbol'),
    S('Scan the series', 'V, G and A each have a symbol immediately before and after them; no other letter does.', 'Qualifying letters: V, G, A'),
    S('Answer', 'How many such letters:', '3'),
  ],
  94: [
    S('Recall the digit-extraction rule', 'Find the highest and lowest numbers, read the specified digit positions, then add.', 'Sum = (2nd digit of highest) + (2nd digit of lowest)'),
    S('Substitute the numbers', 'Highest is 652 (second digit 5) and lowest is 547 (second digit 4).', 'Digits: 5 and 4'),
    S('Calculate', 'Add the two second digits.', '5 + 4 = 9'),
  ],
  95: [
    S('Apply the day-position rule', 'Days run Monday (1) to Sunday (7); ‘k between’ means a position difference of k+1 and ‘immediately after’ means +1.', 'k between ⇒ Δposition = k+1'),
    S('Substitute the positions', 'V is Wednesday (3); one person after Y puts Y on Saturday; three between V and X puts X on Sunday; one between W and Z with T immediately after Z completes the week.', 'Order: U, W, V, Z, T, Y, X'),
    S('Count between U and T', 'Positions strictly between U (Monday) and T (Friday) are Tuesday, Wednesday and Thursday.', 'Answer: Three people between'),
  ],
  96: [
    S('Apply the line-position rule', 'Stations run West (1) to East (7); the middle station is position 4, ‘k between’ means a position difference of k+1, and ‘immediately west’ means one position less.', 'Middle of 7 = position 4'),
    S('Substitute the positions', 'M is the middle station; two stations between M and J, K immediately west of J, three between K and N, and L east of P but not at the extreme east complete the line consistently.', 'Positions applied consistently'),
    S('Read the extreme east', 'The easternmost station in the completed line is:', 'O'),
  ],
  97: [
    S('Recall the ordering rule', 'Chain the heavier/lighter statements into one descending order, then count parcels below the asked parcel.', 'Build one chain, then count below'),
    S('Substitute the statements', 'B is heavier than only two parcels; E is below D but above B; A is above D; C is not the lightest.', 'Order: A > D > E > B > (two lighter parcels)'),
    S('Count lighter than E', 'Below E sit B and the two parcels lighter than B.', 'Answer: Three parcels are lighter'),
  ],
  98: [
    S('Apply the day-position rule', 'Days run Monday (1) to Sunday (7); ‘k between’ means a position difference of k+1, ‘immediately before/after’ means ±1, and ‘after’ means a later position.', 'k between ⇒ Δposition = k+1'),
    S('Substitute the positions', 'D is Thursday; two between D and G; A immediately before G; B after D with E immediately after B; C not on Monday. Applying these in the completed week order fixes every day.', 'Completed week order applied'),
    S('Read F’s day', 'The remaining weekday for F is:', 'Wednesday'),
  ],
  99: [
    S('Apply the coach-position rule', 'Coaches run 1 (front) to 6; ‘behind’ means a higher coach number, ‘ahead’ a lower one, and ‘k between’ means a number difference of k+1.', 'Front = 1;  behind = larger number'),
    S('Substitute the positions', 'C4 immediately behind C1; two coaches between C4 and C6; C2 ahead of C3; C5 is sixth.', 'Order front→back: C1, C4, C2, C3, C6, C5'),
    S('Read second from the front', 'Coach number 2 is:', 'C4'),
  ],
  100: [
    S('Recall the rank rule', 'Chain the scored-more/less statements into one descending order, then count how many stand above the asked trainee.', 'Build one chain, then count above'),
    S('Substitute the statements', 'R scored more than only two; U is below V but above P; T is above V; S is below R but above Q.', 'Order: T > V > U > P > R > S > Q'),
    S('Count above U', 'Only T and V stand above U in the chain.', 'Answer: Two'),
  ],
}
