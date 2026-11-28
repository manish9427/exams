// Snapshot of questions reused in the NTPC UG paper.
export const REASONING = [
  {
    "id": 41,
    "section": "reasoning",
    "text": "Statements: All stations are platforms. Some platforms are shelters.\nConclusions: I. Some stations are shelters. II. Some platforms are stations.\nWhich conclusion follows?",
    "options": [
      "Only I follows",
      "Only II follows",
      "Both I and II follow",
      "Neither follows"
    ],
    "answer": 1,
    "explanation": "Draw the simplest Venn: stations lie inside platforms and shelters overlap platforms. \"All A are B\" converts to \"Some B are A\", so II follows. I is only a possibility."
  },
  {
    "id": 42,
    "section": "reasoning",
    "text": "Statements: All pens are books. Some books are papers.\nConclusions: I. Some pens are papers. II. No pen is paper.\nWhich option is correct?",
    "options": [
      "Only I follows",
      "Only II follows",
      "Either I or II follows",
      "Neither follows"
    ],
    "answer": 2,
    "explanation": "Both conclusions are individually false but share subject and predicate and form a complementary pair (Some + No): the either-or condition."
  },
  {
    "id": 43,
    "section": "reasoning",
    "text": "Statements: Some cats are dogs. No dog is a rat.\nConclusion: Some cats are possibly rats. Does the conclusion follow?",
    "options": [
      "Yes, it is a valid possibility",
      "No, it is definitely false",
      "Only if all cats are dogs",
      "Only if no cat is a dog"
    ],
    "answer": 0,
    "explanation": "Possibility rule: with no direct negative restriction between cats and rats, the possibility is true. The cats that are dogs cannot be rats, but the others may be."
  },
  {
    "id": 44,
    "section": "reasoning",
    "text": "If 'P + Q' means P is the father of Q, 'P − Q' means P is the sister of Q, 'P × Q' means P is the brother of Q and 'P ÷ Q' means P is the mother of Q, how is A related to C in 'A ÷ B × C'?",
    "options": [
      "Mother",
      "Father",
      "Sister",
      "Aunt"
    ],
    "answer": 0,
    "explanation": "A ÷ B means A is the mother of B; B × C means B is the brother of C. So A is the mother of both B and C."
  },
  {
    "id": 45,
    "section": "reasoning",
    "text": "Using the same symbols as the previous question (+ husband, − wife, × brother, ÷ mother), how is P related to R in 'P × Q ÷ R'?",
    "options": [
      "Father",
      "Maternal uncle",
      "Paternal uncle",
      "Brother"
    ],
    "answer": 1,
    "explanation": "P is the brother of Q and Q is the mother of R. The mother's brother is the maternal uncle."
  },
  {
    "id": 46,
    "section": "reasoning",
    "text": "Statement: \"The Railway Board has installed CCTV cameras at all platforms to enhance passenger safety.\"\nAssumptions: I. Passengers feel safer when surveillance is present. II. CCTV cameras will completely eliminate crime at stations.\nWhich assumption is implicit?",
    "options": [
      "Only I",
      "Only II",
      "Both I and II",
      "Neither"
    ],
    "answer": 0,
    "explanation": "I is the unstated premise behind the decision. II is invalid because extreme words like \"completely\" go beyond what is assumed."
  },
  {
    "id": 47,
    "section": "reasoning",
    "text": "A says: \"B is a liar.\" B says: \"A and I are of the same type.\" Each person is either a truth-teller or a liar. Who is the truth-teller?",
    "options": [
      "A",
      "B",
      "Both",
      "Cannot be determined"
    ],
    "answer": 0,
    "explanation": "If A is truthful then B is a liar and B's claim is false — consistent. If A lies then B tells the truth but B's claim would be false — a contradiction."
  },
  {
    "id": 48,
    "section": "reasoning",
    "text": "What is the angle between the hour hand and the minute hand of a clock at 4:30?",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": 1,
    "explanation": "θ = |30H − (11/2)M| = |30×4 − 5.5×30| = |120 − 165| = 45°."
  },
  {
    "id": 49,
    "section": "reasoning",
    "text": "How many odd days are there in a period of 400 years?",
    "options": [
      "0",
      "1",
      "5",
      "6"
    ],
    "answer": 0,
    "explanation": "A normal year has 1 odd day and a leap year 2. Odd days per century: 100 → 5, 200 → 3, 300 → 1, 400 → 0."
  },
  {
    "id": 50,
    "section": "reasoning",
    "text": "Four staff members — A, B, C and D — have four different roles: Doctor, Teacher, Engineer and Lawyer. A is not the Doctor. B is the Teacher. C is neither the Engineer nor the Lawyer. D is the Engineer. What is A's role?",
    "options": [
      "Doctor",
      "Lawyer",
      "Engineer",
      "Teacher"
    ],
    "answer": 1,
    "explanation": "Use a grid: D = Engineer, B = Teacher. C can only be Doctor, leaving A as the Lawyer."
  },
  {
    "id": 51,
    "section": "reasoning",
    "text": "Doctor : Hospital :: Teacher : ?",
    "options": [
      "Book",
      "School",
      "Student",
      "Chalk"
    ],
    "answer": 1,
    "explanation": "A doctor works in a hospital; a teacher works in a school. The relationship is professional workplace."
  },
  {
    "id": 52,
    "section": "reasoning",
    "text": "Bird : Nest :: Bee : ?",
    "options": [
      "Hive",
      "Honey",
      "Flower",
      "Garden"
    ],
    "answer": 0,
    "explanation": "A bird lives in a nest; a bee lives in a hive. The relationship is dwelling place."
  },
  {
    "id": 53,
    "section": "reasoning",
    "text": "Scissors : Cut :: Pen : ?",
    "options": [
      "Paper",
      "Write",
      "Ink",
      "Draw"
    ],
    "answer": 1,
    "explanation": "Scissors are used to cut; a pen is used to write. The relationship is tool and its primary function."
  },
  {
    "id": 54,
    "section": "reasoning",
    "text": "Farmer : Field :: Chef : ?",
    "options": [
      "Farm",
      "Kitchen",
      "Restaurant",
      "Food"
    ],
    "answer": 1,
    "explanation": "A farmer works in a field; a chef works in a kitchen. The relationship is worker and workplace."
  },
  {
    "id": 55,
    "section": "reasoning",
    "text": "Fish : Water :: Bird : ?",
    "options": [
      "Nest",
      "Tree",
      "Air",
      "Sky"
    ],
    "answer": 2,
    "explanation": "A fish lives in water; a bird lives/moves in air. The relationship is natural habitat or medium."
  },
  {
    "id": 56,
    "section": "reasoning",
    "text": "Find the next number in the series: 3, 6, 11, 18, 27, ?",
    "options": [
      "36",
      "37",
      "38",
      "40"
    ],
    "answer": 2,
    "explanation": "Differences are 3, 5, 7, 9, 11 (consecutive odd numbers). Next difference is 13, so 27 + 13 = 38."
  },
  {
    "id": 57,
    "section": "reasoning",
    "text": "Find the missing number: 2, 6, 12, 20, 30, ?",
    "options": [
      "40",
      "41",
      "42",
      "44"
    ],
    "answer": 2,
    "explanation": "Terms are n × (n+1): 1×2, 2×3, 3×4, 4×5, 5×6. Next is 6×7 = 42."
  },
  {
    "id": 58,
    "section": "reasoning",
    "text": "Find the missing term: 5, 25, 125, ?, 3125.",
    "options": [
      "525",
      "625",
      "725",
      "1025"
    ],
    "answer": 1,
    "explanation": "Each term is multiplied by 5: 5, 25, 125, 625, 3125. Missing term = 625 (= 5⁴)."
  },
  {
    "id": 59,
    "section": "reasoning",
    "text": "Find the next number in the series: 1, 4, 9, 16, 25, ?",
    "options": [
      "30",
      "35",
      "36",
      "49"
    ],
    "answer": 2,
    "explanation": "The terms are squares: 1², 2², 3², 4², 5². The next term is 6² = 36."
  },
  {
    "id": 60,
    "section": "reasoning",
    "text": "Find the next number in the series: 7, 14, 28, 56, ?",
    "options": [
      "84",
      "98",
      "112",
      "126"
    ],
    "answer": 2,
    "explanation": "Each term is doubled: 7, 14, 28, 56, 112."
  },
  {
    "id": 61,
    "section": "reasoning",
    "text": "If CAT is coded as DBU, then how will DOG be coded in the same language?",
    "options": [
      "EPH",
      "ENH",
      "DPH",
      "EPG"
    ],
    "answer": 0,
    "explanation": "Each letter moves one step forward: C→D, A→B, T→U. So D→E, O→P, G→H giving EPH."
  },
  {
    "id": 62,
    "section": "reasoning",
    "text": "In a certain code, PEN is written as QFO. How will BOOK be written in that code?",
    "options": [
      "CPPL",
      "CQPL",
      "CPPM",
      "APPL"
    ],
    "answer": 0,
    "explanation": "Every letter is shifted one place forward: B→C, O→P, O→P, K→L, so BOOK → CPPL."
  },
  {
    "id": 63,
    "section": "reasoning",
    "text": "If STAR is coded as RQYZ (each letter shifted one place backward), how will MOON be coded?",
    "options": [
      "LNNM",
      "LMMN",
      "NPPN",
      "LNNL"
    ],
    "answer": 0,
    "explanation": "Shift each letter one step back: M→L, O→N, O→N, N→M. So MOON → LNNM."
  },
  {
    "id": 64,
    "section": "reasoning",
    "text": "If A = 1, B = 2, C = 3 and so on, which word does the code 8-15-13-5 represent?",
    "options": [
      "HOME",
      "HOUSE",
      "COME",
      "ROME"
    ],
    "answer": 0,
    "explanation": "8 = H, 15 = O, 13 = M, 5 = E. The coded word is HOME."
  },
  {
    "id": 65,
    "section": "reasoning",
    "text": "If TRAIN is written as UBQJO (each letter +1), how will PLANE be written?",
    "options": [
      "QMBOF",
      "QMBNF",
      "PMBOF",
      "QMAOF"
    ],
    "answer": 0,
    "explanation": "P→Q, L→M, A→B, N→O, E→F. Therefore PLANE → QMBOF."
  },
  {
    "id": 66,
    "section": "reasoning",
    "text": "A is taller than B and B is taller than C. Who is the shortest of the three?",
    "options": [
      "A",
      "B",
      "C",
      "Cannot be determined"
    ],
    "answer": 2,
    "explanation": "From A > B > C, C is shorter than both A and B, hence C is the shortest."
  },
  {
    "id": 67,
    "section": "reasoning",
    "text": "In a row of 20 students, Ravi is 7th from the left end. What is his position from the right end?",
    "options": [
      "13th",
      "14th",
      "15th",
      "16th"
    ],
    "answer": 1,
    "explanation": "Position from right = total − position from left + 1 = 20 − 7 + 1 = 14th."
  },
  {
    "id": 68,
    "section": "reasoning",
    "text": "In a line of 25 persons, R is 12th from the right. What is his position from the left?",
    "options": [
      "12th",
      "13th",
      "14th",
      "15th"
    ],
    "answer": 2,
    "explanation": "Position from left = 25 − 12 + 1 = 14th."
  },
  {
    "id": 69,
    "section": "reasoning",
    "text": "Five students A, B, C, D and E are ranked by height. A is taller than B but shorter than C. D is taller than A. E is the shortest. Who is the tallest?",
    "options": [
      "A",
      "C",
      "D",
      "Cannot be determined"
    ],
    "answer": 3,
    "explanation": "We know C > A > B and D > A, and E is shortest. There is no relation given between C and D, so the tallest cannot be determined."
  },
  {
    "id": 70,
    "section": "reasoning",
    "text": "In a row, A is 10th from the left and 15th from the right. How many persons are in the row?",
    "options": [
      "24",
      "25",
      "23",
      "26"
    ],
    "answer": 0,
    "explanation": "Total = position from left + position from right − 1 = 10 + 15 − 1 = 24 persons."
  }
]

export const MATHS = [
  {
    "id": 71,
    "section": "maths",
    "text": "What is the smallest four-digit number divisible by 12, 15 and 20?",
    "options": [
      "1,020",
      "1,000",
      "1,080",
      "960"
    ],
    "answer": 0,
    "explanation": "LCM(12, 15, 20) = 60. The smallest four-digit multiple of 60 is 60 × 17 = 1,020."
  },
  {
    "id": 72,
    "section": "maths",
    "text": "Which of the following numbers is prime?",
    "options": [
      "91",
      "87",
      "97",
      "119"
    ],
    "answer": 2,
    "explanation": "91 = 7×13, 87 = 3×29 and 119 = 7×17. Only 97 has no divisor other than 1 and itself."
  },
  {
    "id": 73,
    "section": "maths",
    "text": "If A : B = 2 : 3 and B : C = 4 : 5, what is A : C?",
    "options": [
      "8 : 15",
      "6 : 15",
      "2 : 5",
      "3 : 5"
    ],
    "answer": 0,
    "explanation": "A/B × B/C = A/C = (2/3) × (4/5) = 8/15, so A : C = 8 : 15."
  },
  {
    "id": 74,
    "section": "maths",
    "text": "What is the average of the first ten natural numbers?",
    "options": [
      "5",
      "5.5",
      "6",
      "10"
    ],
    "answer": 1,
    "explanation": "Sum = 10 × 11 / 2 = 55, so the average = 55/10 = 5.5."
  },
  {
    "id": 75,
    "section": "maths",
    "text": "What is 15% of 240?",
    "options": [
      "36",
      "24",
      "48",
      "60"
    ],
    "answer": 0,
    "explanation": "15% of 240 = (15/100) × 240 = 36."
  },
  {
    "id": 76,
    "section": "maths",
    "text": "An article bought for ₹800 is sold for ₹920. What is the profit percent?",
    "options": [
      "12%",
      "15%",
      "18%",
      "20%"
    ],
    "answer": 1,
    "explanation": "Profit = 920 − 800 = ₹120. Profit% = 120/800 × 100 = 15%."
  },
  {
    "id": 77,
    "section": "maths",
    "text": "An article has a marked price of ₹500 and a discount of 20%. What is its selling price?",
    "options": [
      "₹400",
      "₹420",
      "₹450",
      "₹480"
    ],
    "answer": 0,
    "explanation": "Discount = 20% of 500 = ₹100, so selling price = 500 − 100 = ₹400."
  },
  {
    "id": 78,
    "section": "maths",
    "text": "A car travels 180 km in 3 hours. What is its average speed?",
    "options": [
      "50 km/h",
      "60 km/h",
      "70 km/h",
      "90 km/h"
    ],
    "answer": 1,
    "explanation": "Average speed = total distance / total time = 180/3 = 60 km/h."
  },
  {
    "id": 79,
    "section": "maths",
    "text": "Two trains of length 150 m and 100 m travel in opposite directions at 54 km/h and 36 km/h. How long do they take to cross each other?",
    "options": [
      "8 seconds",
      "10 seconds",
      "12 seconds",
      "15 seconds"
    ],
    "answer": 1,
    "explanation": "Relative speed = 54 + 36 = 90 km/h = 25 m/s. Total length = 250 m. Time = 250/25 = 10 s."
  },
  {
    "id": 80,
    "section": "maths",
    "text": "A can finish a work in 6 days and B in 12 days. Working together, how long will they take?",
    "options": [
      "3 days",
      "4 days",
      "5 days",
      "6 days"
    ],
    "answer": 1,
    "explanation": "A's 1-day work = 1/6, B's = 1/12. Together = 1/6 + 1/12 = 1/4, so 4 days."
  },
  {
    "id": 81,
    "section": "maths",
    "text": "If 3x + 5 = 20, what is the value of x?",
    "options": [
      "3",
      "5",
      "15",
      "25"
    ],
    "answer": 1,
    "explanation": "3x = 20 − 5 = 15, so x = 15/3 = 5."
  },
  {
    "id": 82,
    "section": "maths",
    "text": "Find the 10th term of the arithmetic progression 3, 7, 11, ...",
    "options": [
      "35",
      "39",
      "43",
      "47"
    ],
    "answer": 1,
    "explanation": "a = 3, d = 4. T₁₀ = a + 9d = 3 + 9×4 = 39."
  },
  {
    "id": 83,
    "section": "maths",
    "text": "What is the HCF of 24 and 36?",
    "options": [
      "6",
      "12",
      "18",
      "24"
    ],
    "answer": 1,
    "explanation": "24 = 2³×3 and 36 = 2²×3². HCF = 2²×3 = 12."
  },
  {
    "id": 84,
    "section": "maths",
    "text": "In a right triangle, the perpendicular is 3 cm and the base is 4 cm. What is sin θ for the angle at the base?",
    "options": [
      "3/4",
      "4/5",
      "3/5",
      "5/3"
    ],
    "answer": 2,
    "explanation": "Hypotenuse = √(3² + 4²) = 5 cm. sin θ = perpendicular/hypotenuse = 3/5."
  },
  {
    "id": 85,
    "section": "maths",
    "text": "Find the area of a circle of radius 14 cm. (Use π = 22/7)",
    "options": [
      "308 cm²",
      "616 cm²",
      "154 cm²",
      "1,256 cm²"
    ],
    "answer": 1,
    "explanation": "Area = πr² = (22/7) × 14 × 14 = 616 cm²."
  },
  {
    "id": 86,
    "section": "maths",
    "text": "A dishonest dealer sells goods at cost price but uses a 900 g weight instead of 1 kg. What is his gain percent?",
    "options": [
      "10%",
      "11.11%",
      "12%",
      "9%"
    ],
    "answer": 1,
    "explanation": "Gain % = [(True weight − False weight) / False weight] × 100 = (1000 − 900)/900 × 100 = 11.11%."
  },
  {
    "id": 87,
    "section": "maths",
    "text": "A shopkeeper gives two successive discounts of 20% and 10%. What is the net discount percent?",
    "options": [
      "28%",
      "30%",
      "26%",
      "25%"
    ],
    "answer": 0,
    "explanation": "Net change = a + b + ab/100 = (−20) + (−10) + 200/100 = −28%, i.e. a 28% discount."
  },
  {
    "id": 88,
    "section": "maths",
    "text": "The price of an article is increased by 10% and then by 20%. What is the net percentage increase?",
    "options": [
      "30%",
      "32%",
      "33%",
      "22%"
    ],
    "answer": 1,
    "explanation": "Net change = 10 + 20 + (10×20)/100 = 32%. Successive percentage changes are not simply added."
  },
  {
    "id": 89,
    "section": "maths",
    "text": "A can complete a work in 10 days and B in 15 days. They work on alternate days, starting with A. In how many days will the work be completed?",
    "options": [
      "10 days",
      "12 days",
      "13 days",
      "15 days"
    ],
    "answer": 1,
    "explanation": "Take LCM(10, 15) = 30 units. A = 3 units/day, B = 2 units/day. One 2-day cycle = 5 units, so 6 cycles = 30 units in 12 days."
  },
  {
    "id": 90,
    "section": "maths",
    "text": "Find the mean of the grouped data: classes 0–10 (f = 5), 10–20 (f = 10), 20–30 (f = 15).",
    "options": [
      "18.33",
      "17.5",
      "20",
      "15"
    ],
    "answer": 0,
    "explanation": "Midpoints are 5, 15 and 25. Mean = Σ(f×x)/Σf = (25 + 150 + 375)/30 = 550/30 = 18.33."
  },
  {
    "id": 91,
    "section": "maths",
    "text": "For the classes 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (5), what is the median?",
    "options": [
      "22.5",
      "20",
      "25",
      "24"
    ],
    "answer": 0,
    "explanation": "N = 25, N/2 = 12.5; cumulative frequencies 4, 10, 20, so median class is 20–30. Median = 20 + (2.5/10)×10 = 22.5."
  },
  {
    "id": 92,
    "section": "maths",
    "text": "For the classes 0–10 (3), 10–20 (7), 20–30 (12), 30–40 (5), what is the mode?",
    "options": [
      "24.17",
      "25",
      "22",
      "23.33"
    ],
    "answer": 0,
    "explanation": "Modal class 20–30: L = 20, f₁ = 12, f₀ = 7, f₂ = 5, h = 10. Mode = 20 + (5/12)×10 = 24.17."
  },
  {
    "id": 93,
    "section": "maths",
    "text": "What is the sum of the roots of the equation x² − 7x + 12 = 0?",
    "options": [
      "7",
      "−7",
      "12",
      "−12"
    ],
    "answer": 0,
    "explanation": "For ax² + bx + c = 0, sum of roots = −b/a = 7. The roots are 3 and 4."
  },
  {
    "id": 94,
    "section": "maths",
    "text": "What is the product of the roots of 2x² + 5x − 3 = 0?",
    "options": [
      "1.5",
      "−1.5",
      "2.5",
      "−2.5"
    ],
    "answer": 1,
    "explanation": "Product of roots = c/a = −3/2 = −1.5."
  },
  {
    "id": 95,
    "section": "maths",
    "text": "What is the mean proportional between 4 and 9?",
    "options": [
      "6",
      "6.5",
      "5",
      "13"
    ],
    "answer": 0,
    "explanation": "Mean proportional = √(A×B) = √(4×9) = √36 = 6."
  },
  {
    "id": 96,
    "section": "maths",
    "text": "The HCF of two numbers is 12 and their LCM is 180. What is the product of the two numbers?",
    "options": [
      "2,160",
      "1,920",
      "150",
      "216"
    ],
    "answer": 0,
    "explanation": "Product of two numbers = HCF × LCM = 12 × 180 = 2,160."
  },
  {
    "id": 97,
    "section": "maths",
    "text": "Find the volume of a cylinder with radius 7 cm and height 10 cm. (Use π = 22/7)",
    "options": [
      "1,540 cm³",
      "770 cm³",
      "3,080 cm³",
      "154 cm³"
    ],
    "answer": 0,
    "explanation": "Volume = πr²h = (22/7) × 49 × 10 = 1,540 cm³."
  },
  {
    "id": 98,
    "section": "maths",
    "text": "Find the volume of a cone with radius 3 cm and height 14 cm. (Use π = 22/7)",
    "options": [
      "132 cm³",
      "396 cm³",
      "66 cm³",
      "264 cm³"
    ],
    "answer": 0,
    "explanation": "Volume = (1/3)πr²h = (1/3) × (22/7) × 9 × 14 = 132 cm³."
  },
  {
    "id": 99,
    "section": "maths",
    "text": "A solid of volume 500 cm³ is fully submerged in a cylindrical vessel with base area 100 cm². By how much does the water level rise?",
    "options": [
      "5 cm",
      "50 cm",
      "2 cm",
      "10 cm"
    ],
    "answer": 0,
    "explanation": "Submerged volume rule: rise = volume of object / base area = 500/100 = 5 cm."
  },
  {
    "id": 100,
    "section": "maths",
    "text": "In a class, 30 students like Mathematics, 25 like Science and 10 like both. How many like at least one of the two subjects?",
    "options": [
      "45",
      "55",
      "35",
      "65"
    ],
    "answer": 0,
    "explanation": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 30 + 25 − 10 = 45."
  }
]
