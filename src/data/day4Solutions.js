// Formula-first, reference-style solutions for Day 4 (Revised Edition): titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const DAY4_SOLUTIONS = {
  1: [
    S("Recall the watt", "Power is energy per unit time; write the joule in base units.", "Watt = J/s = kg·m²/s³"),
    S("Compare the jumps", "Joule is energy, newton is force and pascal is pressure.", "Only watt fits"),
    S("Answer", "kg·m²/s³ is:", "Watt"),
  ],
  2: [
    S("Recall density", "Density is mass divided by volume; relative density compares it with water.", "ρ = m/V"),
    S("Find the density", "Use m = 5.4 kg and V = 2 × 10⁻³ m³.", "ρ = 5.4/0.002 = 2,700 kg/m³"),
    S("Divide by water density", "Water density is 1,000 kg/m³.", "2,700/1,000 = 2.7"),
  ],
  3: [
    S("Recall work at an angle", "Only the force component along the motion does work: F·cosθ times distance.", "W = Fs·cosθ"),
    S("Substitute", "F = 50 N, s = 6 m, θ = 60° with cos60° = 0.5.", "W = 50×6×0.5 = 150 J"),
  ],
  4: [
    S("Recall kinetic energy", "KE depends on mass and the square of speed.", "KE = ½mv²"),
    S("Substitute", "Use m = 1,200 kg and v = 15 m/s.", "KE = ½×1,200×225"),
    S("Convert to kilojoules", "Divide by 1,000.", "135,000 J = 135 kJ"),
  ],
  5: [
    S("Recall limiting friction", "Maximum static friction is μs times the normal reaction mg.", "fmax = μs·mg"),
    S("Substitute", "Use μs = 0.24, m = 25 kg and g = 10 m/s².", "f = 0.24×25×10"),
    S("Answer", "The maximum static friction is:", "60 N"),
  ],
  6: [
    S("Recall average velocity", "Average velocity uses net displacement (a vector), not total distance.", "vavg = displacement/time"),
    S("Find the displacement", "12 km East cancels 12 km West.", "Displacement = 0"),
    S("Answer", "Average velocity is:", "0 km/h"),
  ],
  7: [
    S("Recall relative velocity", "For opposite directions, relative speed is the sum of speeds.", "vrel = v₁+v₂"),
    S("Substitute", "80 km/h North and 50 km/h South.", "80+50 = 130 km/h"),
  ],
  8: [
    S("Recall heat capacity", "Heat to raise temperature is mass times specific heat times temperature rise.", "Q = mcΔT"),
    S("Find the rise", "ΔT = 60 − 20 = 40 °C.", "ΔT = 40 °C"),
    S("Substitute and convert", "Use m = 1.5 kg and c = 4,200 J/kg·°C.", "Q = 1.5×4,200×40 = 252 kJ"),
  ],
  9: [
    S("Recall parallel circuits", "Each branch sees the full voltage; branch currents add.", "Itotal = V/R₁+V/R₂"),
    S("Find each branch current", "12/4 = 3 A and 12/6 = 2 A.", "3+2 = 5.0 A"),
  ],
  10: [
    S("Recall mechanical advantage", "For a lever, MA is effort arm divided by load arm.", "MA = effort arm/load arm"),
    S("Substitute", "Arms are 1.8 m and 0.3 m.", "MA = 1.8/0.3 = 6"),
  ],
  11: [
    S("Recall average power", "Power is work divided by time; lifting work is mgh.", "P = mgh/t"),
    S("Find the work", "Use m = 600 kg, g = 10 m/s² and h = 10 m.", "W = 600×10×10 = 60,000 J"),
    S("Divide by time", "Over 30 seconds, in kilowatts.", "60,000/30 = 2 kW"),
  ],
  12: [
    S("Recall Kelvin conversion", "Celsius equals Kelvin minus 273.", "°C = K−273"),
    S("Substitute", "Reading is 310 K.", "310−273 = 37°C"),
  ],
  13: [
    S("Recall modular arithmetic", "Replace 2 by −1 modulo 3 and use the even power.", "2 ≡ −1 (mod 3)"),
    S("Raise to the power", "(−1)^20 = 1 for an even exponent.", "Remainder = 1"),
  ],
  14: [
    S("Recall the HCF–LCM product rule", "For two numbers, product equals HCF times LCM.", "a×b = HCF×LCM"),
    S("Substitute", "HCF = 6, LCM = 180 and one number is 36.", "Other = 6×180/36"),
    S("Answer", "The other number is:", "30"),
  ],
  15: [
    S("Recall ratio chaining", "Make the middle term equal in both ratios, then read off all three.", "A : B : C with B = 12"),
    S("Scale", "A : B = 3 : 4 becomes 9 : 12; B : C = 6 : 5 becomes 12 : 10.", "9 : 12 : 10"),
  ],
  16: [
    S("Recall totals from averages", "Total = average × count, before and after removal.", "Total = average × count"),
    S("Find the remaining total", "288 − (24 + 40) = 224 over 7 numbers.", "224/7"),
    S("Answer", "The remaining average is:", "32"),
  ],
  17: [
    S("Recall percentage score", "Percentage is obtained marks over maximum marks times 100.", "% = (marks/maximum)×100"),
    S("Substitute", "432 out of 600.", "432/600×100 = 72%"),
  ],
  18: [
    S("Recall successive changes", "Selling price is CP marked up 25%, then discounted 10%.", "SP = CP×1.25×0.90"),
    S("Find the profit", "SP = 1.125 CP exceeds CP by 0.125 CP.", "12.5% profit"),
  ],
  19: [
    S("Recall time = distance/speed", "The faster trip takes 0.5 hour less over the same 360 km.", "360/x − 360/(x+10) = 0.5"),
    S("Simplify", "Rearranging gives x² + 10x = 7,200.", "x = 80 km/h"),
  ],
  20: [
    S("Recall work rates", "Daily work is the reciprocal of days; add rates for together work.", "Rate = 1/d₁+1/d₂"),
    S("Find the combined rate", "1/12 + 1/18 = 5/36 per day.", "Rate = 5/36"),
    S("Scale to 5/6 of the job", "(5/6) ÷ (5/36).", "6 days"),
  ],
  21: [
    S("Recall the squaring identity", "For a minus form, (x − 1/x)² = x² + 1/x² − 2.", "(x−1/x)² = x²+1/x²−2"),
    S("Substitute", "Use x − 1/x = 4.", "x²+1/x²−2 = 16"),
    S("Answer", "Add 2 to both sides.", "18"),
  ],
  22: [
    S("Recall infinite solutions", "Two lines coincide when coefficients are proportional, including constants.", "a₁/a₂ = b₁/b₂ = c₁/c₂"),
    S("Match the ratios", "4/2 = 2 and 14/7 = 2, so k/3 must equal 2.", "k = 6"),
  ],
  23: [
    S("Recall the AP sum formula", "Sum of n terms is n/2 times twice the first term plus (n−1) times the common difference.", "Sₙ = n/2[2a+(n−1)d]"),
    S("Identify a, d, n", "a = 5, d = 4, n = 20.", "S₂₀ = 20/2[10+19×4]"),
    S("Calculate", "10 × 86.", "860"),
  ],
  24: [
    S("Recall the exterior angle theorem", "An exterior angle equals the sum of the two opposite interior angles.", "Exterior = A+B"),
    S("Substitute", "A = 50° and B = 65°.", "115°"),
  ],
  25: [
    S("Recall the 5-12-13 triangle", "sin θ = 5/13 with θ acute gives cos θ = 12/13.", "cos θ = 12/13"),
    S("Find sec and tan", "sec = 13/12 and tan = 5/12.", "Sum = 18/12"),
    S("Simplify", "Divide by 6.", "3/2"),
  ],
  26: [
    S("Recall cone total surface area", "TSA is curved area πrl plus base πr², i.e. πr(r + l).", "TSA = πr(r+l)"),
    S("Substitute", "Use r = 7 cm, l = 13 cm and π = 22/7.", "TSA = (22/7)×7×20 = 440 cm²"),
  ],
  27: [
    S("Recall at-least-one probability", "Subtract the no-heads outcome from the whole sample space.", "P = 1−P(no head)"),
    S("Substitute", "Only TT (1 of 4 outcomes) has no head.", "1−1/4 = 3/4"),
  ],
  28: [
    S("Recall the median rule", "Sort the data; for an odd count the median is the middle value.", "Median = middle value"),
    S("Sort", "7, 12, 15, 18, 21, 25, 31.", "Middle (4th) = 18"),
  ],
  29: [
    S("Recall mixture percentage", "Milk stays fixed; added water raises both water and total.", "(8+x)/(40+x) = 25%"),
    S("Solve for x", "8 litres of water initially; 32 + 4x = 40 + x gives 3x = 8.", "x ≈ 2.67 L"),
  ],
  30: [
    S("Recall successive change", "Multiply the factors instead of adding percentages.", "Net factor = 0.90×1.10"),
    S("Substitute", "Cut 10%, then raise 10%.", "0.99 → 1% decrease"),
  ],
  31: [
    S("Recall percentage and ratio splits", "Train A takes 40% of 12,000; the rest splits 5 : 4 between B and C.", "Rest = 12,000−4,800 = 7,200"),
    S("Share the remainder", "9 parts of 800 each; B takes 5 parts.", "B = 5×800 = 4,000"),
  ],
  32: [
    S("Recall Sleeper = total − AC", "Train A sleeper is 75% of its total; Train C sleeper is total minus its AC count.", "A-sleeper = 3,600; C-sleeper = 2,400"),
    S("Subtract", "3,600 − 2,400.", "1,200"),
  ],
  33: [
    S("Recall totals across trains", "Add AC and Sleeper counts over all three trains, then simplify.", "AC = 3,200; Sleeper = 8,800"),
    S("Simplify the ratio", "Divide both totals by 800.", "4 : 11"),
  ],
  34: [
    S("Recall percentage share", "AC share of Train B is its AC count over its total.", "1200/4000×100"),
    S("Answer", "The percentage is:", "30%"),
  ],
  35: [
    S("Recall pie-chart angles", "Central angle is the share of the total times 360°.", "Angle = (value/total)×360°"),
    S("Substitute", "Gamma 63 out of total revenue 490.", "63/490×360° ≈ 46.3°"),
  ],
  36: [
    S("Recall percentage change", "Revised value = old × (1 ± change).", "New = Old×(1±change)"),
    S("Revise both revenues", "BET +15%: 105 × 1.15; DEL −10%: 126 × 0.90.", "120.75 and 113.4"),
    S("Simplify the ratio", "Both scales share the factor 1.05.", "115 : 108"),
  ],
  37: [
    S("Recall the complement percent", "Delayed share is 100% minus the on-time rate.", "Delayed% = 100−86 = 14%"),
    S("Apply to EPS passengers", "14% of 160,000 daily passengers.", "22,400"),
  ],
  38: [
    S("Recall weighted average", "Total revenue divided by total passengers, scaled per 1,000 passengers.", "Per-1000 = total revenue/(total passengers/1000)"),
    S("Substitute", "₹490 lakhs over 700 groups of 1,000 passengers.", "49,000,000/700 = ₹70,000"),
  ],
  39: [
    S("Recall percentage increase", "Increase over the starting value, as a percentage.", "Increase% = (final−initial)/initial×100"),
    S("Substitute", "January 12.4 MT to June 17.5 MT.", "5.1/12.4×100 ≈ 41.1%"),
  ],
  40: [
    S("Recall the median rule", "Sort the six loads; the median averages the two middle values.", "Median = mean of middle pair"),
    S("Sort and average", "Sorted middle pair is 14.2 and 15.8.", "(14.2+15.8)/2 = 15.00 MT"),
  ],
  41: [
    S("Recall the average rule", "Average the three Q1 monthly loads.", "(Jan+Feb+Mar)/3"),
    S("Substitute", "(12.4 + 14.2 + 15.8)/3 = 42.4/3.", "≈14.13 MT"),
  ],
  42: [
    S("Recall quarterly totals", "Add Apr–Jun and Jan–Mar loads, then subtract.", "Q2 − Q1"),
    S("Substitute", "Q2 = 47.4 MT; Q1 = 42.4 MT.", "47.4−42.4 = 5.0 MT"),
  ],
  43: [
    S("Recall the conditional percentage", "Restrict the denominator to heavy runs (x > 30).", "% = Q-I/(Q-I+Q-IV)×100"),
    S("Count heavy runs", "Quadrants I and IV.", "140 + 60 = 200"),
    S("Calculate", "140 of the 200 heavy runs used y > 4.", "140/200×100 = 70%"),
  ],
  44: [
    S("Recall fuel cost over a journey", "Fuel used is consumption per km times distance; price the difference.", "Cost diff = (5.2−3.2)×250×90"),
    S("Substitute", "Average fuels 5.2 (Q-I) and 3.2 (Q-III) L/km over 250 km at ₹90/L.", "500 L × ₹90 = ₹45,000"),
  ],
  45: [
    S("Recall the share rule", "Count runs with y ≤ 4 (Quadrants III and IV) over all 400 runs.", "% = (Q-III+Q-IV)/400×100"),
    S("Substitute", "160 + 60 = 220 runs.", "220/400×100 = 55%"),
  ],
  46: [
    S("Recall the empirical rule", "About 34% lies in each half between mean and ±1σ, and 47.5% between mean and ±2σ.", "P(μ−σ,μ) ≈ 34%; P(μ,μ+2σ) ≈ 47.5%"),
    S("Convert the bounds", "35 = 40 − 5 = μ − σ; 50 = 40 + 10 = μ + 2σ.", "z from −1 to +2"),
    S("Add the areas", "34% + 47.5%.", "81.5%"),
  ],
  47: [
    S("Recall the empirical tail", "About 2.5% lies above μ + 2σ.", "Tail above +2σ ≈ 2.5%"),
    S("Locate 50 minutes", "50 = 40 + 2×5 = μ + 2σ.", "z = +2"),
    S("Answer", "Percentage above 50 minutes is:", "2.5%"),
  ],
  48: [
    S("Recall Venn regions", "The counts list exclusive regions directly; R & C only excludes WiFi by definition.", "R&C only = 35"),
    S("Answer", "Passengers using only Reserved Seating and Catering:", "35"),
  ],
  49: [
    S("Recall at-least-one count", "Sum every exclusive region (only-regions, pair-only regions and all three).", "Union = Σ regions"),
    S("Add", "120+150+110+45+30+35+18.", "508"),
  ],
  50: [
    S("Recall at-least-two regions", "Add the three pair-only regions and the all-three region.", "45+30+35+18"),
    S("Answer", "Passengers using at least two amenities:", "128"),
  ],
  51: [
    S("Recall the sufficiency test", "Check whether each statement alone fixes a unique value.", "Unique value ⇒ sufficient"),
    S("Test statement I", "2x + 3 = 11 gives x = 4.", "I alone is sufficient"),
    S("Test statement II", "x² = 16 gives x = ±4, not unique for an integer.", "II alone is not sufficient"),
  ],
  52: [
    S("Recall ordering", "Chain the two comparisons to order all three.", "A > B > C"),
    S("Test each statement", "I leaves C unplaced; II leaves A unplaced.", "Neither alone suffices"),
    S("Combine", "A exceeds B, which exceeds C, so A is oldest.", "Both together are sufficient"),
  ],
  53: [
    S("Recall rectangle relations", "Perimeter gives length + breadth; area needs both sides.", "l+b = perimeter/2;  Area = l×b"),
    S("Test each statement", "Perimeter alone or length alone leaves the other side free.", "Neither alone suffices"),
    S("Combine", "Breadth = 14 − 8 = 6 cm.", "Area = 48 cm²"),
  ],
  54: [
    S("Recall divisibility by 12", "A number divisible by both 3 and 4 is divisible by 12.", "3|n and 4|n ⇒ 12|n"),
    S("Test each statement", "Divisible by 4 alone allows 8; by 3 alone allows 6.", "Neither alone suffices"),
    S("Combine", "Both together guarantee divisibility by 12.", "Both together are sufficient"),
  ],
  55: [
    S("Recall circular seating", "Facing the centre, right is anticlockwise and left is clockwise; opposite is three seats away.", "Opposite = +3 seats (6 seats)"),
    S("Place P, S and Q", "P opposite S; Q immediate right of P.", "P–…–S with Q next to P on the right"),
    S("Place T, U and R", "T between S and U (immediate neighbours), leaving R opposite P's other side.", "Order P–U–T–S–R–Q"),
    S("Read opposite Q", "Three seats from Q around the circle:", "T"),
  ],
  56: [
    S("Recall row positions", "Five facing North: centre is position 3, immediate left is position 2.", "Centre = 3rd"),
    S("Place C and A", "C = 3 and A immediately left of C.", "A = 2nd from left"),
  ],
  57: [
    S("Recall floor numbering", "Place each named floor, then read the one remaining floor.", "Floors 1–6"),
    S("Place the named residents", "C1, D3, B4 (above D), E5, A6.", "Remaining floor 2"),
    S("Answer", "Floor 2 holds:", "F"),
  ],
  58: [
    S("Recall stack positions", "Immediately below position 7 is position 6.", "Below = position − 1"),
    S("Place Q", "Q is immediately below P at position 7.", "Q = position 6"),
  ],
  59: [
    S("Recall month order", "Months run Jan–Jun in sequence; M is Feb and N follows immediately.", "Feb + 1 month"),
    S("Answer", "N joins in:", "March"),
  ],
  60: [
    S("Recall rank conversion", "Rank from right = total − rank from left + 1.", "Right = N − Left + 1"),
    S("Substitute", "N = 15, left rank 6.", "15 − 6 + 1 = 10th"),
  ],
  61: [
    S("Recall truth-teller/liar consistency", "A truth-teller's statement is true and a liar's statement is false; test assignments.", "Statement truth = speaker type"),
    S("Test A truthful", "A true forces B liar, then B's claim forces C liar, contradicting C's claim.", "A cannot be truthful"),
    S("Test A liar", "Then B is truthful, B's claim makes C truthful, and C's 'different types' claim holds.", "A liar, B & C truthful"),
    S("Answer", "Definitely true is:", "B is a Truth-teller and A is a Liar"),
  ],
  62: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Test conclusion I", "Sensors are relays and no sensor is a lamp, so some relays are not lamps.", "I follows"),
    S("Test conclusion II", "The signal-lamps are not sensors; signals need not overlap relays.", "II does not follow"),
  ],
  63: [
    S("Recall universal chains", "Track-bridges are tunnels, since all bridges are tunnels, and no tunnel is a station.", "Some tracks ⊂ tunnels"),
    S("Test conclusion I", "Non-bridge tracks could still be stations, so 'no track' is not forced.", "I does not follow"),
    S("Test conclusion II", "The track-bridges themselves are tracks that are not stations.", "Only II follows"),
  ],
  64: [
    S("Recall possibility conclusions", "A possibility follows if some arrangement satisfying the statements makes it true.", "No forbidding overlap ⇒ possible"),
    S("Test conclusion I", "A depot-yard element can be a point-junction without breaking any statement.", "I follows (possibility)"),
    S("Test conclusion II", "Junctions need not be yards or depots.", "II does not follow"),
  ],
  65: [
    S("Recall gaining clocks", "Gain accumulates linearly with elapsed true time.", "Gain = rate×hours"),
    S("Count the hours", "Mon 6 AM to Tue 6 PM is 36 hours = 12 three-hour blocks.", "12×5 = 60 min gained"),
    S("Add to true time", "True 6:00 PM plus 60 minutes.", "7:00 PM"),
  ],
  66: [
    S("Recall odd days", "Count days between the dates in leap year 2028.", "Odd days = days mod 7"),
    S("Count the interval", "26 Jan (day 26) to 15 Aug (day 228) is 202 days.", "202 mod 7 = 6"),
    S("Advance from Wednesday", "Wednesday + 6 days.", "Tuesday"),
  ],
  67: [
    S("Recall the assumption test", "An assumption is implicit if the statement's purpose needs it.", "Needed premise ⇒ implicit"),
    S("Test assumption I", "Restricting gates to high-footfall termini assumes they carry a disproportionate share.", "I is implicit"),
    S("Test assumption II", "'No benefit at all' at low-footfall stations is an extreme claim the statement never needs.", "II is not implicit"),
  ],
  68: [
    S("Recall the operators", "@ father, % sister, # mother, $ husband: decode the chain left to right.", "A @ B % C # D $ E"),
    S("Build the chain", "A fathers B and C; C mothers D; D is E's husband.", "E is the wife of C's child D"),
    S("Answer", "A child's wife is the mother's:", "Daughter-in-law"),
  ],
  69: [
    S("Recall the family method", "Follow the son link: Q is P's son and S is P's wife.", "Q is S's child"),
    S("Answer", "How Q is related to S:", "Son"),
  ],
  70: [
    S("Recall stack positions", "Timber = 1; Coal (even) sits immediately below Grain.", "Coal–Grain adjacent pair"),
    S("Test Coal at 4", "Then Grain5 and Cement3/Steel2 puts Cement adjacent to Coal — forbidden.", "Coal ≠ 4"),
    S("Place the rest", "Coal2–Grain3 leaves Steel4–Cement5.", "Position 4 = Steel"),
  ],
  71: [
    S("Recall the central-thesis rule", "The thesis is the passage's overall claim, not a detail.", "Thesis = overall claim"),
    S("Trace the passage", "Ports incubated hybrid culture; later rigid borders flattened that fluid world.", "Synthesis obscured by borders"),
    S("Match", "Pre-modern trade fostered synthesis later borders obscured.", "Option B"),
  ],
  72: [
    S("Recall the detail rule", "Find what imperial cartographies did.", "Locate the effect"),
    S("Read it", "They flattened fluid geography into competing spheres of influence.", "Option C"),
  ],
  73: [
    S("Recall the application rule", "Reflect negotiated exchange, not sealed civilizations.", "Shared techniques + inscriptions"),
    S("Match", "Pairing trade ledgers with shared boatbuilding and multilingual inscriptions.", "Option B"),
  ],
  74: [
    S("Recall the function question", "Ask what the final sentence adds to the argument.", "Generalization"),
    S("Read it", "It generalizes from port archives to how cultural authenticity forms.", "Option C"),
  ],
  75: [
    S("Recall the tone question", "Tone is the author's attitude from word choice.", "Tone = attitude"),
    S("Check the language", "Analytical interpretation of history without polemic or nostalgia.", "Analytical and interpretive"),
  ],
  76: [
    S("Recall the main-idea rule", "The main idea covers the trade-off and portfolio conclusion.", "Idea = trade-offs → portfolios"),
    S("Trace it", "Each technology is limited differently, so grids combine complementary assets.", "Option B"),
  ],
  77: [
    S("Recall the detail rule", "Find lithium-ion's duration limitation.", "Locate the constraint"),
    S("Read it", "Its cost scales nearly linearly with duration.", "Option B"),
  ],
  78: [
    S("Recall the application rule", "Match fast peaks and long lulls to complementary assets.", "Battery + long-duration storage"),
    S("Match", "Pairing battery storage for peaks with lower-cost multi-day/seasonal storage.", "Option B"),
  ],
  79: [
    S("Recall the relation question", "Ask how the diagnostic sentences set up the conclusion.", "Limitations → portfolio"),
    S("Read it", "Earlier sentences diagnose complementary limits motivating the portfolio.", "Option B"),
  ],
  80: [
    S("Recall the tone question", "Judge attitude from balanced trade-off language.", "Tone = attitude"),
    S("Match", "Pragmatic and measured.", "Option A"),
  ],
  81: [
    S("Recall the number rule", "Compare the pair for one operation.", "6→42"),
    S("Find the rule", "6 × 7 = 42, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 9", "9 × 10.", "90"),
  ],
  82: [
    S("Recall shift analogy", "Compare positions: A→F, C→H, E→J gives +5 each.", "Shifts +5, +5, +5"),
    S("Apply to PRT", "P+5=U, R+5=W, T+5=Y.", "UWY"),
  ],
  83: [
    S("Recall instrument analogies", "Match each instrument to the quantity it measures.", "Instrument : quantity measured"),
    S("Apply", "Barometer measures pressure; hygrometer measures humidity.", "Humidity"),
  ],
  84: [
    S("Recall the number rule", "Compare the pair for one operation.", "14→210"),
    S("Find the rule", "14 × 15 = 210, i.e. n × (n+1).", "Rule = n(n+1)"),
    S("Apply to 18", "18 × 19.", "342"),
  ],
  85: [
    S("Recall tethering-device analogies", "A string is the device that tethers and holds a kite.", "Kite held by string"),
    S("Match the boat's holding device", "An anchor holds (tethers) a boat, as a string holds a kite.", "Anchor"),
  ],
  86: [
    S("Recall the recurrence", "Test doubling-plus-one between consecutive terms.", "Next = 2×current+1"),
    S("Verify", "3→7→15→31→63 each follow ×2+1.", "Confirmed"),
    S("Apply", "63 × 2 + 1 = 127.", "127"),
  ],
  87: [
    S("Recall the cluster rule", "Track letters and numbers separately.", "Letters +3; numbers ×2+1"),
    S("Apply the letters", "K→N.", "N"),
    S("Apply the numbers", "23 × 2 + 1 = 47.", "N47"),
  ],
  88: [
    S("Recall multiplier patterns", "Divide consecutive terms: ×1.5, ×2.5, ×3.5.", "Multipliers +1 each step"),
    S("Next multiplier", "×4.5.", "157.5×4.5 = 708.75"),
  ],
  89: [
    S("Recall dual letter series", "Track first and second letters separately.", "First +2,+3,+4…; second −2,−3,−4…"),
    S("Apply the next steps", "First J+5=O; second Q−5=L.", "OL"),
  ],
  90: [
    S("Recall differences", "Subtract consecutive terms: 3, 7, 15, 31.", "Differences ×2+1"),
    S("Next difference", "31×2+1 = 63.", "58+63 = 121"),
  ],
  91: [
    S("Recall Caesar coding", "Compare positions: T→W, R→U, A→D, I→L, N→Q all advance by 3.", "Shift +3"),
    S("Apply to METRO", "M→P, E→H, T→W, R→U, O→R.", "PHWUR"),
  ],
  92: [
    S("Recall the common-word rule", "A word in two sentences shares their common code.", "Common word ↔ common code"),
    S("Find now and late", "Now = po (sentences 1–2); late = me (sentences 2–3).", "po, me"),
    S("Read train", "Sentence 2 leftovers give train:", "ru"),
  ],
  93: [
    S("Recall alphabetical positions", "Each letter's code is its position: A=1 … Z=26.", "Code = alphabet position"),
    S("Read TRACK", "T=20, R=18, A=1, C=3, K=11.", "20-18-1-3-11"),
  ],
  94: [
    S("Recall positional coding", "LAMP = 3147 and PALM = 7143 confirm L=3, A=1, M=4, P=7 by position.", "Base EAR = 518"),
    S("Apply the start rule", "E is a start vowel, replaced by 9.", "9 1 …"),
    S("Apply the end rule", "R is an end consonant; its digit 8 is repeated twice.", "9188"),
  ],
  95: [
    S("Recall alternating shifts", "R→S (+1), A→Z (−1, wrapping), I→J (+1), L→K (−1).", "Shifts +1, −1, +1, −1"),
    S("Apply to SAFE", "S→T, A→Z, F→G, E→D.", "TZGD"),
  ],
  96: [
    S("Recall rank conversion", "Convert Priya's right rank to a left rank.", "Left = 40−19+1 = 22"),
    S("Count between", "Positions 15–21 lie between Aarav (14) and Priya (22).", "22−14−1 = 7"),
  ],
  97: [
    S("Recall stack positions", "S = 1, R = 4, P = 5 (above R), V = 7.", "Fixed slots placed"),
    S("Place Q and T", "Q below R (positions 2–3) with T between Q and S forces Q3, T2.", "S1–T2–Q3–R4–P5"),
    S("Answer", "Position 2 holds:", "T"),
  ],
  98: [
    S("Recall ranking chains", "A > B > F > C > E, with F also above D.", "A > B > F > …"),
    S("Read 3rd best", "A and B precede F, and nothing else precedes F.", "F"),
  ],
  99: [
    S("Recall line positions", "P = 3rd, Q has two to its right (4th), S = 1st, R neighbours P.", "S–R–P–Q–?–?"),
    S("Read second from right", "Positions 5–6 hold T and U in either order.", "T or U"),
  ],
  100: [
    S("Recall interchange ranks", "After swapping, Ramesh takes Suresh's front rank of 17.", "Suresh front = 17"),
    S("Add both ranks", "Total = front rank + back rank − 1.", "17+12−1 = 28"),
  ],
}
