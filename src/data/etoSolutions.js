// Formula-first, reference-style solutions for the ETO mock test (ETO-2026-01):
// titled steps, explanatory line, centered working.
// Every solution opens with the governing formula/rule, then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const ETO_SOLUTIONS = {
  1: [
    S("Recall the RMS value", "For a pure sine wave, RMS is the peak divided by √2.", "Vrms = Vm/√2"),
    S("Substitute", "Vm = 325 V.", "325/√2 ≈ 230 V"),
  ],
  2: [
    S("Recall the average value", "For a pure sine wave, average is 2Vm/π.", "Vavg = 2Vm/π"),
    S("Substitute", "Vm = 325 V.", "≈ 207 V"),
  ],
  3: [
    S("Recall the peak factor", "Peak factor is peak divided by RMS value.", "Kp = Vm/Vrms"),
    S("Substitute", "For a sine wave Vm = √2·Vrms.", "Kp = 1.414"),
  ],
  4: [
    S("Recall phase relationships", "In a pure inductor the current lags the voltage by 90°.", "IL lags V by 90°"),
    S("Answer", "Inductive current:", "lags voltage by 90°"),
  ],
  5: [
    S("Recall inductive reactance", "Reactance grows with frequency and inductance.", "XL = 2πfL"),
    S("Substitute", "f = 50 Hz, L = 0.102 H.", "XL ≈ 32 Ω;  I = 100/32 ≈ 3.1 A"),
  ],
  6: [
    S("Recall capacitive reactance", "Reactance falls with frequency and capacitance.", "XC = 1/(2πfC)"),
    S("Substitute", "f = 50 Hz, C = 10 µF.", "XC ≈ 318 Ω"),
  ],
  7: [
    S("Recall series resonance", "At resonance XL = XC, so impedance is minimum (= R) and current is maximum.", "XL = XC;  Z = R"),
    S("Answer", "Power factor at resonance:", "unity (1.0)"),
  ],
  8: [
    S("Recall the resonant frequency", "Resonance occurs when inductive and capacitive reactances are equal.", "fr = 1/(2π√LC)"),
    S("Substitute", "L = 0.1 H, C = 1 µF.", "fr ≈ 503 Hz"),
  ],
  9: [
    S("Recall three-phase power", "Active power uses line voltage, line current and power factor.", "P = √3·VL·IL·cos φ"),
    S("Substitute", "400 V, 50 A, cos φ = 0.8.", "P ≈ 27.7 kW"),
  ],
  10: [
    S("Recall star-connection ratios", "In star, VL = √3·Vph and IL = Iph.", "VL = √3·Vph"),
    S("Substitute", "Vph = 230 V.", "VL ≈ 398 V"),
  ],
  11: [
    S("Recall series impedance", "Combine resistance with net reactance (XL − XC).", "Z = √[R²+(XL−XC)²]"),
    S("Substitute", "30 Ω with (80 − 30) Ω.", "Z ≈ 58.3 Ω"),
  ],
  12: [
    S("Recall power factor", "Power factor is resistance divided by impedance.", "cos φ = R/Z"),
    S("Substitute", "R = 6 Ω, X = 8 Ω → Z = 10 Ω.", "cos φ = 0.6"),
  ],
  13: [
    S("Recall Kirchhoff's laws", "KCL conserves charge at a node; KVL conserves energy around a loop.", "ΣI = 0;  ΣV = 0"),
    S("Answer", "Kirchhoff's Current Law (KCL) is based on:", "conservation of charge"),
  ],
  14: [
    S("Recall maximum power transfer", "Maximum power reaches the load when load resistance equals Thevenin resistance.", "RL = Rth"),
    S("Answer", "At maximum power transfer the efficiency is:", "50%"),
  ],
  15: [
    S("Recall time constants", "RC circuits use τ = RC; RL circuits use τ = L/R.", "τ = RC;  τ = L/R"),
    S("Substitute", "RC = 10 kΩ × 100 µF; L/R = 0.5/100.", "τ = 1 s;  0.005 s"),
  ],
  16: [
    S("Recall Gauss's law", "Net electric flux through a closed surface is set by the enclosed charge.", "Flux ∝ enclosed charge"),
    S("Answer", "Gauss's law relates electric flux to:", "enclosed charge"),
  ],
  17: [
    S("Recall the half-wave rectifier", "Output DC voltage is Vm/π for one diode.", "Vdc = Vm/π"),
    S("Substitute", "Vm = 300 V.", "Vdc ≈ 95.5 V"),
  ],
  18: [
    S("Recall the full-wave rectifier", "Output DC voltage is 2Vm/π for centre-tap or bridge rectifiers.", "Vdc = 2Vm/π"),
    S("Substitute", "Vm = 225 V.", "Vdc ≈ 143.2 V"),
  ],
  19: [
    S("Recall ripple frequency", "Half-wave ripple follows the supply; full-wave ripple doubles it.", "fr = f (half);  2f (full)"),
    S("Answer", "Ripple frequency of a full-wave rectifier on 50 Hz:", "100 Hz"),
  ],
  20: [
    S("Recall filter connections", "Capacitor filters connect in parallel; inductor (choke) filters connect in series.", "C parallel;  L series"),
    S("Answer", "A capacitor filter is connected:", "in parallel with the load"),
  ],
  21: [
    S("Recall the Zener regulator", "A Zener diode regulates in reverse breakdown, in parallel with the load.", "Reverse breakdown; parallel"),
    S("Answer", "A Zener diode voltage regulator operates in:", "reverse breakdown region"),
  ],
  22: [
    S("Recall cell arrangement", "Series adds voltage at constant Ah; parallel adds Ah at constant voltage.", "Series → V;  Parallel → Ah"),
    S("Substitute", "6 cells of 2 V, 100 Ah in series.", "12 V, 100 Ah"),
  ],
  23: [
    S("Recall lead-acid specific gravity", "Fully charged electrolyte ≈ 1.26–1.28; discharged ≈ 1.15.", "SG charged ≈ 1.26"),
    S("Answer", "Specific gravity of a fully charged cell:", "≈ 1.26"),
  ],
  24: [
    S("Recall charging precautions", "Charging wet cells releases hydrogen gas, so ventilation and no sparks are essential.", "H₂ released"),
    S("Answer", "The gas released during charging is:", "hydrogen"),
  ],
  25: [
    S("Recall ampere-hour efficiency", "Ah efficiency compares discharge Ah with charge Ah.", "ηAh = (Id·td)/(Ic·tc)×100"),
    S("Substitute", "Discharge 90 Ah for charge 100 Ah.", "ηAh = 90%"),
  ],
  26: [
    S("Recall watt-hour efficiency", "Watt-hour efficiency includes the voltage ratio.", "ηWh = ηAh × (Vd/Vc)"),
    S("Substitute", "90% × 1.9/2.3.", "≈ 74%"),
  ],
  27: [
    S("Recall moving-iron instruments", "Moving-iron instruments read RMS value on AC and DC; PMMC reads average on DC only.", "MI → RMS value"),
    S("Answer", "A moving-iron instrument measures:", "RMS value"),
  ],
  28: [
    S("Recall instrument types", "Dynamometer wattmeters work on AC and DC with a uniform scale.", "Dynamometer → AC & DC"),
    S("Answer", "The dynamometer wattmeter works on:", "both AC and DC"),
  ],
  29: [
    S("Recall ammeter range extension", "A low shunt in parallel extends range: Rsh = Rm/(m − 1), m = I/Im.", "Rsh = Rm/(m−1)"),
    S("Substitute", "Rm = 1 Ω, m = 50/1 = 50.", "Rsh ≈ 0.0204 Ω"),
  ],
  30: [
    S("Recall voltmeter range extension", "A high multiplier in series extends range: Rse = Rm(m − 1), m = V/Vm.", "Rse = Rm(m−1)"),
    S("Substitute", "Rm = 100 Ω, m = 10.", "Rse = 900 Ω"),
  ],
  31: [
    S("Recall the Megger", "A Megger measures high insulation resistance in MΩ using a high DC test voltage.", "Megger → insulation MΩ"),
    S("Answer", "Insulation resistance is measured with a:", "Megger"),
  ],
  32: [
    S("Recall CT safety", "A current transformer secondary must never be open-circuited while the primary is energized.", "Never open the CT secondary"),
    S("Answer", "Never open-circuit while energized:", "CT secondary"),
  ],
  33: [
    S("Recall bridge applications", "Wheatstone for medium resistance; Kelvin double bridge for very low resistance.", "Kelvin → very low R"),
    S("Answer", "Very low resistance is measured by:", "Kelvin double bridge"),
  ],
  34: [
    S("Recall the CRO", "A CRO measures voltage, phase difference (Lissajous figures) and frequency.", "CRO → V, phase, f"),
    S("Answer", "Phase difference is measured using:", "Lissajous figures on a CRO"),
  ],
  35: [
    S("Recall high-voltage transmission", "For P = V·I·cos φ, raising V cuts I, so I²R line loss falls sharply.", "Loss ∝ I²R"),
    S("Answer", "High-voltage transmission primarily reduces:", "I²R line losses"),
  ],
  36: [
    S("Recall shipboard power systems", "Merchant ships generate at 440 V / 60 Hz with an insulated neutral.", "440 V, 60 Hz"),
    S("Answer", "Standard shipboard generation:", "440 V / 60 Hz"),
  ],
  37: [
    S("Recall the refrigeration cycle", "Sequence: compressor → condenser → expansion valve → evaporator.", "4 components in sequence"),
    S("Answer", "Heat is absorbed from the cooled space in the:", "evaporator"),
  ],
  38: [
    S("Recall compressor protection", "High-pressure and low-pressure cutouts protect the compressor from unsafe pressures.", "HP/LP cutouts"),
    S("Answer", "The compressor is protected by:", "HP and LP cutouts"),
  ],
  39: [
    S("Recall the transformer EMF equation", "Induced EMF depends on frequency, turns and peak flux.", "E = 4.44·f·N·Φm"),
    S("Substitute", "f = 50 Hz, N = 500, Φm = 1 mWb.", "E = 111 V"),
  ],
  40: [
    S("Recall transformation ratio", "Voltage ratio equals turns ratio.", "K = V2/V1 = N2/N1"),
    S("Substitute", "V1 = 440 V, N2/N1 = 0.5.", "V2 = 220 V"),
  ],
  41: [
    S("Recall the turns-ratio voltage", "Secondary voltage scales with the turns ratio.", "V2 = V1×N2/N1"),
    S("Substitute", "230 V × 2000/500.", "V2 = 920 V"),
  ],
  42: [
    S("Recall transformer tests", "Open-circuit test finds core/iron losses; short-circuit test finds copper losses.", "OC → iron;  SC → copper"),
    S("Answer", "Core (iron) losses are found by:", "open-circuit test"),
  ],
  43: [
    S("Recall maximum efficiency", "Efficiency peaks when iron loss equals copper loss.", "Iron = Copper"),
    S("Answer", "Maximum efficiency occurs when:", "iron loss = copper loss"),
  ],
  44: [
    S("Recall the DC danger", "On DC, f = 0 so inductive reactance is zero and current surges destructively.", "f = 0 → XL = 0"),
    S("Answer", "A transformer must never be connected to:", "DC supply"),
  ],
  45: [
    S("Recall DC machine types", "Series motors give very high starting torque; shunt motors hold nearly constant speed.", "Series → torque;  Shunt → speed"),
    S("Answer", "The motor that must never be started unloaded:", "DC series motor"),
  ],
  46: [
    S("Recall armature reaction", "Armature flux distorts and weakens the main flux, shifting the neutral plane.", "Cross + demagnetising"),
    S("Answer", "Armature reaction is counteracted by:", "interpoles"),
  ],
  47: [
    S("Recall the back-EMF formula", "Eb = Φ·Z·N·P/(60·A); lap winding has A = P (high current).", "Lap: A = P"),
    S("Answer", "In a lap winding, parallel paths A equals:", "P"),
  ],
  48: [
    S("Recall parallel operation of transformers", "Same ratio, polarity, phase sequence and percentage impedance are required.", "4 conditions"),
    S("Answer", "For proper load sharing the percentage impedances must be:", "equal"),
  ],
  49: [
    S("Recall star-delta starting", "Star start cuts line current and torque to one-third of DOL values.", "1/3 of DOL"),
    S("Answer", "Star-delta starting reduces torque to:", "1/3"),
  ],
  50: [
    S("Recall synchronous speed", "Ns = 120f/P for a P-pole machine.", "Ns = 120f/P"),
    S("Substitute", "f = 50 Hz, P = 4.", "Ns = 1,500 rpm"),
  ],
  51: [
    S("Recall direction reversal", "Interchanging any two supply phase leads reverses rotation.", "Swap any two leads"),
    S("Answer", "To reverse rotation:", "interchange any two phase leads"),
  ],
  52: [
    S("Recall synchronous speed", "Ns = 120f/P.", "Ns = 120f/P"),
    S("Substitute", "f = 50 Hz, P = 6.", "Ns = 1,000 rpm"),
  ],
  53: [
    S("Recall slip", "Slip s = (Ns − Nr)/Ns.", "s = (Ns−Nr)/Ns"),
    S("Substitute", "Ns = 1,500, Nr = 1,440 rpm.", "s = 4%"),
  ],
  54: [
    S("Recall rotor frequency", "Rotor frequency is slip times supply frequency.", "fr = s×f"),
    S("Substitute", "s = 0.04, f = 50 Hz.", "fr = 2 Hz"),
  ],
  55: [
    S("Recall single-phase motors", "Single-phase induction motors are not inherently self-starting; auxiliary windings make them so.", "Auxiliary winding"),
    S("Answer", "Self-starting is achieved using:", "auxiliary winding"),
  ],
  56: [
    S("Recall synchronizing conditions", "Voltage, frequency, phase sequence and phase angle must match the busbar.", "4 matches"),
    S("Answer", "All except which must match?", "Prime mover speed only"),
  ],
  57: [
    S("Recall load sharing", "Governor controls kW sharing; excitation/AVR controls kVAR sharing and PF.", "Fuel → kW;  Excitation → kVAR"),
    S("Answer", "Active-power (kW) sharing is controlled by:", "prime mover governor"),
  ],
  58: [
    S("Recall synchronous speed", "Ns = 120f/P.", "Ns = 120f/P"),
    S("Substitute", "f = 50 Hz, P = 4.", "Ns = 1,500 rpm"),
  ],
  59: [
    S("Recall stepper vs servo motors", "Steppers move in discrete open-loop steps; servos use closed-loop feedback.", "Stepper open-loop"),
    S("Answer", "Open-loop positioning motors are:", "stepper motors"),
  ],
  60: [
    S("Recall copper-loss efficiency", "Copper loss = I²R; efficiency = output/(output + losses).", "η = Pout/(Pout+I²R)"),
    S("Substitute", "Output 5,000 W, loss 50²×2 = 5,000 W.", "η = 50%"),
  ],
  61: [
    S("Recall per-unit impedance", "Zpu = Zactual/Zbase with Zbase = kVbase²/MVAbase.", "Zpu = Zact/Zbase"),
    S("Answer", "Per-unit impedance is:", "Zactual / Zbase"),
  ],
  62: [
    S("Recall skin effect", "AC current concentrates near the outer surface of a conductor.", "Surface crowding"),
    S("Answer", "Current crowding at the surface is:", "skin effect"),
  ],
  63: [
    S("Recall fault statistics", "Single line-to-ground is the most common fault (~70–80%).", "L-G most common"),
    S("Answer", "The most common fault is:", "single line-to-ground"),
  ],
  64: [
    S("Recall relay placement", "Fuses and single-pole switches go in series with the live (phase) conductor.", "Live conductor"),
    S("Answer", "Fuses are connected in series with the:", "live (phase) conductor"),
  ],
  65: [
    S("Recall differential protection", "Merz-Price differential protection compares input and output currents of generators/transformers.", "Compare in/out current"),
    S("Answer", "Differential (Merz-Price) protection guards:", "generators and transformers"),
  ],
  66: [
    S("Recall breaker applications", "ACB is the standard main switchboard breaker on ships at 440 V.", "ACB at 440 V"),
    S("Answer", "The standard ship main switchboard breaker:", "ACB"),
  ],
  67: [
    S("Recall stability criterion", "The equal area criterion assesses transient stability against an infinite bus.", "Equal area"),
    S("Answer", "Transient stability is assessed by:", "equal area criterion"),
  ],
  68: [
    S("Recall closed-loop control", "Negative feedback compares output with set point, reducing error and improving stability.", "Negative feedback"),
    S("Answer", "Closed-loop control uses:", "negative feedback"),
  ],
  69: [
    S("Recall offset", "Proportional-only control leaves a sustained steady-state error called offset.", "P-only offset"),
    S("Answer", "Offset is eliminated by adding:", "integral action"),
  ],
  70: [
    S("Recall hunting", "Hunting is continuous unwanted oscillation around the set point.", "Oscillation"),
    S("Answer", "Continuous unwanted oscillation is:", "hunting"),
  ],
  71: [
    S("Recall sensors", "RTD (Pt100) and thermocouples measure temperature; LVDT measures displacement.", "Pt100 → temperature"),
    S("Answer", "Pt100 (RTD) measures:", "temperature"),
  ],
  72: [
    S("Recall sampling theorem", "To avoid aliasing, fs ≥ 2·fmax.", "fs ≥ 2fmax"),
    S("Substitute", "fmax = 4 kHz.", "fs min = 8 kHz"),
  ],
  73: [
    S("Recall transforms", "Fourier for continuous spectra; Laplace for continuous-time equations/stability; Z for discrete-time.", "Z → discrete"),
    S("Answer", "Discrete-time signals use the:", "Z-transform"),
  ],
  74: [
    S("Recall Laplace uses", "The Laplace transform solves continuous-time differential equations and stability (s-plane).", "Laplace → s-plane"),
    S("Answer", "Stability (s-plane) analysis uses:", "Laplace transform"),
  ],
  75: [
    S("Recall system properties", "Causality means output depends only on present and past inputs.", "Present + past only"),
    S("Answer", "A causal system depends only on:", "present and past inputs"),
  ],
  76: [
    S("Recall the per-unit base impedance", "Zbase = kVbase²/MVAbase.", "Zbase = kV²/MVA"),
    S("Substitute", "11 kV, 100 MVA.", "Zbase = 1.21 Ω"),
  ],
  77: [
    S("Recall corona", "Corona is violet glow/hissing ionization around HV conductors causing loss and interference.", "Ionization glow"),
    S("Answer", "Violet glow around HV conductors:", "corona"),
  ],
  78: [
    S("Recall the most severe fault", "The balanced three-phase (L-L-L) fault is usually the most severe.", "L-L-L severe"),
    S("Answer", "The most severe fault is usually:", "three-phase (L-L-L)"),
  ],
  79: [
    S("Recall ideal op-amp properties", "Infinite gain and input impedance; zero output impedance and infinite bandwidth.", "Ideal op-amp"),
    S("Answer", "An ideal op-amp has:", "infinite input impedance"),
  ],
  80: [
    S("Recall universal gates", "NAND and NOR are universal gates — any logic can be built from either.", "NAND, NOR universal"),
    S("Answer", "Universal logic gates:", "NAND and NOR"),
  ],
  81: [
    S("Recall inverting gain", "Inverting amplifier gain is −Rf/Rin.", "Av = −Rf/Rin"),
    S("Substitute", "Rf = 100 kΩ, Rin = 10 kΩ.", "Av = −10"),
  ],
  82: [
    S("Recall non-inverting gain", "Non-inverting gain is 1 + Rf/Rin.", "Av = 1+Rf/Rin"),
    S("Substitute", "Rf = 47 kΩ, Rin = 10 kΩ.", "Av = 5.7"),
  ],
  83: [
    S("Recall the multiplexer", "A MUX selects one of many inputs to a single output.", "Many → one"),
    S("Answer", "A multiplexer:", "selects one input to one output"),
  ],
  84: [
    S("Recall the Schmitt trigger", "Hysteresis converts noisy analog signals into clean square waves.", "Hysteresis"),
    S("Answer", "Noisy signals are cleaned using a:", "Schmitt trigger"),
  ],
  85: [
    S("Recall the SCR", "An SCR is a 4-layer, 3-junction unidirectional latching switch turned ON by a gate pulse.", "Gate pulse ON"),
    S("Answer", "An SCR is turned ON by:", "gate pulse"),
  ],
  86: [
    S("Recall the TRIAC", "A TRIAC conducts in both directions for AC control.", "Bidirectional"),
    S("Answer", "The bidirectional device for AC control:", "TRIAC"),
  ],
  87: [
    S("Recall converters", "Rectifier AC→DC; inverter DC→AC; chopper DC→variable DC.", "Inverter: DC→AC"),
    S("Answer", "DC-to-AC conversion is done by:", "inverter"),
  ],
  88: [
    S("Recall subject-verb agreement", "A singular subject takes a singular verb.", "Subject ↔ verb"),
    S("Answer", "The correct sentence:", "The ETO maintains the switchboard."),
  ],
  89: [
    S("Recall prepositions", "Fixed expressions take fixed prepositions: \"depend on\", \"interested in\".", "on / in"),
    S("Answer", "\"Depends ___ the load\" takes:", "on"),
  ],
  90: [
    S("Recall synonym-antonym pairs", "\"Vigilant\" (watchful) is the opposite of \"negligent\" (careless).", "Vigilant ↔ negligent"),
    S("Answer", "Antonym of \"vigilant\":", "negligent"),
  ],
  91: [
    S("Recall percentages", "Percentage increase is change over the original value.", "(new−old)/old×100"),
    S("Substitute", "(55−50)/50×100.", "10% increase"),
  ],
  92: [
    S("Recall ratio division", "Divide in the ratio parts; total parts = 3+2 = 5.", "Total parts 5"),
    S("Substitute", "15,000 × 3/5.", "Rs. 9,000"),
  ],
  93: [
    S("Recall time-speed-distance", "Time = distance/speed.", "t = d/v"),
    S("Substitute", "60 km at 48 km/h.", "1.25 h = 75 min"),
  ],
  94: [
    S("Recall time-and-work", "Combined rate is the sum of individual rates.", "1/12+1/12"),
    S("Substitute", "Two workers at 12 days each.", "6 days"),
  ],
  95: [
    S("Recall number series", "Differences: +5, +10, +15, +20, +25.", "Gaps +5k"),
    S("Apply", "After 75 add 25.", "100"),
  ],
  96: [
    S("Recall blood-relation chains", "Father's brother is one's uncle.", "Father → brother = uncle"),
    S("Answer", "How the man is related to Rohan:", "Uncle"),
  ],
  97: [
    S("Recall syllogism testing", "A conclusion follows only if true in every arrangement the statements allow.", "Check all overlaps"),
    S("Answer", "Only conclusion II converts the second statement:", "Only II follows"),
  ],
  98: [
    S("Recall averages", "Average = total/number of terms.", "105/5"),
    S("Substitute", "21+18+24+20+22 = 105.", "21"),
  ],
  99: [
    S("Recall mirror images", "Mirror images flip left and right.", "Left ↔ Right"),
    S("Answer", "In a mirror image:", "left and right interchange"),
  ],
  100: [
    S("Recall the main idea", "The main idea is the passage's overall point about redundancy and backups.", "Main idea = backups"),
    S("Answer", "The passage mainly stresses:", "redundancy and backups"),
  ],
}
