// Dynamic solution-card generator for every question in the mock tests.
// Output shape: { steps, formula, quickTip, watchOut }.
// Steps follow the question's own post-submit explanation. The formula/rule,
// quick tip and watch-out come from strictly matched topic rules, so no topic's
// text (e.g. LCM/HCF) is ever applied to a different topic.

const norm = (text) => text.replace(/−/g, '-').replace(/–/g, '-')

const has = (question, re) => re.test(norm(question.text))
const nums = (question) => (norm(question.text).match(/\d+(?:\.\d+)?/g) || []).map(Number)

const isQuadratic = (question) => has(question, /x\s*²|x\s*\^2|quadratic|\broots?\b/i)
const isLinear = (question) => !isQuadratic(question) && has(question, /\b\d*\s*x\s*[+-]\s*\d+\s*=\s*\d+/i)

function tidy(text) {
  return String(text)
    .replace(/\s+/g, ' ')
    .replace(/\s*\/\s*/g, ' ÷ ')
    .replace(/\*/g, '×')
    .replace(/\s*=\s*/g, ' = ')
    .trim()
}

function shorten(text) {
  const clean = tidy(text)
  return clean.length > 118 ? `${clean.slice(0, 115)}...` : clean
}

function result(steps, formula, quickTip, watchOut) {
  return {
    steps: steps.map(shorten),
    formula: tidy(formula),
    quickTip: tidy(quickTip),
    watchOut: tidy(watchOut),
  }
}

function generic(question) {
  const hasNumbers = nums(question).length > 0
  return result(
    [
      'Read the question once and decide exactly what it asks you to find.',
      hasNumbers ? 'Write the given values with labels so you do not mix them up.' : 'Write down the given facts in short phrases.',
      'Choose the operation or rule that matches the question type.',
      'Calculate slowly and check that the answer fits the question.',
    ],
    'Use the definition or rule that matches this question type, then substitute the given values.',
    'Slow is smooth: read, choose, calculate, check.',
    'Do not rush — read what is actually being asked.',
  )
}

const RULES = [
  {
    id: 'linear-equation',
    when: isLinear,
    build(question) {
      const text = norm(question.text)
      const m = text.match(/(\d*)\s*x\s*([+-])\s*(\d+)\s*=\s*(\d+)/i)
      if (!m) {
        return result(
          ['Keep the letter on one side of the equals sign.', 'Move numbers across by doing the opposite sign.', 'Divide to leave the letter on its own.'],
          'Isolate the variable: undo addition/subtraction first, then multiplication/division.',
          'Move first, divide second — do both in one line.',
          'Changing a sign wrongly is the biggest algebra mistake.',
        )
      }
      const coefficient = Number(m[1] || 1)
      const sign = m[2]
      const moved = Number(m[3])
      const rhs = Number(m[4])
      const total = sign === '-' ? rhs + moved : rhs - moved
      const answer = total / coefficient
      return result(
        [
          `Move the ${sign === '-' ? '-' : '+'} ${moved} across: ${sign === '-' ? `${rhs} + ${moved}` : `${rhs} - ${moved}`} = ${total}.`,
          `Divide ${total} by ${coefficient}: ${total} ÷ ${coefficient} = ${answer}.`,
          `So x = ${answer}.`,
        ],
        'Isolate the variable: undo addition/subtraction first, then multiplication/division.',
        'Move the constant first, then divide — one line each.',
        'Do not forget to change the sign when a number crosses the equals sign.',
      )
    },
  },
  {
    id: 'quadratic',
    when: isQuadratic,
    build(question) {
      const text = norm(question.text)
      const m = text.match(/([+-]?\d*)\s*x\s*²\s*([+-]\s*\d+)?\s*x?\s*([+-]\s*\d+)?/i)
      const a = m ? Number(m[1] || 1) : null
      const b = m && m[2] ? Number(m[2].replace(/\s/g, '')) : null
      const c = m && m[3] ? Number(m[3].replace(/\s/g, '')) : null
      const steps = ['You see x², so treat this as a quadratic, not a linear equation.']
      if (a !== null && b !== null && c !== null) {
        steps.push(`Read the parts: a = ${a}, b = ${b}, c = ${c}.`)
        steps.push(`Sum of roots = -b ÷ a = ${-b / a}; product = c ÷ a = ${c / a}.`)
      } else {
        steps.push('Write the equation in the form ax² + bx + c = 0.')
        steps.push('Use the root-sum and root-product shortcuts.')
      }
      return result(
        steps,
        'For ax² + bx + c = 0: sum of roots = -b/a and product of roots = c/a.',
        'Spot x² first; the root-sum trick skips solving both roots.',
        'Never use the linear move-and-divide trick on an x² question.',
      )
    },
  },
  {
    id: 'reverse-percent',
    when: (q) => has(q, /(\d+)%\s*of.*\bis\b\s*(\d+)/i) && has(q, /what is the (original )?number|find the number/i),
    build(question) {
      const m = norm(question.text).match(/(\d+)%\s*of.*\bis\b\s*(\d+)/i)
      const percent = m ? Number(m[1]) : nums(question)[0]
      const part = m ? Number(m[2]) : nums(question)[1]
      const onePercent = part / percent
      return result(
        [
          `${percent}% means ${percent} out of 100.`,
          `If ${percent}% is ${part}, then 1% is ${part} ÷ ${percent} = ${onePercent}.`,
          `So 100% is ${onePercent} × 100 = ${onePercent * 100}.`,
        ],
        'Percentage Change = [(New − Old) / Old] × 100.',
        'Find 1% first, then jump straight to 100%.',
        'Do not subtract the percent from the number; divide instead.',
      )
    },
  },
  {
    id: 'percent-of',
    when: (q) => has(q, /what is \d+% of|find \d+% of|calculate \d+% of|\d+%/i) && !has(q, /profit|loss|discount|pie chart|sector|central angle/i),
    build(question) {
      const n = nums(question)
      const percent = n[0]
      const base = n[1]
      if (percent === undefined || base === undefined) return generic(question)
      return result(
        [
          'Simplify the fraction first: cancel common factors before multiplying.',
          `Turn ${percent}% into ${percent}/100 = ${percent / 100}.`,
          `Multiply the base: ${base} × ${percent / 100} = ${(base * percent) / 100}.`,
        ],
        'Part = base × percent / 100.',
        '10% is a decimal shift — use it to check your answer.',
        'Do not treat 15% as the plain number 15.',
      )
    },
  },
  {
    id: 'profit-loss',
    when: (q) => has(q, /profit|loss|discount|cost price|selling price|marked price|dealer|false weight/i),
    build(question) {
      const text = norm(question.text)
      const percentMatch = text.match(/(\d+)%/)
      const priceMatch = text.match(/₹\s*(\d+)|price\s+(?:of\s+)?(\d+)/i)
      const percent = Number(percentMatch?.[1] || nums(question)[1])
      const price = Number(priceMatch?.[1] || priceMatch?.[2] || nums(question)[0])
      if (has(question, /discount/i) && Number.isFinite(percent) && Number.isFinite(price)) {
        const discount = (price * percent) / 100
        return result(
          [
            `Discount means ${percent} out of every 100 of the marked price.`,
            `Cancel first: ${percent}/100 of ${price} = ${percent / 100} × ${price} = ${discount}.`,
            `Selling price = ${price} - ${discount} = ${price - discount}.`,
          ],
          'Discount is always calculated on Marked Price (MP). SP = MP − Discount.',
          'Profit % = (Profit / CP) × 100; Loss % = (Loss / CP) × 100.',
          'Selling Price (SP) = CP × [(100 ± Profit/Loss %) / 100].',
        )
      }
      if (Number.isFinite(percent) && Number.isFinite(price)) {
        const change = (price * percent) / 100
        return result(
          [
            `Take the cost price ${price} as your starting point.`,
            `${percent}% of ${price} = ${change}.`,
            has(question, /loss/i)
              ? `Selling price = ${price} - ${change} = ${price - change}.`
              : `Selling price = ${price} + ${change} = ${price + change}.`,
          ],
          'Profit or loss % is counted on cost price. Profit: SP = CP + Profit; Loss: SP = CP − Loss.',
          'Take CP as 100 for quick profit sums.',
          'Add for profit, subtract for loss — do not mix them.',
        )
      }
      return result(
        ['Take the cost price as your starting 100.', 'Find the profit or loss percent on that cost price.', 'Add profit or subtract loss to get the selling price.'],
        'Profit % = (Profit / CP) × 100; Loss % = (Loss / CP) × 100.',
        'Selling Price (SP) = CP × [(100 ± Profit/Loss %) / 100].',
        'Discount is always calculated on Marked Price (MP). SP = MP − Discount.',
      )
    },
  },
  {
    id: 'angle-ratio',
    when: (q) => has(q, /angle/i) && has(q, /\d+\s*:\s*\d+/) && has(q, /triangle/i),
    build(question) {
      const parts = (norm(question.text).match(/\d+/g) || []).slice(0, 3).map(Number)
      const sum = parts.reduce((a, b) => a + b, 0)
      const unit = sum ? 180 / sum : 0
      const largest = Math.max(...parts) * unit
      return result(
        [
          'A triangle’s angles add to 180°, not to the ratio total.',
          `Add the ratio parts: ${parts.join(' + ')} = ${sum}.`,
          `One part = 180 ÷ ${sum} = ${unit}, so the largest angle = ${largest}.`,
        ],
        'Sum of triangle angles = 180°; each angle = its ratio part × (180 / sum of parts).',
        'Split 180° into ratio parts — one part at a time.',
        'Do not treat the ratio parts as degrees.',
      )
    },
  },
  {
    id: 'ratio',
    when: (q) => has(q, /\d+\s*:\s*\d+/) && !has(q, /clock|hour hand|minute hand|\b\d{1,2}:\d{2}\b/i),
    build(question) {
      const text = norm(question.text)
      const ratio = text.match(/(\d+)\s*:\s*(\d+)/)
      const total = nums(question).find((x) => x > Number(ratio?.[1] || 0) + Number(ratio?.[2] || 0))
      if (!ratio) return generic(question)
      const a = Number(ratio[1])
      const b = Number(ratio[2])
      const sum = a + b
      if (total === undefined) {
        return result(
          [`Add the ratio parts: ${a} + ${b} = ${sum}.`, `One part is the total ÷ ${sum}.`, 'Multiply one part by the share you need.'],
          'One part = total / sum of ratio parts; share = one part × its ratio number.',
          'One part first, then multiply.',
          'Do not divide by just one ratio number.',
        )
      }
      const one = total / sum
      return result(
        [
          `Add the parts: ${a} + ${b} = ${sum}.`,
          `Cancel where possible: one part = ${total} ÷ ${sum} = ${one}.`,
          `Bigger share = ${Math.max(a, b)} × ${one} = ${Math.max(a, b) * one}.`,
        ],
        'One part = total / sum of ratio parts; share = one part × its ratio number.',
        'One part first, then multiply.',
        'Use the bigger ratio number for the bigger share.',
      )
    },
  },
  {
    id: 'average',
    when: (q) => has(q, /average|\bmean\b|median|mode|range of|first \d+ natural/i),
    build(question) {
      const n = nums(question)
      return result(
        [
          'Add all the values to get one total.',
          n.length >= 2 ? `For example, ${n.slice(0, 3).join(' + ')} gives the running total.` : 'Keep a running total as you read each value.',
          'Divide that total by how many values there are.',
        ],
        'Average = total of values / number of values.',
        'Use totals, not averages of averages.',
        'Do not average two averages — add the totals first.',
      )
    },
  },
  {
    id: 'speed',
    when: (q) =>
      has(q, /speed|km\/h|km\/hr|train|distance.*time|convert\s+\d+\s*km\/h/i) &&
      !has(q, /weight|\bforce\b|\bmass\b|acceleration|m\/s²/i) &&
      !has(q, /chart|graph|bar|pie|table|survey|passenger traffic|coded|code language|written as|coding/i),
    build(question) {
      const n = nums(question)
      return result(
        [
          'Use speed = distance / time.',
          n.length >= 2 ? `Put the given values in: distance ${n[0]}, time ${n[1]}.` : 'Write the distance and time from the question.',
          has(question, /km\/h|km\/hr/i) && has(question, /m\/s/i)
            ? 'To change km/h to m/s, multiply by 5/18.'
            : 'Keep the answer in the unit the question asks for.',
        ],
        'Speed = Distance / Time; km/h × 5/18 = m/s; m/s × 18/5 = km/h.',
        'Average speed (equal distances at x and y) = (2xy) / (x + y).',
        'Trains: Same direction relative speed = S1 − S2; Opposite direction = S1 + S2.',
        'Time to cross a pole = Train Length / Speed; Time to cross a platform = (Train Length + Platform Length) / Speed.',
      )
    },
  },
  {
    id: 'work',
    when: (q) => has(q, /workers|work in \d+ days|complete a work|finish a work|alternately/i),
    build(question) {
      const n = nums(question)
      return result(
        [
          'Take the LCM of the given days as the total work.',
          n.length >= 2 ? `With ${n[0]} and ${n[1]} days, find one-day work for each.` : 'Find each person’s one-day work.',
          'Add the one-day work, then divide the total by it.',
        ],
        '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂ (Chain Rule).',
        'Set total work = LCM of days so daily work units stay whole numbers.',
        'Never add the days directly.',
      )
    },
  },
  {
    id: 'triangle-area',
    when: (q) => has(q, /triangle/i) && has(q, /area|height|base/i),
    build(question) {
      const n = nums(question)
      return result(
        [
          'Triangle area = base × height / 2.',
          n.length >= 2 ? `Multiply the base and height: ${n[0]} × ${n[1]} = ${n[0] * n[1]}.` : 'Multiply the base by the height.',
          `Now halve it: ${n.length >= 2 ? n[0] * n[1] : 'that total'} ÷ 2.`,
        ],
        'Triangle Area = ½ × base × height.',
        'Halve at the end — no need to halve the base or height.',
        'Forgetting to divide by 2 is the classic triangle mistake.',
      )
    },
  },
  {
    id: 'circle-volume',
    when: (q) => has(q, /circle|radius|cylinder|cone|volume of a cube|area of a circle/i),
    build(question) {
      const n = nums(question)
      return result(
        [
          'Write the shape formula before putting in numbers.',
          has(question, /cylinder/i) ? 'Cylinder volume = π × radius² × height.' : has(question, /cone/i) ? 'Cone volume = π × radius² × height / 3.' : 'Circle area = π × radius².',
          n.length ? `Square the radius first, then multiply by π.` : 'Square the radius before multiplying.',
        ],
        'Circle Area = πr²; Circumference = 2πr; Cylinder Volume = πr²h; Cone Volume = ⅓πr²h; Sphere Volume = 4/3πr³.',
        'Square the radius before multiplying by π.',
        'Sphere Surface Area = 4πr²; Curved Surface Area of Cylinder = 2πrh.',
      )
    },
  },
  {
    id: 'trigonometry',
    when: (q) => has(q, /sin\s*\d|cos\s*\d|tan\s*\d|trigonom/i),
    build() {
      return result(
        ['Learn the small table: sin 30 = 1/2, cos 60 = 1/2, tan 45 = 1.', 'Match the angle in the question to that table.', 'Add or subtract the values as asked.'],
        'sin²θ + cos²θ = 1; Standard values: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.',
        '30-60-90 table covers most exam questions.',
        'Do not mix up sin 30 and cos 30.',
      )
    },
  },
  {
    id: 'number-system',
    when: (q) => has(q, /\bLCM\b|\bHCF\b|prime number|is prime|divisible|remainder|unit digit/i) && !has(q, /data sufficiency/i),
    build(question) {
      if (has(question, /unit digit/i)) {
        return result(
          ['Write the repeating unit-digit cycle for the base.', 'Divide the exponent by the cycle length and use the remainder.', 'Pick that position from the cycle.'],
          'Unit digits of powers repeat in a short cycle (usually 4).',
          'Write the cycle once — never calculate the full power.',
          'Do not use the exponent as a plain multiplier.',
        )
      }
      if (has(question, /prime number|is prime/i)) {
        return result(
          ['A prime number has only two factors: 1 and itself.', 'Test small primes up to the square root of the number.', 'If none divide it, the number is prime.'],
          'A prime number has exactly two factors; test divisors only up to its square root.',
          'Stop at √n — no need to test bigger numbers.',
          'Do not confuse a prime number with an odd number.',
        )
      }
      if (has(question, /remainder/i)) {
        return result(
          ['First find the LCM of the numbers used as divisors.', 'Then add the given remainder to that LCM.', 'Check that the answer leaves the same remainder.'],
          'Number = k × LCM(divisors) + remainder.',
          'LCM first, remainder last.',
          'Do not add the remainder before finding the LCM.',
        )
      }
      if (has(question, /HCF/i)) {
        return result(
          ['Break both numbers into prime factors.', 'Keep only the primes they share.', 'Take the smallest power of each shared prime.'],
          'HCF = product of the smallest powers of common primes.',
          'Factorise first — never multiply the original numbers.',
          'Do not take the biggest powers — that gives LCM.',
        )
      }
      return result(
        ['Break the numbers into prime factors.', 'Keep every prime that appears.', 'Take the biggest power of each prime.'],
        'LCM × HCF = Product of two numbers (a × b).',
        'HCF of fractions = HCF of Numerators / LCM of Denominators; LCM of fractions = LCM of Numerators / HCF of Denominators.',
        'Factorise first — never multiply the original numbers.',
        'Do not drop a prime just because it appears in only one number.',
      )
    },
  },
  {
    id: 'probability',
    when: (q) => has(q, /probability|coin|die|dice|draw a|balls|flags/i),
    build() {
      return result(
        ['Count the favourable outcomes.', 'Count every possible outcome.', 'Divide favourable by total.'],
        'Probability = favourable outcomes / total possible outcomes.',
        'List the sample space first — it makes the fraction obvious.',
        'Always count the total before dividing.',
      )
    },
  },
  {
    id: 'venn',
    when: (q) => has(q, /venn|both|only |neither|at least one|n\(A/i),
    build() {
      return result(
        ['Draw two overlapping circles.', 'Put the "both" number in the middle first.', 'Fill the outer parts, then add or subtract what is asked.'],
        'Total = n(A) + n(B) − n(Both) + n(Neither); if everyone is in at least one group, n(Neither) = 0.',
        'Middle overlap first, then the outer regions.',
        'Subtracting the overlap twice is the common mistake.',
      )
    },
  },
  {
    id: 'pie-chart',
    when: (q) => has(q, /pie chart|sector|central angle/i),
    build(question) {
      const n = nums(question)
      return result(
        ['A full circle is 360 degrees and also 100 percent.', n.length ? `The given angle is ${n[0]} degrees.` : 'Use the angle from the chart.', 'Divide the angle by 3.6 to get the percent.'],
        'Total Value = 100% = 360°; Percentage to Degrees: multiply by 3.6; Degrees to Percentage: divide by 3.6.',
        '90° = 25%, 180° = 50% — use these anchors.',
        'Do not convert to raw numbers before comparing slices.',
      )
    },
  },
  {
    id: 'chart-table',
    when: (q) => has(q, /table|bar graph|line graph|chart|survey|monthly|passenger traffic/i),
    build() {
      return result(
        ['Read only the row or column the question asks about.', 'Write those numbers on paper.', 'Add, subtract or divide as the question asks.'],
        'Use only the relevant row/column; growth = (final − initial) / initial × 100.',
        'Read the asked row first, then calculate.',
        'Check the axis scale before using a value.',
      )
    },
  },
  {
    id: 'data-sufficiency',
    when: (q) => has(q, /data sufficiency/i),
    build() {
      return result(
        ['Test statement one by itself.', 'Forget it and test statement two by itself.', 'Use both only if neither worked alone.'],
        'A statement is sufficient only if it gives one unique answer by itself.',
        'Check Statement I alone, then Statement II alone. If both fail, combine them.',
        'For n variables, you generally need n distinct equations.',
      )
    },
  },
  {
    id: 'binary-logic',
    when: (q) => has(q, /truth-teller|liar|truthful|binary logic/i),
    build() {
      return result(
        ['Assume one person is truthful.', 'Test their statement against the others.', 'A contradiction proves them a liar.'],
        'A truth-teller always states facts; a liar always states falsehoods.',
        'Start with the person whose statement mentions "liar".',
        'Nobody can truthfully say "I am a liar".',
      )
    },
  },
  {
    id: 'assumption',
    when: (q) => has(q, /assumption/i),
    build() {
      return result(
        ['Ask: is this needed for the statement to make sense?', 'Check that it is not stated directly in the line.', 'Reject extreme or after-the-event ideas.'],
        'An implicit assumption is unstated, necessary and moderate.',
        'Look for the hidden "why" behind the statement.',
        'Extreme words like only, always, never usually invalidate an assumption.',
      )
    },
  },
  {
    id: 'syllogism',
    when: (q) => has(q, /syllogism|statements:|conclusions?:|all a are|some a are/i),
    build() {
      return result(
        ['Draw the smallest possible circles for the statements.', 'A conclusion must be true in every drawing.', 'If it is only possible, do not mark it definite.'],
        'Positive statements yield positive conclusions. "All A are B" does NOT mean "All B are A". It means "Some B are A".',
        'Minimum Venn first, then check "definitely".',
        '"No A is B" implies "No B is A" and "Some A are not B".',
      )
    },
  },
  {
    id: 'blood-relation',
    when: (q) => has(q, /brother|sister|father|mother|aunt|uncle|family tree|related to/i),
    build() {
      return result(
        ['Break the sentence into small pairs.', 'Write the relation and gender for each pair.', 'Join the pairs to reach the final person.'],
        'Draw a Family Tree: Square/Box for Males (+), Circle for Females (−). Horizontal lines for siblings (—), double lines for couples (=), vertical lines for generations (|).',
        'Draw arrows for each relation — no mental juggling.',
        'Track gender at every step; maternal is not paternal.',
      )
    },
  },
  {
    id: 'clock',
    when: (q) => has(q, /clock|hour hand|minute hand|angle between/i),
    build(question) {
      const n = nums(question)
      return result(
        ['Hour hand moves 30 degrees each hour.', 'Minute hand moves 5.5 degrees each minute.', n.length >= 2 ? `Use the given ${n[0]} and ${n[1]} and subtract the two angles.` : 'Subtract the two angles.'],
        'Angle = |30 × hour − 5.5 × minutes|.',
        'Coincidence (0°): 22 times in 24 hours; Straight line (180°): 22 times in 24 hours; Right angle (90°): 44 times in 24 hours.',
        '5.5° per minute is the whole trick.',
        'Do not forget the half-degree for each minute.',
      )
    },
  },
  {
    id: 'calendar',
    when: (q) => has(q, /calendar|odd days|leap year|day of the week/i),
    build() {
      return result(
        ['A normal year adds 1 odd day, a leap year adds 2.', 'Add odd days for the years you cross.', 'Count that many days forward from the given day.'],
        'Odd days: normal year = 1, leap year = 2; 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.',
        'Odd days stack up — do not count actual dates.',
        'Do not count the starting day twice.',
      )
    },
  },
  {
    id: 'series',
    when: (q) => has(q, /series|next number|next term|missing term|sequence/i),
    build(question) {
      const n = nums(question).slice(0, 4)
      return result(
        n.length >= 2
          ? [`Find the gaps: ${n.slice(1).map((v, i) => v - n[i]).join(', ')}.`, 'If gaps are not steady, try doubling or squares.', 'Add the next gap to the last number.']
          : ['Write the differences between neighbours.', 'If they do not match, try multiplying.', 'Continue the same pattern.'],
        'Check differences first, then ratios, then squares/cubes.',
        'First differences, then ×2, then squares.',
        'Do not jump to squares before checking differences.',
      )
    },
  },
  {
    id: 'coding',
    when: (q) => has(q, /coded|code language|written as|coding/i),
    build() {
      return result(
        ['Compare one letter of the example word.', 'Count how many places it moved in the alphabet.', 'Move every letter of the new word by the same amount.'],
        'Find the constant alphabet shift and apply it to every letter.',
        'One shift repeated for every letter.',
        'Repeated letters must change the same way.',
      )
    },
  },
  {
    id: 'analogy',
    when: (q) => has(q, /analogy|::|is to /i),
    build() {
      return result(
        ['Say the link between the first pair out loud.', 'Is it workplace, tool, sound, or opposite?', 'Apply the same link to the second pair.'],
        'Identify the exact relation and keep its direction.',
        'Say the relation out loud before looking at options.',
        'Do not reverse the order of the pair.',
      )
    },
  },
  {
    id: 'ranking',
    when: (q) => has(q, /rank|from the left|from the right|row of|position/i),
    build(question) {
      const n = nums(question)
      return result(
        n.length >= 2
          ? [`Add the two positions: ${n[0]} + ${n[1]}.`, 'Take away 1 because the same person is counted twice.', `Total = ${n[0]} + ${n[1]} - 1 = ${n[0] + n[1] - 1}.`]
          : ['Add the two given positions.', 'Subtract one for the shared person.', 'That gives the total.'],
        'Rank from Left = Total + 1 − Rank from Right.',
        'When two people swap positions, the difference in their new and old ranks is the same.',
        'Forgetting the minus one is the usual error.',
      )
    },
  },
  {
    id: 'rc-main',
    when: (q) => has(q, /main idea|central theme|best expresses|mainly discusses/i),
    build() {
      return result(
        ['Read the first and last paragraph again.', 'Ask: what is the passage mostly about?', 'Throw away options that cover only one small detail.'],
        'Key concept: the thesis of a passage appears in its opening and closing lines.',
        'First + last paragraph = thesis.',
        'Do not pick a tiny detail as the whole answer.',
      )
    },
  },
  {
    id: 'rc-detail',
    when: (q) => has(q, /according to the passage|what was reported|supporting idea|what does the passage say/i),
    build() {
      return result(
        ['Find the keyword or number from the question in the passage.', 'Read one line before and one line after it.', 'Pick the option that matches those lines exactly.'],
        'Key rule: supporting details are stated, not inferred.',
        'Keyword scan, then read around it.',
        'A partial truth is still wrong.',
      )
    },
  },
  {
    id: 'rc-inference',
    when: (q) => has(q, /infer|imply|implied|suggest|author.*think/i),
    build() {
      return result(
        ['Find the line that supports your answer.', 'Ask: is this 100 percent sure from the passage?', 'If you used outside knowledge, drop that option.'],
        'Key rule: an inference must be fully supported by the passage.',
        'If it needs outside knowledge, it is wrong.',
        'Absolute words like "always" are usually traps.',
      )
    },
  },
  {
    id: 'rc-vocab',
    when: (q) => has(q, /word .*means|most nearly means|vocabulary/i),
    build() {
      return result(
        ['Look at the sentence containing the word.', 'Put each option in place of that word.', 'Keep the one that still makes sense.'],
        'Key rule: context decides meaning, not the dictionary.',
        'Substitute the option into the sentence.',
        'Do not pick the first meaning you remember.',
      )
    },
  },
  {
    id: 'science-force',
    when: (q) => has(q, /force|momentum|acceleration|mass|work done|energy|power|density|current|voltage|ohm/i),
    build(question) {
      return result(
        ['Write the one law or formula the question needs.', 'Put the given numbers into it carefully.', 'Do the calculation in small steps.'],
        'Laws: v = u + at; s = ut + ½at²; v² = u² + 2as; F = ma; W = F × d × cosθ; KE = ½mv²; PE = mgh; P = Work / Time.',
        'Density (ρ) = Mass / Volume; Ohm\'s Law: V = I × R; Power P = V × I = I²R = V²/R.',
        'Write the law before touching the numbers.',
        has(question, /gram|\bm\b|cm/i)
          ? 'Change grams to kilograms before calculating.'
          : 'Do not mix up formula symbols.',
      )
    },
  },
  {
    id: 'levers',
    when: (q) => has(q, /lever|fulcrum|load|effort|mechanical advantage|class 1|class 2|class 3/i),
    build() {
      return result(
        ['FLE = 123 trick: What is in the middle?', 'Class 1: Fulcrum in middle (Scissors, Seesaw, Crowbar).', 'Class 2: Load in middle (Wheelbarrow, Nutcracker). Class 3: Effort in middle (Tweezers, Fishing rod).'],
        'Class 1: Fulcrum between Load & Effort. Class 2: Load between Fulcrum & Effort. Class 3: Effort between Fulcrum & Load.',
        'Mechanical Advantage = Effort Arm / Load Arm.',
        'Class 1 & 2 can have MA > 1; Class 3 always has MA < 1.',
      )
    },
  },
  {
    id: 'algebra',
    when: (q) => has(q, /a²|a3|a\^2|a\^3|algebraic identity|difference of squares|sum of cubes|difference of cubes/i),
    build() {
      return result(
        ['a² − b² = (a − b)(a + b)', 'a³ + b³ = (a + b)(a² − ab + b²)', 'a³ − b³ = (a − b)(a² + ab + b²)'],
        'Algebraic Identities: Difference of squares; Sum and difference of cubes.',
        'If x + 1/x = k, then x² + 1/x² = k² − 2.',
        'Memorise the three cube identities — they appear frequently.',
      )
    },
  },
  {
    id: 'ap',
    when: (q) => has(q, /arithmetic progression|AP|nth term|common difference|12th term|10th term|sum of n terms/i),
    build() {
      return result(
        ['nth term Tn = a + (n − 1)d', 'Sum of n terms Sn = n/2 [2a + (n − 1)d] = n/2 [a + l] (where l = last term)'],
        'AP: nth term = a + (n−1)d; Sum = n/2[2a + (n−1)d] = n/2[a + last term].',
        'Identify first term (a) and common difference (d) first.',
        'For sum, you need either n or the last term (l).',
      )
    },
  },
]

function splitExplanation(question) {
  const text = (question.explanation || '').replace(/\s+/g, ' ').trim()
  if (!text) return []
  return text
    .split(/(?<=[.;])\s+|\s*,\s+(?=so\b|then\b|hence\b|therefore\b|thus\b)/i)
    .map((part) => part.replace(/^[\s.;]+|[\s.;]+$/g, '').trim())
    .filter((part) => part.length > 3)
}

function getFormula(rule, parts) {
  if (rule?.formula) return rule.formula
  return generic({ text: '', explanation: '' }).formula
}

export function getSolveTrick(question) {
  const rule = RULES.find((candidate) => candidate.when(question))
  const built = rule?.build(question) || generic(question)
  const parts = splitExplanation(question)

  let steps = parts.map(shorten).slice(0, 4)
  if (!steps.length) steps = built.steps
  if (steps.length === 1) steps.push('Now apply the rule to the given values.')

  const formulaRule = { ...rule, formula: built.formula }
  return {
    steps,
    formula: getFormula(formulaRule, parts),
    quickTip: built.quickTip || generic(question).quickTip,
    watchOut: built.watchOut || generic(question).watchOut,
  }
}
