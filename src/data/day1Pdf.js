import { DAY1_SOLUTIONS } from './day1Solutions.js'

// RRB Station Master — Day 1 Mock Test (SM-2026-MOCK-DAY-1).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
// This edition supersedes the previous Day 1 bank in the Day 1 slot (the only
// practice day): Mathematics Q1–20 / Physics Q21–30 in Section 1, Logical
// Reasoning Q61–70 plus two 5-question RC passages (Q71–75, Q76–80) in Section 3.
//
// Source: the attached 17-page Day 1 Mock Test PDF (Easy-to-Moderate Graduate
// Level). Six items needed a minimal correction so that each has a single
// defensible answer:
//  Q12   As printed the AP sum is 405, which is not among the options
//        (420/450/465/480). Option A is corrected 420 → 405 (key A).
//  Q31/Q33  As printed South (184/200) and West (138/150) tie at 92% on-time.
//        South on-time trains are corrected 184 → 185 (92.5%, unique highest,
//        key B), and Q33 option C is corrected 88.6% → 88.7% to match the new
//        overall rate 798/900 (key C).
//  Q44/Q45  As printed the Suburban average is 211.8 (no matching option) and
//        the S–E difference ties at 60 in 2022, 2024 and 2026. Suburban 2022
//        is corrected 180 → 170, giving average 209.8 thousand (Q44 key C)
//        and a unique smallest difference of 50 in 2022 (Q45 key A).
//  Q56–60  As printed, the floor clues admit two arrangements
//        (D–B–A–C–F–E and D–B–A–F–E–C), leaving Q56/Q58 ambiguous and Q60
//        without a valid option in either. The directions gain "E lives on
//        floor 5", fixing D–B–A–F–E–C uniquely, and Q60 option C is corrected
//        "E and A" → "F and E" (adjacent in the fixed arrangement).
//  Q92   As printed RAIL = 54 contradicts the stated rule (sum of alphabet
//        positions = 18+1+9+12 = 40), and GATE = 33 is not among the options
//        (36/38/40/42). The stem value is corrected 54 → 40 and option A
//        36 → 33 (key A).
//  Q97   As printed E and F are interchangeable opposite B, but no
//        "Cannot be determined" option exists. Option C is corrected
//        "F" → "Cannot be determined" (key C).

export const PASSAGES = {
  railwayTime: {
    title: 'Reading Comprehension — Railway Time',
    text: `Nineteenth-century railway expansion transformed not only commerce but also human perception of time. Before locomotives linked distant towns, communities relied on solar noon, producing a patchwork of local times that hindered telegraphy and scheduling. Railway companies introduced standardized "railway time," a pragmatic measure that later matured into national and global time zones. Yet standardization carried subtle cultural costs: regional rhythms faded, and punctuality became a moral metric of industrial citizenship. Historians note that modern infrastructure rarely merely accelerates movement; it restructures social coordination and memory.`,
  },
  wetlands: {
    title: 'Reading Comprehension — Urban Wetlands',
    text: `Urban wetlands act as quiet buffers against both drought and deluge. By absorbing monsoon runoff, spongy soils slow peak discharges and recharge aquifers; during dry months, evaporation and seepage moderate microclimates. Despite these services, municipal planners often treat wetlands as vacant land awaiting real estate or bypass roads. Reversing this trend requires valuing hydrological prevention before disaster strikes, because engineered drainage rarely matches the cost-effectiveness of intact ecosystems.`,
  },
}

const Q = (id, section, text, options, answer, explanation, extra = {}) => ({
  id,
  section,
  text,
  options,
  answer,
  explanation,
  ...extra,
})
const SM = 'scienceMath'
const DA = 'dataAnalysis'
// Data Sufficiency options exactly as printed in this paper: Q51/Q54 offer
// "Either alone" as option D; Q52/Q53/Q55 offer "Data inadequate even together".
const DS_EITHER = [
  'Statement I alone is sufficient',
  'Statement II alone is sufficient',
  'Both Statements I and II together are sufficient, but neither alone',
  'Either Statement I alone or Statement II alone is sufficient',
]
const DS_INADEQUATE = [
  'Statement I alone is sufficient',
  'Statement II alone is sufficient',
  'Both Statements I and II together are sufficient, but neither alone',
  'Data inadequate even together',
]

export const QUESTIONS = [
  Q(1, SM, "What is the remainder when 7^45 is divided by 6?", ["0", "1", "4", "5"], 1, "7 ≡ 1 (mod 6), so 7^45 ≡ 1 (mod 6); remainder is 1."),
  Q(2, SM, "The HCF and LCM of two numbers are 12 and 240 respectively. If one of the numbers is 48, what is the sum of the two numbers?", ["96", "108", "120", "132"], 1, "Other number = 12×240/48 = 60; sum = 48 + 60 = 108."),
  Q(3, SM, "Two numbers are in the ratio 5 : 7. If 9 is subtracted from each, the new ratio becomes 7 : 11. What is the larger original number?", ["28", "35", "42", "49"], 2, "With numbers 5k and 7k: (5k−9)/(7k−9) = 7/11 gives k = 6, so the larger number is 42."),
  Q(4, SM, "The average of 9 observations is 42. If the average of the first 5 observations is 38 and that of the last 5 observations is 47, what is the 5th observation?", ["43", "45", "47", "49"], 2, "5th = first-5 total + last-5 total − grand total = 190 + 235 − 378 = 47."),
  Q(5, SM, "A station's monthly ticket revenue increases by 25% and then decreases by 20%. What is the net percentage change in revenue?", ["5% increase", "2% decrease", "0% (no change)", "5% decrease"], 2, "1.25 × 0.80 = 1.00, so revenue returns exactly to its starting value: no change."),
  Q(6, SM, "A trader marks an article 40% above its cost price of Rs. 500 and allows a discount of 15%. What is the profit percentage?", ["17%", "19%", "21%", "25%"], 1, "Marked price 700, selling price 595; profit = 95/500 × 100 = 19%."),
  Q(7, SM, "A passenger train 180 m long crosses a platform 220 m long in 20 seconds. What is the speed of the train in km/h?", ["54 km/h", "64 km/h", "72 km/h", "80 km/h"], 2, "Speed = (180 + 220)/20 = 20 m/s = 72 km/h."),
  Q(8, SM, "A boat travels 36 km downstream in 3 hours and returns upstream in 6 hours. What is the speed of the boat in still water?", ["7.5 km/h", "9 km/h", "10.5 km/h", "12 km/h"], 1, "Speeds are 12 and 6 km/h; still-water speed = (12 + 6)/2 = 9 km/h."),
  Q(9, SM, "Pipe A can fill an overhead cistern in 12 hours and Pipe B can empty it in 18 hours. If both are opened together, in how many hours will the cistern be completely filled?", ["24 hours", "30 hours", "36 hours", "42 hours"], 2, "Net rate = 1/12 − 1/18 = 1/36 per hour, so the cistern fills in 36 hours."),
  Q(10, SM, "If x + 1/x = 5, what is the value of x³ + 1/x³?", ["105", "110", "115", "125"], 1, "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = 125 − 15 = 110."),
  Q(11, SM, "For what value of k does the system of linear equations 2x + 3y = 7 and (k + 1)x + (2k − 1)y = 4k + 1 have infinitely many solutions?", ["3", "4", "5", "6"], 2, "Proportionality 2/(k+1) = 3/(2k−1) gives k = 5, and 7/(4k+1) = 1/3 also holds."),
  Q(12, SM, "In an Arithmetic Progression, the 4th term is 15 and the 10th term is 33. What is the sum of the first 15 terms?", ["405", "450", "465", "480"], 0, "Common difference = (33−15)/6 = 3 and a₁ = 6; sum = 15/2 × (6 + 48) = 405."),
  Q(13, SM, "In triangle ABC, DE is parallel to BC with D on AB and E on AC. If AD / DB = 3 / 5 and AE = 6 cm, what is the length of EC?", ["8 cm", "9 cm", "10 cm", "12 cm"], 2, "AE/EC = AD/DB = 3/5, so EC = 6 × 5/3 = 10 cm."),
  Q(14, SM, "If sin θ = 3/5 and θ is acute, what is the value of (tan θ + sec θ)?", ["1.5", "1.75", "2.0", "2.25"], 2, "cos θ = 4/5 (3-4-5 triangle), so tan θ = 3/4 and sec θ = 5/4; sum = 2.0."),
  Q(15, SM, "A rectangular yard measures 48 m by 36 m. A uniform gravel path of width 3 m runs along the inside perimeter. What is the area of the gravel path?", ["420 sq m", "450 sq m", "468 sq m", "486 sq m"], 2, "Path area = 48×36 − 42×30 = 1728 − 1260 = 468 sq m."),
  Q(16, SM, "A solid metallic cylinder of radius 6 cm and height 16 cm is melted and recast into identical spheres of radius 3 cm. How many spheres are formed?", ["8", "12", "16", "24"], 2, "Cylinder volume 576π divided by sphere volume 36π gives 16 spheres."),
  Q(17, SM, "Two unbiased dice are rolled simultaneously. What is the probability that the sum of the outcomes is 9?", ["1/12", "1/9", "5/36", "1/6"], 1, "Sum 9 occurs in 4 of 36 outcomes: (3,6), (4,5), (5,4), (6,3); probability = 4/36 = 1/9."),
  Q(18, SM, "Using the empirical relationship Mode = 3(Median) − 2(Mean), if Mode = 18 and Mean = 12, what is the Median?", ["13", "14", "15", "16"], 1, "18 = 3×Median − 24 gives Median = 42/3 = 14."),
  Q(19, SM, "Simplify: (81)^0.25 × (27)^(1/3) ÷ 3^−1", ["9", "18", "27", "36"], 2, "81^0.25 = 3 and 27^(1/3) = 3; dividing by 3^−1 multiplies by 3, giving 27."),
  Q(20, SM, "A sum of Rs. 8,000 earns Rs. 1,680 as compound interest in 2 years at an annual rate of r%, compounded annually. What is r?", ["8%", "10%", "12%", "15%"], 1, "(1 + r)² = 1 + 1680/8000 = 1.21, so r = 10%."),
  Q(21, SM, "Which of the following pairs contains a derived SI unit and its correct expression in base units?", ["Pascal — kg m s⁻²", "Newton — kg m² s⁻²", "Joule — kg m² s⁻²", "Watt — kg m s⁻³"], 2, "Only the Joule equals kg·m²·s⁻²; Pascal needs kg·m⁻¹·s⁻², Newton kg·m·s⁻² and Watt kg·m²·s⁻³."),
  Q(22, SM, "An astronaut has a mass of 72 kg on Earth. If acceleration due to gravity on the Moon is one-sixth of Earth's, what is the astronaut's mass and approximate weight on the Moon (g_Earth = 9.8 m/s²)?", ["12 kg and 117.6 N", "72 kg and 117.6 N", "72 kg and 705.6 N", "12 kg and 705.6 N"], 1, "Mass is unchanged at 72 kg; weight = 72 × 9.8/6 = 117.6 N."),
  Q(23, SM, "An electric motor lifts a 500 kg signal cabin vertically by 12 m in 10 seconds (g = 10 m/s²). What is the useful power output?", ["4.8 kW", "5.0 kW", "6.0 kW", "7.2 kW"], 2, "Power = mgh/t = 500×10×12/10 = 6,000 W = 6.0 kW."),
  Q(24, SM, "If the momentum of a moving body is doubled while its mass remains constant, its kinetic energy becomes:", ["Twice", "Three times", "Four times", "Half"], 2, "KE = p²/2m, so doubling p multiplies KE by 2² = 4."),
  Q(25, SM, "Why does rolling friction generally have a smaller coefficient than sliding friction between comparable surfaces?", ["It eliminates normal reaction", "It avoids micro-weld shearing and surface plowing", "It increases contact area", "It acts opposite to gravity"], 1, "Rolling avoids the micro-weld shearing and surface plowing of sliding, so less energy is lost to friction."),
  Q(26, SM, "A cyclist completes one full lap around a circular track of radius 70 m in 44 seconds. What is the magnitude of average velocity?", ["10 m/s", "5 m/s", "0 m/s", "2.2 m/s"], 2, "After one full lap the displacement is zero, so average velocity = 0 m/s."),
  Q(27, SM, "Train A moves east at 72 km/h and Train B moves west at 54 km/h on parallel tracks. What is the speed of Train A relative to Train B?", ["5 m/s", "18 km/h", "35 m/s", "126 km/h"], 3, "Opposite directions: relative speed = 72 + 54 = 126 km/h."),
  Q(28, SM, "At what numerical reading do the Celsius and Fahrenheit temperature scales coincide?", ["-32", "-40", "0", "-273"], 1, "Setting C = F in F = 9C/5 + 32 gives C = −40."),
  Q(29, SM, "Two resistors of 6 ohms and 12 ohms are connected in parallel across a 12 V supply. What is the total current drawn from the source?", ["2 A", "3 A", "4 A", "6 A"], 1, "Branch currents are 12/6 + 12/12 = 2 + 1 = 3 A."),
  Q(30, SM, "A wheelbarrow with the load between the wheel axle and the handles represents which class of lever?", ["Class I lever", "Class II lever", "Class III lever", "Compound pulley"], 1, "The load sits between the fulcrum (wheel axle) and the effort (handles): a Class II lever."),

  Q(31, DA, "Which division recorded the highest on-time percentage?", ["North", "South", "East", "West"], 1, "On-time percentages are North 88%, South 92.5%, East 85% and West 92% — South is highest."),
  Q(32, DA, "What is the ratio of total freight tonnage in East and West combined to total scheduled trains in North and South combined?", ["37 : 45", "74 : 45", "37 : 50", "19 : 25"], 0, "Freight = 240 + 130 = 370 and scheduled = 250 + 200 = 450; 370 : 450 simplifies to 37 : 45."),
  Q(33, DA, "Across all four divisions, what is the overall on-time percentage (rounded to one decimal place)?", ["86.8%", "87.5%", "88.7%", "89.2%"], 2, "Total on-time = 798 and total scheduled = 900; 798/900 × 100 ≈ 88.7%."),
  Q(34, DA, "If East reduces its delay incidents by 25%, what will be the new ratio of delay incidents in East to South?", ["3 : 2", "27 : 16", "9 : 8", "15 : 8"], 1, "East delays fall from 18 to 13.5; 13.5 : 8 = 27 : 16."),
  Q(35, DA, "What is the central angle corresponding to Track Renewal?", ["90 degrees", "108 degrees", "112 degrees", "120 degrees"], 1, "Track Renewal is 30% of the circle: 0.30 × 360 = 108 degrees."),
  Q(36, DA, "How much more money (in Rs. crore) is allocated to Signaling than to Safety Audits?", ["12", "15", "18", "24"], 2, "Signaling gets 25% of 120 = 30 and Safety Audits 10% = 12; the difference is 18 crore."),
  Q(37, DA, "If Yard Automation is cut by Rs. 6 crore and reallocated to Passenger Amenities (total budget unchanged), what is the new share of Passenger Amenities?", ["22%", "24%", "25%", "26%"], 2, "Amenities rise from 24 to 30 crore out of 120, i.e. 25%."),
  Q(38, DA, "What is the combined allocation for Signaling and Yard Automation as a percentage of Track Renewal?", ["120%", "125%", "133.33%", "140%"], 2, "Signaling + Yard = 30 + 18 = 48 crore against Track Renewal 36 crore: 48/36 × 100 = 133.33%."),
  Q(39, DA, "What is the total digital-kiosk sales across all four terminals?", ["Rs. 642 thousand", "Rs. 662 thousand", "Rs. 680 thousand", "Rs. 712 thousand"], 1, "Kiosk sales = 40% of (480+600) + 25% of (360+560) = 432 + 230 = 662 thousand."),
  Q(40, DA, "Counter sales (non-kiosk) at Terminal B exceed counter sales at Terminal C by what percentage?", ["25%", "33.33%", "40%", "50%"], 1, "B counter = 360 and C counter = 270; excess = 90/270 × 100 = 33.33%."),
  Q(41, DA, "What is the average total daily sale across the four terminals?", ["Rs. 480 thousand", "Rs. 500 thousand", "Rs. 520 thousand", "Rs. 540 thousand"], 1, "Total = 480 + 600 + 360 + 560 = 2,000; average = 2,000/4 = 500 thousand."),
  Q(42, DA, "Terminal D's total sales represent what fraction of the combined sales of Terminals A and C?", ["1/2", "2/3", "3/4", "4/5"], 1, "D = 560 and A + C = 840; 560/840 = 2/3."),
  Q(43, DA, "What was the year-on-year (YoY) percentage growth of Express occupancy in 2024 over 2023?", ["11.11%", "12.50%", "13.64%", "15.00%"], 2, "(150 − 132)/132 × 100 ≈ 13.64%."),
  Q(44, DA, "What is the average Suburban occupancy across the five-year period?", ["201.8 thousand", "207.4 thousand", "209.8 thousand", "212.0 thousand"], 2, "Sum = 170 + 198 + 210 + 231 + 240 = 1,049; average = 1,049/5 = 209.8 thousand."),
  Q(45, DA, "In which year was the absolute difference between Suburban and Express occupancy the smallest?", ["2022", "2024", "2025", "2026"], 0, "Differences are 50, 66, 60, 66 and 60 thousand — smallest in 2022."),
  Q(46, DA, "By what percentage did Express occupancy grow from 2022 to 2026?", ["40%", "45%", "50%", "60%"], 2, "(180 − 120)/120 × 100 = 50%."),
  Q(47, DA, "How many staff members are certified in none of the three modules?", ["20", "25", "30", "35"], 1, "Union = 90 + 80 + 70 − 30 − 25 − 20 + 10 = 175; none = 200 − 175 = 25."),
  Q(48, DA, "How many staff members are certified in only Signals (S)?", ["40", "50", "60", "70"], 1, "Only Signals = 90 − (30−10) − (20−10) − 10 = 50."),
  Q(49, DA, "How many staff members are certified in exactly two modules?", ["35", "40", "45", "55"], 2, "Exactly two = (30−10) + (25−10) + (20−10) = 45."),
  Q(50, DA, "What percentage of the total 200 staff are certified in only one module in total?", ["50%", "52.5%", "55%", "60%"], 3, "Only-one counts are 50 + 35 + 35 = 120; 120/200 × 100 = 60%."),
  Q(51, DA, "Data Sufficiency: Who is the tallest among P, Q, R, S, and T?\n(I) Q is taller than R and S, but shorter than T.\n(II) P is taller than T.", DS_EITHER, 2, "I alone leaves P unranked and II alone leaves Q unranked; together P > T > Q > R, S, so both together are necessary."),
  Q(52, DA, "Data Sufficiency: How many students are in a row facing north?\n(I) Anil is 14th from the left.\n(II) Bina is 19th from the right, and there are 5 students between Anil and Bina.", DS_INADEQUATE, 3, "Together the row could total 38 (Bina right of Anil) or 26 (Bina left of Anil), so the data are inadequate even together."),
  Q(53, DA, "Data Sufficiency: What is X's age?\n(I) X is 4 years older than Y.\n(II) The sum of ages of X, Y, and Z is 66 years.", DS_INADEQUATE, 3, "Neither statement alone nor both together fix X's age, since Z's age remains unknown."),
  Q(54, DA, "Data Sufficiency: Who sits opposite M around a circular table of 6 people facing the center?\n(I) N sits third to the left of M.\n(II) O sits second to the right of N.", DS_EITHER, 0, "In a six-seat circle the third seat to the left is directly opposite, so statement I alone identifies N as opposite M."),
  Q(55, DA, "Data Sufficiency: Which of A, B, C, and D is the lightest?\n(I) C is heavier than A and D.\n(II) B is lighter than C and heavier than A.", DS_INADEQUATE, 3, "Together A < B < C and D < C, but D versus A is still unknown, so the data are inadequate even together."),
  Q(56, DA, "Who lives on the topmost floor (Floor 6)?", ["C", "E", "A", "F"], 0, "Floors are D–B–A–F–E–C bottom-to-top, so C lives on floor 6."),
  Q(57, DA, "On which floor does A live?", ["Floor 3", "Floor 4", "Floor 5", "Floor 6"], 0, "B is on floor 2 with A immediately above, so A lives on floor 3."),
  Q(58, DA, "How many officers live between D and C?", ["One", "Two", "Three", "Four"], 3, "D is on floor 1 and C on floor 6, with floors 2–5 between them: four officers."),
  Q(59, DA, "Who lives immediately below E?", ["A", "B", "C", "F"], 3, "E lives on floor 5 and F on floor 4, immediately below E."),
  Q(60, DA, "Which of the following pairs lives on adjacent floors?", ["D and F", "C and B", "F and E", "F and B"], 2, "F (floor 4) and E (floor 5) live on adjacent floors."),

  Q(61, 'logical', "Statements: All signals are lights. Some lights are bells.\nConclusions: I. Some signals are bells. II. Some bells are lights.", ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"], 1, "II converts \"some lights are bells\"; the signal-bells need not overlap, so I does not follow."),
  Q(62, 'logical', "Statements: No ticket is a pass. All passes are vouchers.\nConclusions: I. No ticket is a voucher. II. Some vouchers are passes.", ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"], 1, "II converts \"all passes are vouchers\"; a ticket could be a non-pass voucher, so I does not follow."),
  Q(63, 'logical', "Pointing to a photograph, Ravi said, \"She is the daughter of the only son of my paternal grandfather.\" How is the girl related to Ravi?", ["Cousin", "Sister", "Niece", "Aunt"], 1, "The only son of Ravi's paternal grandfather is Ravi's father; his daughter is Ravi's sister."),
  Q(64, 'logical', "In a family tree, M is the father of N; O is the mother of P; Q is the brother of M; and N is the sister of P. How is O related to M?", ["Sister", "Wife", "Sister-in-law", "Mother"], 1, "N and P are siblings, so O (P's mother) is the wife of M (N's father)."),
  Q(65, 'logical', "Four trains — Alpha, Beta, Gamma, and Delta — depart from Platforms 1 to 4 (one each). Alpha does not use Platform 1. Beta is on an even platform. Gamma is immediately before Delta in platform number, and Delta is not on Platform 4. Which train is on Platform 1?", ["Alpha", "Beta", "Gamma", "Delta"], 2, "Gamma–Delta must be on platforms 1–2 (the 2–3 pair strands Beta on platform 1), so Gamma is on platform 1."),
  Q(66, 'logical', "Three clerks — X, Y, and Z — handle morning, afternoon, and night shifts. X does not work nights. Y works later than Z. Who handles the afternoon shift?", ["X", "Y", "Z", "Cannot be determined"], 3, "Both X-on-afternoon (Z morning, Y night) and Z-on-afternoon (X morning, Y night) satisfy every clue, so the afternoon clerk cannot be determined."),
  Q(67, 'logical', "Statement: \"Install automated platform-edge barriers at all high-density junctions.\"\nAssumptions: I. Barriers reduce accidental track falls. II. High-density junctions have sufficient funding.", ["Only I is implicit", "Only II is implicit", "Both I and II are implicit", "Neither I nor II is implicit"], 2, "The directive presupposes both that barriers cut falls and that the junctions have sufficient funding to install them."),
  Q(68, 'logical', "Statement: \"Publish live train-delay reasons on mobile apps.\"\nAssumptions: I. Passengers prefer transparency over silence. II. Mobile apps are the only way passengers travel.", ["Only I is implicit", "Only II is implicit", "Both I and II are implicit", "Neither I nor II is implicit"], 0, "Publishing assumes passengers value transparency; assumption II (\"only way\") is an unjustified extreme and is not implicit."),
  Q(69, 'logical', "What is the angle between the hour hand and minute hand of a clock at 3:30?", ["60 degrees", "75 degrees", "90 degrees", "105 degrees"], 1, "Hour hand = 105° and minute hand = 180° at 3:30, a difference of 75 degrees."),
  Q(70, 'logical', "If 15 August 2026 is a Saturday, what day of the week was 15 August 2025?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "The year to August 2026 has no leap day (1 odd day), so 15 August 2025 was one day earlier: Friday."),

  Q(71, 'logical', "Main Idea: What is the central claim of Passage 1?", ["Telegraphy forced railways to abandon solar noon", "Railway standardization reshaped both scheduling and social life", "Local times were superior to global time zones", "Industrial citizenship declined after rail expansion"], 1, "The passage argues railway time reshaped scheduling and, through punctuality norms, social life itself.", { passageId: 'railwayTime' }),
  Q(72, 'logical', "Supporting Idea: Why did pre-railway towns pose operational difficulties?", ["Locomotives lacked reliable clocks", "Communities kept differing local solar times", "Telegraphs could not operate across borders", "Passengers rejected fixed timetables"], 1, "Patchwork local times based on solar noon hindered telegraphy and scheduling."),
  Q(73, 'logical', "Application/Inference: Which contemporary initiative best parallels the passage's argument?", ["Painting station walls in heritage colors", "Interoperable digital transit cards altering commuting habits", "Replacing steel tracks with wooden sleepers", "Closing rural branch lines on weekends"], 1, "Interoperable transit cards standardize travel behaviour, paralleling how railway time restructured coordination."),
  Q(74, 'logical', "Logical Structure/Tone: How does the author's tone shift in the final two sentences?", ["From celebratory to dismissive", "From purely technical to reflective and nuanced", "From satirical to legalistic", "From narrative to instructional"], 1, "The closing sentences move from the technical history to a reflective, nuanced assessment of cultural costs."),
  Q(75, 'logical', "Vocabulary-in-context: In Passage 1, \"pragmatic\" most nearly means:", ["Ceremonial", "Practical", "Arbitrary", "Obsolete"], 1, "\"Pragmatic measure\" means a practical measure adopted to solve a scheduling problem."),

  Q(76, 'logical', "Main Idea: What does Passage 2 primarily advocate?", ["Banning all urban road construction", "Protecting urban wetlands for cost-effective flood and drought resilience", "Replacing aquifers with concrete reservoirs", "Limiting monsoon rainfall measurements"], 1, "The passage advocates valuing and protecting urban wetlands as cost-effective flood and drought buffers.", { passageId: 'wetlands' }),
  Q(77, 'logical', "Supporting Idea: How do wetlands moderate dry-season conditions?", ["By diverting river water into bypass roads", "Through evaporation and seepage affecting microclimates", "By eliminating seasonal runoff", "By increasing concrete permeability"], 1, "During dry months evaporation and seepage from wetlands moderate microclimates."),
  Q(78, 'logical', "Application/Inference: A city council debating a ring road over a marsh should first:", ["Assess avoided flood-damage costs of keeping the marsh", "Auction the marsh plots before public review", "Demolish existing storm drains", "Ignore downstream aquifer levels"], 0, "Following the passage, the council should value the marsh's avoided flood-damage costs before deciding."),
  Q(79, 'logical', "Logical Structure/Tone: The passage develops its argument mainly by:", ["Contrasting ecological function with short-sighted planning", "Citing laboratory experiments on soil chemistry", "Presenting a chronological biography of engineers", "Offering a humorous anecdote"], 0, "The argument contrasts the wetlands' ecological services with planners treating them as vacant land."),
  Q(80, 'logical', "Vocabulary-in-context: In Passage 2, \"buffers\" most nearly means:", ["Obstacles", "Shock absorbers", "Catalysts", "Boundaries"], 1, "\"Buffers against drought and deluge\" means shock absorbers that soften extremes."),

  Q(81, 'mental', "Track : Sleeper :: Signal : ?", ["Semaphore", "Timetable", "Ticket", "Cargo"], 0, "A track rests on sleepers; a signal is worked by a semaphore — the paired railway fitting."),
  Q(82, 'mental', "12 : 156 :: 15 : ?", ["225", "240", "255", "270"], 1, "The rule is n × (n + 1): 12 × 13 = 156, so 15 × 16 = 240."),
  Q(83, 'mental', "BDF : HJL :: PRT : ?", ["TVX", "UWZ", "VXZ", "SUW"], 2, "Each letter advances by 6: B→H, D→J, F→L; so P→V, R→X, T→Z."),
  Q(84, 'mental', "Thermometer : Temperature :: Anemometer : ?", ["Rainfall", "Wind speed", "Tide height", "Soil moisture"], 1, "A thermometer measures temperature; an anemometer measures wind speed."),
  Q(85, 'mental', "7 : 343 :: 9 : ?", ["512", "625", "729", "841"], 2, "The rule is cubing: 7³ = 343, so 9³ = 729."),
  Q(86, 'mental', "Find the next number: 5, 11, 23, 47, 95, ?", ["189", "190", "191", "193"], 2, "Each term is doubled and increased by 1: 95 × 2 + 1 = 191."),
  Q(87, 'mental', "Find the next number: 100, 96, 88, 76, 60, ?", ["36", "40", "42", "44"], 1, "Differences are −4, −8, −12, −16; the next difference −20 gives 40."),
  Q(88, 'mental', "Find the next letter: B, E, I, N, T, ?", ["Z", "A", "B", "Y"], 1, "Gaps grow +3, +4, +5, +6; the next gap +7 takes T past Z to A."),
  Q(89, 'mental', "Find the next term: A2C, D6F, G12I, J20L, ?", ["M28O", "M30O", "N30P", "M26O"], 1, "Letters advance +3 each step and numbers grow by +4, +6, +8, then +10: 20 → 30, giving M30O."),
  Q(90, 'mental', "Find the next number: 2, 6, 18, 54, ?", ["108", "136", "162", "216"], 2, "Each term is multiplied by 3: 54 × 3 = 162."),
  Q(91, 'mental', "If TRAIN is coded as WUDLQ, how is COACH coded?", ["FRDFK", "FRDEK", "EQDFK", "FRCFK"], 0, "Each letter advances by 3: T→W, R→U, A→D, I→L, N→Q; so COACH → FRDFK."),
  Q(92, 'mental', "If RAIL = 40 (sum of alphabet positions), what is GATE?", ["33", "38", "40", "42"], 0, "GATE = 7 + 1 + 20 + 5 = 33, using the same position-sum code as RAIL."),
  Q(93, 'mental', "In a code, 'green track safe' is 'ko pa ri', 'safe journey daily' is 'ri su me', and 'daily train runs' is 'me lo na'. What is the code for 'safe'?", ["ko", "ri", "su", "me"], 1, "'Safe' is common to the first two sentences; their common code is ri."),
  Q(94, 'mental', "If PLATFORM is coded as MROFTALP (reversed), how is JUNCTION coded?", ["NOITCNUJ", "JNOITCNU", "NOITCNJU", "UJNOTICN"], 0, "The code reverses the word: JUNCTION reversed is NOITCNUJ."),
  Q(95, 'mental', "Five friends P, Q, R, S, and T sit in a row facing north. P is at the left end. R is immediately to the right of P. T is at the right end. S is between R and Q. Who sits in the exact middle?", ["Q", "R", "S", "T"], 2, "Positions are P–R–S–Q–T left to right, so the middle (3rd) seat is S."),
  Q(96, 'mental', "Four boxes 1, 2, 3, and 4 are stacked vertically. Box 4 is at the bottom. Box 2 is immediately above Box 4. Box 1 is at the very top. Which box is second from the top?", ["Box 1", "Box 2", "Box 3", "Box 4"], 2, "Bottom-to-top order is 4–2–3–1, so second from the top is Box 3."),
  Q(97, 'mental', "Six people sit around a circle facing center. A is opposite D. B is immediately right of A. C is immediately left of D. Who sits opposite B?", ["C", "E", "Cannot be determined", "D"], 2, "E and F occupy the two remaining seats, one of them opposite B — either arrangement satisfies every clue, so it cannot be determined."),
  Q(98, 'mental', "Five inspections occur Monday to Friday. M is on Wednesday. L is immediately before M. K is on Friday. N is not on Monday. On which day is O's inspection?", ["Monday", "Tuesday", "Thursday", "Friday"], 0, "L is Tuesday and M Wednesday; with N barred from Monday, N takes Thursday and O takes Monday."),
  Q(99, 'mental', "In a row of 48 candidates facing north, Meera is 17th from the left. What is her rank from the right?", ["30th", "31st", "32nd", "33rd"], 2, "Rank from right = 48 − 17 + 1 = 32nd."),
  Q(100, 'mental', "In a queue, A is 12th from the front and B is 18th from the back. When they swap positions, A becomes 21st from the front. How many people are in the queue?", ["36", "37", "38", "39"], 2, "After swapping A occupies B's place: 21st from front and 18th from back, so total = 21 + 18 − 1 = 38."),
]

for (const question of QUESTIONS) {
  if (DAY1_SOLUTIONS[question.id]) question.steps = DAY1_SOLUTIONS[question.id]
  if (question.id >= 71 && question.id <= 75) question.passageId = 'railwayTime'
  if (question.id >= 76 && question.id <= 80) question.passageId = 'wetlands'
}
