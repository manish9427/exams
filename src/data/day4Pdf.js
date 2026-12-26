import { DAY4_SOLUTIONS } from './day4Solutions.js'

// RRB Station Master — Day 4 Mock Test (SM-2026-MOCK-DAY-04).
// 100 questions, 30/30/20/20 split, answers derived from the paper (no key supplied).
//
// Source: the attached 17-page Day 4 Mock Test PDF. One question needed a
// minimal correction so that it has a single defensible answer:
//  Q82  Option C as printed (CALM – ACLM – MLAC) follows the same
//       permutation as option A. Its third word is corrected MLAC → LMAC,
//       leaving PART – APRT – TRAP (A) as the only matching triad.

export const PASSAGES = {
  libraries: {
    title: 'Reading Comprehension — Community Libraries',
    text: `Community libraries in small towns do more than lend printed books. They serve as quiet study halls for students lacking home desks, host literacy workshops for adults, and anchor neighbourhood civic life without commercial pressure. Even as digital devices spread, physical libraries remain vital equalizers because they offer free internet access, curated reference collections, and trained librarians who help visitors evaluate reliable sources.`,
  },
  mangroves: {
    title: 'Reading Comprehension — Coastal Mangroves',
    text: `Coastal mangrove forests act as natural shock absorbers along tropical shorelines. Their tangled aerial roots slow incoming storm surges, trap nutrient-rich sediment that prevents coastal erosion, and shelter juvenile fish vital to local fisheries. When coastal developments clear mangroves for concrete embankments, communities lose both shoreline buffering and marine livelihoods. Restoring native mangrove belts therefore offers a cost-effective complement to engineered sea walls.`,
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

export const QUESTIONS = [
  Q(1, SM, "A locomotive of mass 1,000 kg accelerates uniformly from rest to 10 m/s in 5 seconds on a level track. What is its kinetic energy at the end of 5 seconds?", ["25 kJ", "50 kJ", "100 kJ", "500 kJ"], 1, "KE = ½mv² = ½ × 1,000 × 100 = 50,000 J = 50 kJ."),
  Q(2, SM, "Which of the following is the SI unit of magnetic flux?", ["Tesla", "Weber", "Henry", "Gauss"], 1, "Magnetic flux is measured in webers; tesla is flux density, henry is inductance and gauss is the CGS unit of flux density."),
  Q(3, SM, "How much heat energy is required to raise the temperature of 2 kg of water from 25°C to 75°C? (Specific heat capacity of water = 4,200 J/kg·°C)", ["210 kJ", "420 kJ", "630 kJ", "840 kJ"], 1, "Q = mcΔT = 2 × 4,200 × 50 = 420,000 J = 420 kJ."),
  Q(4, SM, "A solid metal cube of edge 10 cm has a mass of 7.8 kg. What is its relative density with respect to water (density = 1,000 kg/m³)?", ["0.78", "7.8", "78", "780"], 1, "Volume = 0.001 m³, so density = 7.8/0.001 = 7,800 kg/m³; relative density = 7,800/1,000 = 7.8."),
  Q(5, SM, "A wooden block of mass 10 kg rests on a horizontal floor with coefficient of static friction μs = 0.4. What minimum horizontal force is needed to just start moving it? (g = 10 m/s²)", ["20 N", "40 N", "60 N", "100 N"], 1, "Minimum force = limiting friction = μs·mg = 0.4 × 10 × 10 = 40 N."),
  Q(6, SM, "Two trains 150 m and 250 m long move in the same direction on parallel tracks at 72 km/h and 36 km/h, respectively. How many seconds does the faster train take to completely overtake the slower train?", ["20 s", "30 s", "40 s", "50 s"], 2, "Relative speed = 36 km/h = 10 m/s; distance = 400 m; time = 400/10 = 40 s."),
  Q(7, SM, "Three resistors of 3 Ω, 6 Ω, and 9 Ω are connected in series across a 36 V battery. What is the current flowing through the 6 Ω resistor?", ["1 A", "2 A", "3 A", "4 A"], 1, "Total resistance = 18 Ω, so series current = 36/18 = 2 A through every resistor."),
  Q(8, SM, "A lever of effort arm 2 m and load arm 0.5 m is used to lift a load of 800 N. Assuming 100% efficiency, what effort is required?", ["100 N", "200 N", "300 N", "400 N"], 1, "Effort × effort arm = load × load arm, so effort = 800 × 0.5/2 = 200 N."),
  Q(9, SM, "What is the largest 3-digit number exactly divisible by 12, 15, and 18?", ["900", "920", "960", "980"], 0, "LCM(12, 15, 18) = 180; the largest 3-digit multiple is 180 × 5 = 900."),
  Q(10, SM, "The ratio of two numbers is 4 : 5 and their HCF is 12. What is their LCM?", ["120", "180", "240", "300"], 2, "The numbers are 48 and 60, whose LCM is 240; equivalently LCM = HCF × 4 × 5."),
  Q(11, SM, "A sum of ₹3,600 is divided among A, B, and C in the ratio 2 : 3 : 4. What is the difference between the shares of C and A?", ["₹400", "₹600", "₹800", "₹1,000"], 2, "One part = 3,600/9 = ₹400; C − A = (4 − 2) × 400 = ₹800."),
  Q(12, SM, "The average of 12 numbers is 25. If one number is excluded, the average becomes 24. What is the excluded number?", ["32", "34", "36", "38"], 2, "Excluded = 12 × 25 − 11 × 24 = 300 − 264 = 36."),
  Q(13, SM, "If a number is increased by 25% and then decreased by 20%, what is the net percentage change?", ["0%", "2% increase", "4% decrease", "5% increase"], 0, "Net factor = 1.25 × 0.80 = 1.00, so there is no net change."),
  Q(14, SM, "An article is sold at ₹1,380 after allowing a discount of 8% on the marked price. What is the marked price?", ["₹1,450", "₹1,500", "₹1,520", "₹1,550"], 1, "Selling price is 92% of marked price, so MP = 1,380/0.92 = ₹1,500."),
  Q(15, SM, "A car covers the first 120 km at 40 km/h and the next 120 km at 60 km/h. What is its average speed for the entire journey?", ["46 km/h", "48 km/h", "50 km/h", "52 km/h"], 1, "Total distance 240 km in 3 + 2 = 5 hours gives 48 km/h."),
  Q(16, SM, "A can complete a piece of work in 15 days and B in 10 days. They work together for 4 days, after which A leaves. How many more days will B take to finish the remaining work?", ["2 days", "3⅓ days", "4 days", "5 days"], 1, "In 4 days they do 4 × (1/15 + 1/10) = 2/3 of the work; the remaining 1/3 takes B (1/3)/(1/10) = 3⅓ days."),
  Q(17, SM, "If a + b = 10 and ab = 21, what is the value of a³ + b³?", ["340", "360", "370", "390"], 2, "a³ + b³ = (a + b)³ − 3ab(a + b) = 1,000 − 630 = 370."),
  Q(18, SM, "Solve for x and y: 3x + 2y = 16 and 2x − y = 6.", ["x = 3, y = 2", "x = 4, y = 2", "x = 4, y = 1", "x = 5, y = 1"], 1, "From the second equation y = 2x − 6; substituting gives 7x = 28, so x = 4 and y = 2."),
  Q(19, SM, "What is the 15th term of the arithmetic progression 4, 9, 14, 19, …?", ["69", "74", "79", "84"], 1, "T₁₅ = 4 + 14 × 5 = 74."),
  Q(20, SM, "The sum of the interior angles of a regular octagon is:", ["900°", "1,080°", "1,260°", "1,440°"], 1, "(8 − 2) × 180° = 1,080°."),
  Q(21, SM, "If tan θ = 3/4 and θ is an acute angle, what is the value of sin θ + cos θ?", ["1", "6/5", "7/5", "8/5"], 2, "With hypotenuse 5, sin θ = 3/5 and cos θ = 4/5, so the sum is 7/5."),
  Q(22, SM, "What is the volume of a right circular cylinder with radius 7 cm and height 10 cm? (Take π = 22/7)", ["1,440 cm³", "1,540 cm³", "1,640 cm³", "1,740 cm³"], 1, "V = πr²h = (22/7) × 49 × 10 = 1,540 cm³."),
  Q(23, SM, "The diagonals of a rhombus measure 16 cm and 12 cm. What is its perimeter?", ["36 cm", "40 cm", "44 cm", "48 cm"], 1, "Half-diagonals 8 cm and 6 cm give side 10 cm, so perimeter = 40 cm."),
  Q(24, SM, "A card is drawn at random from a standard deck of 52 playing cards. What is the probability of drawing a face card (Jack, Queen, or King)?", ["1/13", "2/13", "3/13", "4/13"], 2, "There are 12 face cards, so P = 12/52 = 3/13."),
  Q(25, SM, "What is the range of the data set: 14, 28, 9, 45, 32, 19, 51, 23?", ["38", "40", "42", "44"], 2, "Range = maximum − minimum = 51 − 9 = 42."),
  Q(26, SM, "If the mean of 10, 12, x, 18, 20 is 15, what is the value of x?", ["13", "14", "15", "16"], 2, "Total = 15 × 5 = 75; the known values sum to 60, so x = 15."),
  Q(27, SM, "The standard deviation of a set of observations is 5. What is its variance?", ["10", "20", "25", "50"], 2, "Variance = (standard deviation)² = 5² = 25."),
  Q(28, SM, "What is the simple interest on ₹8,000 at 7.5% per annum for 4 years?", ["₹2,000", "₹2,200", "₹2,400", "₹2,600"], 2, "SI = 8,000 × 7.5 × 4/100 = ₹2,400."),
  Q(29, SM, "A train 200 m long crosses a platform 300 m long in 25 seconds. What is the speed of the train in km/h?", ["60 km/h", "64 km/h", "72 km/h", "80 km/h"], 2, "Speed = 500/25 = 20 m/s = 72 km/h."),
  Q(30, SM, "What is the surface area of a solid hemisphere of radius 7 cm? (Take π = 22/7)", ["308 cm²", "462 cm²", "512 cm²", "616 cm²"], 1, "Total surface area = 3πr² = 3 × (22/7) × 49 = 462 cm²."),

  Q(31, DA, "What is the total daily passenger traffic (in thousands) across all five stations combined?", ["680", "700", "720", "740"], 1, "120 + 150 + 90 + 180 + 160 = 700 (thousands)."),
  Q(32, DA, "What is the ratio of ticket revenue at Beta (BET) to ticket revenue at Delta (DEL)?", ["3 : 4", "5 : 6", "7 : 8", "4 : 5"], 1, "105 : 126 simplifies by 21 to 5 : 6."),
  Q(33, DA, "In a pie chart of total ticket revenue (₹490 lakhs), what central angle represents Gamma (GAM)?", ["42.8°", "46.3°", "50.4°", "54.0°"], 1, "Angle = 63/490 × 360° ≈ 46.3°."),
  Q(34, DA, "What percentage of heavy runs (x > 30) used y > 4 L/km?", ["65%", "70%", "75%", "80%"], 1, "Heavy runs = 140 + 60 = 200; those with y > 4 = 140, which is 70%."),
  Q(35, DA, "Approximately what percentage of rakes fall between 35 mins and 50 mins?", ["68.0%", "81.5%", "84.0%", "95.0%"], 1, "35 = μ − σ and 50 = μ + 2σ; area = 34% + 47.5% = 81.5%."),
  Q(36, DA, "Data Sufficiency: What is the value of integer x?\n(I) 2x + 3 = 11.\n(II) x² = 16.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 0, "I gives x = 4. II gives x = ±4, so statement I alone is sufficient."),
  Q(37, DA, "Data Sufficiency: Who is the oldest among A, B, and C?\n(I) A is older than B.\n(II) C is younger than B.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together A > B > C, so A is the oldest; neither statement alone fixes the order."),
  Q(38, DA, "Data Sufficiency: What is the area of rectangle ABCD?\n(I) Its perimeter is 28 cm.\n(II) Its length is 8 cm.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Together breadth = 28/2 − 8 = 6 cm, so area = 48 cm²; neither alone fixes both sides."),
  Q(39, DA, "Data Sufficiency: Is integer n divisible by 12?\n(I) n is divisible by 4.\n(II) n is divisible by 3.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 2, "Divisible by both 3 and 4 means divisible by 12; neither alone guarantees it."),
  Q(40, DA, "Data Sufficiency: In a 5-person line facing North, who is in the middle?\n(I) P is at the left end; Q is next to P.\n(II) R is at the right end; S is immediate left of R.", ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both together are sufficient", "Neither is sufficient"], 3, "Together the line is P–Q–?–S–R; the middle person is unnamed, so the statements are not sufficient."),
  Q(41, DA, "Six friends P, Q, R, S, T, U sit in a circle facing the centre. P is opposite S. Q is immediate right of P. T is between S and U. Who sits opposite Q?", ["U", "T", "R", "S"], 1, "The order is P–U–T–S–R–Q, so T sits opposite Q."),
  Q(42, DA, "Five people A, B, C, D, E sit in a row facing North. C is at the centre. A is immediate left of C. E is at the extreme right end. Who is second from the left?", ["A", "B", "D", "C"], 0, "A is immediate left of the centre C, i.e. second from the left."),
  Q(43, DA, "Six floors (1 bottom to 6 top) are occupied by A, B, C, D, E, F. D is on floor 3. A is on floor 6. B is immediately above D. C is on floor 1. Who is on floor 4?", ["B", "D", "E", "F"], 0, "B is immediately above D on floor 3, so B is on floor 4."),
  Q(44, DA, "Seven boxes P–V are stacked 1 (bottom) to 7 (top). T is at 4. P is at 7. Q is immediately below P. R is at 1. Which box is at position 6?", ["P", "Q", "T", "R"], 1, "Q is immediately below P at position 7, so Q is at position 6."),
  Q(45, DA, "Six employees join in Jan, Feb, Mar, Apr, May, Jun. M joins in Feb. N joins immediately after M. O joins in Jun. Which month does N join?", ["Jan", "Mar", "Apr", "May"], 1, "Immediately after February is March."),
  Q(46, DA, "Seven inspections run Mon–Sun. A is on Tue. B is three days after A. C is on Sun. On which day is B's inspection?", ["Thursday", "Friday", "Saturday", "Wednesday"], 1, "Tuesday + 3 days = Friday."),
  Q(47, DA, "Eight officers sit around a square table (4 corners, 4 mid-sides) facing the centre. K is at a corner. L is opposite K. M is second to the right of K. Where is M seated?", ["Mid-side", "Corner", "Opposite L", "Adjacent to L"], 1, "Seats alternate corner/mid-side, so second to the right of a corner is the next corner."),
  Q(48, DA, "Five trains T1–T5 arrive at different times. T2 arrives before T4. T1 arrives first. T5 arrives last. T3 arrives immediately after T2. Which train arrives 3rd?", ["T1", "T2", "T3", "T4"], 2, "The order is T1–T2–T3–T4–T5, so T3 arrives 3rd."),
  Q(49, DA, "In a row of 15 people facing North, Rohan is 6th from the left. What is his rank from the right?", ["9th", "10th", "11th", "12th"], 1, "Rank from right = 15 − 6 + 1 = 10th."),
  Q(50, DA, "Five cabins C1–C5 are in a N–S line. C3 is in the middle. C1 is at the North end. C5 is at the South end. C2 is North of C3. Which cabin is immediately North of C3?", ["C1", "C2", "C4", "C5"], 1, "From North to South the order is C1–C2–C3–C4–C5, so C2 is immediately North of C3."),
  Q(51, DA, "Six coaches A–F are coupled left to right. A is at the left end. F is at the right end. B is immediately right of A. E is immediately left of F. C is between B and D. Which coach is 4th from the left?", ["B", "C", "D", "E"], 2, "The order is A–B–C–D–E–F, so D is 4th from the left."),
  Q(52, DA, "Four books—History, Science, Maths, Art—are stacked vertically. Science is at the top. Art is at the bottom. Maths is immediately below Science. Which book is 3rd from the top?", ["Science", "Maths", "History", "Art"], 2, "From the top: Science, Maths, History, Art — History is 3rd."),
  Q(53, DA, "Five shifts—S1 to S5—run Monday to Friday. S1 is on Monday. S5 is on Friday. S3 is on Wednesday. S2 is before S3. Which shift is on Tuesday?", ["S1", "S2", "S3", "S4"], 1, "Tuesday is before Wednesday's S3 and is not Monday's S1, so it is S2."),
  Q(54, DA, "In a circular table of 4 people P, Q, R, S facing centre, P is opposite R. Q is immediate right of P. Who sits immediate left of P?", ["Q", "R", "S", "P"], 2, "P's neighbours are Q (right) and S, so S is immediate left of P."),
  Q(55, DA, "Five floors (1–5): X lives on 5. Y lives on 1. Z lives on 3. W lives above Z. Which floor does W live on?", ["2", "3", "4", "5"], 2, "The only free floor above Z's floor 3 is floor 4."),
  Q(56, DA, "Six files F1–F6 are arranged in order. F1 is 1st. F6 is 6th. F2 is 2nd. F3 is 3rd. F4 is before F5. Which file is 4th?", ["F3", "F4", "F5", "F6"], 1, "Positions 4 and 5 hold F4 and F5 with F4 first, so F4 is 4th."),
  Q(57, DA, "Seven parcels weigh differently. P is heaviest. Q is lightest. R is 2nd heaviest. S is 2nd lightest. T is heavier than U, and U is heavier than V. Which parcel is 3rd heaviest?", ["T", "U", "V", "R"], 0, "Positions 3, 4, 5 are T, U, V in that order, so T is 3rd heaviest."),
  Q(58, DA, "Five stations A–E lie on a straight line from West to East. A is at the West end. E is at the East end. B is immediately East of A. D is immediately West of E. Which station is in the middle?", ["A", "B", "C", "D"], 2, "West to East: A–B–C–D–E, so C is in the middle."),
  Q(59, DA, "Six months (Jan–Jun): A is in Jan. B is in Feb. C is in Mar. D is in Apr. E is in May. F is in Jun. Who is in the 4th month?", ["C", "D", "E", "F"], 1, "The 4th month is Apr, which is D."),
  Q(60, DA, "Five trains arrive Mon–Fri. X is on Mon. Y is on Fri. Z is on Wed. W is after Z. On which day does W arrive?", ["Tuesday", "Wednesday", "Thursday", "Friday"], 2, "After Wednesday, Friday is taken by Y, so W arrives on Thursday."),

  Q(61, 'logical', "Three relay gates G1, G2, G3 output 1 or 0: G1 = 1 iff G2 = 0; G3 = 1 only if G1 = 0. Which triple (G1, G2, G3) is valid?", ["(0, 1, 1)", "(1, 0, 1)", "(1, 1, 0)", "(0, 0, 1)"], 0, "Only (0, 1, 1) satisfies the biconditional and the implication."),
  Q(62, 'logical', "Statements: All signals are lamps. Some lamps are LEDs.\nConclusions: (I) Some signals are LEDs. (II) Some LEDs are lamps.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 1, "II is the conversion of the second statement; I is not forced, since the LED lamps need not be signals."),
  Q(63, 'logical', "Statements: No track is a road. All roads are highways.\nConclusions: (I) Some highways are not tracks. (II) No track is a highway.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 0, "Roads are highways disjoint from tracks, so I follows; a track could still be a non-road highway, so II does not."),
  Q(64, 'logical', "Statements: All coaches are trains. All trains are assets.\nConclusions: (I) All coaches are assets. (II) Some assets are coaches.", ["Only (I) follows", "Only (II) follows", "Both follow", "Neither follows"], 2, "Coaches ⊂ trains ⊂ assets gives I, and I converts to II."),
  Q(65, 'logical', "What is the smaller angle between the hands of a clock at 5:20?", ["30°", "40°", "50°", "60°"], 1, "Hour hand = 160°, minute hand = 120°; the smaller angle is 40°."),
  Q(66, 'logical', "If 15 August 2025 was a Friday, what day of the week is 15 August 2027?", ["Saturday", "Sunday", "Monday", "Tuesday"], 1, "Each intervening year is a non-leap year (1 odd day each); Friday + 2 = Sunday."),
  Q(67, 'logical', "Statement: \"Install bilingual signage on all platforms to assist outstation passengers.\"\nAssumptions: (I) Outstation passengers may not read a single local language. (II) Bilingual signs help passengers navigate platforms.", ["Only (I) is implicit", "Only (II) is implicit", "Both (I) and (II) are implicit", "Neither is implicit"], 2, "Both the language need and the usefulness of bilingual signs are assumed by the statement."),
  Q(68, 'logical', "If A % B means 'A is father of B', A − B means 'A is brother of B', and A # B means 'A is daughter of B', how is T related to P in P % Q − R # T?", ["Wife", "Sister", "Mother", "Daughter"], 0, "P is Q's father, Q is R's brother and R is T's daughter, so T is P's wife."),
  Q(69, 'logical', "A is the brother of B. B is the mother of C. C is the sister of D. How is A related to D?", ["Paternal uncle", "Maternal uncle", "Grandfather", "Brother"], 1, "D is B's child and A is B's brother, so A is D's maternal uncle."),
  Q(70, 'logical', "Four files A, B, C, D are stacked 1 (bottom) to 4 (top). A is above B. C is at the top (4). D is at the bottom (1). Which file is at position 3?", ["A", "B", "C", "D"], 0, "A and B occupy positions 2–3 with A above B, so A is at position 3."),
  Q(71, 'logical', "What is the main idea of the passage?", ["Digital devices have made physical libraries completely obsolete", "Community libraries remain vital social and educational equalizers alongside digital technology", "Small towns should charge commercial fees for library access", "Trained librarians only manage adult literacy workshops"], 1, "Libraries continue to serve social and educational roles alongside digital technology.", { passageId: 'libraries' }),
  Q(72, 'logical', "According to the passage, why do physical libraries stay important despite digital devices?", ["They ban all forms of internet access", "They provide free internet, curated references, and guidance from librarians", "They replace primary schools in small towns", "They sell printed books at wholesale prices"], 1, "Free internet, curated references and librarian guidance keep them vital.", { passageId: 'libraries' }),
  Q(73, 'logical', "A municipal council wants to help students without quiet study spaces at home. Which action best aligns with the passage?", ["Extending evening hours and study seating at the local community library", "Closing the library to convert it into a paid café", "Removing all reference collections to save shelf space", "Restricting entry strictly to full-time researchers"], 0, "Extending hours and seating extends the library's quiet-study-hall role.", { passageId: 'libraries' }),
  Q(74, 'logical', "How is the passage structured?", ["It states the broader social role of libraries and reinforces their continuing value in a digital age", "It narrates a historical biography of a single town librarian", "It lists annual budget deficits across regional governments", "It contrasts fiction genres with scientific textbooks"], 0, "It states the broader social role, then reinforces continuing value in a digital age.", { passageId: 'libraries' }),
  Q(75, 'logical', "Which pair of words best describes the author's tone?", ["Supportive and reflective", "Hostile and dismissive", "Satirical and ironic", "Indifferent and detached"], 0, "The author supports libraries reflectively, without hostility or satire.", { passageId: 'libraries' }),
  Q(76, 'logical', "What is the central idea of the passage?", ["Mangroves provide vital coastal protection and ecological value, making restoration a smart complement to sea walls", "Concrete embankments are always superior to natural shorelines", "Juvenile fish avoid mangrove root systems", "Tropical shorelines experience no erosion"], 0, "Mangroves protect coastlines and support fisheries, so restoration complements sea walls.", { passageId: 'mangroves' }),
  Q(77, 'logical', "According to the passage, how do mangrove roots prevent coastal erosion?", ["By heating surrounding ocean water", "By slowing storm surges and trapping sediment", "By blocking rainfall from reaching the shore", "By increasing tidal height during cyclones"], 1, "Roots slow surges and trap sediment, preventing erosion.", { passageId: 'mangroves' }),
  Q(78, 'logical', "A coastal district faces rising shoreline erosion and declining fish catches. Which policy aligns best with the passage?", ["Restoring native mangrove belts alongside selective engineered defences", "Clearing remaining mangroves for beach parking lots", "Replacing all shorelines with unbuffered concrete walls", "Dredging sediment traps around juvenile fish nurseries"], 0, "Restoring mangroves alongside engineered defences matches the passage's recommendation.", { passageId: 'mangroves' }),
  Q(79, 'logical', "How does the third sentence function in the passage?", ["It highlights the negative consequence of removing mangroves", "It defines the botanical taxonomy of coastal trees", "It introduces an unrelated inland agricultural trend", "It questions the value of local fisheries"], 0, "The third sentence shows communities lose buffering and livelihoods when mangroves are cleared.", { passageId: 'mangroves' }),
  Q(80, 'logical', "Which phrase best describes the author's style and tone?", ["Informative and advocating balance", "Sarcastic and critical", "Emotional and alarmist", "Poetic and fictional"], 0, "The author informatively advocates balancing natural and engineered defences.", { passageId: 'mangroves' }),

  Q(81, 'mental', "AC 05 is related to EG 09 in the same way as IK 13 is related to MO 17. To what is QS 21 related?", ["UW 25", "VX 25", "UW 24", "TV 25"], 0, "Each letter advances by 4 and the number by 4: Q→U, S→W, 21→25."),
  Q(82, 'mental', "Select the triad following the same pattern as STAR – TSAR – RATS | FLOW – LFOW – WOLF:", ["PART – APRT – TRAP", "TIME – ITME – ITEM", "CALM – ACLM – LMAC", "NOTE – ONTE – TONE"], 0, "Swap the first two letters, then apply positions 4–3–1–2: APRT → TRAP."),
  Q(83, 'mental', "8 is related to 72, and 12 is related to 156. Following the same rule, 15 is related to:", ["210", "225", "240", "255"], 2, "The rule is n(n + 1): 8 × 9 = 72 and 12 × 13 = 156, so 15 × 16 = 240."),
  Q(84, 'mental', "Select the set matching (5, 25, 30) | (7, 49, 56):", ["(9, 81, 90)", "(8, 64, 70)", "(6, 36, 40)", "(10, 100, 105)"], 0, "The pattern is x, x², x² + x; only (9, 81, 90) fits."),
  Q(85, 'mental', "Complete the series:\n2 6 14 30 62 ?", ["124", "126", "128", "130"], 1, "Each term is doubled and increased by 2: 62 × 2 + 2 = 126."),
  Q(86, 'mental', "Complete the series:\nAB 3, CD 7, EF 11, GH 15, ?", ["IJ 17", "IJ 19", "IK 19", "JK 19"], 1, "Letter pairs advance by two and the number by 4: GH 15 → IJ 19."),
  Q(87, 'mental', "Complete the series:\nZA 2, YB 6, XC 18, WD 54, ?", ["VE 108", "VE 162", "UE 162", "VF 162"], 1, "First letter −1, second +1, number ×3: WD 54 → VE 162."),
  Q(88, 'mental', "Complete the series:\n120 99 80 63 48 ?", ["33", "35", "37", "39"], 1, "Differences are −21, −19, −17, −15, so next is −13: 48 − 13 = 35."),
  Q(89, 'mental', "In a code language, 'fast express train' = 'bo ra te', 'train signal green' = 'te mi ku', 'green line clear' = 'ku fa zo'. What is the code for 'train'?", ["bo", "te", "ku", "mi"], 1, "Train is common to the first two sentences; te is their common code."),
  Q(90, 'mental', "If 'MINT' = '4157' and 'TINT' = '7157', what is the code for 'M'?", ["4", "1", "5", "7"], 0, "M is the first letter of MINT, coded 4; the I, N, T codes 1, 5, 7 match TINT."),
  Q(91, 'mental', "If 'BAT' = '23' and 'CAR' = '22' (sum of alphabetical positions), what is 'FAN'?", ["19", "20", "21", "22"], 2, "FAN = 6 + 1 + 14 = 21."),
  Q(92, 'mental', "If 'RING' = '6283' and 'GRIN' = '3628', what is the code for 'G'?", ["6", "2", "8", "3"], 3, "Positional codes are preserved in the anagram: G is 3rd in RING's code and 1st in GRIN's, both 3."),
  Q(93, 'mental', "Analogy: DFH : IKM :: LNP : ?", ["QSU", "PRT", "QTV", "RSU"], 0, "Each letter advances by 5: L→Q, N→S, P→U, giving QSU."),
  Q(94, 'mental', "Analogy: CEG : FHJ :: KMO : ?", ["NPR", "OQS", "NQR", "MQR"], 0, "Each letter advances by 3: K→N, M→P, O→R, giving NPR."),
  Q(95, 'mental', "Five depots P, Q, R, S, T have different budgets. R has more than Q and S, but less than P. T has the least. Which depot has the highest budget?", ["P", "R", "Q", "S"], 0, "P exceeds R, which exceeds Q and S, and T is least, so P is highest."),
  Q(96, 'mental', "Six trains A–F are ranked 1 (fastest) to 6 (slowest). F is 1st. C is 2nd. B is 5th. A is faster than D, and D is faster than E. Which train is slowest?", ["A", "C", "D", "E"], 3, "A, D, E take ranks 3, 4, 6 in that speed order, so E is slowest."),
  Q(97, 'mental', "Seven audits run Mon–Sun. X is on Wed. Y is two days after X. Z is on Mon. Which day is Y's audit?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "Wednesday + 2 days = Friday."),
  Q(98, 'mental', "Six wagons W1–W6 stand in a line. W3 is 3rd from left. W5 is immediately left of W3. W1 is at extreme left. Which wagon is 2nd from left?", ["W1", "W3", "W5", "W2"], 2, "Immediately left of the 3rd wagon is the 2nd, which is W5."),
  Q(99, 'mental', "Five stations stand W–E. B is E of A. C is E of B. D is W of A. E is E of C. Which station is in the middle?", ["A", "B", "C", "D"], 1, "West to East: D–A–B–C–E, so B is in the middle."),
  Q(100, 'mental', "Six crates are stacked 1 (bottom) to 6 (top). K is at 4. L is immediately below K. M is at 6. Which crate is at 3?", ["K", "L", "M", "N"], 1, "Immediately below position 4 is position 3, which holds L."),
]

for (const question of QUESTIONS) {
  if (DAY4_SOLUTIONS[question.id]) question.steps = DAY4_SOLUTIONS[question.id]
  if (question.id >= 71 && question.id <= 75) question.passageId = 'libraries'
  if (question.id >= 76 && question.id <= 80) question.passageId = 'mangroves'
}
