// Formula-first, reference-style solutions for Day 1 (Revised Edition): titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY1_SOLUTIONS = {
  1: [
    S("Recall kinetic energy", "KE depends on mass and the square of speed; convert both speeds to m/s.", "KE = ½mv²"),
    S("Find both energies", "36 km/h = 10 m/s and 72 km/h = 20 m/s for a 500 kg trolley.", "KE₁ = 25 kJ;  KE₂ = 100 kJ"),
    S("Subtract", "The increase on doubling speed is the difference.", "100 − 25 = 75 kJ"),
  ],
  2: [
    S("Recall absolute temperature", "Thermodynamic (absolute) temperature is measured on the Kelvin scale.", "T unit = kelvin (K)"),
    S("Compare the options", "Celsius and Fahrenheit are relative scales; Rankine is not SI.", "Only kelvin fits"),
    S("Answer", "The SI unit is:", "Kelvin"),
  ],
  3: [
    S("Recall density", "Relative density is density divided by the density of water.", "RD = ρ/1000"),
    S("Find the volume and density", "Volume = 0.3×0.2×0.05 = 0.003 m³; density = 8.1/0.003.", "ρ = 2,700 kg/m³"),
    S("Divide by water density", "2,700/1,000.", "2.7"),
  ],
  4: [
    S("Recall limiting friction", "Maximum static friction is μs times the normal reaction mg.", "fmax = μs·mg"),
    S("Substitute", "Use μs = 0.40, m = 25 kg and g = 9.8 m/s².", "f = 0.40×25×9.8 = 98 N"),
  ],
  5: [
    S("Recall relative velocity", "Approaching trains close at the sum of their speeds.", "vrel = v₁+v₂"),
    S("Add and convert", "72 + 54 = 126 km/h, times 5/18.", "35 m/s"),
  ],
  6: [
    S("Recall resistance of a cut wire", "Resistance is proportional to length, so halving the length halves resistance.", "Each piece = 5 Ω"),
    S("Combine in parallel", "Two equal 5 Ω resistors in parallel give half of 5 Ω.", "2.5 ohms"),
  ],
  7: [
    S("Recall lever balance", "Effort moment equals load moment about the fulcrum.", "Effort×effort arm = Load×load arm"),
    S("Find the effort arm", "The load is 0.4 m from the fulcrum on a 2.4 m crowbar.", "Effort arm = 2.4−0.4 = 2.0 m"),
    S("Substitute", "Effort × 2.0 = 900 × 0.4.", "Effort = 180 N"),
  ],
  8: [
    S("Recall change of state", "During a change of state temperature stays constant while heat per unit mass is absorbed or released.", "Heat/mass at phase change = latent heat"),
    S("Answer", "That quantity is called:", "Latent heat"),
  ],
  9: [
    S("Recall relative speed", "Same direction: relative speed is the difference, and it covers the slower train's length.", "vrel = v₁−v₂;  L = vrel×t"),
    S("Substitute", "36 km/h = 10 m/s for 18 seconds.", "L = 10×18 = 180 m"),
  ],
  10: [
    S("Recall thermal equilibrium", "With negligible vessel capacity, the mixture temperature is the mass-weighted mean.", "T = (m₁T₁+m₂T₂)/(m₁+m₂)"),
    S("Substitute", "200 g at 80°C with 300 g at 30°C.", "T = 25,000/500 = 50°C"),
  ],
  11: [
    S("Recall parallel circuits", "Each branch sees the full voltage; branch currents add.", "Itotal = V/R₁+V/R₂+V/R₃"),
    S("Add the branch currents", "12/6 + 12/6 + 12/3.", "2+2+4 = 8 A"),
  ],
  12: [
    S("Recall mechanical advantage", "For a lever, MA is effort arm divided by load arm.", "MA = effort arm/load arm"),
    S("Find MA and effort", "MA = 1.2/0.3 = 4; effort = load/MA.", "4; 150 N"),
  ],
  13: [
    S("Recall recurring decimals", "2.3666... = 2 + 33/90 and 5.4666... = 5 + 42/90 as vulgar fractions.", "71/30 and 164/30"),
    S("Solve the equation", "3x = 164/30 − 71/30 = 93/30.", "x = 31/30"),
  ],
  14: [
    S("Recall pairwise LCMs", "With LCM(A,B)=24, LCM(B,C)=36, LCM(C,A)=72, minimise each prime exponent.", "Try smallest exponents"),
    S("Find the smallest triple", "A = 8, B = 12, C = 9 satisfy all three LCMs.", "8+12+9 = 29"),
  ],
  15: [
    S("Recall ratio substitution", "Put a = 2k and b = 3k; the cubes share k³ and cancel.", "Set a=2, b=3"),
    S("Evaluate", "(7×8 − 2×27) : (27 − 8) = (56 − 54) : 19.", "2 : 19"),
  ],
  16: [
    S("Recall weighted average", "Overall average is total spend over total members.", "Average = Σ(n×avg)/Σn"),
    S("Find total spend and members", "53×424 + 86×337 + 57×122 = 58,408 over 196 members.", "58,408/196"),
    S("Answer", "The overall average is:", "₹298"),
  ],
  17: [
    S("Recall percentage equations", "Write both sides as multiples of A and B.", "1.6×0.75A = 2×1.5B"),
    S("Simplify", "1.2A = 3B, so A = 2.5B.", "A exceeds B by 150%"),
  ],
  18: [
    S("Recall discount arithmetic", "MP is 280% of CP (180% above); SP for 12% gain is 112% of CP.", "SP = CP×1.12;  MP = CP×2.8"),
    S("Find the discount", "Discount = (2.8 − 1.12)/2.8 of MP.", "60%"),
  ],
  19: [
    S("Recall train crossing", "Opposite-direction crossing covers both lengths at the summed speed.", "L₁+L₂ = (v₁+v₂)t"),
    S("Find total length", "230 km/h = 575/9 m/s over 12 s ≈ 766.67 m.", "Total ≈ 766.67 m"),
    S("Subtract the known train", "766.67 − 450.", "316.67 m"),
  ],
  20: [
    S("Recall work rates", "Rates are reciprocals of days; A alone is (A+B+C) minus (B+C).", "A rate = 1/36−1/48 = 1/144"),
    S("Find B's rate", "B is 75% more efficient than A: 1.75 × (1/144).", "B rate = 1.75/144"),
    S("Find remaining work time", "After 15 days together, 7/12 remains.", "(7/12)/(1.75/144) = 48 days"),
  ],
  21: [
    S("Recall cube identities", "Multiply the given equation by 18 to get 18x + 1/x = 54, then cube it.", "(18x+1/x)³ = 54³"),
    S("Expand the cube", "Cross term 3×18x×(1/x)×54 = 2,916.", "5832x³+1/x³ = 154,548"),
    S("Divide to the target", "Divide through by 324.", "18x³+1/(324x³) = 477"),
  ],
  22: [
    S("Recall elimination", "Subtract equations to remove variables, then substitute back.", "Eliminate one variable at a time"),
    S("Subtract the third from the first", "(X+2Y+4Z) − (X+2Y+Z) = 12−3 gives 3Z = 9.", "Z = 3"),
    S("Combine the first and second", "First minus second gives −X + Z = 5, so X = −2; then Y = 1.", "(−2, 1, 3)"),
  ],
  23: [
    S("Recall AP terms", "T₁₆ − T₉ = 7d, then use the sum formula.", "d = (78−43)/7 = 5;  a = 3"),
    S("Sum 22 terms", "S₂₂ = 22/2 × (6 + 21×5) = 11 × 111.", "1,221"),
  ],
  24: [
    S("Recall cosine", "cos A = adjacent/hypotenuse for the 45° angle.", "cos45° = AC/AB"),
    S("Substitute", "AC = 7 and cos45° = 1/√2.", "AB = 7√2 units"),
  ],
  25: [
    S("Recall cot and the 3-4-5 triangle", "cot A = 3/4 gives adjacent 3, opposite 4, hypotenuse 5.", "sin A = 4/5;  cos A = 3/5"),
    S("Evaluate", "sin²A − cos³A = 16/25 − 27/125.", "53/125"),
  ],
  26: [
    S("Recall volume conservation", "Melting preserves volume: sphere volume equals wire (cylinder) volume.", "Vsphere = πr²Lwire"),
    S("Write the volumes", "Sphere radius 12 cm; wire radius 0.2 cm.", "Vsphere = 2,304π cm³"),
    S("Divide and convert", "Length = 2,304π/(0.04π) cm.", "57,600 cm = 576 m"),
  ],
  27: [
    S("Recall composite volume", "Total volume is cube volume plus cuboid volume x²(x − 4).", "Total = x³+x²(x−4)"),
    S("Set equal to 1.5×cube", "x²(x − 4) = 0.5x³ gives x − 4 = x/2.", "x = 8"),
  ],
  28: [
    S("Recall complement probability", "Neither white nor yellow means the token is black.", "P = black/total"),
    S("Substitute", "5 black tokens among 15.", "5/15 = 1/3"),
  ],
  29: [
    S("Recall grouped mean", "Use class midpoints times frequencies over total frequency.", "Mean = Σfx/Σf"),
    S("Compute", "Σfx = 708 and Σf = 27.", "708/27 ≈ 26.22"),
  ],
  30: [
    S("Recall grouped mode", "Modal class is 30–40 (highest frequency 25); apply the mode formula.", "Mode = L+[(f₁−f₀)/(2f₁−f₀−f₂)]h"),
    S("Substitute", "L=30, f₁=25, f₀=18, f₂=10, h=10.", "30+(7/22)×10 ≈ 33.18"),
  ],
  31: [
    S("Recall shed totals", "Add Electric + Diesel for each shed asked about.", "GZB = 160;  LGD = 140"),
    S("Simplify the ratio", "160 : 140 divide by 20.", "8 : 7"),
  ],
  32: [
    S("Recall percentage share", "Electric total over grand total of all locomotives.", "600/750×100"),
    S("Answer", "Electric share is:", "80%"),
  ],
  33: [
    S("Recall per-unit cost", "Divide spares cost by total locomotives (Electric + Diesel) per shed.", "Cost per loco = spares/total"),
    S("Compare", "GZB 0.30, BSL 0.30, ET 0.34, TKD 0.28, LGD 39/140 ≈ 0.279 (₹ Cr).", "Lowest is LGD"),
  ],
  34: [
    S("Recall totals", "Sum Electric and Diesel columns separately.", "Electric 600; Diesel 150"),
    S("Subtract", "600 − 150.", "450"),
  ],
  35: [
    S("Recall budget share", "New ET cost over the unchanged total budget.", "Share = new ET/total×100"),
    S("Substitute", "ET falls to 45.9; total stays 225.", "45.9/225×100 = 20.4%"),
  ],
  36: [
    S("Recall pie-chart counts", "Count = angle/360° × 2,400 wagons.", "Coal 720; Cement 360"),
    S("Subtract", "720 − 360.", "360"),
  ],
  37: [
    S("Recall angle share", "Combined percentage is combined angle over 360°.", "(63+63)/360×100"),
    S("Answer", "Food Grains + Fertilizers share:", "35%"),
  ],
  38: [
    S("Recall tonnage ratio", "Multiply each wagon count by its load, then simplify.", "Coal 43,200 t; Iron Ore 31,200 t"),
    S("Simplify", "Divide both by 2,400.", "18 : 13"),
  ],
  39: [
    S("Recall the empirical tail", "About 2.5% lies above μ + 2σ.", "Tail above +2σ ≈ 2.5%"),
    S("Locate 13,600", "13,600 = 12,000 + 2×800 = μ + 2σ.", "Exceeding share = 2.5%"),
  ],
  40: [
    S("Recall inclusion–exclusion (2 sets)", "Both = Signal + Track + Neither − total.", "Both = 105+95+30−180"),
    S("Answer", "Apprentices passing both tests:", "50"),
  ],
  41: [
    S("Recall percentage and ratio splits", "Coal takes 55% of 800; the remaining 360 split 5 : 4.", "Cement = 4/9×360"),
    S("Answer", "Cement rakes:", "160"),
  ],
  42: [
    S("Recall above-threshold counts", "Apply each above-line percentage to its commodity total.", "308+120+136"),
    S("Answer", "Rakes above y = 45 km/h:", "564"),
  ],
  43: [
    S("Recall complementary counts", "Iron Ore on/below the line is 40% of its 200 rakes.", "308 : 80"),
    S("Simplify", "Divide by 4.", "77 : 20"),
  ],
  44: [
    S("Recall technician-days", "Total work in technician-days is conserved across team sizes.", "Work = technicians×days"),
    S("Test statement I", "8×18 = 144 technician-days; 144/12 = 12 days.", "I alone suffices"),
    S("Test statement II", "4 technicians do 1/3 in 12 days, again 144 technician-days.", "II alone also suffices"),
  ],
  45: [
    S("Recall ranking chains", "Exactly one tree exceeds M, and that tree is N.", "M shorter than only one tree"),
    S("Test statement I", "Every other tree is below M, so N is tallest.", "I alone suffices"),
    S("Test statement II", "V taller than T places neither at the top.", "II alone is not sufficient"),
  ],
  46: [
    S("Recall digit equations", "Let digits be a (tens) and b (units): sum and reversal difference.", "a+b;  9(b−a)"),
    S("Test each statement", "Sum 11 alone and reversed − N = 27 alone each leave many numbers.", "Neither alone suffices"),
    S("Combine", "a + b = 11 and b − a = 3 give a = 4, b = 7.", "N = 47; both needed"),
  ],
  47: [
    S("Recall direction coordinates", "Place P at the origin and follow east/south/west steps.", "P(0,0) → R(12,0) → S(12,−12) → Q(0,−12)"),
    S("Test each statement", "I never mentions Q; II never relates Q to P.", "Neither alone suffices"),
    S("Combine", "Q shares P's longitude, 12 km south.", "Both together suffice (South)"),
  ],
  48: [
    S("Recall cylinder relations", "CSA = 2πrh and volume = πr²h; together r(13 − r) follows from CSA 264.", "r(13−r) = 42"),
    S("Solve together", "r² − 13r + 42 = 0 gives r = 6 (h = 7) or r = 7 (h = 6).", "Volumes 792 or 924 cm³"),
    S("Answer", "Two volumes remain possible, so:", "Both together are NOT sufficient"),
  ],
  49: [
    S("Recall circular seating", "Place P three left-steps from Q, B two right-steps from Q, and C three left-steps from O.", "Fix cyclic distances"),
    S("Build the order", "Round the table: B–C–P–D–O–Q–R (D next to O).", "Order fixed"),
    S("Read third right of R", "Three right-steps from R reach:", "P"),
  ],
  50: [
    S("Recall circular seating", "Q is three left-steps from N and M is two left-steps from R, with L and M flanking N.", "Fix cyclic distances"),
    S("Build the order", "Round the table: K–R–Q–P–L–N–M (K not next to Q).", "Order fixed"),
    S("Count from P's right", "Right-steps from P pass L and N before M.", "Two people between"),
  ],
  51: [
    S("Recall circular seating", "Use the counted-from-right distances for D (from B) and E (from C), with D right of C and F right of A.", "Fix cyclic distances"),
    S("Build the order", "Round the table: A–F–E–B–G–C–D.", "Order fixed"),
    S("Read left neighbours", "Immediate left neighbours of G and A are:", "B and D"),
  ],
  52: [
    S("Recall square-table seats", "P is a corner second right of R; U is third left of P, with S between U and Q and W opposite R.", "Fix relative seats"),
    S("Build the clockwise order", "P–T–W–Q–S–U–R–V round the table (T not next to R).", "Order fixed"),
    S("Count clockwise from V", "Clockwise from V: P, T, W, Q precede S.", "Four people between"),
  ],
  53: [
    S("Recall floor positions", "D = 1 and one person between D and C put C on floor 3.", "C = 3"),
    S("Place Q, O and P", "Q below C with two between Q and P, and O three above C.", "Floors D–Q–C–N–P–O"),
    S("Read above N", "P and O live above N:", "Two"),
  ],
  54: [
    S("Recall floor parity and gaps", "L is even (not 4) three floors from E; D is odd (not 1) three floors from N, with F below D.", "Try the even options for L"),
    S("Build the floors", "Bottom-to-top: M–N–E–F–D–L.", "Order fixed"),
    S("Read above M", "Immediately above M is:", "N"),
  ],
  55: [
    S("Recall stack positions", "Three above N puts N fourth; one between H and N and three between H and A with A above N.", "N = 4th from bottom"),
    S("Build the stack", "Bottom-to-top: G–H–C–N–R–A–J (C above G, J away from H).", "Order fixed"),
    S("Count above H", "Five boxes sit above H:", "5"),
  ],
  56: [
    S("Recall floor positions", "S = 5 forces X = 6; only U below Y forces Y = 2 and U = 1.", "U–Y at the bottom"),
    S("Place Z", "Z is even among the remaining floors, so Z = 4.", "Floors U–Y–T–Z–S–X"),
    S("Count below Z", "U, Y and T live below Z:", "Three"),
  ],
  57: [
    S("Recall inclusion–exclusion", "For three sets, union = sum of singles − sum of pairs + triple.", "|A∪B∪C| = ΣA − Σpairs + all"),
    S("Find the union", "Substitute the survey values.", "140+110+80−45−35−30+15 = 235"),
    S("Subtract from the total", "250 commuters were surveyed.", "250 − 235 = 15"),
  ],
  58: [
    S("Recall only-one regions", "Only Suburban = Suburban − (Sub&Metro only) − (Sub&Feeder only) − all three.", "140 − 30 − 15 − 15"),
    S("Answer", "Only-Suburban commuters:", "80"),
  ],
  59: [
    S("Recall totals by quarter", "Add each quarter's revenue across the five zones.", "Q1 = 2,000;  Q3 = 2,400"),
    S("Find the increase", "(2,400 − 2,000)/2,000×100.", "20%"),
  ],
  60: [
    S("Recall allocation share", "15% of the Q4 total across all zones.", "Q4 total = 2,250"),
    S("Apply 15%", "0.15 × 2,250.", "₹337.5 Cr"),
  ],
  61: [
    S("Recall the logic rules", "Test each triple against the biconditional, the at-least-one condition and the implication.", "R1 ⇔ ¬R2;  R3 ⇒ R1"),
    S("Test the options", "(1, 0, 1) and (0, 1, 0) both satisfy every condition; (1, 1, 0) breaks the biconditional.", "Both listed triples work"),
  ],
  62: [
    S("Recall chained universals", "Spoons ⊂ forks ⊂ cups, and spoon-plates exist.", "Spoons = plates ⊂ forks ⊂ cups"),
    S("Test the conclusions", "Those spoon-plates are both forks and cups.", "Both follow"),
  ],
  63: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "Turtle-rabbits are not eagles, but other turtles could be.", "I does not follow"),
    S("Test conclusion II", "Pigs and eagles are both merely disjoint from rabbits; they need not overlap.", "II does not follow"),
  ],
  64: [
    S("Recall clock coincidence", "Hands coincide every 720/11 minutes; from 7:00 the gap is 210° at 5.5°/min gain.", "Minutes = 210/5.5"),
    S("Convert to a mixed time", "210/5.5 = 420/11 = 38 2/11 minutes past 7.", "7:38 2/11"),
  ],
  65: [
    S("Recall odd days", "Count leap days between 15 Aug 2026 and 15 Aug 2030 (29 Feb 2028).", "Odd days = 4 years + 1 leap"),
    S("Advance from Saturday", "Saturday + 5 days.", "Thursday"),
  ],
  66: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Gates only cut congestion if they process passengers faster.", "I is implicit"),
    S("Test assumption II", "Advice only works if commuters read notices and may follow it.", "II is implicit; both are implicit"),
  ],
  67: [
    S("Recall the operators", "# daughter, + mother, % father: decode the chain left to right.", "G # N + V % K # T"),
    S("Build the chain", "G is N's daughter; N is V's mother; V fathers K with T.", "G and V are siblings; T is V's wife"),
    S("Answer", "How T is related to G:", "Brother's wife"),
  ],
  68: [
    S("Recall the family method", "Brothers share parents: Qb, as Lg's brother, is Dv's son.", "Qb is Dv's son"),
    S("Relate Jq to Dv", "Jq is Qb's daughter, i.e. Dv's son's child.", "Son's daughter"),
  ],
  69: [
    S("Recall chained statements", "Relay-switches exist, and no switch is a circuit.", "Some relays are switches"),
    S("Test the conclusions", "Relay-switches are relays not circuits (II); switches need not be signals and signals may be circuits (I, III fail).", "Only II follows"),
  ],
  70: [
    S("Recall the assumption test", "An assumption is implicit if the decision's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Extra buses presuppose monsoon disruption of normal dispersal.", "I is implicit"),
    S("Test assumption II", "Buses only ease crowding if enough passengers use them.", "II is implicit; both are implicit"),
  ],
  71: [
    S("Recall the main-idea rule", "The main idea is the passage's central claim, not a detail.", "Main idea = central claim"),
    S("Trace the passage", "Local time was harmless until single-track railways made uniform time a safety necessity.", "Standardized time necessary"),
    S("Match", "Single-track operations made standardized time zones necessary.", "Option B"),
  ],
  72: [
    S("Recall the detail rule", "Find why small offsets mattered little before railways.", "Locate the reason"),
    S("Read it", "Travel was primarily local, so small offsets had limited impact.", "Option C"),
  ],
  73: [
    S("Recall the application rule", "Apply the passage's lesson to high-frequency express services.", "Synchronise time first"),
    S("Match", "Synchronizing all stations to a uniform standard before increasing frequency.", "Option A"),
  ],
  74: [
    S("Recall the structure question", "Name how the passage develops its point.", "Contrast → necessity"),
    S("Match", "Contrast of pre-railway timekeeping with railway safety needs.", "Option A"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Informative, analytical explanation without satire or alarm.", "Informative and analytical"),
  ],
  76: [
    S("Recall the purpose rule", "The purpose covers mechanism, benefits and the receptivity condition.", "Purpose = works + benefits + limit"),
    S("Trace it", "Motors regenerate energy, friction braking wastes it as heat, and feedback needs receptivity.", "Option A"),
  ],
  77: [
    S("Recall the detail rule", "Find what friction braking does to kinetic energy.", "Locate the fate of KE"),
    S("Read it", "It is converted into heat and contributes to brake-pad wear.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Apply the receptivity condition to a quiet stretch with no nearby train.", "Nothing absorbs returned power"),
    S("Match", "Lack of immediate grid receptivity or storage.", "Option A"),
  ],
  79: [
    S("Recall the function question", "Ask what the final sentence adds.", "Practical limitation"),
    S("Read it", "It limits how much regenerated energy can be captured.", "Option A"),
  ],
  80: [
    S("Recall the vocabulary-in-context rule", "Use the passage's usage: returned energy must be taken in by grid or storage.", "Plug in each option"),
    S("Match", "Capacity or readiness to take in and use something.", "Option A"),
  ],
  81: [
    S("Recall the analogy rule", "Find the fixed shifts in the two given pairs.", "Letters +3/+4; number +3"),
    S("Verify", "T→W, N→R, 13→16 and K→N, E→I, 18→21 all match.", "Consistent"),
    S("Apply to VP 26", "V+3=Y, P+4=T, 26+3=29.", "YT 29"),
  ],
  82: [
    S("Recall the rotation pattern", "Each step moves the first letter to the end (left rotation), in both examples.", "Rotate left by 1 each step"),
    S("Apply to BALD", "BALD → ALDB → LDBA.", "BALD – ALDB – LDBA"),
  ],
  83: [
    S("Recall the number rule", "Compare the two pairs for one operation.", "18→59; 27→86"),
    S("Find the rule", "Both are ×3+5.", "Rule = 3n+5"),
    S("Apply to 37", "37 × 3 + 5.", "116"),
  ],
  84: [
    S("Recall the set pattern", "Second and third terms fall by fixed amounts from the first.", "x, x−120, x−180"),
    S("Verify", "336→216→156 and 379→259→199 both fit.", "Pattern holds"),
    S("Test the options", "Only (412, 292, 232) drops by 120 then 60.", "(412, 292, 232)"),
  ],
  85: [
    S("Recall the number-pair rule", "Compare the two pairs for one operation.", "7→56; 9→90"),
    S("Find the rule", "7 × 8 = 56 and 9 × 10 = 90, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 11", "11 : 11×12.", "11 : 132"),
  ],
  86: [
    S("Recall differences", "Subtract consecutive terms: 1, 8, 27, 64.", "Differences are cubes 1³,2³,3³,4³"),
    S("Next difference", "5³ = 125.", "119+125 = 244"),
  ],
  87: [
    S("Recall the cluster rule", "Track the three letters and the number separately.", "Letters +3; number −5"),
    S("Apply", "Y→B (wrap), V→Y, X→A (wrap), 36−5=31.", "BYA 31"),
  ],
  88: [
    S("Recall the cluster rule", "Each letter retreats by 1 each step; the number rises by 5.", "Letters −1; number +5"),
    S("Apply", "B→A, D→C, B→A, 100+5=105.", "ACA 105"),
  ],
  89: [
    S("Recall differences", "Subtract consecutive terms: −125, −64, −27, −8.", "Differences are descending cubes"),
    S("Next difference", "−1³ = −1.", "101−1 = 100"),
  ],
  90: [
    S("Recall the cluster rule", "First letter +3, number ×2, last letter +4 each step.", "Letters +3/+4; number ×2"),
    S("Apply", "K→N, 16×2=32, P→T.", "N32T"),
  ],
  91: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find mobile", "Mobile is in both sentences; gf ed ls ∩ sq gf tf = gf.", "gf"),
  ],
  92: [
    S("Recall common letters/digits", "Letters in both words take the digits common to both codes.", "Common ↔ common"),
    S("Isolate T", "M, I, E are common and account for 9, 5, 4; TIME's leftover digit is 2.", "T = 2"),
  ],
  93: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find kids", "Kids is in both sentences; pu rs bp ∩ rs gu xc = rs.", "rs"),
  ],
  94: [
    S("Recall common letters/digits", "Letters in both words take the digits common to both codes.", "Common ↔ common"),
    S("Isolate D", "LITE and EDIT share I, T, E with digits 1, 5, 2; EDIT's leftover digit is 4.", "D = 4"),
  ],
  95: [
    S("Recall alternating shifts", "With the corrected example RAIL → TYKJ, shifts alternate +2, −2.", "Shifts +2, −2, +2, −2"),
    S("Apply to POST", "P→R, O→M, S→U, T→R.", "RMUR"),
  ],
  96: [
    S("Recall ranking chains", "T5 > T4 > T1 > T2 > T3 > T6 from the clues.", "Order by tonnage"),
    S("Read third highest", "Third from the top is:", "T1"),
  ],
  97: [
    S("Recall ranking chains", "T > V > U > P, with R fifth and S, Q below R.", "Place all seven"),
    S("Count above U", "Only T and V score more than U.", "Two"),
  ],
  98: [
    S("Recall line positions", "Shatabdi3 with two between puts Humsafar6; Duronto immediately West is5.", "Lines 5–6 fixed"),
    S("Place the rest", "Garib Rath east of Rajdhani, neither on line1, leaves Sampark Kranti on line 1.", "Sampark Kranti"),
  ],
  99: [
    S("Recall chronological order", "W is 4th (1998); U is three slots away and K takes 2005, so U is first.", "U–Y–X–W–…"),
    S("Place the rest", "Y follows U, V then Z after W, leaving X third.", "X = 1996"),
  ],
  100: [
    S("Recall west–east order", "C2 is first; C1–C3 adjacent with C5 three slots from C3 and C4 between C3 and C6.", "Fix the chain"),
    S("Read the east end", "West-to-East C2–C1–C3–C4–C6–C5 puts C5 last.", "C5"),
  ],
}
