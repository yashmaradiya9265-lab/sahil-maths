export const TRUST_ITEMS = [
  {
    id: 'experience',
    color: 'purple',
    icon: 'graduation',
    text: 'Dedicated 1-on-1 math mentoring',
  },
  {
    id: 'boards',
    color: 'mango',
    icon: 'star',
    text: 'CBSE, ICSE, IB, Cambridge & State Boards',
  },
  {
    id: 'zoom',
    color: 'sky',
    icon: 'video',
    text: 'Live interactive Zoom sessions',
  },
]

export const OUTCOME_CARDS = [
  {
    num: '01',
    variant: 'purple-card',
    title: 'Clear concepts',
    description: 'Understand why a method works—not simply which formula to use.',
  },
  {
    num: '02',
    variant: 'mango-card',
    title: 'Better problem solving',
    description: 'Break challenging questions into manageable, logical steps.',
  },
  {
    num: '03',
    variant: 'blue-card',
    title: 'Greater confidence',
    description: 'Practise at the right level and approach tests with less anxiety.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '1',
    color: 'purple',
    title: 'Free consultation',
    description:
      "Discuss the student's class, current challenges and learning goals in a short introductory conversation.",
  },
  {
    step: '2',
    color: 'mango',
    title: 'Personal lesson plan',
    description:
      "Choose the topics, pace and schedule that best support the student's schoolwork and progress.",
  },
  {
    step: '3',
    color: 'sky',
    title: 'Learn live on Zoom',
    description:
      'Work through concepts and problems one-to-one, with time to ask questions and practise each step.',
  },
]

export const SUBJECT_TOPICS = [
  {
    symbol: 'x',
    color: 'purple',
    title: 'Algebra',
    description: 'Expressions, equations, functions and sequences',
  },
  {
    symbol: '△',
    color: 'mango',
    title: 'Geometry',
    description: 'Shapes, proofs, coordinate geometry and mensuration',
  },
  {
    symbol: 'sin',
    color: 'sky',
    title: 'Trigonometry',
    description: 'Ratios, identities, graphs and applications',
  },
  {
    symbol: '∫',
    color: 'purple',
    title: 'Precalculus & calculus',
    description: 'Limits, differentiation and introductory integration',
  },
  {
    symbol: '%',
    color: 'mango',
    title: 'Statistics',
    description: 'Data, probability and statistical reasoning',
  },
  {
    symbol: '✓',
    color: 'sky',
    title: 'Exam preparation',
    description: 'Focused revision, practice questions and test strategy',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Who are the lessons intended for?',
    a: 'Students in Classes 6–12 who need help understanding concepts, completing schoolwork, revising topics or preparing for exams.',
  },
  {
    q: 'How are lessons conducted?',
    a: 'Lessons are conducted live and one-to-one over Zoom. Students can ask questions, share their work and solve problems together with Sahil.',
  },
  {
    q: 'What should the student bring?',
    a: 'The student should have their textbook, class notes, recent assignments and any questions they would like to discuss.',
  },
  {
    q: 'Can a lesson focus on a specific topic?',
    a: 'Yes. Sessions can cover an individual chapter or question, or follow a structured plan for ongoing support.',
  },
  {
    q: 'What happens after the promotional offer?',
    a: 'The promotional rate is ₹249 per 30-minute one-to-one session. After the promotional period, the regular rate will be ₹399 per 30-minute session.',
  },
]

export const BLOG_POSTS = [
  {
    slug: 'inverse-3x3-matrix',
    category: 'Matrices',
    title: 'How to find the inverse of a 3×3 matrix',
    summary:
      'A step-by-step walkthrough of determinants, cofactors, and the adjugate method without losing sign accuracy.',
    sections: [
      {
        heading: '1. Check that the determinant is non-zero',
        body: 'Before computing an inverse, evaluate det(A). If det(A) = 0, the matrix is singular and has no inverse.',
      },
      {
        heading: '2. Build the cofactor matrix and transpose it',
        body: 'Compute the 2×2 minor for each entry, apply the checkerboard sign pattern (+ − +), and transpose the resulting matrix to obtain adj(A).',
      },
      {
        heading: '3. Divide by the determinant',
        body: 'Finally, multiply adj(A) by 1 / det(A) and verify by checking that A · A⁻¹ = I₃.',
      },
    ],
  },
  {
    slug: 'trig-identities',
    category: 'Trigonometry',
    title: 'How to prove trigonometric identities',
    summary:
      'Reliable strategies for transforming complex left-hand sides into clean right-hand sides.',
    sections: [
      {
        heading: 'Start with the more complicated side',
        body: 'It is almost always easier to simplify a messy expression than to expand a simple one.',
      },
      {
        heading: 'Convert everything to sin θ and cos θ',
        body: 'When stuck, rewrite tan, cot, sec, and csc in terms of sine and cosine so common denominators become obvious.',
      },
      {
        heading: 'Keep Pythagorean identities ready',
        body: 'Remember sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, and 1 + cot²θ = csc²θ for quick substitutions.',
      },
    ],
  },
  {
    slug: 'vector-multiplication',
    category: 'Vectors',
    title: 'How to multiply vectors',
    summary:
      'Understanding when to use the dot product versus the cross product, with geometric intuition.',
    sections: [
      {
        heading: 'The dot product gives a scalar',
        body: 'a · b = |a||b| cos θ measures how much two vectors point in the same direction and is ideal for finding angles and projections.',
      },
      {
        heading: 'The cross product gives a perpendicular vector',
        body: 'In 3D, a × b produces a vector orthogonal to both a and b with magnitude |a||b| sin θ, equal to the area of the parallelogram they span.',
      },
    ],
  },
  {
    slug: 'finding-left-sided-extrema',
    category: 'Calculus',
    title: 'How to find left-sided extrema',
    summary:
      'Why boundary points and one-sided derivatives matter when optimizing on closed intervals.',
    sections: [
      {
        heading: 'Check critical points and endpoints',
        body: 'On a closed interval [a, b], a maximum or minimum can occur where f′(x) = 0, where f′(x) is undefined, or at the endpoints a and b.',
      },
      {
        heading: 'Evaluate the right-hand derivative at the left endpoint',
        body: 'If f′(a⁺) < 0, the function decreases immediately to the right of a, making x = a a local maximum.',
      },
    ],
  },
  {
    slug: 'factoring-quadratics',
    category: 'Algebra',
    title: 'How to factor a quadratic',
    summary:
      'A clean method for factoring ax² + bx + c when a = 1 and when a ≠ 1.',
    sections: [
      {
        heading: 'Always factor out the GCF first',
        body: 'Pulling out any common factor shrinks the numbers and makes the remaining quadratic much easier to handle.',
      },
      {
        heading: 'Use the ac method when a ≠ 1',
        body: 'Find two numbers that multiply to a·c and add to b, split the middle term, and factor by grouping.',
      },
    ],
  },
  {
    slug: 'adding-fractions',
    category: 'Number sense',
    title: 'Why fractions need a common denominator',
    summary:
      'Visualizing why you cannot add thirds and fifths directly without a shared unit size.',
    sections: [
      {
        heading: 'The denominator names the size of each piece',
        body: 'Adding 1/3 + 1/5 is like adding 1 apple and 1 orange—you need a common unit (fifteenths) before counting total pieces.',
      },
      {
        heading: 'Scale both numerator and denominator equally',
        body: 'Multiplying top and bottom by the same number preserves the value of the fraction while aligning the piece sizes.',
      },
    ],
  },
]
