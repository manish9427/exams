import { ETO_SOLUTIONS } from './etoSolutions.js'

// Anglo-Eastern ETO Entrance Exam — authored mock test (paper code ETO-2026-01).
// 100 questions, 100 marks, 120 minutes, no negative marking. Content follows
// the official 18-subject syllabus (Rev: 30052024, Degree level Electrical &
// Electronics): General & AC/DC circuits, Electronics (rectifiers), Batteries,
// Measuring Instruments, Air-conditioning, Electric Circuits & Fields,
// Signals & Systems, Electrical Machines, Power Systems, Protection, Control
// Systems, Measurements, Analog/Digital & Power Electronics, plus ENGLISH
// (§17: Sentence Completion, Grammar, Vocabulary, Comprehension) and
// APTITUDE (§18: Qualitative, Quantitative, Abstract, Spatial and Logical
// reasoning) as Q91–100. No original question paper was supplied, so
// questions are authored from the syllabus formulas and concepts; answers
// are derived and independently verified.

export const PASSAGES = {
  etoSafety: {
    title: 'Reading Comprehension — ETO Safety at Sea',
    text: `Aboard a modern merchant vessel, the Electro-Technical Officer (ETO) keeps the ship's electrical heart beating. From generators and switchboards to alarms and automation, the ETO ensures that power flows without interruption, because nearly every system — propulsion, navigation, refrigeration and lighting — depends on electricity. Safety is the foundation of this role. Routine insulation testing, careful lock-out procedures and disciplined fault diagnosis protect both the crew and the machinery. When a fault does occur, the ETO must restore service quickly yet never at the expense of safety. In this sense, the ETO is less a repair technician and more a guardian of continuity: keeping the ship powered, protected and safe at sea.`,
  },
}

const Q = (id, section, text, options, answer, explanation, passageId = null) => ({
  id,
  section,
  text,
  options,
  answer,
  explanation,
  ...(passageId ? { passageId } : {}),
})
const C = 'etoCore'
const E = 'etoElectronics'
const A = 'etoAptitude'

export const QUESTIONS = [
  Q(1, C, "Which stage of the power system supplies electricity to end users such as motors, lighting and heating?", ["Utilisation", "Generation", "Transmission", "Distribution"], 0, "Utilisation is the final stage where power is consumed by motors, lighting, heating and electronics."),
  Q(2, C, "For a constant power P = V·I·cosφ, increasing the transmission voltage primarily reduces:", ["conductor temperature rating", "frequency", "line loss I²R", "power factor"], 2, "Higher voltage means lower current for the same power, drastically cutting I²R loss."),
  Q(3, C, "Most merchant ships generate power at which standard voltage and frequency?", ["230 V / 50 Hz", "440 V / 60 Hz", "11 kV / 50 Hz", "415 V / 50 Hz"], 1, "Standard shipboard generation is 440 V / 60 Hz with an insulated neutral."),
  Q(4, C, "A sinusoidal voltage has a peak value of 325 V. Its RMS value is (approx.):", ["207 V", "325 V", "460 V", "230 V"], 3, "Vrms = Vm/√2 = 325/1.414 ≈ 230 V."),
  Q(5, C, "A sinusoidal voltage has a peak value of 325 V. Its average (half-cycle) value is (approx.):", ["230 V", "260 V", "207 V", "325 V"], 2, "Vavg = 2Vm/π = 2×325/3.14 ≈ 207 V."),
  Q(6, C, "The form factor of a pure sine wave (Vrms/Vavg) is:", ["1.11", "1.414", "0.707", "2.0"], 0, "Form factor = Vrms/Vavg = 1.11 for a sine wave."),
  Q(7, C, "The peak (crest) factor of a pure sine wave is:", ["1.11", "0.707", "2.0", "1.414"], 3, "Peak factor = Vm/Vrms = √2 ≈ 1.414."),
  Q(8, C, "In a pure inductance, the current:", ["leads the voltage by 90°", "lags the voltage by 90°", "is in phase with the voltage", "lags by 180°"], 1, "In a pure inductor current lags voltage by 90°."),
  Q(9, C, "In a pure capacitance, the current:", ["lags the voltage by 90°", "is in phase with the voltage", "leads the voltage by 90°", "lags by 180°"], 2, "In a pure capacitor current leads voltage by 90°."),
  Q(10, C, "A 100 V (RMS), 50 Hz supply is applied to a pure inductance of 0.102 H. The current drawn is (approx.):", ["15.6 A", "1.56 A", "0.78 A", "3.1 A"], 3, "XL = 2πfL = 2π×50×0.102 ≈ 32 Ω, so I = 100/32 ≈ 3.1 A."),
  Q(11, C, "The capacitive reactance of a 10 µF capacitor at 50 Hz is (approx.):", ["318 Ω", "31.8 Ω", "3.18 Ω", "0.318 Ω"], 0, "XC = 1/(2πfC) = 1/(2π×50×10×10⁻⁶) ≈ 318 Ω."),
  Q(12, C, "In a series RLC circuit at resonance:", ["impedance is maximum", "power factor is unity", "power factor is zero", "current is minimum"], 1, "At resonance XL = XC, Z = R (minimum), current maximum, PF = 1.0."),
  Q(13, C, "A series RLC circuit has L = 0.1 H and C = 1 µF. Its resonant frequency is (approx.):", ["50.3 Hz", "5,030 Hz", "159 Hz", "503 Hz"], 3, "fr = 1/(2π√LC) = 1/(2π√(0.1×10⁻⁶)) ≈ 503 Hz."),
  Q(14, C, "A series circuit has R = 30 Ω, XL = 80 Ω and XC = 30 Ω. Its impedance is (approx.):", ["110 Ω", "50 Ω", "58.3 Ω", "36 Ω"], 2, "Z = √[30² + (80−30)²] = √3400 ≈ 58.3 Ω."),
  Q(15, C, "A series circuit has R = 6 Ω and X = 8 Ω. Its power factor is:", ["0.6", "0.8", "0.75", "1.0"], 0, "Z = √(36+64) = 10 Ω, so cos φ = R/Z = 0.6."),
  Q(16, C, "A balanced 3-phase, 400 V (line), 50 A load at 0.8 power factor draws active power of:", ["16 kW", "27.7 kW", "32 kW", "46.2 kW"], 1, "P = √3·VL·IL·cos φ = 1.732×400×50×0.8 ≈ 27.7 kW."),
  Q(17, C, "In star connection, line voltage equals:", ["phase voltage", "phase voltage / √3", "3 × phase voltage", "√3 × phase voltage"], 3, "Star: VL = √3·Vph and IL = Iph."),
  Q(18, C, "In delta connection, line current equals:", ["phase current", "phase current / √3", "√3 × phase current", "3 × phase current"], 2, "Delta: VL = Vph and IL = √3·Iph."),
  Q(19, C, "Low lagging power factor (from induction motors) is corrected using:", ["series inductors", "capacitor banks", "higher frequency", "delta connection"], 1, "Capacitor banks (or over-excited synchronous motors) correct lagging PF."),
  Q(20, C, "Kirchhoff's Current Law (KCL) is based on conservation of:", ["charge", "energy", "momentum", "flux"], 0, "KCL (ΣI = 0 at a node) follows from conservation of charge."),
  Q(21, C, "Kirchhoff's Voltage Law (KVL) is based on conservation of:", ["charge", "momentum", "energy", "mass"], 2, "KVL (ΣV = 0 around a loop) follows from conservation of energy."),
  Q(22, C, "Thevenin's theorem replaces a linear network with:", ["a voltage source in parallel with a resistor", "a current source alone", "an infinite impedance", "Vth in series with Rth"], 3, "Thevenin equivalent: Vth in series with Rth."),
  Q(23, C, "Maximum power transfer to a load occurs when:", ["RL = 0", "RL = Rth (efficiency 50%)", "RL = 2·Rth", "RL is infinite"], 1, "RL = Rth gives maximum power at 50% efficiency."),
  Q(24, C, "The time constants τ = RC and τ = L/R for RC (10 kΩ, 100 µF) and RL (0.5 H, 100 Ω) circuits are:", ["1 s and 0.005 s", "0.001 s and 5 s", "10 s and 0.5 s", "0.1 s and 50 s"], 0, "τRC = 10⁴×10⁻⁴ = 1 s; τRL = 0.5/100 = 0.005 s."),
  Q(25, C, "A capacitor opposes sudden change in:", ["current", "power", "voltage", "frequency"], 2, "A capacitor opposes sudden change in voltage."),
  Q(26, C, "An inductor opposes sudden change in:", ["voltage", "resistance", "temperature", "current"], 3, "An inductor opposes sudden change in current."),
  Q(27, C, "Superposition theorem is applicable to:", ["linear networks only", "nonlinear networks only", "all networks", "AC networks only"], 0, "Superposition requires linearity (additivity + homogeneity)."),
  Q(28, E, "Gauss's law relates net electric flux through a closed surface to:", ["magnetic field", "enclosed charge", "current density", "potential"], 1, "Gauss's law: net flux ∝ enclosed charge."),
  Q(29, E, "Ampere's law and the Biot-Savart law relate:", ["electric field to charge", "potential to distance", "magnetic field to electric current", "flux to area only"], 2, "Both laws relate magnetic field to electric current."),
  Q(30, E, "The electric field due to a point charge Q at distance r is:", ["Q/(4πε₀r)", "4πε₀Q/r²", "Q·r", "Q/(4πε₀r²)"], 3, "E = Q/(4πε₀r²) for a point charge."),
  Q(31, C, "A half-wave rectifier fed from a 300 V peak supply gives DC output (approx.):", ["191 V", "95.5 V", "300 V", "47.7 V"], 1, "Vdc = Vm/π = 300/3.14 ≈ 95.5 V."),
  Q(32, C, "A full-wave bridge rectifier fed from a 225 V peak supply gives DC output (approx.):", ["143.2 V", "71.6 V", "225 V", "191 V"], 0, "Vdc = 2Vm/π = 2×225/3.14 ≈ 143.2 V."),
  Q(33, C, "The ripple frequency of a full-wave rectifier on a 50 Hz supply is:", ["25 Hz", "50 Hz", "100 Hz", "200 Hz"], 2, "Full-wave ripple = 2f = 100 Hz."),
  Q(34, C, "The maximum efficiency of a full-wave rectifier is:", ["40.6%", "81.2%", "50%", "100%"], 1, "Full-wave rectifier maximum efficiency = 81.2% (half-wave: 40.6%)."),
  Q(35, C, "The ripple factor of a half-wave rectifier is:", ["0.482", "0.5", "2.0", "1.21"], 3, "Half-wave ripple factor = 1.21 (full-wave: 0.482)."),
  Q(36, C, "A capacitor filter is connected:", ["in parallel with the load", "in series with the load", "across the supply only", "in place of the load"], 0, "Capacitor filters connect in parallel with the load."),
  Q(37, C, "An inductor (choke) filter is connected:", ["in parallel with the load", "across the supply", "in series with the load", "in place of the diode"], 2, "Inductor filters connect in series with the load."),
  Q(38, C, "A Zener diode voltage regulator operates in the:", ["forward bias region", "reverse breakdown region", "cut-off region", "saturation region"], 1, "Zener regulators work in reverse breakdown, in parallel with the load."),
  Q(39, C, "Six cells each rated 2 V, 100 Ah are connected in series. The battery voltage and capacity are:", ["2 V, 600 Ah", "12 V, 600 Ah", "2 V, 100 Ah", "12 V, 100 Ah"], 3, "Series adds voltage (12 V) at constant Ah (100 Ah)."),
  Q(40, C, "The specific gravity of electrolyte in a fully charged lead-acid cell is approx.:", ["1.26", "1.15", "1.00", "1.40"], 0, "Fully charged specific gravity ≈ 1.26–1.28."),
  Q(41, C, "During charging of a wet lead-acid battery, the gas released is:", ["oxygen", "chlorine", "hydrogen", "carbon dioxide"], 2, "Charging releases explosive hydrogen — ventilation essential."),
  Q(42, C, "A battery delivers 90 Ah on discharge after receiving 100 Ah on charge. Its ampere-hour efficiency is:", ["80%", "90%", "100%", "75%"], 1, "ηAh = 90/100 × 100 = 90%."),
  Q(43, C, "With ηAh = 90%, Vd = 1.9 V and Vc = 2.3 V, the watt-hour efficiency is (approx.):", ["90%", "82.6%", "65%", "74%"], 3, "ηWh = 0.90 × 1.9/2.3 ≈ 74%."),
  Q(44, C, "SMF (VRLA) batteries require no water topping because they use:", ["immobilised electrolyte (AGM/Gel) with recombinant valves", "dilute acid electrolyte", "distilled water only", "larger plates"], 0, "SMF/VRLA use immobilised electrolyte and recombinant valves."),
  Q(45, C, "A PMMC instrument is used on:", ["AC only", "both AC and DC", "DC only", "neither"], 2, "PMMC works on DC only, measuring average value with a uniform scale."),
  Q(46, C, "A moving-iron instrument measures:", ["average value on DC only", "RMS value on AC and DC", "peak value on AC only", "power directly"], 1, "Moving-iron instruments measure RMS value."),
  Q(47, C, "A dynamometer wattmeter can be used on:", ["DC only", "AC only", "three-phase only", "both AC and DC"], 3, "Dynamometer instruments work on both AC and DC with uniform scale."),
  Q(48, C, "The induction-type energy meter (kWh) works on:", ["AC only", "DC only", "both AC and DC", "frequency only"], 0, "Induction meters work on AC only and measure total energy."),
  Q(49, C, "A 1 A meter of resistance 1 Ω is extended to 50 A. The shunt required is (approx.):", ["0.98 Ω", "2 Ω", "0.0204 Ω", "50 Ω"], 2, "m = 50; Rsh = Rm/(m−1) = 1/49 ≈ 0.0204 Ω."),
  Q(50, C, "A voltmeter (100 Ω, 10 V range) is extended to 100 V. The series multiplier is:", ["100 Ω", "900 Ω", "1,000 Ω", "99 Ω"], 1, "m = 10; Rse = Rm(m−1) = 100×9 = 900 Ω."),
  Q(51, C, "A wattmeter measures instantaneous ____ and an energy meter measures ____ over time:", ["current; voltage", "voltage; power", "frequency; power", "power; energy"], 3, "Wattmeter measures power; energy meter integrates energy (kWh)."),
  Q(52, C, "High insulation resistance (MΩ) is measured using a:", ["Megger", "multimeter", "clamp meter", "earth tester"], 0, "A Megger measures insulation resistance in MΩ."),
  Q(53, C, "Earth electrode resistance is measured using a:", ["Megger", "earth tester", "ohmmeter alone", "clamp meter"], 1, "An earth tester measures earth electrode resistance."),
  Q(54, C, "A clamp meter measures current:", ["by opening the circuit", "only on DC", "without breaking the circuit", "only above 1,000 A"], 2, "Clamp meters measure current without breaking the circuit."),
  Q(55, C, "Which secondary must never be open-circuited while energized?", ["PT secondary", "Fuse", "Battery", "CT secondary"], 3, "An open CT secondary induces dangerously high voltage."),
  Q(56, C, "Very low resistance is measured using the:", ["Kelvin double bridge", "Wheatstone bridge", "Schering bridge", "Megger"], 0, "Kelvin double bridge measures very low resistance."),
  Q(57, C, "In the vapour-compression refrigeration cycle, heat is absorbed from the cooled space in the:", ["compressor", "evaporator", "condenser", "expansion valve"], 1, "The evaporator absorbs heat, boiling refrigerant to vapour."),
  Q(58, C, "A refrigeration compressor is protected against unsafe pressures by:", ["thermostat only", "expansion valve", "high-pressure and low-pressure cutouts", "condenser fan"], 2, "HP and LP cutouts protect the compressor."),
  Q(59, C, "A transformer has N = 500, Φm = 1 mWb, f = 50 Hz. The induced EMF is:", ["44.4 V", "222 V", "55.5 V", "111 V"], 3, "E = 4.44×f×N×Φm = 4.44×50×500×0.001 = 111 V."),
  Q(60, C, "Core (iron) losses of a transformer are found by the:", ["open-circuit test", "short-circuit test", "load test", "polarity test"], 0, "Open-circuit test finds core losses (hysteresis + eddy current)."),
  Q(61, C, "Copper losses of a transformer are found by the:", ["open-circuit test", "short-circuit test", "impedance test only", "turns test"], 1, "Short-circuit test finds copper losses (I²R)."),
  Q(62, C, "Transformer efficiency is maximum when:", ["primary current is maximum", "secondary is open", "iron loss = copper loss", "flux is zero"], 2, "Maximum efficiency when iron loss equals copper loss."),
  Q(63, C, "A transformer must never be connected to:", ["AC supply", "three-phase supply", "low voltage", "DC supply"], 3, "On DC (f = 0) reactance is zero and the winding burns."),
  Q(64, C, "For parallel operation, transformers must have same voltage ratio, polarity, phase sequence and:", ["same percentage impedance", "same kVA only", "opposite polarity", "different frequency"], 0, "Equal percentage impedance ensures proper load sharing."),
  Q(65, C, "In a DC machine, lap winding (A = P) is preferred for:", ["high voltage, low current", "high current, low voltage", "very high speed", "single-phase supply"], 1, "Lap winding gives many parallel paths — high current."),
  Q(66, C, "Which DC motor must never be started without a load?", ["DC shunt motor", "DC compound motor (level)", "DC series motor", "Universal motor"], 2, "A series motor races unloaded; it has very high starting torque."),
  Q(67, C, "Armature reaction in a DC machine is mainly counteracted using:", ["commutator segments", "brush springs", "end rings", "interpoles"], 3, "Interpoles and compensating windings counteract armature reaction."),
  Q(68, C, "Speed control of a DC shunt motor is mainly achieved by:", ["armature resistance only", "field flux control", "supply frequency", "changing poles"], 1, "Field-flux control varies shunt motor speed."),
  Q(69, C, "Compared with DOL starting, star-delta starting reduces starting line current and torque to:", ["1/3", "full value", "1/2", "1/6"], 0, "Star-delta cuts both to 1/3 of DOL values."),
  Q(70, C, "The synchronous speed of a 4-pole, 50 Hz induction motor is:", ["1,000 rpm", "3,000 rpm", "1,500 rpm", "750 rpm"], 2, "Ns = 120f/P = 120×50/4 = 1,500 rpm."),
  Q(71, C, "A 4-pole, 50 Hz motor runs at 1,440 rpm. Its slip is:", ["2%", "6%", "10%", "4%"], 3, "Ns = 1,500 rpm; s = (1500−1440)/1500 = 4%."),
  Q(72, C, "The rotor frequency of the motor in Q71 is:", ["50 Hz", "2 Hz", "4 Hz", "0 Hz"], 1, "fr = s×f = 0.04×50 = 2 Hz."),
  Q(73, C, "The direction of a 3-phase induction motor is reversed by:", ["interchanging any two phase leads", "changing DC polarity", "changing frequency", "reversing the starter"], 0, "Interchanging any two supply leads reverses rotation."),
  Q(74, C, "A single-phase induction motor is made self-starting using:", ["a larger rotor", "a DC supply", "an auxiliary winding", "a second stator"], 2, "Auxiliary windings (split-phase, capacitor-start, shaded-pole) provide starting torque."),
  Q(75, C, "Which condition is NOT required when synchronizing an alternator to a busbar?", ["Equal voltage", "Equal frequency", "Same phase sequence", "Same prime mover fuel"], 3, "Voltage, frequency, phase sequence and phase angle must match; fuel need not."),
  Q(76, C, "Active power (kW) sharing between paralleled alternators is controlled by the:", ["excitation / AVR", "prime mover governor", "synchroscope", "circuit breaker"], 1, "Governor controls kW sharing; AVR/excitation controls kVAR."),
  Q(77, C, "Reactive power (kVAR) sharing is controlled by:", ["excitation / AVR", "prime mover speed", "fuel flow", "load angle only"], 0, "Excitation (AVR) controls reactive power sharing and power factor."),
  Q(78, C, "Open-loop positioning in discrete steps is performed by:", ["servo motors", "induction motors", "stepper motors", "DC shunt motors"], 2, "Stepper motors move in discrete open-loop steps."),
  Q(79, E, "Per-unit impedance Zpu is defined as:", ["Zactual × Zbase", "Zbase / Zactual", "Zactual + Zbase", "Zactual / Zbase"], 3, "Zpu = Zactual/Zbase with Zbase = kVbase²/MVAbase."),
  Q(80, E, "The base impedance for 11 kV, 100 MVA is:", ["11 Ω", "1.21 Ω", "0.121 Ω", "121 Ω"], 1, "Zbase = 11²/100 = 1.21 Ω."),
  Q(81, E, "Violet glow and hissing ionization around HV conductors is:", ["corona", "skin effect", "ferranti rise", "hysteresis"], 0, "Corona causes power loss and radio interference."),
  Q(82, E, "The most common fault in a power system is:", ["L-L-L fault", "L-L fault", "single line-to-ground (L-G)", "open circuit"], 2, "L-G faults are most common (~70–80%)."),
  Q(83, E, "The most severe fault is usually:", ["L-G fault", "balanced three-phase (L-L-L) fault", "L-L fault", "single-phase open"], 1, "The balanced L-L-L fault is usually most severe."),
  Q(84, C, "A fuse must always be connected in series with the:", ["neutral conductor", "earth conductor", "load only", "live (phase) conductor"], 3, "Fuses and single-pole switches go in the live conductor."),
  Q(85, C, "Merz-Price (differential) protection compares:", ["input and output currents", "voltage at two points", "frequency variations", "temperature rises"], 0, "Differential protection compares input vs output current."),
  Q(86, C, "The standard main switchboard breaker on ships at 440 V is:", ["MCB", "MCCB", "ACB", "SF6 breaker"], 2, "Air Circuit Breakers are standard shipboard main breakers."),
  Q(87, C, "Transient stability on an infinite bus is assessed by:", ["skin effect", "equal area criterion", "per-unit system", "Gauss's law"], 1, "Equal area criterion assesses transient stability."),
  Q(88, E, "Closed-loop control improves stability and reduces error using:", ["open-loop feed", "manual adjustment", "hysteresis", "negative feedback"], 3, "Negative feedback compares output with set point."),
  Q(89, E, "Sustained steady-state error in proportional-only control (offset) is eliminated by adding:", ["integral action", "derivative action", "more gain", "a filter"], 0, "Integral action removes offset."),
  Q(90, E, "Continuous unwanted oscillation of a controlled variable is called:", ["offset", "deviation", "hunting", "drift"], 2, "Hunting is continuous unwanted oscillation around set point."),
  Q(91, A, "Sentence completion: The ETO must ensure that the switchboard is properly _____ before energising it.", ["earthed", "isolated", "painted", "labelled"], 0, "Circuits are earthed before energising so that fault current has a safe path to ground."),
  Q(92, A, "Choose the grammatically correct sentence:", ["The ETO maintains the switchboard.", "The ETO maintain the switchboard.", "The ETO maintaining the switchboard.", "The ETO had maintained switchboard."], 0, "Singular subject “the ETO” takes the singular verb “maintains”."),
  Q(93, A, "Fill in the blank: The output power depends ___ the load.", ["with", "on", "at", "upon of"], 1, "“Depends on” is the correct preposition."),
  Q(94, A, "The antonym of “vigilant” is:", ["watchful", "alert", "negligent", "careful"], 2, "Vigilant (watchful) is the opposite of negligent (careless)."),
  Q(95, A, "The synonym of “cautious” is:", ["reckless", "careful", "hasty", "careless"], 1, "“Cautious” means careful."),
  Q(96, A, "A ship's daily fuel consumption rises from 50 MT to 55 MT. The percentage increase is:", ["5%", "10%", "15%", "55%"], 1, "(55−50)/50 × 100 = 10%."),
  Q(97, A, "Rs. 15,000 is shared between A and B in the ratio 3 : 2. A's share is:", ["Rs. 9,000", "Rs. 6,000", "Rs. 7,500", "Rs. 3,000"], 0, "Total parts = 5; A = 15,000 × 3/5 = Rs. 9,000."),
  Q(98, A, "A launch covers 60 km at 48 km/h. The time taken is:", ["1 hour", "1.25 hours", "1.5 hours", "0.8 hour"], 1, "Time = distance/speed = 60/48 = 1.25 hours."),
  Q(99, A, "In a mirror image:", ["top and bottom interchange", "left and right interchange", "front and back interchange", "nothing changes"], 1, "Mirror images flip left and right."),
  Q(100, A, "Main idea: What does the passage mainly stress about the ETO's role?", ["Speed of repairs above all else", "Redundancy, backups and safety-first continuity", "Replacing engineers with automation", "Avoiding all electrical work"], 1, "The passage stresses continuity through redundancy and backups, with safety first.", 'etoSafety'),
]

for (const question of QUESTIONS) {
  if (ETO_SOLUTIONS[question.id]) question.steps = ETO_SOLUTIONS[question.id]
}
