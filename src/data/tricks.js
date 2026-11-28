// Short solving tricks, grouped by exam and section. Used by the Tricks library
// and by the inline "Quick Trick" card shown with each question.

const STATION_MASTER = [
  {
    section: 'scienceMath', topic: 'Arithmetic shortcuts',
    tips: [
      'Successive changes: net % = a + b + ab/100 (use negative signs for discounts).',
      'False weight: gain % = (true weight − false weight) / false weight × 100.',
      'Alternate-day work: take LCM of days as total units, then count 2-day cycles.',
    ],
  },
  {
    section: 'scienceMath', topic: 'Number system & algebra',
    tips: [
      'Product of two numbers = HCF × LCM — use it to find one when the other is known.',
      'For ax² + bx + c = 0: sum of roots = −b/a and product = c/a.',
      'Mean proportional of A and B is √(AB); third proportional is B²/A.',
    ],
  },
  {
    section: 'scienceMath', topic: 'Data interpretation',
    tips: [
      'Pie chart: 1% = 3.6°. Compare angles directly for ratios — skip raw values.',
      'Growth % = (final − initial) / initial × 100. Check axis units first.',
      'Venn: n(A∪B) = n(A) + n(B) − n(A∩B); fill 3-set diagrams from the centre outward.',
    ],
  },
  {
    section: 'scienceMath', topic: 'Basic Science',
    tips: [
      'F = ma, p = mv, W = Fs cosθ, P = W/t — write the formula before substituting.',
      'Work is zero when force is perpendicular to displacement (cos 90° = 0).',
      'Convex mirror = virtual, diminished, upright; used in rear-view mirrors.',
    ],
  },
  {
    section: 'logical', topic: 'Syllogism & assumptions',
    tips: [
      'Draw the minimum Venn diagram first; a conclusion must hold in every valid diagram.',
      'Either-or needs two false conclusions with the same terms forming Some + No.',
      'Reject assumptions with extreme words: only, always, never, all, completely.',
    ],
  },
  {
    section: 'logical', topic: 'Relations, clocks & calendars',
    tips: [
      'Use symbols for gender (+ male, − female) and eliminate options of the wrong gender.',
      "A @ B meaning 'B is father of A' reverses the subject — read it twice.",
      'Clock angle θ = |30H − 5.5M|; hands coincide 22 times in 24 hours.',
      'Odd days: normal year = 1, leap year = 2; 100 yrs = 5, 400 yrs = 0.',
    ],
  },
  {
    section: 'logical', topic: 'Reading Comprehension',
    tips: [
      'Scan the questions first, then label each paragraph in two words as you read.',
      'An inference must be fully supported by the passage — never bring outside facts.',
      'Eliminate options with extreme words or a flipped negative before selecting.',
    ],
  },
  {
    section: 'mental', topic: 'Analogy & series',
    tips: [
      'Name the relation exactly (worker–place, tool–action, opposite, part–whole) before checking options.',
      'For number series, test differences first, then ratios, then squares/cubes.',
      'Triangular series adds +2, +3, +4; doubling series multiplies by 2.',
    ],
  },
  {
    section: 'mental', topic: 'Coding & ranking',
    tips: [
      'Find the shift (+n or −n) on one word and apply it uniformly to every letter.',
      'For letter-position codes, convert each letter once and concatenate carefully.',
      'Position from right = total − position from left + 1.',
    ],
  },
]

const NTPC = [
  {
    section: 'ga', topic: 'General Awareness',
    tips: [
      'Revise static GK in tables: zones/HQs, gauges, national symbols, articles and amendments.',
      'Constitution dates: adopted 26 Nov 1949, in force 26 Jan 1950.',
      'For current affairs, link the event to a person, place and year — three anchors beat rereading.',
    ],
  },
  {
    section: 'reasoning', topic: 'Reasoning',
    tips: [
      'Convert "All A are B" to "Some B are A" immediately — it is a definite conclusion.',
      'In blood relations, fix the gender of the target person first and eliminate options.',
      'For one-minute puzzles, build a grid and mark ✓ and ✗ before guessing.',
    ],
  },
  {
    section: 'maths', topic: 'Numerical Ability',
    tips: [
      'Memorise fraction–percentage pairs (1/8 = 12.5%, 1/6 ≈ 16.67%) to save calculation time.',
      'For time–speed–distance, convert km/h to m/s by multiplying by 5/18.',
      'Use LCM-as-total-units for work and pipe problems.',
    ],
  },
]

const CAT = [
  {
    section: 'varc', topic: 'Reading Comprehension',
    tips: [
      'Spend 20 seconds on the questions before reading — it focuses your first pass.',
      'Main idea lives in the first and last paragraphs; details are anchored to names and dates.',
      'In vocabulary questions, plug each option into the original sentence and test the logic.',
    ],
  },
  {
    section: 'dilr', topic: 'Data Interpretation & LR',
    tips: [
      'Scan rows/columns asked about before reading the whole table; check axis multipliers.',
      'Approximate widely spaced options to two significant figures.',
      'For data sufficiency, test I alone, reset, then II alone — combine only if both fail.',
    ],
  },
  {
    section: 'qa', topic: 'Quantitative Ability',
    tips: [
      'Pick the easiest question in the set first — accuracy matters more than order.',
      'Use options: work backwards from the answer choices when the algebra gets long.',
      'TITA has no negative marking, so attempt every one with a sensible estimate.',
    ],
  },
]

export const TRICKS = {
  'station-master': STATION_MASTER,
  'ntpcg-ug': NTPC,
  cat: CAT,
}

export function getTrickGroups(examId) {
  return TRICKS[examId] || []
}

export function getInlineTips(examId, sectionId) {
  const group = getTrickGroups(examId).find((g) => g.section === sectionId)
  return group ? group.tips : []
}
