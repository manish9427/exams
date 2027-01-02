// Formula-first, reference-style solutions for the ETO mock test (ETO-2026-01,
// official 18-subject syllabus, Rev: 30052024): titled steps, explanatory line,
// centered working. Every solution opens with the governing formula/rule,
// then substitution and calculation.
const S = (title, text, math) => ({ title, text, math })

export const ETO_SOLUTIONS = {
  1: [
    S("Recall the four stages", "Power flows generation → transmission → distribution → utilisation (end users).", "Final stage = utilisation"),
    S("Answer", "Result:", "Final stage = utilisation"),
  ],
  2: [
    S("Recall P = V·I·cosφ", "At constant power, raising V lowers I, so I²R loss falls sharply.", "Loss ∝ I²R"),
    S("Answer", "Result:", "Loss ∝ I²R"),
  ],
  3: [
    S("Recall shipboard systems", "Merchant ships generate at 440 V / 60 Hz with an insulated neutral.", "440 V, 60 Hz"),
    S("Answer", "Result:", "440 V, 60 Hz"),
  ],
  4: [
    S("Recall RMS value", "For a sine wave Vrms = Vm/√2.", "325/√2 ≈ 230 V"),
    S("Answer", "Result:", "325/√2 ≈ 230 V"),
  ],
  5: [
    S("Recall average value", "For a sine wave Vavg = 2Vm/π.", "2×325/π ≈ 207 V"),
    S("Answer", "Result:", "2×325/π ≈ 207 V"),
  ],
  6: [
    S("Recall form factor", "Form factor = Vrms/Vavg.", "= 1.11"),
    S("Answer", "Result:", "1.11"),
  ],
  7: [
    S("Recall peak factor", "Peak factor = Vm/Vrms.", "= √2 ≈ 1.414"),
    S("Answer", "Result:", "√2 ≈ 1.414"),
  ],
  8: [
    S("Recall phase relationships", "Pure L: current lags voltage by 90°.", "IL lags V by 90°"),
    S("Answer", "Result:", "IL lags V by 90°"),
  ],
  9: [
    S("Recall phase relationships", "Pure C: current leads voltage by 90°.", "IC leads V by 90°"),
    S("Answer", "Result:", "IC leads V by 90°"),
  ],
  10: [
    S("Recall inductive reactance", "XL = 2πfL; I = V/XL.", "XL ≈ 32 Ω; I ≈ 3.1 A"),
    S("Answer", "Result:", "XL ≈ 32 Ω; I ≈ 3.1 A"),
  ],
  11: [
    S("Recall capacitive reactance", "XC = 1/(2πfC).", "XC ≈ 318 Ω"),
    S("Answer", "Result:", "XC ≈ 318 Ω"),
  ],
  12: [
    S("Recall series resonance", "XL = XC → Z = R minimum, current maximum, PF unity.", "Z = R; PF = 1.0"),
    S("Answer", "Result:", "Z = R; PF = 1.0"),
  ],
  13: [
    S("Recall resonant frequency", "fr = 1/(2π√LC).", "≈ 503 Hz"),
    S("Answer", "Result:", "≈ 503 Hz"),
  ],
  14: [
    S("Recall series impedance", "Z = √[R²+(XL−XC)²].", "Z ≈ 58.3 Ω"),
    S("Answer", "Result:", "Z ≈ 58.3 Ω"),
  ],
  15: [
    S("Recall power factor", "cos φ = R/Z.", "6/10 = 0.6"),
    S("Answer", "Result:", "6/10 = 0.6"),
  ],
  16: [
    S("Recall three-phase power", "P = √3·VL·IL·cos φ.", "≈ 27.7 kW"),
    S("Answer", "Result:", "≈ 27.7 kW"),
  ],
  17: [
    S("Recall star ratios", "Star: VL = √3·Vph, IL = Iph.", "VL = √3·Vph"),
    S("Answer", "Result:", "VL = √3·Vph"),
  ],
  18: [
    S("Recall delta ratios", "Delta: VL = Vph, IL = √3·Iph.", "IL = √3·Iph"),
    S("Answer", "Result:", "IL = √3·Iph"),
  ],
  19: [
    S("Recall PF correction", "Capacitor banks (or over-excited synchronous motors) correct lagging PF.", "Capacitor banks"),
    S("Answer", "Result:", "Capacitor banks"),
  ],
  20: [
    S("Recall KCL", "KCL: sum of currents at a node = 0 (charge conservation).", "ΣI = 0"),
    S("Answer", "Result:", "ΣI = 0"),
  ],
  21: [
    S("Recall KVL", "KVL: sum of voltages around a loop = 0 (energy conservation).", "ΣV = 0"),
    S("Answer", "Result:", "ΣV = 0"),
  ],
  22: [
    S("Recall Thevenin equivalent", "Vth in series with Rth represents the linear network.", "Vth + Rth"),
    S("Answer", "Result:", "Vth + Rth"),
  ],
  23: [
    S("Recall maximum power transfer", "RL = Rth gives maximum power at 50% efficiency.", "RL = Rth"),
    S("Answer", "Result:", "RL = Rth"),
  ],
  24: [
    S("Recall time constants", "τ = RC for RC circuits; τ = L/R for RL circuits.", "1 s; 0.005 s"),
    S("Answer", "Result:", "1 s; 0.005 s"),
  ],
  25: [
    S("Recall capacitor behaviour", "A capacitor opposes sudden change in voltage.", "Opposes ΔV"),
    S("Answer", "Result:", "Opposes ΔV"),
  ],
  26: [
    S("Recall inductor behaviour", "An inductor opposes sudden change in current.", "Opposes ΔI"),
    S("Answer", "Result:", "Opposes ΔI"),
  ],
  27: [
    S("Recall superposition", "Superposition needs additivity + homogeneity — linear networks only.", "Linear only"),
    S("Answer", "Result:", "Linear only"),
  ],
  28: [
    S("Recall Gauss's law", "Net electric flux through a closed surface ∝ enclosed charge.", "Flux ∝ Q"),
    S("Answer", "Result:", "Flux ∝ Q"),
  ],
  29: [
    S("Recall Ampere/Biot-Savart", "Both relate magnetic field to electric current.", "B ↔ I"),
    S("Answer", "Result:", "B ↔ I"),
  ],
  30: [
    S("Recall point-charge field", "E = Q/(4πε₀r²) radially outward.", "E = Q/4πε₀r²"),
    S("Answer", "Result:", "E = Q/4πε₀r²"),
  ],
  31: [
    S("Recall half-wave rectifier", "Vdc = Vm/π.", "300/π ≈ 95.5 V"),
    S("Answer", "Result:", "300/π ≈ 95.5 V"),
  ],
  32: [
    S("Recall full-wave rectifier", "Vdc = 2Vm/π.", "2×225/π ≈ 143.2 V"),
    S("Answer", "Result:", "2×225/π ≈ 143.2 V"),
  ],
  33: [
    S("Recall ripple frequency", "Full-wave ripple = 2f.", "100 Hz"),
    S("Answer", "Result:", "100 Hz"),
  ],
  34: [
    S("Recall rectifier efficiency", "Full-wave max efficiency 81.2% (half-wave 40.6%).", "81.2%"),
    S("Answer", "Result:", "81.2%"),
  ],
  35: [
    S("Recall ripple factors", "Half-wave 1.21; full-wave 0.482.", "1.21"),
    S("Answer", "Result:", "1.21"),
  ],
  36: [
    S("Recall filter connections", "Capacitor filters connect in parallel with the load.", "Parallel"),
    S("Answer", "Result:", "Parallel"),
  ],
  37: [
    S("Recall filter connections", "Inductor (choke) filters connect in series with the load.", "Series"),
    S("Answer", "Result:", "Series"),
  ],
  38: [
    S("Recall Zener regulation", "Zener works in reverse breakdown, in parallel with the load.", "Reverse breakdown"),
    S("Answer", "Result:", "Reverse breakdown"),
  ],
  39: [
    S("Recall cell arrangement", "Series adds voltage at constant Ah.", "6×2 V = 12 V, 100 Ah"),
    S("Answer", "Result:", "6×2 V = 12 V, 100 Ah"),
  ],
  40: [
    S("Recall specific gravity", "Fully charged lead-acid electrolyte ≈ 1.26–1.28.", "≈ 1.26"),
    S("Answer", "Result:", "≈ 1.26"),
  ],
  41: [
    S("Recall charging gas", "Charging wet cells releases hydrogen — ventilate, no sparks.", "Hydrogen"),
    S("Answer", "Result:", "Hydrogen"),
  ],
  42: [
    S("Recall Ah efficiency", "ηAh = discharge Ah / charge Ah × 100.", "90/100 = 90%"),
    S("Answer", "Result:", "90/100 = 90%"),
  ],
  43: [
    S("Recall Wh efficiency", "ηWh = ηAh × (Vd/Vc).", "0.90×1.9/2.3 ≈ 74%"),
    S("Answer", "Result:", "0.90×1.9/2.3 ≈ 74%"),
  ],
  44: [
    S("Recall SMF construction", "SMF/VRLA use immobilised electrolyte (AGM/Gel) and recombinant valves.", "AGM/Gel"),
    S("Answer", "Result:", "AGM/Gel"),
  ],
  45: [
    S("Recall PMMC instruments", "PMMC: DC only, average value, uniform scale.", "DC only"),
    S("Answer", "Result:", "DC only"),
  ],
  46: [
    S("Recall moving-iron instruments", "Moving-iron reads RMS value on AC and DC.", "RMS value"),
    S("Answer", "Result:", "RMS value"),
  ],
  47: [
    S("Recall dynamometer instruments", "Dynamometer works on AC and DC (standard wattmeter).", "AC & DC"),
    S("Answer", "Result:", "AC & DC"),
  ],
  48: [
    S("Recall induction meters", "Induction energy meters work on AC only, measuring kWh.", "AC only"),
    S("Answer", "Result:", "AC only"),
  ],
  49: [
    S("Recall shunt extension", "Rsh = Rm/(m−1), m = I/Im.", "≈ 0.0204 Ω"),
    S("Answer", "Result:", "≈ 0.0204 Ω"),
  ],
  50: [
    S("Recall multiplier extension", "Rse = Rm(m−1), m = V/Vm.", "900 Ω"),
    S("Answer", "Result:", "900 Ω"),
  ],
  51: [
    S("Recall wattmeter vs energy meter", "Wattmeter measures instantaneous power; energy meter integrates energy.", "Power; energy"),
    S("Answer", "Result:", "Power; energy"),
  ],
  52: [
    S("Recall the Megger", "Megger measures insulation resistance in MΩ.", "Insulation MΩ"),
    S("Answer", "Result:", "Insulation MΩ"),
  ],
  53: [
    S("Recall earth testing", "An earth tester measures earth electrode resistance.", "Earth resistance"),
    S("Answer", "Result:", "Earth resistance"),
  ],
  54: [
    S("Recall clamp meters", "Clamp meters measure current without breaking the circuit.", "No break"),
    S("Answer", "Result:", "No break"),
  ],
  55: [
    S("Recall CT safety", "Never open-circuit a CT secondary while energized.", "Never open CT"),
    S("Answer", "Result:", "Never open CT"),
  ],
  56: [
    S("Recall low-resistance bridges", "Kelvin double bridge measures very low resistance.", "Kelvin bridge"),
    S("Answer", "Result:", "Kelvin bridge"),
  ],
  57: [
    S("Recall refrigeration cycle", "Compressor → condenser → expansion valve → evaporator (absorbs heat).", "Evaporator"),
    S("Answer", "Result:", "Evaporator"),
  ],
  58: [
    S("Recall compressor protection", "HP and LP cutouts protect the compressor from unsafe pressures.", "HP/LP cutouts"),
    S("Answer", "Result:", "HP/LP cutouts"),
  ],
  59: [
    S("Recall transformer EMF equation", "E = 4.44·f·N·Φm.", "= 111 V"),
    S("Answer", "Result:", "111 V"),
  ],
  60: [
    S("Recall transformer tests", "Open-circuit test finds core/iron losses.", "OC → iron loss"),
    S("Answer", "Result:", "OC → iron loss"),
  ],
  61: [
    S("Recall transformer tests", "Short-circuit test finds copper losses (I²R).", "SC → copper loss"),
    S("Answer", "Result:", "SC → copper loss"),
  ],
  62: [
    S("Recall maximum efficiency", "Maximum efficiency when iron loss = copper loss.", "Iron = Copper"),
    S("Answer", "Result:", "Iron = Copper"),
  ],
  63: [
    S("Recall DC danger", "On DC, f = 0 so reactance is zero — winding burns.", "Never DC"),
    S("Answer", "Result:", "Never DC"),
  ],
  64: [
    S("Recall parallel operation", "Same % impedance ensures proper load sharing.", "Equal %Z"),
    S("Answer", "Result:", "Equal %Z"),
  ],
  65: [
    S("Recall lap winding", "Lap (A = P) gives many parallel paths — high current.", "Lap → current"),
    S("Answer", "Result:", "Lap → current"),
  ],
  66: [
    S("Recall DC series motors", "Series motor: very high starting torque; never start unloaded.", "Series motor"),
    S("Answer", "Result:", "Series motor"),
  ],
  67: [
    S("Recall armature reaction", "Interpoles and compensating windings counteract armature reaction.", "Interpoles"),
    S("Answer", "Result:", "Interpoles"),
  ],
  68: [
    S("Recall speed control", "Shunt motor speed is varied by field-flux control.", "Field control"),
    S("Answer", "Result:", "Field control"),
  ],
  69: [
    S("Recall star-delta starting", "Star start cuts line current and torque to 1/3 of DOL.", "1/3 of DOL"),
    S("Answer", "Result:", "1/3 of DOL"),
  ],
  70: [
    S("Recall synchronous speed", "Ns = 120f/P.", "1,500 rpm"),
    S("Answer", "Result:", "1,500 rpm"),
  ],
  71: [
    S("Recall slip", "s = (Ns − Nr)/Ns.", "(1500−1440)/1500 = 4%"),
    S("Answer", "Result:", "(1500−1440)/1500 = 4%"),
  ],
  72: [
    S("Recall rotor frequency", "fr = s × f.", "0.04×50 = 2 Hz"),
    S("Answer", "Result:", "0.04×50 = 2 Hz"),
  ],
  73: [
    S("Recall direction reversal", "Interchange any two supply phase leads.", "Swap two leads"),
    S("Answer", "Result:", "Swap two leads"),
  ],
  74: [
    S("Recall single-phase motors", "Not self-starting; auxiliary windings make them self-starting.", "Auxiliary winding"),
    S("Answer", "Result:", "Auxiliary winding"),
  ],
  75: [
    S("Recall synchronizing", "Voltage, frequency, phase sequence and phase angle must match.", "Fuel not required"),
    S("Answer", "Result:", "Fuel not required"),
  ],
  76: [
    S("Recall load sharing", "Governor (fuel/steam) controls active power (kW) sharing.", "Governor"),
    S("Answer", "Result:", "Governor"),
  ],
  77: [
    S("Recall load sharing", "Excitation/AVR controls reactive power (kVAR) and PF.", "Excitation"),
    S("Answer", "Result:", "Excitation"),
  ],
  78: [
    S("Recall stepper vs servo", "Steppers: discrete open-loop steps. Servos: closed-loop feedback.", "Stepper"),
    S("Answer", "Result:", "Stepper"),
  ],
  79: [
    S("Recall per-unit impedance", "Zpu = Zactual/Zbase.", "Zactual/Zbase"),
    S("Answer", "Result:", "Zactual/Zbase"),
  ],
  80: [
    S("Recall base impedance", "Zbase = kVbase²/MVAbase.", "121/100 = 1.21 Ω"),
    S("Answer", "Result:", "121/100 = 1.21 Ω"),
  ],
  81: [
    S("Recall corona", "Violet glow/hissing ionization around HV conductors = corona.", "Corona"),
    S("Answer", "Result:", "Corona"),
  ],
  82: [
    S("Recall fault statistics", "Single line-to-ground is most common (~70–80%).", "L-G fault"),
    S("Answer", "Result:", "L-G fault"),
  ],
  83: [
    S("Recall fault severity", "Balanced three-phase (L-L-L) fault is usually most severe.", "L-L-L fault"),
    S("Answer", "Result:", "L-L-L fault"),
  ],
  84: [
    S("Recall fuse placement", "Fuses and single-pole switches go in the live (phase) conductor.", "Live conductor"),
    S("Answer", "Result:", "Live conductor"),
  ],
  85: [
    S("Recall differential protection", "Merz-Price compares input vs output currents.", "In/out current"),
    S("Answer", "Result:", "In/out current"),
  ],
  86: [
    S("Recall shipboard breakers", "ACB is the standard main switchboard breaker at 440 V.", "ACB"),
    S("Answer", "Result:", "ACB"),
  ],
  87: [
    S("Recall stability", "Equal area criterion assesses transient stability vs infinite bus.", "Equal area"),
    S("Answer", "Result:", "Equal area"),
  ],
  88: [
    S("Recall closed-loop control", "Negative feedback compares output with set point, reducing error.", "Negative feedback"),
    S("Answer", "Result:", "Negative feedback"),
  ],
  89: [
    S("Recall offset", "Proportional-only offset is eliminated by integral action.", "Integral action"),
    S("Answer", "Result:", "Integral action"),
  ],
  90: [
    S("Recall hunting", "Hunting = continuous unwanted oscillation around set point.", "Hunting"),
    S("Answer", "Result:", "Hunting"),
  ],
  100: [
    S("Recall the multiplexer", "A MUX selects one of many inputs to a single output.", "One of many"),
    S("Answer", "Result:", "One of many"),
  ],
  91: [
    S("Recall sentence completion", "Choose the word that completes the technical sentence sensibly.", "_____ → earthed"),
    S("Answer", "Circuits are earthed before energising:", "earthed"),
  ],
  92: [
    S("Recall subject-verb agreement", "A singular subject takes a singular verb.", "ETO (sg) → maintains"),
    S("Answer", "Correct sentence:", "The ETO maintains the switchboard."),
  ],
  93: [
    S("Recall fixed prepositions", "“Depends on” is a fixed expression.", "depends on"),
    S("Answer", "Fill:", "on"),
  ],
  94: [
    S("Recall antonyms", "Vigilant means watchful; its opposite is negligent.", "Vigilant ↔ negligent"),
    S("Answer", "Antonym:", "negligent"),
  ],
  95: [
    S("Recall synonyms", "Cautious means careful.", "Cautious = careful"),
    S("Answer", "Synonym:", "careful"),
  ],
  96: [
    S("Recall percentage increase", "Change over the original value, as a percentage.", "(55−50)/50×100"),
    S("Answer", "Increase:", "10%"),
  ],
  97: [
    S("Recall ratio division", "Total parts = 3+2 = 5; A takes 3/5.", "15,000×3/5"),
    S("Answer", "A's share:", "Rs. 9,000"),
  ],
  98: [
    S("Recall time-speed-distance", "Time = distance/speed.", "60/48"),
    S("Answer", "Time taken:", "1.25 hours"),
  ],
  99: [
    S("Recall mirror images", "Mirror images flip left and right.", "Left ↔ right"),
    S("Answer", "In a mirror image:", "left and right interchange"),
  ],
  100: [
    S("Recall the main idea", "Main idea = the passage's overall point about redundancy and backups.", "Main idea = backups"),
    S("Answer", "The passage stresses:", "redundancy and backups"),
  ],
}
