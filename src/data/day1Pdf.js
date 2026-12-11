import { DAY1_SOLUTIONS } from './day1Solutions.js'

// RRB Station Master — Day 1 Practice Paper (SM-CBT-DAY-01).
// 100 questions, 30/30/20/20 internal split. Answers derived from the paper (no key supplied).

export const PASSAGES = {
  signalling: {
    title: 'Reading Comprehension — Modern Railway Signalling',
    text: `Modern railway signalling has transitioned from mechanical semaphore arms and manual block instruments to Centralized Traffic Control (CTC) and Automatic Train Protection (ATP) systems. In conventional absolute block signalling, a section of track between two stations can be occupied by only one train at a time, ensuring safety through spatial separation but limiting line capacity. By contrast, moving-block technology continuously computes each train's exact position, speed, and braking curve via real-time wireless communication, allowing safe headway distances to shrink dynamically. However, higher automation introduces new vulnerabilities: sensor calibration drift, electromagnetic interference, and software latency require rigorous fail-safe redundancy so that any component fault immediately defaults the signal aspect to danger.`,
  },
  freightRail: {
    title: 'Reading Comprehension — Urban Freight and Rail',
    text: `As urban agglomerations expand, freight logistics increasingly determine a city's carbon footprint and air quality. Heavy-duty diesel trucks account for a disproportionate share of particulate emissions and highway congestion per tonne-kilometre moved. Shifting long-haul bulk and containerized cargo onto electrified rail corridors substantially lowers energy intensity, because steel wheels on steel rails encounter far less rolling resistance than rubber tyres on asphalt. Nevertheless, rail freight rarely reaches the final retail doorstep; its environmental advantage is realized only when multimodal logistics parks seamlessly integrate electrified rail trunks with clean-fuel last-mile delivery fleets.`,
  },
}

const Q = (id, section, text, options, answer, explanation, extra = {}) => ({ id, section, text, options, answer, explanation, ...extra })
const SM = 'scienceMath'
const DA = 'dataAnalysis'

export const QUESTIONS = [
  Q(1, SM, 'What is the pressure of water at the base of a lake 20 m deep? (g = 9.8 m/s², density = 1 kg/litre)', ['19,600 Pa', '196 Pa', '1,96,000 Pa', '1,960 Pa'], 2, 'P = ρgh = 1000 × 9.8 × 20 = 1,96,000 Pa.'),
  Q(2, SM, 'An 8.1 kg alloy block measures 30 cm × 20 cm × 5 cm. What is its relative density? (ρ water = 1000 kg/m³)', ['1.8', '2.7', '3.6', '5.4'], 1, 'Volume = 0.003 m³, density = 8.1/0.003 = 2,700 kg/m³, so relative density = 2.7.'),
  Q(3, SM, 'A 500 kg trolley speeds up from 36 km/h to 72 km/h. By how much does its kinetic energy increase?', ['25 kJ', '50 kJ', '75 kJ', '100 kJ'], 2, '10 m/s to 20 m/s: ΔKE = ½ × 500 × (400 − 100) = 75,000 J = 75 kJ.'),
  Q(4, SM, 'A 25 kg crate has μ = 0.40 and g = 9.8 m/s². What is the maximum static friction?', ['49 N', '98 N', '100 N', '245 N'], 1, 'f = μmg = 0.40 × 25 × 9.8 = 98 N.'),
  Q(5, SM, 'Locomotives at 72 km/h and 54 km/h move toward each other. What is their relative velocity in m/s?', ['5 m/s', '15 m/s', '35 m/s', '45 m/s'], 2, 'Relative speed = 126 km/h = 35 m/s.'),
  Q(6, SM, 'At what temperature do Celsius and Fahrenheit readings coincide?', ['−32°', '40°', '−40°', '−273°'], 2, 'C = F at −40°.'),
  Q(7, SM, 'A 10 Ω wire is cut into two equal halves connected in parallel. What is the equivalent resistance?', ['10 ohms', '20 ohms', '2.5 ohms', '5 ohms'], 2, 'Each half is 5 Ω; two equal 5 Ω in parallel give 2.5 Ω.'),
  Q(8, SM, 'A 2.4 m crowbar lifts 900 N placed 0.4 m from the fulcrum. What effort is needed?', ['150 N', '180 N', '225 N', '450 N'], 1, 'Effort × 2.0 = 900 × 0.4, so effort = 180 N.'),
  Q(9, SM, 'Solve 3x + 2.3666... = 5.4666... as a vulgar fraction.', ['31/20', '29/31', '31/26', '31/30'], 3, '3x = 3.1, so x = 31/30.'),
  Q(10, SM, 'Largest four-digit number leaving remainder 4 when divided by 8, 7 and 11 is:', ['9956', '9811', '9860', '9624'], 2, 'LCM = 616; largest 4-digit multiple = 9,856, so required number = 9,860.'),
  Q(11, SM, 'LCM(A,B)=24, LCM(B,C)=36, LCM(C,A)=72. What is the minimum A+B+C?', ['25', '27', '29', '31'], 2, 'Smallest values are A = 8, B = 12, C = 9, giving 29.'),
  Q(12, SM, '₹3,059 is split so that half the first, a quarter of the second and an eighth of the third are equal. Find the third part.', ['₹1,848', '₹1,748', '₹1,548', '₹1,948'], 1, 'Parts 2k, 4k, 8k total 14k = 3,059, so third = 8k = ₹1,748.'),
  Q(13, SM, 'Groups of 53, 86 and 57 with average spends ₹424, ₹337 and ₹122. What is the overall average?', ['297', '298', '303', '302'], 1, 'Total = ₹58,408 for 196 members, so average = ₹298.'),
  Q(14, SM, '80% voted, 10% invalid, winner got 89% of valid votes and won by 351. How many voters were registered?', ['625', '650', '600', '675'], 0, 'Valid = 0.72V; margin = 16% of valid = 0.1152V = 351 → V = 625.'),
  Q(15, SM, 'An article is 15% cheaper at Q than P. Travel costs ₹150 yet the buyer saves ₹150. What is the saving percent on P’s price?', ['7.5%', '3.5%', '9%', '4.5%'], 0, '0.15P − 150 = 150, so P = ₹2,000 and saving = 150/2000 = 7.5%.'),
  Q(16, SM, 'A shopkeeper claims 60% loss but gains 70% with a false balance. What weight is used for 1 kg?', ['210.5 gm', '214.1 gm', '209.5 gm', '213.6 gm'], 0, '0.40/w = 1.70, so w = 0.2105 kg = 210.5 gm.'),
  Q(17, SM, 'Articles X and Y cost ₹500 each. X gets 50% and 28% successive discounts with profit ₹958; Y gets 77% off. What is profit on Y?', ['86.3%', '86%', '85%', '85.3%'], 0, 'X sells at 0.36 MP, so MP ≈ ₹4,050; Y sells at 0.23 MP ≈ ₹931.50, profit ≈ 86.3%.'),
  Q(18, SM, '₹1,407 split at 10% compound interest; Anil after 15 years equals Ashok after 16. How much did Ashok get?', ['737', '837', '520', '670'], 3, 'Anil = 1.1 × Ashok, so 2.1 × Ashok = 1,407 and Ashok = ₹670.'),
  Q(19, SM, 'Two runners on a 400 m track take 100 s and 80 s per lap in opposite directions. How many times do they meet before returning together?', ['9', '8', '12', '10'], 0, 'They meet 4 + 5 = 9 times in the 400 s common-return interval.'),
  Q(20, SM, 'X beats Y by 10 m in 750 m; Y beats Z by 6 m in 444 m. By how much does X beat Z in 150 m?', ['3', '4', '2', '6'], 1, 'Speed ratio X/Z ≈ (750/740)×(444/438) ≈ 1.0274, giving about 4 m in a 150 m race.'),
  Q(21, SM, 'Three printers P, Q, R take 8, 16 and 24 h alone; they work in turn P, Q, R. After 9 h P stops and Q, R alternate. How long do Q and R take for the rest?', ['9', '6', '12', '15'], 1, 'First 9 h complete 11/16 of the work; the remaining 5/16 takes three Q-R pairs = 6 hours.'),
  Q(22, SM, 'Which is equivalent to 27x³ + 343y³ + 189x²y + 441xy²?', ['(3x+10y)³', '(5x+7y)³', '(7x+3y)³', '(3x+7y)³'], 3, 'This matches (3x + 7y)³.'),
  Q(23, SM, 'For infinitely many solutions of 3x + 7y = 15 and ax + by = 30, what are a and b?', ['a=7, b=3', 'a=14, b=6', 'a=3, b=7', 'a=6, b=14'], 3, 'The second equation must be twice the first, so a = 6 and b = 14.'),
  Q(24, SM, 'The 6th term of an AP is 29 and the 13th is 64. Find the sum of the first 20 terms.', ['1,010', '1,030', '1,050', '1,070'], 1, '7d = 35 → d = 5 and a = 4; S₂₀ = 10(8 + 95) = 1,030.'),
  Q(25, SM, 'Two tangents from Q touch a circle (OQ = 41 cm, r = 9 cm, ∠PQR = 60°). Find the perimeter of ΔPRQ.', ['80 cm', '135 cm', '120 cm', '95 cm'], 2, 'Tangent length = √(41²−9²) = 40 cm; with vertex angle 60° the triangle is equilateral, so perimeter = 120 cm.'),
  Q(26, SM, 'Amit’s 100 m kite string makes 30° with the ground; Nitin stands on a 10 m roof and his kite meets at 45°. Find Nitin’s string length.', ['50√2', '40√2', '40√3', '50√3'], 1, 'Kite height = 50 m, so above the roof = 40 m. String = 40/sin45° = 40√2 m.'),
  Q(27, SM, 'An 8 m cube is cut into the maximum number of 1 m diameter, 4 m high cylinders. Paint total surface at ₹14/m². Find cost. (π=22/7)', ['24,527', '23,455', '25,344', '24,325'], 2, '128 cylinders; total surface each = 2πr(r+h) = 99/7 m²; total cost ≈ ₹25,344.'),
  Q(28, SM, 'A box has 5 red, 4 blue and 6 green flags. Two are drawn without replacement. What is the probability both are the same colour?', ['31/105', '34/105', '29/105', '1/3'], 0, 'Favourable = C(5,2)+C(4,2)+C(6,2) = 31; total = 105.'),
  Q(29, SM, 'Find the mean deviation about the mean for 5, 10, 15, 20, 25.', ['7', '6', '5', '8'], 1, 'Mean = 15; deviations sum to 30, so mean deviation = 6.'),
  Q(30, SM, 'If median is 61.54 less than mode, by how much does median exceed mean? (empirical formula)', ['32.03', '36.77', '30.77', '28.47'], 2, 'Mode − Median = 2(Median − Mean), so the difference is 30.77.'),

  Q(31, DA, 'Directions: Quarterly revenue table. Ratio of total annual revenue of WR to SR is:', ['50 : 41', '25 : 21', '40 : 33', '100 : 81'], 0, 'WR = 2,000 and SR = 1,640, ratio = 50 : 41.'),
  Q(32, DA, 'Directions: Quarterly revenue table. What is the percentage increase in total revenue from Q1 to Q3?', ['18%', '20%', '22%', '24%'], 1, 'Q1 = 2,000, Q3 = 2,400, increase = 20%.'),
  Q(33, DA, 'Directions: Revenue and punctuality. Which zones get a bonus for revenue above ₹1,850 Cr and punctuality ≥88%?', ['Northern and Western only', 'Western and Central only', 'Northern, Southern and Western', 'Western only'], 0, 'Northern (1,860, 88%) and Western (2,000, 90%) qualify.'),
  Q(34, DA, 'Directions: Revenue table. Difference between average quarterly revenue of CR and ER is:', ['₹112.5 Cr', '₹115.0 Cr', '₹120.5 Cr', '₹108.0 Cr'], 0, 'CR average = 462.5, ER = 350; difference = ₹112.5 crore.'),
  Q(35, DA, 'Directions: Revenue table. If 15% of Q4 revenue goes to modernization, what is the total fund?', ['₹330.0 Cr', '₹337.5 Cr', '₹345.0 Cr', '₹352.5 Cr'], 1, 'Q4 total = ₹2,250 Cr; 15% = ₹337.5 Cr.'),
  Q(36, DA, 'Directions: Pie chart of 2,400 wagons. How many more Coal wagons than Cement wagons?', ['320', '360', '400', '420'], 1, 'Coal 30% − Cement 15% = 15% of 2,400 = 360.'),
  Q(37, DA, 'Directions: Pie chart. What percentage is Food Grains + Fertilizers?', ['30%', '32.5%', '35%', '37.5%'], 2, '63° + 63° = 126°, i.e. 35%.'),
  Q(38, DA, 'Directions: Pie chart. Ratio of Coal tonnage to Iron Ore tonnage?', ['18 : 13', '9 : 7', '15 : 11', '27 : 20'], 0, 'Coal = 720×60 = 43,200 t; Iron Ore = 480×65 = 31,200 t; ratio = 18 : 13.'),
  Q(39, DA, 'Transit times are normal with mean 14.5 h and SD 1.2 h. What percentage lie between 13.3 and 15.7 h?', ['50%', '68%', '95%', '99.7%'], 1, 'The range is mean ± 1 SD, about 68%.'),
  Q(40, DA, 'Of 250 commuters, 140 use suburban, 110 metro, 80 bus; pairwise overlaps 45, 35, 30 and all three 15. How many use none?', ['15', '20', '25', '30'], 0, 'Union = 140+110+80−45−35−30+15 = 235; none = 15.'),
  Q(41, DA, 'Directions: Caselet — 600 candidates; Electrical 45%, rest Mechanical : Civil = 6 : 5. How many Civil candidates?', ['120', '150', '180', '210'], 1, 'Remaining 330 split 6 : 5, so Civil = 150.'),
  Q(42, DA, 'Directions: Caselet — 40% Electrical, 50% Mechanical and 20% Civil score above 75. How many score above 75?', ['216', '228', '234', '240'], 1, '108 + 90 + 30 = 228.'),
  Q(43, DA, 'Directions: Caselet. Ratio of Electrical above 75 to Civil at or below 75?', ['3 : 4', '4 : 5', '9 : 10', '5 : 6'], 2, 'Electrical above = 108; Civil ≤75 = 120; ratio = 9 : 10.'),
  Q(44, DA, 'Data Sufficiency: Five girls around a circle. Who is immediately left of Lovely?\n(I) Gauri right of Lovely; Ragini left of Kajal.\n(II) Navya second left of Kajal; Gauri neighbours Navya and Lovely.', ['Both together are NOT sufficient', 'Statement I alone is sufficient', 'Statement II alone is sufficient', 'Both together are sufficient'], 3, 'Together they fix the circular order and Kajal as Lovely’s left neighbour.'),
  Q(45, DA, 'Data Sufficiency: Who is tallest among H, I, J, K, L?\n(I) J > H, I but J < K.\n(II) L < K but L > J.', ['Both together are not sufficient', 'Statement I alone is sufficient', 'Both together are sufficient', 'Statement II alone is sufficient'], 2, 'Together, K is taller than J, L, H and I, so K is tallest.'),
  Q(46, DA, 'Data Sufficiency: Who scored second highest?\n(I) Meenal > Isha but < Nisha.\n(II) Priti > Meenal but < Nisha.', ['Both together are NOT sufficient', 'Statement II alone is sufficient', 'Statement I alone is sufficient', 'Both together are sufficient'], 0, 'Kavita’s score is unknown, so the second-highest scorer cannot be fixed.'),
  Q(47, DA, 'Data Sufficiency: Who is immediately right of C?\n(I) D left of F; C neighbours A and E.\n(II) B second left of F; C second right of F.', ['Both together are not sufficient', 'Statement II alone is sufficient', 'Statement I alone is sufficient', 'Both together are sufficient'], 0, 'Even together, the immediate right of C is either A or E.'),
  Q(48, DA, 'Data Sufficiency: Which parcel is lightest?\n(I) Bravo > Alpha but < Cargo.\n(II) Delta > Bravo but < Echo.', ['Statement II alone is sufficient', 'Both together are sufficient', 'Statement I alone is sufficient', 'Both together are NOT sufficient'], 3, 'Alpha or Cargo could be lightest even after combining.'),
  Q(49, DA, 'Data Arrangement: Square table with eight people. B is second right of H and at a corner; F neighbours E and B; D is third left of H; G at a corner; C second right of A. How many between D and A from the left of D?', ['Five', 'Four', 'One', 'Three'], 0, 'A consistent arrangement leaves five people between D and A.'),
  Q(50, DA, 'Data Arrangement: Square table with eight people. Only three between J and W; I third left of W; H second left of J; V neighbours W and H; U neighbour of J; X second left of W. How many between K and H from the left of K?', ['One', 'Three', 'Four', 'Two'], 2, 'A consistent arrangement leaves four people between K and H.'),
  Q(51, DA, 'Data Arrangement: Seven around a circle. One between U and P from the right of U; one between P and R; one between U and Q; two between V and R; one between T and Q. How many between T and V from the left of T?', ['3', '2', '4', '1'], 1, 'A consistent arrangement gives two people between T and V.'),
  Q(52, DA, 'Data Arrangement: Seven around a circle. I second right of W and third left of F; V third left of X; G neighbours W and F. How many between H and G from the left of H?', ['One', 'Zero', 'Three', 'Two'], 2, 'A consistent arrangement gives three people between H and G.'),
  Q(53, DA, 'Data Arrangement: Seven around a circle. Two between N and Q from the right of N; two between Q and M; three between N and P; L immediately left of R. Who is third left of K?', ['N', 'P', 'L', 'R'], 3, 'A consistent arrangement puts R third to the left of K.'),
  Q(54, DA, 'Data Arrangement: Six floors. Five above D; two above A; C below F but above A; B not on an even floor. How many live below C?', ['Four', 'One', 'Three', 'Two'], 0, 'Four people live below C.'),
  Q(55, DA, 'Data Arrangement: Six floors. Two below C; two between B and C; A above E but below C; F not above D. Who lives immediately below B?', ['C', 'D', 'F', 'A'], 1, 'D lives immediately below B.'),
  Q(56, DA, 'Data Arrangement: Six floors. Only Z above U; T immediately below U; only Y below S. Who lives on floor 4?', ['Z', 'T', 'S', 'U'], 1, 'T is on floor 4.'),
  Q(57, DA, 'Data Arrangement: Six floors. Two between J and T; two between S and K; one between L and K; L on floor 1; J above K. How many between R and S?', ['Three', 'Four', 'Two', 'One'], 3, 'One person lives between R and S.'),
  Q(58, DA, 'Data Arrangement: Seven boxes. Two below A; two between E and A; F immediately above B; D above G but below A. How many boxes below C but above B?', ['Five', 'Three', 'Two', 'Four'], 3, 'Four boxes lie below C and above B.'),
  Q(59, DA, 'Data Arrangement: Seven boxes. Two between D and B; only E above G; nothing below B; A below C but above F. How many between B and G?', ['2', '1', '3', '4'], 2, 'Three boxes lie between B and G.'),
  Q(60, DA, 'Data Arrangement: Seven boxes. D fifth from bottom; two between D and H; I above D but below E; two between G and F; F not at bottom. Which box is third from bottom?', ['J', 'H', 'I', 'G'], 0, 'J is third from the bottom.'),

  Q(61, 'logical', 'Arjun: "Bhavna is an Alternator; the main line is clear." Bhavna: "Chirag is a Truth-teller; Arjun’s second statement is false." Chirag: "Arjun is a Truth-teller; Bhavna’s first statement is true." Which is definitely true?', ['Arjun is a Truth-teller and the main line is clear', 'Bhavna is a Truth-teller and the line is not clear', 'Chirag is an Alternator and the line is clear', 'All three are Alternators'], 0, 'Arjun as a Truth-teller with Bhavna an Alternator and Chirag a Truth-teller is fully consistent.'),
  Q(62, 'logical', 'Statements: Some canals are rivers; some rivers are oceans; some oceans are ponds. Conclusions: (I) All ponds are rivers. (II) All oceans are canals.', ['Neither follows', 'Both follow', 'Only I follows', 'Only II follows'], 0, 'No definite universal conclusion follows from "some" statements.'),
  Q(63, 'logical', 'Statements: All oranges are apples; no apple is a banana; no banana is a kiwi. Conclusions: (I) No orange is a banana. (II) No apple is a kiwi.', ['Both follow', 'Neither follows', 'Only I follows', 'Only II follows'], 2, 'No orange is a banana follows; apples could still be kiwis.'),
  Q(64, 'logical', 'At what time between 4 and 5 are the hands at right angles for the second time?', ['4 : 38 2/11', '4 : 32 8/11', '4 : 43 7/11', '4 : 05 5/11'], 0, 'The two right-angle times are 4:05 5/11 and 4:38 2/11; the second is 4:38 2/11.'),
  Q(65, 'logical', 'If 15 August 2026 is a Saturday, what day was 15 August 2030?', ['Wednesday', 'Thursday', 'Friday', 'Sunday'], 1, 'Four years with one leap day add five odd days, Saturday + 5 = Thursday.'),
  Q(66, 'logical', 'Notice advising smart-card gates to reduce queues. Assumptions: (I) gates are faster. (II) commuters read and follow notices.', ['Only I is implicit', 'Only II is implicit', 'Both are implicit', 'Neither is implicit'], 2, 'Both assumptions are needed for the advice to make sense.'),
  Q(67, 'logical', 'L is mother of M; M mother of O; O sister of H; H wife of P; P father of F; F mother of G. How is M related to F?', ["Mother's sister", "Father's sister", "Mother's mother", "Sister's daughter"], 2, 'M is H’s mother and H is F’s mother, so M is F’s maternal grandmother.'),
  Q(68, 'logical', "Code: + mother, − wife, × sister, ÷ father. How is S related to P in 'S − K ÷ T × V + P'?", ["Mother's sister", "Father's mother", "Father's sister", "Mother's mother"], 3, 'S is K’s wife, K father of V, V mother of P, making S P’s mother’s mother.'),
  Q(69, 'logical', 'Omaira walks 45 m south, 30 m west and 20 m south; Anjan starts 15 m north of her endpoint, walks 30 m east and 10 m north. Find the distance between their start F and end U.', ['35 m', '25 m', '75 m', '60 m'], 3, 'Coordinates give U 60 m east of F with no north-south offset.'),
  Q(70, 'logical', "With + and − and × and ÷ interchanged, evaluate 11 × 9 − 14 ÷ 2 + (60 × 6) ÷ 3 − 49 + 15.", ['56', '41', '64', '32'], 3, 'Using the stated interchanges with integer division gives 32.'),
  Q(71, 'logical', 'What is the primary purpose of Passage 1?', ['Abolish mechanical equipment', 'Explain how modern signalling increases capacity while requiring fail-safe safeguards', 'Compare costs', 'Criticise operators'], 1, 'The passage explains capacity gains and the need for fail-safe redundancy.', { passageId: 'signalling' }),
  Q(72, 'logical', 'According to Passage 1, what limits conventional absolute block signalling?', ['Electromagnetic interference', 'Cannot detect station entry', 'Only one train per block section', 'Needs wireless communication'], 2, 'Only one train may occupy a block section, limiting capacity.', { passageId: 'signalling' }),
  Q(73, 'logical', 'For wireless latency in moving-block ATP, which principle governs the response?', ['Increase speed', 'Default signal aspect to danger through fail-safe redundancy', 'Disable braking curves', 'Switch off sensors'], 1, 'Any fault defaults the signal aspect to danger.', { passageId: 'signalling' }),
  Q(74, 'logical', 'How is Passage 1 organised?', ['Biography and table', 'Problem and anecdote', 'Contrast of methods, then risks and safeguards', 'Hypothesis testing'], 2, 'Old and new methods are contrasted, followed by risks and safeguards.', { passageId: 'signalling' }),
  Q(75, 'logical', 'Which phrase describes the tone and style?', ['Objective, analytical, technical', 'Satirical', 'Polemical', 'Nostalgic'], 0, 'The passage is factual and technical.', { passageId: 'signalling' }),
  Q(76, 'logical', 'What is the central thesis of Passage 2?', ['Ban diesel trucks', 'Electrified rail cuts emissions if linked to efficient last-mile distribution', 'Rubber tyres are better', 'No need for logistics parks'], 1, 'The passage qualifies rail’s benefit with the last-mile condition.', { passageId: 'freightRail' }),
  Q(77, 'logical', 'Why does rail exhibit lower energy intensity?', ['Shorter distances', 'Steel wheels on steel rails have lower rolling resistance', 'Bypasses cities', 'Lighter cargo'], 1, 'Steel-on-steel rolling resistance is much lower.', { passageId: 'freightRail' }),
  Q(78, 'logical', 'A dedicated freight corridor exists but city pollution stays high. What is missing?', ['More asphalt highways', 'Multimodal logistics parks with low-emission last-mile vehicles', 'Higher rolling resistance', 'More ticket counters'], 1, 'Last-mile integration is the missing link.', { passageId: 'freightRail' }),
  Q(79, 'logical', 'What role does the final sentence of Passage 2 play?', ['Contradicts earlier claim', 'Introduces passenger fares', 'Qualifies the claim by stating the condition for full benefit', 'Summarises diesel history'], 2, 'It identifies the condition for full environmental benefit.', { passageId: 'freightRail' }),
  Q(80, 'logical', 'In the passage, "agglomerations" most nearly means:', ['Isolated villages', 'Extended, densely populated urban clusters', 'Mineral deposits', 'Maritime ports'], 1, 'Urban agglomerations are large city clusters.', { passageId: 'freightRail' }),

  Q(81, 'mental', 'CM24 → HR26 and AT15 → FY17. What does CR12 become?', ['HW14', 'IW14', 'IV14', 'HV14'], 0, 'Letters shift +5, +5 and number +2: C→H, R→W, 12→14.'),
  Q(82, 'mental', 'Which triad follows CF–GI–KL and MP–QS–UV?', ['RM–QT–PR', 'BF–EI–HL', 'PL–RN–TP', 'OR–SU–WX'], 3, 'Each pair advances +4 then +3: O→S, R→U; S→W, U→X.'),
  Q(83, 'mental', '9 → 117 and 12 → 156. What does 17 become?', ['186', '197', '221', '201'], 2, 'Rule = 13n: 17 × 13 = 221.'),
  Q(84, 'mental', '(20, 46, 2) and (32, 136, 24) share a rule. Which set matches?', ['6, 42, 10', '32, 93, 11', '13, 25, 1', '17, 78, 16'], 0, 'Middle = 2×first + 3×third: 2×6 + 3×10 = 42.'),
  Q(85, 'mental', 'Find the next term: 111, 223, 449, 903, 1813, ?', ['3,635', '3,536', '3,630', '3,036'], 0, 'Differences follow ×2 + 1, 3, 5, 7, so next = 1813×2 + 9 = 3,635.'),
  Q(86, 'mental', 'LTP25, MUQ36, NVR47, OWS58, ?', ['PXU69', 'PXT69', 'PXT68', 'PXU68'], 1, 'Letters shift +1 each and numbers +11, giving PXT69.'),
  Q(87, 'mental', 'KDW25, NGZ35, QJC55, TMF95, WPI175, ?', ['LSL335', 'ZML335', 'ZSL335', 'ZSG335'], 2, 'Letters shift +3 each and number gaps double: +10, +20, +40, +80, +160 → 335, giving ZSL335.'),
  Q(88, 'mental', 'Find the next term: 39, 52, 65, 78, 91, ?', ['117', '104', '110', '99'], 1, 'Each term increases by 13, so next = 104.'),
  Q(89, 'mental', 'wishing everyone well = lh cv vd; wishing happy days = fv fz lh; days everyone enjoy = cv vm fz. What is the code for happy everyone?', ['cv fz', 'fv cv', 'fv lh', 'vd fz'], 1, 'happy = fv and everyone = cv, so the answer is fv cv.'),
  Q(90, 'mental', 'BELI = 6315 and EVIL = 9653. What is the code for V?', ['6', '3', '9', '7'], 0, 'From EVIL, V is coded as 6.'),
  Q(91, 'mental', 'CARD = 4628 and NEAT = 3574. What is the code for A?', ['4', '6', '3', '7'], 1, 'From CARD, A is coded as 6.'),
  Q(92, 'mental', 'VAJR = 102 and DOTG = 92. What is the code for ZELW?', ['121', '132', '124', '138'], 1, 'Code = 2 × sum of letter positions; ZELW sums to 66, so 132.'),
  Q(93, 'mental', 'Series: S R E S 2 U ^ $ + X B 7 N M 7 4 C Z 5 @ U 4 D /. How many numbers have a letter before and a symbol after?', ['One', 'None', 'Two', 'Three'], 0, 'Only the 5 between Z and @ qualifies.'),
  Q(94, 'mental', 'Numbers: 715, 438, 961, 127, 821. Add the third digit of the highest to the second digit of the lowest.', ['10', '9', '6', '3'], 3, 'Highest 961 → 1; lowest 127 → 2; sum = 3.'),
  Q(95, 'mental', 'Birth months Jan, Mar, May, Jun, Jul, Sep, Dec. Two elder than M; two between L and M; only U elder than O; V elder than N but younger than T. How many between T and U?', ['One', 'Three', 'Four', 'Two'], 1, 'A consistent ordering gives three people between T and U.'),
  Q(96, 'mental', 'A row facing north: E at extreme left; seven between E and F; A third right of F; four between C and B; C midway between E and F; four between B and D; D at an extreme end. Total people?', ['8', '12', '15', '10'], 2, 'The arrangement requires 15 people.'),
  Q(97, 'mental', 'Six candidates. Only two scored more than Y; only S scored less than P; T > Q but T < Z. How many scored more than T?', ['Two', 'Three', 'One', 'Four'], 2, 'Only Z scored more than T, so exactly one candidate is above T.'),
  Q(98, 'mental', 'Six candidates. Only two less than B; C immediately more than M; two between M and O; A > N; no one less than O. How many more than N?', ['Three', 'Two', 'One', 'Four'], 3, 'Order A > C > M > B > N > O, so four scored more than N.'),
  Q(99, 'mental', 'Months Jan, Feb, Apr, May, Jun, Sep, Dec. D = June; only S younger than B; C elder than T but younger than A; U = February. How many between B and A?', ['Two', 'One', 'Three', 'Four'], 3, 'A consistent ordering gives four people between B and A.'),
  Q(100, 'mental', 'Seven exams Mon–Sun. Five between V and T; two between R and T; Q immediately after R; S immediately before P but after T. How many between P and U?', ['One', 'Two', 'Three', 'Four'], 1, 'A consistent ordering gives two people between P and U.'),
]

const DAY1_FORMULAS = {
  1: 'Pressure = ρ × g × h',
  2: 'Relative density = density of material ÷ density of water',
  3: 'ΔKE = ½m(v₂² − v₁²)',
  4: 'Limiting static friction = μ × m × g',
  5: 'Relative speed (opposite) = (v₁ + v₂) × 5/18 m/s',
  6: 'Celsius and Fahrenheit coincide at −40°',
  7: 'Two equal halves in parallel: R_eq = R/2',
  8: 'Moments: Effort × effort arm = Load × load arm',
  9: 'Convert recurring decimals, then solve the linear equation',
  10: 'Required number = LCM × largest valid multiplier + remainder',
  11: 'Match prime-power exponents from the given LCMs',
  12: 'Equal fractional parts → ratio 2 : 4 : 8',
  13: 'Weighted average = Σ(amount × members) ÷ total members',
  14: 'Valid votes = polled × (1 − invalid%); majority = (winner% − loser%) × valid votes',
  15: 'Saving % = (travel + price difference) ÷ price at P × 100',
  16: 'False balance: claimed SP = (1 + gain%) × true weight value',
  17: 'Successive discounts: SP = MP × (1−d₁) × (1−d₂)',
  18: 'Equal amounts: earlier years’ principal = 1.1 × later years’ principal',
  19: 'Meetings per common period = sum of laps completed in opposite directions',
  20: 'Speed ratio from lead: faster/slower = race length ÷ (race length − lead)',
  21: 'Work rates: fraction done = hours × (1/time); alternate machines',
  22: 'Binomial expansion: (a + b)³ = a³ + 3a²b + 3ab² + b³',
  23: 'Infinite solutions → coefficients in the same ratio',
  24: 'AP: d = (Tₙ − Tₘ)/(n − m); Sₙ = n/2[2a + (n−1)d]',
  25: 'Tangent length = √(d² − r²); equal tangents with 60° vertex form an equilateral triangle',
  26: 'Height = string × sin(angle); string = height ÷ sin(angle)',
  27: 'Number of cylinders = base grid × layers; total surface = 2πr(r + h)',
  28: 'Probability = favourable combinations ÷ total combinations',
  29: 'Mean deviation = Σ|x − mean| ÷ n',
  30: 'Empirical rule: Mode − Median = 2(Median − Mean)',
}

// Build numbered, titled solution steps with centered working for every Day 1 question.
for (const question of QUESTIONS) {
  if (DAY1_SOLUTIONS[question.id]) { question.steps = DAY1_SOLUTIONS[question.id]; continue }
  const text = question.explanation || ''
  const answer = question.options[question.answer]
  question.steps = [
    {
      title: 'Identify the rule',
      text: 'Write the formula or principle that connects the given quantities.',
      math: `${DAY1_FORMULAS[question.id] || text.split(/,\s+(?=[A-Za-z])/)[0].replace(/\.$/, '')}.`,
    },
    {
      title: 'Substitute the values',
      text: 'Put the given numbers into the rule.',
      math: text.replace(/\.$/, ''),
    },
    {
      title: 'Calculate the result',
      text: 'Simplify the working to obtain the answer.',
      math: `${answer}`,
    },
  ]
}

// Hand-authored solution for the crowbar question to match the reference format.
const day1Q8 = QUESTIONS.find((question) => question.id === 8)
if (day1Q8) {
  day1Q8.steps = [
    {
      title: 'Recall the formula',
      text: 'For a balanced lever, effort multiplied by the effort arm equals load multiplied by the load arm.',
      math: 'Effort × effort arm = Load × load arm',
    },
    {
      title: 'Find the effort arm',
      text: 'Since the load is 0.4 m from the fulcrum, the remaining length of the crowbar acts as the effort arm.',
      math: 'Effort arm = 2.4 m − 0.4 m = 2.0 m',
    },
    {
      title: 'Apply the principle of moments',
      text: 'To balance the lever, the effort multiplied by the effort arm equals the load multiplied by the load arm.',
      math: 'Effort × 2.0 m = 900 N × 0.4 m',
    },
    {
      title: 'Solve for the effort',
      text: 'Divide the turning effect by the effort arm.',
      math: 'Effort = 360 N·m / 2.0 m = 180 N',
    },
  ]
}
