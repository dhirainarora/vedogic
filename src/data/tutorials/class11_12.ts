import type {TutorialBlueprint} from './class09_10';

export const CLASS_11_12_TUTORIALS: Record<string, TutorialBlueprint[]> = {
  // ================= CLASS 11 =================
  '11:1': [
    {
      title: 'Set Notation, Subsets & Real Intervals',
      simpleIdea:
        'A set is a collection with zero ambiguity—everyone agrees what belongs. Subsets are smaller sets picked from inside a bigger set, and real intervals write continuous slices of numbers using `(` `)` for open and `[` `]` for closed.',
      howToSteps: [
        'Test "well-defined": if it uses words like "best", "talented", or "most dangerous", opinions differ so it is NOT a set.',
        'Convert between Roster `{2, 4, 6}` (explicit list) and Set-Builder `{x : rule for x}`.',
        'Use $\\in$ ONLY for single elements ($2 \\in A$) and $\\subset$ ONLY between two sets ($\\{2\\} \\subset A$); for intervals, write `[` when $\\le/\\ge$ includes the endpoint and `(` when $</>$ excludes it.',
      ],
      watchOut:
        'In nested sets like $A = \\{1, 2, \\{3, 4\\}, 5\\}$, the bundle $\\{3, 4\\}$ acts as ONE element: so $\\{3, 4\\} \\in A$ is true, while $\\{3, 4\\} \\subset A$ is false (you need $\\{\\{3, 4\\}\\} \\subset A$).',
      walkthrough: {
        prompt: 'Write the interval $[-3, 0)$ in set-builder form, and find the total number of subsets of $A = \\{1, 2, 3\\}$.',
        steps: [
          'Square bracket at $-3$ means $-3$ is included ($-3 \\le x$); round bracket at $0$ means $0$ is excluded ($x < 0$).',
          'So $[-3, 0) = \\{x : x \\in \\mathbb{R},\\; -3 \\le x < 0\\}$.',
          'Since $A$ has $n = 3$ elements, total subsets $= 2^3 = 8$.',
        ],
        answer: '$\\{x : x \\in \\mathbb{R},\\; -3 \\le x < 0\\}$ and $8$ subsets',
      },
      quickCheck: {
        question: 'If $A = \\{1, 2, \\{3, 4\\}, 5\\}$, which statement is TRUE?',
        options: [
          '$\\{3, 4\\} \\subset A$',
          '$\\{3, 4\\} \\in A$',
          '$3 \\in A$',
          '$\\{1, 2, 3\\} \\subset A$',
        ],
        correctIndex: 1,
        explanation: 'The pair $\\{3, 4\\}$ sits inside $A$ as a single bundled element, so $\\{3, 4\\} \\in A$ is true.',
      },
      targets: [
        {exerciseId: '1-1', exerciseLabel: 'Ex 1.1', questionNumbers: ['1', '2', '3', '4', '5', '6'], goalLabel: 'Well-defined sets & Roster/Set-builder'},
        {exerciseId: '1-2', exerciseLabel: 'Ex 1.2', questionNumbers: ['1', '2', '3', '4', '5', '6'], goalLabel: 'Null, finite, infinite & equal sets'},
        {exerciseId: '1-3', exerciseLabel: 'Ex 1.3', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8'], goalLabel: 'Subsets, nested sets & intervals'},
      ],
    },
    {
      title: 'Set Operations, Complements & De Morgan’s Laws',
      includeVisualizer: true,
      simpleIdea:
        'Union ($A \\cup B$) pools everything together, Intersection ($A \\cap B$) keeps only the shared overlap, Difference ($A - B$) subtracts $B$ away from $A$, and taking a Complement flips $\\cup$ and $\\cap$ by De Morgan’s Law.',
      howToSteps: [
        'For $A \\cup B$: list every element from $A$, then add new elements from $B$ without repeating.',
        'For $A - B$: start with $A$ and cross out anything that also appears in $B$.',
        'For complements $A\' = U - A$: remove $A$ from universal set $U$, or simplify proofs with $(A \\cup B)\' = A\' \\cap B\'$ and $(A \\cap B)\' = A\' \\cup B\'$.',
      ],
      watchOut:
        'Order matters for subtraction: $A - B$ is NOT equal to $B - A$ unless $A = B$.',
      walkthrough: {
        prompt: 'If $U = \\{1, 2, 3, 4, 5, 6\\}$, $A = \\{2, 3\\}$, and $B = \\{3, 4, 5\\}$, verify $(A \\cup B)\' = A\' \\cap B\'$.',
        steps: [
          'Find $A \\cup B = \\{2, 3, 4, 5\\}$, then take its complement in $U$: $(A \\cup B)\' = \\{1, 6\\}$.',
          'Find individual complements: $A\' = U - A = \\{1, 4, 5, 6\\}$ and $B\' = U - B = \\{1, 2, 6\\}$.',
          'Take their overlap: $A\' \\cap B\' = \\{1, 6\\}$, which matches $(A \\cup B)\'$ identically.',
        ],
        answer: 'Both sides equal $\\{1, 6\\}$ (De Morgan’s Law verified).',
      },
      quickCheck: {
        question: 'If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5, 6\\}$, what is $B - A$?',
        options: ['$\\{1, 2\\}$', '$\\{3, 4\\}$', '$\\{5, 6\\}$', '$\\{1, 2, 5, 6\\}$'],
        correctIndex: 2,
        explanation: '$B - A$ keeps elements of $B$ that are NOT in $A$: removing $3, 4$ from $\\{3, 4, 5, 6\\}$ leaves $\\{5, 6\\}$.',
      },
      targets: [
        {exerciseId: '1-4', exerciseLabel: 'Ex 1.4', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], goalLabel: 'Unions, intersections & differences'},
        {exerciseId: '1-5', exerciseLabel: 'Ex 1.5', questionNumbers: ['1', '2', '3', '4', '5', '6', '7'], goalLabel: 'Complements & De Morgan’s laws'},
        {exerciseId: '1-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Algebraic set proofs'},
      ],
    },
  ],
  '11:2': [
    {
      title: 'Cartesian Products & Relations',
      simpleIdea:
        'The Cartesian product $A \\times B$ pairs every item of $A$ with every item of $B$ in order $(a, b)$. Any subset of those pairs is a Relation: its Domain is the first elements used, and its Range is the second elements reached.',
      howToSteps: [
        'If $(x + 1, y - 2) = (3, 1)$, equate first coordinate to first ($x + 1 = 3$) and second to second ($y - 2 = 1$).',
        'To build $A \\times B$, pair each element of $A$ with every element of $B$ systematically; total pairs $= n(A) \\times n(B)$.',
        'For a relation $R$, Domain $=$ set of first coordinates in $R$, Range $=$ set of second coordinates in $R$, Codomain $=$ entire target set $B$.',
      ],
      watchOut:
        'Codomain is the full target set $B$, whereas Range contains ONLY the values in $B$ that actually get paired.',
      walkthrough: {
        prompt: 'Let $A = \\{1, 2, 3\\}$ and $R = \\{(x, y) : y = x + 1,\\; x, y \\in A\\}$. Find Domain and Range of $R$.',
        steps: [
          'Test each $x \\in A$: for $x = 1 \\implies y = 2 \\in A$; for $x = 2 \\implies y = 3 \\in A$; for $x = 3 \\implies y = 4 \\notin A$.',
          'List valid pairs: $R = \\{(1, 2), (2, 3)\\}$.',
          'Read first elements for Domain $= \\{1, 2\\}$ and second elements for Range $= \\{2, 3\\}$.',
        ],
        answer: 'Domain $= \\{1, 2\\}$, Range $= \\{2, 3\\}$',
      },
      quickCheck: {
        question: 'If $n(A) = 3$ and $n(B) = 2$, how many total relations can be defined from $A$ to $B$?',
        options: ['$6$', '$12$', '$32$', '$64$'],
        correctIndex: 3,
        explanation: '$n(A \\times B) = 3 \\times 2 = 6$, and any subset is a relation, giving $2^6 = 64$ relations.',
      },
      targets: [
        {exerciseId: '2-1', exerciseLabel: 'Ex 2.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Ordered pairs & Cartesian products'},
        {exerciseId: '2-2', exerciseLabel: 'Ex 2.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], goalLabel: 'Domain, Codomain & Range of relations'},
      ],
    },
    {
      title: 'Functions, Standard Graphs, Domain & Range',
      includeVisualizer: true,
      simpleIdea:
        'A function is a rule that never gives two different answers for the same input $x$. Finding Domain means checking two danger zones: never divide by zero, and never put negatives inside a square root.',
      howToSteps: [
        'Function check: verify no first-element $x$ repeats with two different $y$-values.',
        'Domain check: exclude values making any denominator $= 0$, and require expressions inside $\\sqrt{\\cdot}$ to be $\\ge 0$.',
        'Range check: start from the known bounds of $x^2 \\ge 0$ or $|x| \\ge 0$ and build $f(x)$ step-by-step (or invert $y = f(x)$ to solve $x$ in terms of $y$).',
      ],
      watchOut:
        'The symbol $\\sqrt{u}$ ALWAYS means the non-negative root ($\\ge 0$), never $\\pm\\sqrt{u}$—so $\\sqrt{9 - x^2}$ has Range $[0, 3]$, NOT $[-3, 3]$.',
      walkthrough: {
        prompt: 'Find the Domain and Range of $f(x) = \\sqrt{9 - x^2}$.',
        steps: [
          'Inside the square root must be non-negative: $9 - x^2 \\ge 0 \\implies x^2 \\le 9 \\implies -3 \\le x \\le 3$. So Domain $= [-3, 3]$.',
          'For Range: since $0 \\le x^2 \\le 9$ on $[-3, 3]$, subtracting from $9$ gives $0 \\le 9 - x^2 \\le 9$.',
          'Taking square roots gives $0 \\le \\sqrt{9 - x^2} \\le 3$, so Range $= [0, 3]$.',
        ],
        answer: 'Domain $= [-3, 3]$, Range $= [0, 3]$',
      },
      quickCheck: {
        question: 'What is the Range of $f(x) = -|x|$ for $x \\in \\mathbb{R}$?',
        options: ['$[0, \\infty)$', '$(-\\infty, 0]$', '$(-\\infty, \\infty)$', '$(-\\infty, 0)$'],
        correctIndex: 1,
        explanation: 'Since $|x| \\ge 0$, multiplying by $-1$ flips it to $-|x| \\le 0$, giving $(-\\infty, 0]$.',
      },
      targets: [
        {exerciseId: '2-3', exerciseLabel: 'Ex 2.3', questionNumbers: ['1', '2', '3', '4', '5'], goalLabel: 'Verify functions & compute Domain/Range'},
        {exerciseId: '2-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], goalLabel: 'Piecewise functions & function algebra'},
      ],
    },
  ],
  '11:3': [
    {
      title: 'Radians, Arc Length & ASTC Quadrant Signs',
      includeVisualizer: true,
      simpleIdea:
        'Radians measure angles directly along the circle’s arc ($l = r\\theta$). Around the four quadrants, ASTC tells you instantly which ratios stay positive: All, Sin, Tan, Cos.',
      howToSteps: [
        'Convert angles first: multiply degrees by $\\frac{\\pi}{180}$ to get radians; multiply radians by $\\frac{180}{\\pi}$ to get degrees.',
        'Use $l = r\\theta$ ONLY after converting $\\theta$ into radians!',
        'To evaluate any ratio at a large angle, divide off multiples of $360^\\circ$ ($2\\pi$), locate the quadrant via ASTC for the sign, and read the reference acute angle.',
      ],
      watchOut:
        'Remember $1^\\circ = 60\'$ minutes and $1\' = 60\'\'$ seconds when converting fractional degrees like $57.27^\\circ$!',
      walkthrough: {
        prompt: 'Find the degree measure corresponding to $6$ radians (use $\\pi = \\frac{22}{7}$).',
        steps: [
          'Multiply radians by $\\frac{180}{\\pi}$: $6 \\times \\frac{180}{22/7} = \\frac{6 \\times 180 \\times 7}{22} = \\frac{3780}{11}^\\circ$.',
          'Divide $3780$ by $11$: $343^\\circ$ with remainder $\\frac{7}{11}^\\circ$.',
          'Convert fractional degree to minutes: $\\frac{7}{11} \\times 60\' = \\frac{420}{11}\' = 38\'$ with $\\frac{2}{11}\' \\approx 11\'\'$.',
        ],
        answer: '$343^\\circ 38\' 11\'\'$ (approx.)',
      },
      quickCheck: {
        question: 'If $\\cos x = -\\frac{1}{2}$ and $x$ lies in Quadrant III, what is $\\tan x$?',
        options: ['$-\\sqrt{3}$', '$\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$-\\frac{1}{\\sqrt{3}}$'],
        correctIndex: 1,
        explanation: 'In Quadrant III, $\\tan$ is positive (ASTC) and $\\cos 60^\\circ = \\frac{1}{2}$, so $\\tan x = +\\tan 60^\\circ = \\sqrt{3}$.',
      },
      targets: [
        {exerciseId: '3-1', exerciseLabel: 'Ex 3.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7'], goalLabel: 'Degree/radian conversion & arc length'},
        {exerciseId: '3-2', exerciseLabel: 'Ex 3.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Quadrant signs & coterminal angles'},
      ],
    },
    {
      title: 'Compound Angles, Double Angles & C–D Identities',
      simpleIdea:
        'Almost every Class 11 trig proof shrinks down once you either expand compound angles ($x \\pm y$) or pair two outer terms using $C$-$D$ sum-to-product formulas so the middle term factors right out.',
      howToSteps: [
        'For values like $\\sin 75^\\circ$ or $\\tan 15^\\circ$, split into $45^\\circ \\pm 30^\\circ$ and apply $\\sin(x \\pm y)$ or $\\tan(x \\pm y)$.',
        'For 3-term sums like $\\sin x + \\sin 3x + \\sin 5x$, pair the largest and smallest ($5x$ and $x$) with $C$-$D$ so $\\frac{5x+x}{2} = 3x$ matches the middle term!',
        'When an equation has $\\cos 2x$, pick whichever of $1 - 2\\sin^2 x$ or $2\\cos^2 x - 1$ cancels the adjacent $+1$ or $-1$.',
      ],
      watchOut:
        'Don’t miss the minus sign in $\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$ (or write $+2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$).',
      walkthrough: {
        prompt: 'Find the value of $\\tan 15^\\circ$.',
        steps: [
          'Rewrite $15^\\circ = 45^\\circ - 30^\\circ$.',
          'Apply $\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B} = \\frac{1 - 1/\\sqrt{3}}{1 + 1/\\sqrt{3}} = \\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}$.',
          'Rationalise by multiplying top and bottom by $(\\sqrt{3} - 1)$: $\\frac{(\\sqrt{3} - 1)^2}{3 - 1} = \\frac{4 - 2\\sqrt{3}}{2} = 2 - \\sqrt{3}$.',
        ],
        answer: '$2 - \\sqrt{3}$',
      },
      quickCheck: {
        question: 'Which pair should you group first to simplify $\\cos x + \\cos 3x + \\cos 5x$?',
        options: [
          '$\\cos x + \\cos 3x$',
          '$\\cos 3x + \\cos 5x$',
          '$\\cos 5x + \\cos x$',
          'Expand all into $\\cos x$ powers',
        ],
        correctIndex: 2,
        explanation: 'Half of $(5x + x)$ is $3x$, so $\\cos 5x + \\cos x = 2\\cos 3x\\cos 2x$, factoring $\\cos 3x$ cleanly!',
      },
      targets: [
        {exerciseId: '3-3', exerciseLabel: 'Ex 3.3', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25'], goalLabel: 'Prove compound & C-D identities'},
        {exerciseId: '3-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Half-angle & advanced proofs'},
      ],
    },
  ],
  '11:4': [
    {
      title: 'Complex Numbers ($a + ib$), Powers of $i$ & Modulus',
      includeVisualizer: true,
      simpleIdea:
        'Complex numbers $a + ib$ behave like 2D points on a plane where $i^2 = -1$. Powers of $i$ loop every 4 steps, and dividing by $a + ib$ clears $i$ from the bottom using its conjugate $a - ib$.',
      howToSteps: [
        'Reduce large powers like $i^{39}$ by dividing the exponent by $4$ and keeping only the remainder ($i^1 = i, i^2 = -1, i^3 = -i, i^0 = 1$).',
        'To rewrite $\\frac{z_1}{z_2}$ or find multiplicative inverse $z^{-1}$ in $a + ib$ form, multiply top and bottom by conjugate $\\bar{z}_2$.',
        'Modulus $|a + ib| = \\sqrt{a^2 + b^2}$; remember $|z_1 / z_2| = |z_1| / |z_2|$ saves huge algebra in proofs!',
      ],
      watchOut:
        'When both numbers under square roots are negative ($a, b > 0$), $\\sqrt{-a}\\cdot\\sqrt{-b} = (i\\sqrt{a})(i\\sqrt{b}) = -\\sqrt{ab}$, NOT $+\\sqrt{ab}$!',
      walkthrough: {
        prompt: 'Express $\\frac{1 + i}{1 - i}$ in the standard form $a + ib$.',
        steps: [
          'Multiply numerator and denominator by the conjugate of $(1 - i)$, which is $(1 + i)$.',
          'Numerator: $(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$.',
          'Denominator: $(1 - i)(1 + i) = 1^2 - i^2 = 1 - (-1) = 2$. Divide: $\\frac{2i}{2} = 0 + 1i$.',
        ],
        answer: '$0 + i$ (or simply $i$)',
      },
      quickCheck: {
        question: 'What is the value of $i^{19}$?',
        options: ['$1$', '$-1$', '$i$', '$-i$'],
        correctIndex: 3,
        explanation: '$19 = 4(4) + 3$, so $i^{19} = i^3 = -i$.',
      },
      targets: [
        {exerciseId: '4-1', exerciseLabel: 'Ex 4.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], goalLabel: 'Simplify to a+ib & find inverses'},
        {exerciseId: '4-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], goalLabel: 'Modulus equations & conjugates'},
      ],
    },
  ],
  '11:5': [
    {
      title: 'Linear Inequalities & Number-Line Intervals',
      includeVisualizer: true,
      simpleIdea:
        'Solving an inequality is identical to solving an equation except for ONE golden rule: multiplying or dividing both sides by a negative number ALWAYS flips the inequality arrow!',
      howToSteps: [
        'Clear fractions first by multiplying every term by the positive LCM of denominators.',
        'Collect $x$ terms on one side and constants on the other; whenever you divide/multiply by a negative, flip $< \\leftrightarrow >$ or $\\le \\leftrightarrow \\ge$.',
        'Check the replacement set at the very end: write `{1, 2, 3}` for Natural numbers $\\mathbb{N}$, `{..., -1, 0, 1}` for Integers $\\mathbb{Z}$, or interval `(-∞, a)` for Real numbers $\\mathbb{R}$.',
      ],
      watchOut:
        'Even if two questions have the same answer $x < 4$, the solution set for $x \\in \\mathbb{N}$ is $\\{1, 2, 3\\}$ while for $x \\in \\mathbb{R}$ it is $(-\\infty, 4)$!',
      walkthrough: {
        prompt: 'Solve $-3x + 17 < -13$ for $x \\in \\mathbb{R}$.',
        steps: [
          'Subtract $17$ from both sides: $-3x < -13 - 17 \\implies -3x < -30$.',
          'Divide both sides by $-3$ AND flip $<$ to $>$ because $-3$ is negative: $x > 10$.',
          'Write as a real interval: $(10, \\infty)$.',
        ],
        answer: '$x > 10$, i.e., $(10, \\infty)$',
      },
      quickCheck: {
        question: 'Solve $30x < 200$ when $x$ is a natural number ($x \\in \\mathbb{N}$).',
        options: [
          '$\\{1, 2, 3, 4, 5, 6\\}$',
          '$\\{0, 1, 2, 3, 4, 5, 6\\}$',
          '$(-\\infty, 20/3)$',
          '$\\{1, 2, 3, 4, 5, 6, 7\\}$',
        ],
        correctIndex: 0,
        explanation: '$x < \\frac{20}{3} = 6.\\overline{6}$, and natural numbers start at $1$, giving $\\{1, 2, 3, 4, 5, 6\\}$.',
      },
      targets: [
        {exerciseId: '5-1', exerciseLabel: 'Ex 5.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26'], goalLabel: 'Solve inequalities & word problems'},
        {exerciseId: '5-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], goalLabel: 'Double inequalities & mixture problems'},
      ],
    },
  ],
  '11:6': [
    {
      title: 'Counting Principle, Factorials & Permutations',
      includeVisualizer: true,
      simpleIdea:
        'Draw empty slots for each position and multiply how many choices fit each slot (starting with the strictest slot first!). When identical letters repeat, divide by their factorials so duplicates aren’t double-counted.',
      howToSteps: [
        'Draw one box per digit/letter; fill restricted positions first (e.g., first digit $\\neq 0$, last digit even for even numbers).',
        'Multiply choices across all slots (with repetition, choices stay constant; without repetition, choices drop by $1$ each step).',
        'For word arrangements with repeated letters, compute $\\frac{n!}{p_1! p_2! \\cdots}$; when items must stay together, glue them into 1 bundle first and multiply by internal arrangements!',
      ],
      watchOut:
        'In "vowels together" problems, students often arrange the outer units and forget to multiply by the internal permutations of the vowels inside the bundle!',
      walkthrough: {
        prompt: 'How many distinct $3$-digit even numbers can be formed from digits $1, 2, 3, 4, 5$ if repetition is NOT allowed?',
        steps: [
          'Draw 3 slots: `[Hundreds][Tens][Units]`. Because the number must be even, fill the Units slot first: only $2$ or $4$ work ($2$ choices).',
          'Now $4$ unused digits remain for the Hundreds slot ($4$ choices), leaving $3$ digits for the Tens slot ($3$ choices).',
          'Multiply choices across slots: $4 \\times 3 \\times 2 = 24$.',
        ],
        answer: '$24$ numbers',
      },
      quickCheck: {
        question: 'How many distinct permutations can be made using all letters of the word APPLE?',
        options: ['$120$', '$60$', '$24$', '$30$'],
        correctIndex: 1,
        explanation: '$5$ letters total with P repeated twice gives $\\frac{5!}{2!} = \\frac{120}{2} = 60$.',
      },
      targets: [
        {exerciseId: '6-1', exerciseLabel: 'Ex 6.1', questionNumbers: ['1', '2', '3', '4', '5', '6'], goalLabel: 'Digit, lock & coin counting slots'},
        {exerciseId: '6-2', exerciseLabel: 'Ex 6.2', questionNumbers: ['1', '2', '3', '4', '5'], goalLabel: 'Simplify factorial expressions'},
        {exerciseId: '6-3', exerciseLabel: 'Ex 6.3', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], goalLabel: 'Word & constrained permutations'},
      ],
    },
    {
      title: 'Combinations (Selection Only) & Committee Cases',
      simpleIdea:
        'When order makes NO difference—picking a team, cards in a hand, or chords from circle dots—use Combinations $^nC_r$ instead of $^nP_r$. Split "at least / at most" conditions into clean cases and ADD them.',
      howToSteps: [
        'Ask: does swapping the chosen items create a new outcome? If No → $^nC_r = \\frac{n!}{r!(n-r)!}$.',
        'For "at least $k$ girls" or "at most $k$ boys", list every valid `(boys, girls)` breakdown separately.',
        'MULTIPLY choices inside one committee case ("AND"), then ADD the totals across different cases ("OR").',
      ],
      watchOut:
        'If $^nC_a = {^nC_b}$ with $a \\neq b$, you do NOT need to expand factorials—use $n = a + b$ directly!',
      walkthrough: {
        prompt: 'A committee of $3$ is to be chosen from $4$ boys and $3$ girls so that it has at least $2$ girls. How many committees are possible?',
        steps: [
          'Break "at least $2$ girls" into two separate cases: Case 1 ($2$ girls, $1$ boy) or Case 2 ($3$ girls, $0$ boys).',
          'Case 1 count: ${^3C_2} \\times {^4C_1} = 3 \\times 4 = 12$.',
          'Case 2 count: ${^3C_3} \\times {^4C_0} = 1 \\times 1 = 1$. Add both cases: $12 + 1 = 13$.',
        ],
        answer: '$13$ committees',
      },
      quickCheck: {
        question: 'If ${^nC_8} = {^nC_2}$, what is $n$?',
        options: ['$6$', '$8$', '$10$', '$16$'],
        correctIndex: 2,
        explanation: 'By ${^nC_a} = {^nC_b}$ ($a \\neq b$), $n = a + b = 8 + 2 = 10$.',
      },
      targets: [
        {exerciseId: '6-4', exerciseLabel: 'Ex 6.4', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], goalLabel: 'Committee, chord & card combinations'},
        {exerciseId: '6-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], goalLabel: 'Mixed P&C case problems'},
      ],
    },
  ],
  '11:7': [
    {
      title: 'Binomial Theorem & Divisibility Proofs',
      includeVisualizer: true,
      simpleIdea:
        'Expanding $(a + b)^n$ follows a clean rhythm: $a$’s power steps down from $n$ to $0$, $b$’s power climbs from $0$ to $n$, and Pascal’s triangle / $^nC_r$ supplies the coefficients.',
      howToSteps: [
        'Write all $(n + 1)$ terms with $(+1)$ increments of $r$ from $0$ to $n$: ${^nC_r}\\, a^{n-r} b^r$.',
        'For $(a - b)^n$, treat $b$ as $(-b)$ so signs alternate $+, -, +, -$ automatically.',
        'To evaluate numbers like $99^5$, split near a round power of $10$: $(100 - 1)^5$; for divisibility like $9^{n+1} - 8n - 9$ by $64$, rewrite $9 = 1 + 8$ and expand $(1 + 8)^{n+1}$.',
      ],
      watchOut:
        'When summing $(a + b)^n + (a - b)^n$, odd powers of $b$ cancel completely and even terms double—never expand both from scratch!',
      walkthrough: {
        prompt: 'Expand $\\left(x + \\frac{1}{x}\\right)^4$ using Binomial Theorem.',
        steps: [
          'For $n = 4$, binomial coefficients are ${^4C_0}=1, {^4C_1}=4, {^4C_2}=6, {^4C_3}=4, {^4C_4}=1$.',
          'Write each term ${^4C_r} x^{4-r} \\left(\\frac{1}{x}\\right)^r$: $1\\cdot x^4 + 4\\cdot x^3\\left(\\frac{1}{x}\\right) + 6\\cdot x^2\\left(\\frac{1}{x^2}\\right) + 4\\cdot x\\left(\\frac{1}{x^3}\\right) + 1\\cdot\\frac{1}{x^4}$.',
          'Cancel powers of $x$ cleanly: $x^4 + 4x^2 + 6 + \\frac{4}{x^2} + \\frac{1}{x^4}$.',
        ],
        answer: '$x^4 + 4x^2 + 6 + \\frac{4}{x^2} + \\frac{1}{x^4}$',
      },
      quickCheck: {
        question: 'How many terms appear in the simplified expansion of $(2x - 3y)^7$?',
        options: ['$6$', '$7$', '$8$', '$9$'],
        correctIndex: 2,
        explanation: '$(a + b)^n$ always has $n + 1$ terms, so $7 + 1 = 8$ terms.',
      },
      targets: [
        {exerciseId: '7-1', exerciseLabel: 'Ex 7.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], goalLabel: 'Expand binomials, 99⁵ & divisibility'},
        {exerciseId: '7-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4'], goalLabel: 'Symmetric (a+b)ⁿ ± (a-b)ⁿ expressions'},
      ],
    },
  ],
  '11:8': [
    {
      title: 'Sequences & Geometric Progressions (G.P.)',
      includeVisualizer: true,
      simpleIdea:
        'A Geometric Progression multiplies by the exact same ratio $r$ at every step ($a, ar, ar^2, \\dots$). Even tricky sums like $8 + 88 + 888 + \\dots$ convert cleanly into GP powers of $10$!',
      howToSteps: [
        'Find first term $a$ and common ratio $r = \\frac{a_2}{a_1}$; then $a_n = ar^{n-1}$.',
        'For $S_n$: use $\\frac{a(r^n - 1)}{r - 1}$ when $|r| > 1$, or $\\frac{a(1 - r^n)}{1 - r}$ when $|r| < 1$.',
        'For digit-repeat sums like $8 + 88 + 888 + \\dots$: factor out $8$, multiply/divide by $9$ to get $9 + 99 + 999$, and rewrite as $(10 - 1) + (10^2 - 1) + (10^3 - 1) + \\dots$.',
      ],
      watchOut:
        'If three GP terms have a known product, choose $\\frac{a}{r}, a, ar$ so $r$ cancels out immediately—saving massive algebra!',
      walkthrough: {
        prompt: 'Find the $8$th term and sum of first $5$ terms of the GP: $3, 6, 12, 24, \\dots$',
        steps: [
          'Identify $a = 3$ and common ratio $r = \\frac{6}{3} = 2$.',
          'Compute $a_8 = ar^{8-1} = 3 \\cdot 2^7 = 3 \\times 128 = 384$.',
          'Compute $S_5 = \\frac{a(r^5 - 1)}{r - 1} = \\frac{3(2^5 - 1)}{2 - 1} = 3(32 - 1) = 93$.',
        ],
        answer: '$a_8 = 384, \\; S_5 = 93$',
      },
      quickCheck: {
        question: 'If three consecutive terms of a GP are $\\frac{a}{r}, a, ar$ and their product is $216$, what is the middle term $a$?',
        options: ['$4$', '$6$', '$8$', '$12$'],
        correctIndex: 1,
        explanation: '$\\left(\\frac{a}{r}\\right)(a)(ar) = a^3 = 216 \\implies a = 6$.',
      },
      targets: [
        {exerciseId: '8-1', exerciseLabel: 'Ex 8.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], goalLabel: 'General terms of sequences'},
        {exerciseId: '8-2', exerciseLabel: 'Ex 8.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32'], goalLabel: 'GP terms, sums & geometric means'},
      ],
    },
    {
      title: 'A.M. vs G.M. & Mixed Series Proofs',
      simpleIdea:
        'For any two positive numbers $a$ and $b$, their Arithmetic Mean $A = \\frac{a+b}{2}$ is ALWAYS at least as big as their Geometric Mean $G = \\sqrt{ab}$—letting you reconstruct $a$ and $b$ straight from a quadratic!',
      howToSteps: [
        'Recall $A = \\frac{a+b}{2} \\implies a + b = 2A$, and $G = \\sqrt{ab} \\implies ab = G^2$.',
        'When given $A$ and $G$ and asked for $a, b$, solve $x^2 - 2Ax + G^2 = 0$ directly.',
        'For inequalities, use $A - G = \\frac{(\\sqrt{a} - \\sqrt{b})^2}{2} \\ge 0$.',
      ],
      watchOut:
        'AM–GM holds only when $a, b > 0$ (positive real numbers).',
      walkthrough: {
        prompt: 'If the A.M. and G.M. of two positive numbers are $10$ and $8$ respectively, find the two numbers.',
        steps: [
          'From $A = \\frac{a+b}{2} = 10$, we have $a + b = 20$. From $G = \\sqrt{ab} = 8$, we get $ab = 64$.',
          'Numbers $a, b$ are roots of $x^2 - (a+b)x + ab = 0 \\implies x^2 - 20x + 64 = 0$.',
          'Factorise: $(x - 16)(x - 4) = 0 \\implies x = 16, 4$.',
        ],
        answer: '$16$ and $4$',
      },
      quickCheck: {
        question: 'For positive numbers $a$ and $b$, when does $A.M. = G.M.$ hold?',
        options: ['Only when $a + b = 1$', 'When $a = b$', 'Never', 'Whenever $a > b$'],
        correctIndex: 1,
        explanation: '$\\frac{a+b}{2} - \\sqrt{ab} = \\frac{(\\sqrt{a}-\\sqrt{b})^2}{2} = 0$ only when $a = b$.',
      },
      targets: [
        {exerciseId: '8-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Mixed AP/GP & AM-GM problems'},
      ],
    },
  ],
  '11:9': [
    {
      title: 'Slope, Collinearity & Angle Between Lines',
      includeVisualizer: true,
      simpleIdea:
        'Slope $m = \\frac{y_2 - y_1}{x_2 - x_1}$ is how steeply a line rises per step right. Parallel lines have equal slopes ($m_1 = m_2$), while perpendicular lines multiply to $-1$ ($m_1 m_2 = -1$).',
      howToSteps: [
        'Find slope from two points: $m = \\frac{y_2 - y_1}{x_2 - x_1}$, or from $Ax + By + C = 0$ via $m = -\\frac{A}{B}$.',
        'Test collinearity of $A, B, C$ cleanly without area formulas: just check if $\\text{slope}(AB) = \\text{slope}(BC)$.',
        'Find acute angle $\\theta$ between two lines using $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
      ],
      watchOut:
        'A vertical line ($x = k$) has undefined slope—never try plugging $\\infty$ into $m_1 m_2 = -1$; its perpendicular is simply horizontal ($y = c$).',
      walkthrough: {
        prompt: 'Find the slope of a line perpendicular to the line passing through $(2, 5)$ and $(4, 9)$.',
        steps: [
          'Find slope of the given line: $m_1 = \\frac{9 - 5}{4 - 2} = \\frac{4}{2} = 2$.',
          'For perpendicular lines, $m_1 m_2 = -1 \\implies 2 m_2 = -1$.',
          'Solve: $m_2 = -\\frac{1}{2}$.',
        ],
        answer: '$-\\frac{1}{2}$',
      },
      quickCheck: {
        question: 'What is the slope of the line $3x + 4y - 7 = 0$?',
        options: ['$\\frac{3}{4}$', '$-\\frac{3}{4}$', '$\\frac{4}{3}$', '$-\\frac{4}{3}$'],
        correctIndex: 1,
        explanation: 'Rewriting in $y = mx + c$ gives $y = -\\frac{3}{4}x + \\frac{7}{4}$, so $m = -\\frac{3}{4}$.',
      },
      targets: [
        {exerciseId: '9-1', exerciseLabel: 'Ex 9.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], goalLabel: 'Slopes, collinearity & angles'},
      ],
    },
    {
      title: 'Standard Line Equations & Distance From a Line',
      simpleIdea:
        'Pick the exact line template that matches what you’re given: Point + Slope, Two Points, or Intercepts. For distance from a point $(x_1, y_1)$ to $Ax + By + C = 0$, just plug $(x_1, y_1)$ into the numerator!',
      howToSteps: [
        'Given point $(x_1, y_1)$ & slope $m$: $y - y_1 = m(x - x_1)$. Given intercepts $a, b$: $\\frac{x}{a} + \\frac{y}{b} = 1$.',
        'For distance from point $(x_1, y_1)$ to $Ax + By + C = 0$: use $d = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$.',
        'For distance between two parallel lines, make their $x$ and $y$ coefficients IDENTICAL first, then use $\\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$.',
      ],
      watchOut:
        'Never subtract $C_1 - C_2$ for parallel lines until both equations have the exact same $A$ and $B$ (e.g., multiply $3x + 4y = 5$ by $2$ to match $6x + 8y = 7$)!',
      walkthrough: {
        prompt: 'Find the perpendicular distance of the point $(-1, 1)$ from the line $12(x + 6) = 5(y - 2)$.',
        steps: [
          'Expand into standard $Ax + By + C = 0$ form: $12x + 72 = 5y - 10 \\implies 12x - 5y + 82 = 0$.',
          'Read $A = 12, B = -5, C = 82$ and plug in $(x_1, y_1) = (-1, 1)$.',
          'Compute $d = \\frac{|12(-1) - 5(1) + 82|}{\\sqrt{12^2 + (-5)^2}} = \\frac{|-12 - 5 + 82|}{\\sqrt{169}} = \\frac{65}{13} = 5$.',
        ],
        answer: '$5$ units',
      },
      quickCheck: {
        question: 'What is the $x$-intercept of the line $3x + 2y - 12 = 0$?',
        options: ['$3$', '$4$', '$6$', '$12$'],
        correctIndex: 1,
        explanation: 'At the $x$-intercept, $y = 0$, giving $3x = 12 \\implies x = 4$.',
      },
      targets: [
        {exerciseId: '9-2', exerciseLabel: 'Ex 9.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'], goalLabel: 'All standard line forms'},
        {exerciseId: '9-3', exerciseLabel: 'Ex 9.3', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17'], goalLabel: 'Reductions & perpendicular distance'},
        {exerciseId: '9-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16'], goalLabel: 'Reflections & family of lines'},
      ],
    },
  ],
  '11:10': [
    {
      title: 'Circles: Centre-Radius & Completing the Square',
      includeVisualizer: true,
      simpleIdea:
        'A circle $(x - h)^2 + (y - k)^2 = r^2$ is simply Pythagoras holding distance constant from centre $(h, k)$. Complete the square on $x$ and $y$ to pull $(h, k)$ and $r$ straight out of any expanded equation.',
      howToSteps: [
        'Given centre $(h, k)$ and radius $r$, write $(x - h)^2 + (y - k)^2 = r^2$.',
        'Given expanded $x^2 + y^2 + 2gx + 2fy + c = 0$, divide through if $x^2, y^2$ have a coefficient $\\neq 1$.',
        'Read centre directly as $(-\\frac{\\text{coeff of }x}{2}, -\\frac{\\text{coeff of }y}{2})$ and complete the square (or use $r = \\sqrt{g^2 + f^2 - c}$).',
      ],
      watchOut:
        'Always divide the whole equation by $a$ first if you see $ax^2 + ay^2 + \\dots$ (like $2x^2 + 2y^2 - x = 0$) before reading the centre!',
      walkthrough: {
        prompt: 'Find the centre and radius of the circle $x^2 + y^2 - 8x + 10y - 12 = 0$.',
        steps: [
          'Group $x$ and $y$ terms: $(x^2 - 8x) + (y^2 + 10y) = 12$.',
          'Complete both squares by adding $(4)^2 = 16$ and $(5)^2 = 25$ to both sides: $(x - 4)^2 + (y + 5)^2 = 12 + 16 + 25 = 53$.',
          'Read centre $= (4, -5)$ and radius $r = \\sqrt{53}$.',
        ],
        answer: 'Centre $(4, -5)$, Radius $\\sqrt{53}$',
      },
      quickCheck: {
        question: 'What is the radius of the circle $(x + 2)^2 + (y - 3)^2 = 25$?',
        options: ['$5$', '$25$', '$(-2, 3)$', '$\\sqrt{5}$'],
        correctIndex: 0,
        explanation: 'Compare with $(x - h)^2 + (y - k)^2 = r^2$: $r^2 = 25 \\implies r = 5$.',
      },
      targets: [
        {exerciseId: '10-1', exerciseLabel: 'Ex 10.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'], goalLabel: 'Circle centres, radii & equations'},
      ],
    },
    {
      title: 'Parabolas, Ellipses & Hyperbolas',
      simpleIdea:
        'Spot conic axes in 2 seconds: in a Parabola, look at the linear variable ($y^2 = 4ax$ opens right along $x$); in an Ellipse, look for the BIGGER denominator ($a^2 > b^2$); in a Hyperbola, look for the POSITIVE squared term!',
      howToSteps: [
        'Parabola ($y^2 = 4ax$ or $x^2 = 4ay$): match $4a$ to find $a$, Focus, Directrix, and Latus Rectum ($4a$).',
        'Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ with $a > b$): find $c = \\sqrt{a^2 - b^2}$, eccentricity $e = \\frac{c}{a} < 1$, latus rectum $= \\frac{2b^2}{a}$.',
        'Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$): here $a^2$ sits under the POSITIVE term (even if $a < b$!), $c = \\sqrt{a^2 + b^2}$, and $e = \\frac{c}{a} > 1$.',
      ],
      watchOut:
        'Ellipse uses MINUS ($c^2 = a^2 - b^2$), whereas Hyperbola uses PLUS ($c^2 = a^2 + b^2$). Never mix them up!',
      walkthrough: {
        prompt: 'For the ellipse $\\frac{x^2}{36} + \\frac{y^2}{16} = 1$, find the foci, eccentricity, and latus rectum.',
        steps: [
          'Since $36 > 16$ sits under $x^2$, the major axis lies along the X-axis with $a = 6$ and $b = 4$.',
          'Compute focal distance $c = \\sqrt{a^2 - b^2} = \\sqrt{36 - 16} = \\sqrt{20} = 2\\sqrt{5}$.',
          'Foci $= (\\pm c, 0) = (\\pm 2\\sqrt{5}, 0)$, $e = \\frac{c}{a} = \\frac{2\\sqrt{5}}{6} = \\frac{\\sqrt{5}}{3}$, and Latus Rectum $= \\frac{2b^2}{a} = \\frac{32}{6} = \\frac{16}{3}$.',
        ],
        answer: 'Foci $(\\pm 2\\sqrt{5}, 0)$, $e = \\frac{\\sqrt{5}}{3}$, Latus Rectum $= \\frac{16}{3}$',
      },
      quickCheck: {
        question: 'What is the latus rectum length of the parabola $y^2 = 12x$?',
        options: ['$3$', '$6$', '$12$', '$24$'],
        correctIndex: 2,
        explanation: 'Compare $y^2 = 4ax$ with $y^2 = 12x$: $4a = 12$, and Latus Rectum $= 4a = 12$.',
      },
      targets: [
        {exerciseId: '10-2', exerciseLabel: 'Ex 10.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], goalLabel: 'Parabola focus, axis & directrix'},
        {exerciseId: '10-3', exerciseLabel: 'Ex 10.3', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'], goalLabel: 'Ellipse vertices, eccentricity & bridges'},
        {exerciseId: '10-4', exerciseLabel: 'Ex 10.4', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'], goalLabel: 'Hyperbola equations & foci'},
        {exerciseId: '10-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8'], goalLabel: 'Mirror, arch & beam applications'},
      ],
    },
  ],
  '11:11': [
    {
      title: '3D Coordinates, Octants & Space Distance',
      includeVisualizer: true,
      simpleIdea:
        '3D coordinates $(x, y, z)$ simply add height $z$ above or below the flat $(x, y)$ plane, splitting space into $8$ Octants. Distance simply adds $(z_2 - z_1)^2$ under the square root.',
      howToSteps: [
        'Missing letters tell you zeros: on the XY-plane, $z = 0$; on the X-axis, BOTH $y = 0$ and $z = 0$.',
        'Identify octants by signs of $(x, y, z)$: first four sit above ($z > 0$) matching 2D quadrants; octants V–VIII mirror them below ($z < 0$).',
        'Use $PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$; check collinearity by checking if $AB + BC = AC$.',
      ],
      watchOut:
        'When testing if three 3D points form a right-angled triangle, compute $AB^2, BC^2, CA^2$ without taking square roots first—it’s much faster and exact!',
      walkthrough: {
        prompt: 'Find the distance between $P(2, -1, 3)$ and $Q(-2, 1, 3)$, and state the octant of $(-3, 1, -2)$.',
        steps: [
          'Plug $P$ and $Q$ into 3D distance formula: $PQ = \\sqrt{(-2 - 2)^2 + (1 - (-1))^2 + (3 - 3)^2}$.',
          'Simplify: $\\sqrt{(-4)^2 + 2^2 + 0^2} = \\sqrt{16 + 4} = \\sqrt{20} = 2\\sqrt{5}$.',
          'For $(-3, 1, -2)$: $(x < 0, y > 0)$ matches Quadrant II, and $z < 0$ shifts $+4$, giving Octant VI.',
        ],
        answer: '$PQ = 2\\sqrt{5}$ units; $(-3, 1, -2)$ lies in Octant VI.',
      },
      quickCheck: {
        question: 'If a point lies on the XZ-plane, which coordinate MUST be $0$?',
        options: ['$x$', '$y$', '$z$', 'Both $x$ and $z$'],
        correctIndex: 1,
        explanation: 'Any point on the XZ-plane has no displacement along the Y-axis, so $y = 0$.',
      },
      targets: [
        {exerciseId: '11-1', exerciseLabel: 'Ex 11.1', questionNumbers: ['1', '2', '3', '4'], goalLabel: 'Octants & coordinate planes'},
        {exerciseId: '11-2', exerciseLabel: 'Ex 11.2', questionNumbers: ['1', '2', '3', '4', '5'], goalLabel: '3D distances & collinearity'},
        {exerciseId: '11-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4'], goalLabel: '3D parallelograms & loci'},
      ],
    },
  ],
  '11:12': [
    {
      title: 'Evaluating Algebraic & Trigonometric Limits',
      simpleIdea:
        'Always plug $x = a$ in first! If you get a clean number, stop—you are done. You only use algebra tricks (factoring, rationalising, $\\frac{\\sin x}{x} \\to 1$) when plugging in produces $\\frac{0}{0}$.',
      howToSteps: [
        'Plug $x = a$ directly first. If finite, that’s the answer!',
        'If $\\frac{0}{0}$: factor polynomials to cancel $(x - a)$, or use $\\lim_{x \\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1}$.',
        'For trig limits as $x \\to 0$: rewrite $\\tan, \\cot, \\csc$ or $1 - \\cos x$ into matching $\\frac{\\sin(\\text{box})}{\\text{box}} \\to 1$ blocks.',
      ],
      watchOut:
        'At a junction point of a piecewise function, ALWAYS compute Left-Hand Limit ($x \\to a^-$) and Right-Hand Limit ($x \\to a^+$) separately—they must match!',
      walkthrough: {
        prompt: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin 4x}{\\sin 2x}$.',
        steps: [
          'Direct substitution at $x = 0$ gives $\\frac{0}{0}$ (indeterminate).',
          'Divide numerator and denominator by $x$ and adjust constants to build $\\frac{\\sin\\theta}{\\theta}$ blocks: $\\frac{4 \\cdot \\frac{\\sin 4x}{4x}}{2 \\cdot \\frac{\\sin 2x}{2x}}$.',
          'Since both $\\frac{\\sin 4x}{4x} \\to 1$ and $\\frac{\\sin 2x}{2x} \\to 1$ as $x \\to 0$, the limit equals $\\frac{4(1)}{2(1)} = 2$.',
        ],
        answer: '$2$',
      },
      quickCheck: {
        question: 'What is $\\lim_{x \\to 2} \\frac{x^3 - 8}{x - 2}$?',
        options: ['$4$', '$8$', '$12$', '$0$'],
        correctIndex: 2,
        explanation: 'Using $\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1}$ with $n=3, a=2$: $3(2)^2 = 12$.',
      },
      targets: [
        {exerciseId: '12-1', exerciseLabel: 'Ex 12.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32'], goalLabel: 'Polynomial, surd & trig limits'},
      ],
    },
    {
      title: 'Derivatives: First Principle & Product/Quotient Rules',
      includeVisualizer: true,
      simpleIdea:
        'A derivative $f\'(x)$ measures the exact slope of a curve at $x$. When asked "from first principle", shrink the secant step $h \\to 0$; otherwise use Power, Product, and Quotient rules.',
      howToSteps: [
        'First Principle: write $f\'(x) = \\lim_{h\\to 0} \\frac{f(x + h) - f(x)}{h}$, expand/simplify numerator until $h$ cancels, then set $h = 0$.',
        'Product Rule: $(uv)\' = u\'v + uv\'$ (differentiate one factor at a time and add).',
        'Quotient Rule: $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ (top derivative first minus bottom derivative, over bottom squared).',
      ],
      watchOut:
        'Never swap the order in Quotient Rule: $(uv\' - u\'v)$ flips the sign of the entire derivative!',
      walkthrough: {
        prompt: 'Find the derivative of $f(x) = x^2$ from first principle.',
        steps: [
          'Write the definition: $f\'(x) = \\lim_{h\\to 0} \\frac{(x + h)^2 - x^2}{h}$.',
          'Expand $(x + h)^2 = x^2 + 2xh + h^2$ and cancel $x^2$: $\\lim_{h\\to 0} \\frac{2xh + h^2}{h}$.',
          'Factor out $h$ and cancel with denominator: $\\lim_{h\\to 0}(2x + h) = 2x$.',
        ],
        answer: '$f\'(x) = 2x$',
      },
      quickCheck: {
        question: 'Using Product Rule, what is $\\frac{d}{dx}(x \\sin x)$?',
        options: ['$\\cos x$', '$\\sin x + x\\cos x$', '$\\sin x - x\\cos x$', '$x\\cos x$'],
        correctIndex: 1,
        explanation: '$(x)\'\\sin x + x(\\sin x)\' = 1\\cdot\\sin x + x\\cos x$.',
      },
      targets: [
        {exerciseId: '12-2', exerciseLabel: 'Ex 12.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], goalLabel: 'First principles & basic derivatives'},
        {exerciseId: '12-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'], goalLabel: 'Mixed quotient & trig derivatives'},
      ],
    },
  ],
  '11:13': [
    {
      title: 'Mean Deviation, Variance & Standard Deviation',
      includeVisualizer: true,
      simpleIdea:
        'Two datasets can have the same average while one is tightly clustered and the other is wildly spread. Mean Deviation averages $|x_i - \\bar{x}|$, while Variance averages squared gaps $(x_i - \\bar{x})^2$.',
      howToSteps: [
        'For Mean Deviation: compute Mean $\\bar{x}$ (or Median $M$), build column $|x_i - M|$, multiply by $f_i$, and divide total by $N = \\sum f_i$.',
        'For Variance $\\sigma^2$: use $\\frac{\\sum f_i (x_i - \\bar{x})^2}{N}$ (or step-deviation shortcut when midpoints are large!).',
        'Standard Deviation $\\sigma = \\sqrt{\\sigma^2}$ simply takes the positive square root back to original units.',
      ],
      watchOut:
        'When a question says "one observation was wrongly read as $x$ instead of $y$", you MUST fix BOTH $\\sum x_i$ AND $\\sum x_i^2$ before computing the new variance!',
      walkthrough: {
        prompt: 'Find the variance and standard deviation of the data: $2, 4, 6, 8, 10$.',
        steps: [
          'Compute Mean: $\\bar{x} = \\frac{2 + 4 + 6 + 8 + 10}{5} = \\frac{30}{5} = 6$.',
          'Find squared deviations $(x_i - 6)^2$: $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40$.',
          'Divide by $n = 5$ for Variance: $\\sigma^2 = \\frac{40}{5} = 8$, so Standard Deviation $\\sigma = \\sqrt{8} = 2\\sqrt{2}$.',
        ],
        answer: 'Variance $= 8$, Standard Deviation $= 2\\sqrt{2}$',
      },
      quickCheck: {
        question: 'If every observation in a dataset is increased by $5$, what happens to its Variance?',
        options: ['Increases by $5$', 'Increases by $25$', 'Remains unchanged', 'Multiplies by $5$'],
        correctIndex: 2,
        explanation: 'Shifting every data point by $+5$ shifts the mean by $+5$ too, so every gap $(x_i - \\bar{x})$ stays identical!',
      },
      targets: [
        {exerciseId: '13-1', exerciseLabel: 'Ex 13.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], goalLabel: 'Mean Deviation about Mean & Median'},
        {exerciseId: '13-2', exerciseLabel: 'Ex 13.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Variance & SD of tables'},
        {exerciseId: '13-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5'], goalLabel: 'Wrong-entry & missing-value variance'},
      ],
    },
  ],
  '11:14': [
    {
      title: 'Events, Set Algebra & Axiomatic Probability',
      includeVisualizer: true,
      simpleIdea:
        'Probability turns English words into set operations: "A or B" is Union ($A \\cup B$), "A and B" is Intersection ($A \\cap B$), and "neither A nor B" is the outside complement $(A \\cup B)\'$.',
      howToSteps: [
        'Write down the Sample Space $S$ (or use combinations ${^nC_r}$ when picking multiple balls/cards at once).',
        'Apply the Addition Rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ so the overlap isn’t counted twice.',
        'For "neither A nor B", use De Morgan: $P(A\' \\cap B\') = 1 - P(A \\cup B)$.',
      ],
      watchOut:
        'Check probability bounds at the end: every probability must sit inside $[0, 1]$, and $P(A \\cap B)$ can NEVER exceed $P(A)$ or $P(B)$!',
      walkthrough: {
        prompt: 'Given $P(A) = 0.54$, $P(B) = 0.69$, and $P(A \\cap B) = 0.35$, find $P(A \\cup B)$ and $P(A\' \\cap B\')$.',
        steps: [
          'Use Addition Law: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.54 + 0.69 - 0.35 = 0.88$.',
          'For "neither $A$ nor $B$", use De Morgan’s Law: $P(A\' \\cap B\') = 1 - P(A \\cup B)$.',
          'Subtract: $1 - 0.88 = 0.12$.',
        ],
        answer: '$P(A \\cup B) = 0.88$, $P(A\' \\cap B\') = 0.12$',
      },
      quickCheck: {
        question: 'If $A$ and $B$ are mutually exclusive events with $P(A) = 0.3$ and $P(B) = 0.4$, what is $P(A \\cup B)$?',
        options: ['$0.12$', '$0.58$', '$0.70$', '$0.10$'],
        correctIndex: 2,
        explanation: 'Mutually exclusive means $P(A \\cap B) = 0$, so $P(A \\cup B) = 0.3 + 0.4 = 0.70$.',
      },
      targets: [
        {exerciseId: '14-1', exerciseLabel: 'Ex 14.1', questionNumbers: ['1', '2', '3', '4', '5', '6', '7'], goalLabel: 'Mutually exclusive & exhaustive events'},
        {exerciseId: '14-2', exerciseLabel: 'Ex 14.2', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21'], goalLabel: 'Addition law & equally-likely trials'},
        {exerciseId: '14-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], goalLabel: 'Combination-based probabilities'},
      ],
    },
  ],

  // ================= CLASS 12 =================
  '12:1': [
    {
      title: 'Equivalence Relations & One-One / Onto Functions',
      simpleIdea:
        'An Equivalence Relation acts like "=": every item relates to itself (Reflexive), arrows reverse (Symmetric), and chains connect (Transitive). A Bijective function pairs inputs and outputs 1-to-1 with zero leftovers.',
      howToSteps: [
        'Prove Equivalence in 3 crisp blocks: check $(a, a) \\in R$ (Reflexive), assume $(a, b) \\in R \\implies (b, a) \\in R$ (Symmetric), assume $(a, b),(b, c) \\in R \\implies (a, c) \\in R$ (Transitive).',
        'Test One-One (Injective): assume $f(x_1) = f(x_2)$ and prove $x_1 = x_2$ (or show a counterexample like $f(1) = f(-1)$).',
        'Test Onto (Surjective): set $y = f(x)$, solve for $x$ in terms of $y$, and verify that $x$ belongs to the given Domain!',
      ],
      watchOut:
        'Always check whether your solved $x$ actually belongs to the specified Domain (for example, $x = \\frac{y}{2}$ fails if Domain is $\\mathbb{N}$ and $y = 3$)!',
      walkthrough: {
        prompt: 'Show that the relation $R = \\{(a, b) : |a - b|\\text{ is even}\\}$ on $\\mathbb{Z}$ is an equivalence relation.',
        steps: [
          'Reflexive: $|a - a| = 0$, which is even, so $(a, a) \\in R$ for all $a \\in \\mathbb{Z}$.',
          'Symmetric: if $|a - b|$ is even, then $|b - a| = |a - b|$ is also even, so $(b, a) \\in R$.',
          'Transitive: if $a - b$ and $b - c$ are even, their sum $(a - b) + (b - c) = a - c$ is even, so $|a - c|$ is even and $(a, c) \\in R$.',
        ],
        answer: 'Reflexive, Symmetric, and Transitive $\\implies$ Equivalence Relation.',
      },
      quickCheck: {
        question: 'Is $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^2$ one-one?',
        options: [
          'Yes, because every $x$ has a unique square',
          'No, because $f(2) = f(-2) = 4$ while $2 \\neq -2$',
          'Yes, because $f(0) = 0$',
          'Only if $x$ is even',
        ],
        correctIndex: 1,
        explanation: 'Two distinct inputs ($2$ and $-2$) map to the same output $4$, so $f(x) = x^2$ on $\\mathbb{R}$ is many-one, not one-one.',
      },
      targets: [
        {exerciseId: '12-1-1', exerciseLabel: 'Ex 1.1', questionNumbers: ['8'], goalLabel: 'Prove equivalence relations'},
        {exerciseId: '12-1-2', exerciseLabel: 'Ex 1.2', questionNumbers: ['10'], goalLabel: 'Test one-one & onto functions'},
        {exerciseId: '12-1-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1'], goalLabel: 'Analyze piecewise mappings'},
      ],
    },
  ],
  '12:2': [
    {
      title: 'Principal Value Branches & Inverse Trig Simplifications',
      includeVisualizer: true,
      simpleIdea:
        'Inverse trig restricts angles to one fixed home range so answers stay unique: $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ for $\\sin^{-1}$ and $\\tan^{-1}$, and $[0, \\pi]$ for $\\cos^{-1}$.',
      howToSteps: [
        'For negative inputs: $\\sin^{-1}(-x) = -\\sin^{-1} x$ and $\\tan^{-1}(-x) = -\\tan^{-1} x$, whereas $\\cos^{-1}(-x) = \\pi - \\cos^{-1} x$.',
        'NEVER cancel $\\cos^{-1}(\\cos\\theta) = \\theta$ blindly—wrap $\\theta$ into the Principal Value Branch $[0, \\pi]$ first!',
        'When simplifying roots like $\\sqrt{1 - x^2}$, substitute $x = \\sin\\theta$; for $\\sqrt{1 + x^2}$, substitute $x = \\tan\\theta$.',
      ],
      watchOut:
        'Writing $\\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right) = \\frac{7\\pi}{6}$ is a classic mistake because $\\frac{7\\pi}{6} > \\pi$—rewrite $\\frac{7\\pi}{6} = 2\\pi - \\frac{5\\pi}{6}$ so the answer is $\\frac{5\\pi}{6}$.',
      walkthrough: {
        prompt: 'Find the principal value of $\\cos^{-1}\\left(-\\frac{1}{2}\\right)$.',
        steps: [
          'Use the negative-input rule for $\\cos^{-1}$: $\\cos^{-1}(-x) = \\pi - \\cos^{-1} x$.',
          'So $\\cos^{-1}\\left(-\\frac{1}{2}\\right) = \\pi - \\cos^{-1}\\left(\\frac{1}{2}\\right) = \\pi - \\frac{\\pi}{3}$.',
          'Simplify: $\\frac{2\\pi}{3}$, which safely lies inside $[0, \\pi]$.',
        ],
        answer: '$\\frac{2\\pi}{3}$',
      },
      quickCheck: {
        question: 'What is the principal value of $\\sin^{-1}\\left(-\\frac{1}{2}\\right)$?',
        options: ['$\\frac{\\pi}{6}$', '$-\\frac{\\pi}{6}$', '$\\frac{5\\pi}{6}$', '$\\frac{11\\pi}{6}$'],
        correctIndex: 1,
        explanation: 'Principal branch of $\\sin^{-1}$ is $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, and $\\sin(-\\frac{\\pi}{6}) = -\\frac{1}{2}$.',
      },
      targets: [
        {exerciseId: '12-2-1', exerciseLabel: 'Ex 2.1', questionNumbers: ['5'], goalLabel: 'Evaluate principal values'},
        {exerciseId: '12-2-2', exerciseLabel: 'Ex 2.2', questionNumbers: ['7'], goalLabel: 'Simplify radical substitutions'},
        {exerciseId: '12-2-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['1'], goalLabel: 'Reduce coterminal inverse trig'},
      ],
    },
  ],
  '12:3': [
    {
      title: 'Matrix Multiplication & Symmetric Decomposition',
      simpleIdea:
        'Multiplying two matrices pairs each ROW of the first with each COLUMN of the second (order matters: $AB \\neq BA$). Every square matrix splits cleanly into Symmetric + Skew-Symmetric.',
      howToSteps: [
        'Check compatibility first: $(m \\times n) \\times (n \\times p)$ is valid only when inner dimensions $n$ match, yielding $(m \\times p)$.',
        'In matrix polynomials like $A^2 - 5A + 6I$, compute $A^2 = A \\cdot A$ first and replace constants with $cI$.',
        'To write $A = P + Q$ (symmetric + skew-symmetric), compute $P = \\frac{1}{2}(A + A^T)$ and $Q = \\frac{1}{2}(A - A^T)$.',
      ],
      watchOut:
        'Never write $+ 6$ in a matrix expression—every constant must multiply the identity matrix $I$ of matching size ($+ 6I$).',
      walkthrough: {
        prompt: 'Express $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$ as the sum of a symmetric and a skew-symmetric matrix.',
        steps: [
          'Write transpose by swapping rows and columns: $A^T = \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}$.',
          'Compute Symmetric part $P = \\frac{1}{2}(A + A^T) = \\frac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & -2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$ (note $P^T = P$).',
          'Compute Skew-Symmetric part $Q = \\frac{1}{2}(A - A^T) = \\frac{1}{2}\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$ ($Q^T = -Q$). Check: $P + Q = A$.',
        ],
        answer: '$A = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix} + \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$',
      },
      quickCheck: {
        question: 'If matrix $A$ has order $2 \\times 3$ and matrix $B$ has order $3 \\times 4$, what is the order of $AB$?',
        options: ['$3 \\times 3$', '$2 \\times 4$', '$4 \\times 2$', 'Undefined'],
        correctIndex: 1,
        explanation: 'Inner dimensions match ($3 = 3$), leaving outer dimensions $2 \\times 4$.',
      },
      targets: [
        {exerciseId: '12-3-1', exerciseLabel: 'Ex 3.1', questionNumbers: ['1'], goalLabel: 'Read matrix dimensions & entries'},
        {exerciseId: '12-3-2', exerciseLabel: 'Ex 3.2', questionNumbers: ['15'], goalLabel: 'Evaluate matrix polynomials'},
        {exerciseId: '12-3-3', exerciseLabel: 'Ex 3.3', questionNumbers: ['10(i)'], goalLabel: 'Symmetric + skew-symmetric split'},
      ],
    },
  ],
  '12:4': [
    {
      title: 'Determinants, Adjoint, Inverse & Solving $AX = B$',
      includeVisualizer: true,
      simpleIdea:
        'A determinant $|A|$ collapses a square matrix to a single number. When $|A| \\neq 0$, the matrix is invertible and any system of equations $AX = B$ solves in one clean formula: $X = A^{-1}B$.',
      howToSteps: [
        'Scalar scaling shortcut for $n \\times n$ matrices: $|kA| = k^n |A|$ (every row pulls out one $k$).',
        'To build $\\operatorname{adj}(A)$ for $3 \\times 3$: compute all $9$ cofactors $A_{ij} = (-1)^{i+j}M_{ij}$ with checkerboard signs, then TRANSPOSE the cofactor matrix.',
        'Solve $AX = B$ via $X = \\frac{1}{|A|}\\big(\\operatorname{adj}(A)\\,B\\big)$.',
      ],
      watchOut:
        'Forgetting to transpose the cofactor matrix (or dropping the checkerboard minus signs on positions $(1,2),(2,1),(2,3),(3,2)$) ruins $A^{-1}$—always verify $A \\cdot \\operatorname{adj}(A) = |A|I$!',
      walkthrough: {
        prompt: 'If $A = \\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix}$, find $A^{-1}$.',
        steps: [
          'Compute determinant: $|A| = (2)(4) - (3)(1) = 8 - 3 = 5 \\neq 0$, so $A^{-1}$ exists.',
          'For a $2 \\times 2$ matrix, swap the main diagonal and negate the off-diagonal to get $\\operatorname{adj}(A) = \\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$.',
          'Divide by $|A| = 5$: $A^{-1} = \\frac{1}{5}\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$.',
        ],
        answer: '$\\frac{1}{5}\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$',
      },
      quickCheck: {
        question: 'If $A$ is a $3 \\times 3$ matrix with $|A| = 4$, what is $|2A|$?',
        options: ['$8$', '$16$', '$24$', '$32$'],
        correctIndex: 3,
        explanation: 'For a $3 \\times 3$ matrix, $|kA| = k^3 |A| = 2^3 \\times 4 = 8 \\times 4 = 32$.',
      },
      targets: [
        {exerciseId: '12-4-1', exerciseLabel: 'Ex 4.1', questionNumbers: ['3'], goalLabel: 'Verify scalar determinant scaling'},
        {exerciseId: '12-4-2', exerciseLabel: 'Ex 4.2', questionNumbers: ['3(i)'], goalLabel: 'Triangle area via determinants'},
        {exerciseId: '12-4-5', exerciseLabel: 'Ex 4.5', questionNumbers: ['11'], goalLabel: 'Solve 3-variable systems via A⁻¹B'},
      ],
    },
  ],
  '12:5': [
    {
      title: 'Continuity, Logarithmic & Parametric Differentiation',
      simpleIdea:
        'Continuity means Left Limit = Right Limit = Value at the point (no gap). For variable powers like $x^x$ or $(\\sin x)^x$, take $\\log$ on both sides FIRST so the exponent drops cleanly in front.',
      howToSteps: [
        'Continuity at $x = a$: equate $\\text{LHL} = \\text{RHL} = f(a)$ to solve unknown constants like $k$.',
        'Variable in base AND exponent ($u^v$): set $y = u^v$, take $\\ln y = v\\ln u$, then differentiate $\\frac{1}{y}\\frac{dy}{dx} = v\'\\ln u + v\\frac{u\'}{u}$.',
        'Parametric $x(t), y(t)$: compute $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$; for second derivative $\\frac{d^2y}{dx^2}$, differentiate $\\frac{dy}{dx}$ w.r.t. $t$ and divide by $\\frac{dx}{dt}$!',
      ],
      watchOut:
        'For sums like $y = u^v + p^q$, NEVER take $\\log$ across $+$ ($\log(A + B) \\neq \\log A + \\log B$)! Differentiate each term $u, v$ separately and add $\\frac{du}{dx} + \\frac{dv}{dx}$.',
      walkthrough: {
        prompt: 'Find $\\frac{dy}{dx}$ if $y = x^x$ ($x > 0$).',
        steps: [
          'Take natural logarithm on both sides so exponent $x$ drops down: $\\ln y = x \\ln x$.',
          'Differentiate both sides w.r.t. $x$ using Chain Rule on left and Product Rule on right: $\\frac{1}{y}\\frac{dy}{dx} = 1\\cdot\\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1$.',
          'Multiply by $y = x^x$: $\\frac{dy}{dx} = x^x(1 + \\ln x)$.',
        ],
        answer: '$x^x(1 + \\ln x)$',
      },
      quickCheck: {
        question: 'If $x = at^2$ and $y = 2at$, what is $\\frac{dy}{dx}$?',
        options: ['$t$', '$\\frac{1}{t}$', '$2t$', '$\\frac{2}{t}$'],
        correctIndex: 1,
        explanation: '$\\frac{dy/dt}{dx/dt} = \\frac{2a}{2at} = \\frac{1}{t}$.',
      },
      targets: [
        {exerciseId: '12-5-1', exerciseLabel: 'Ex 5.1', questionNumbers: ['26'], goalLabel: 'Solve piecewise continuity for k'},
        {exerciseId: '12-5-3', exerciseLabel: 'Ex 5.3', questionNumbers: ['10'], goalLabel: 'Inverse-trig substitutions'},
        {exerciseId: '12-5-5', exerciseLabel: 'Ex 5.5', questionNumbers: ['6'], goalLabel: 'Logarithmic differentiation of u + v'},
        {exerciseId: '12-5-6', exerciseLabel: 'Ex 5.6', questionNumbers: ['7'], goalLabel: 'Parametric curve derivatives'},
        {exerciseId: '12-5-7', exerciseLabel: 'Ex 5.7', questionNumbers: ['17'], goalLabel: 'Second-order derivative proofs'},
      ],
    },
  ],
  '12:6': [
    {
      title: 'Rate of Change, Intervals & Maxima/Minima',
      simpleIdea:
        'The first derivative $f\'(x)$ acts like a speedometer with direction ($> 0$ rising, $< 0$ falling). Where $f\'(c) = 0$, the curve flattens into a peak ($f\'\'(c) < 0$) or valley ($f\'\'(c) > 0$).',
      howToSteps: [
        'Related rates: differentiate geometric formulas (Area, Volume) w.r.t. time $t$ using Chain Rule.',
        'Increasing/Decreasing intervals: solve $f\'(x) = 0$ to split the number line into intervals, then test the sign of $f\'(x)$ in each slice.',
        'Optimization: write the target quantity (e.g., Volume) using a SINGLE variable $x$, solve $V\'(x) = 0$, and verify $V\'\'(x) < 0$ (max) or $> 0$ (min).',
      ],
      watchOut:
        'Always check physical geometry bounds (like $0 < x < \\frac{\\text{side}}{2}$ in open-box cut-outs) so impossible roots get discarded cleanly!',
      walkthrough: {
        prompt: 'Find the intervals in which $f(x) = x^2 - 4x + 6$ is strictly increasing or strictly decreasing.',
        steps: [
          'Differentiate: $f\'(x) = 2x - 4 = 2(x - 2)$.',
          'Set $f\'(x) = 0 \\implies x = 2$, splitting $\\mathbb{R}$ into $(-\\infty, 2)$ and $(2, \\infty)$.',
          'For $x < 2$, $f\'(x) < 0$ (strictly decreasing); for $x > 2$, $f\'(x) > 0$ (strictly increasing).',
        ],
        answer: 'Strictly decreasing on $(-\\infty, 2)$ and strictly increasing on $(2, \\infty)$.',
      },
      quickCheck: {
        question: 'If $f\'(c) = 0$ and $f\'\'(c) < 0$, then $x = c$ is a point of:',
        options: ['Local minimum', 'Local maximum', 'Inflection', 'Discontinuity'],
        correctIndex: 1,
        explanation: 'A downward-curving ($f\'\' < 0$) flat tangent ($f\' = 0$) marks a local peak (local maximum).',
      },
      targets: [
        {exerciseId: '12-6-1', exerciseLabel: 'Ex 6.1', questionNumbers: ['5'], goalLabel: 'Related-rates ripple expansion'},
        {exerciseId: '12-6-2', exerciseLabel: 'Ex 6.2', questionNumbers: ['6(a)'], goalLabel: 'Increasing/decreasing intervals'},
        {exerciseId: '12-6-3', exerciseLabel: 'Ex 6.3', questionNumbers: ['18'], goalLabel: 'Maximize open-top tin box volume'},
      ],
    },
  ],
  '12:7': [
    {
      title: 'Integration: Substitution, Partial Fractions, By-Parts & King’s Property',
      includeVisualizer: true,
      simpleIdea:
        'Match the integrand shape to the right tool: spot a function alongside its derivative → **Substitution**; factored denominator → **Partial Fractions**; mixed product → **ILATE By-Parts**; symmetric bounds $[0, a]$ → **King’s Property ($x \\to a - x$)**.',
      howToSteps: [
        'Substitution: let $t = g(x)$ so $g\'(x)\\,dx = dt$ (if definite, update limits from $x$ to $t$ immediately!).',
        'Partial Fractions: for $\\frac{px+q}{(x-a)(x-b)}$, split into $\\frac{A}{x-a} + \\frac{B}{x-b}$; spot $\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$ whenever $e^x$ appears.',
        'King’s Property: replace $x$ with $a - x$ in $I = \\int_0^a f(x)\\,dx$, then add $I + I = 2I$ so matching denominators cancel to $1$!',
      ],
      watchOut:
        'In definite integrals solved by Substitution, forgetting to change the upper and lower limits to $t$-values (or forgetting to back-substitute $x$) is the #1 error.',
      walkthrough: {
        prompt: 'Evaluate $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$ using King’s Property.',
        steps: [
          'Apply $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$ with $a = \\frac{\\pi}{2}$: $\\sin(\\frac{\\pi}{2}-x) = \\cos x$ and $\\cos(\\frac{\\pi}{2}-x) = \\sin x$.',
          'This gives $I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\cos x + \\sin x}\\,dx$.',
          'Add both forms: $2I = \\int_0^{\\pi/2} \\frac{\\sin x + \\cos x}{\\sin x + \\cos x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
        ],
        answer: '$\\frac{\\pi}{4}$',
      },
      quickCheck: {
        question: 'What is $\\int e^x(\\sin x + \\cos x)\\,dx$?',
        options: ['$e^x \\cos x + C$', '$e^x \\sin x + C$', '$-e^x \\sin x + C$', '$e^x(\\sin x - \\cos x) + C$'],
        correctIndex: 1,
        explanation: 'Here $f(x) = \\sin x$ and $f\'(x) = \\cos x$, so $\\int e^x[f(x)+f\'(x)]\\,dx = e^x \\sin x + C$.',
      },
      targets: [
        {exerciseId: '12-7-2', exerciseLabel: 'Ex 7.2', questionNumbers: ['3'], goalLabel: 'Log substitution integration'},
        {exerciseId: '12-7-5', exerciseLabel: 'Ex 7.5', questionNumbers: ['1'], goalLabel: 'Partial Fractions decomposition'},
        {exerciseId: '12-7-6', exerciseLabel: 'Ex 7.6', questionNumbers: ['16'], goalLabel: 'eˣ(f + f′) integration shortcut'},
        {exerciseId: '12-7-10', exerciseLabel: 'Ex 7.10', questionNumbers: ['2'], goalLabel: 'Definite trig via King’s Property'},
      ],
    },
  ],
  '12:8': [
    {
      title: 'Areas Bounded by Curves (Integration)',
      simpleIdea:
        'Sketch the curve first, spot symmetry ($4\\times$ one quadrant for circles and ellipses!), solve for $y$, and integrate vertical strips $\\int_a^b y\\,dx$.',
      howToSteps: [
        'Draw a rough sketch showing intersections with axes or lines so your limits $a$ and $b$ are crystal clear.',
        'Use symmetry whenever the figure mirrors across both axes (for full ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, integrate $[0, a]$ and multiply by $4$).',
        'Keep $\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right)$ memorised cleanly.',
      ],
      watchOut:
        'Do NOT confuse $\\int \\sqrt{a^2 - x^2}\\,dx$ with $\\int \\frac{1}{\\sqrt{a^2 - x^2}}\\,dx = \\sin^{-1}\\left(\\frac{x}{a}\\right)$!',
      walkthrough: {
        prompt: 'Find the area bounded by the circle $x^2 + y^2 = a^2$ using integration.',
        steps: [
          'By four-quadrant symmetry, total area $= 4 \\times$ (first quadrant area from $x = 0$ to $x = a$).',
          'Solve for $y \\ge 0$: $y = \\sqrt{a^2 - x^2}$, so $\\text{Area} = 4\\int_0^a \\sqrt{a^2 - x^2}\\,dx$.',
          'Evaluate: $4\\left[\\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a}\\right]_0^a = 4\\left(0 + \\frac{a^2}{2}\\cdot\\frac{\\pi}{2} - 0\\right) = \\pi a^2$.',
        ],
        answer: '$\\pi a^2$ sq. units',
      },
      quickCheck: {
        question: 'Using symmetry, the total area of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ equals:',
        options: ['$7\\pi$', '$12\\pi$', '$24\\pi$', '$144\\pi$'],
        correctIndex: 1,
        explanation: 'Area of an ellipse $= \\pi ab = \\pi (4)(3) = 12\\pi$.',
      },
      targets: [
        {exerciseId: '12-8-1', exerciseLabel: 'Ex 8.1', questionNumbers: ['1'], goalLabel: 'Derive full ellipse area'},
        {exerciseId: '12-8-misc', exerciseLabel: 'Misc. Exercise', questionNumbers: ['3'], goalLabel: 'Area between parabola & lines'},
      ],
    },
  ],
  '12:9': [
    {
      title: 'Differential Equations: Order, Degree, Separable & Linear DEs',
      simpleIdea:
        'Order is the highest derivative present; Degree is its exponent (if no derivative is trapped inside $\\sin$, $\\log$, or roots). To solve $\\frac{dy}{dx} + Py = Q$, multiply by Integrating Factor $e^{\\int P\\,dx}$.',
      howToSteps: [
        'For Order & Degree: clear fractional powers on derivatives first; if any derivative sits inside $\\sin(y\')$ or $e^{y\'}$, Degree is NOT DEFINED.',
        'Variable Separable: group all $y$ terms with $dy$ on one side and $x$ terms with $dx$ on the other, then integrate both.',
        'Linear DE ($\\frac{dy}{dx} + Py = Q$): compute $\\text{I.F.} = e^{\\int P\\,dx}$, then write solution $y \\cdot (\\text{I.F.}) = \\int Q \\cdot (\\text{I.F.})\\,dx + C$.',
      ],
      watchOut:
        'Before reading $P$ and $Q$ in a Linear DE, make sure the coefficient of $\\frac{dy}{dx}$ is $1$ (divide through if needed)!',
      walkthrough: {
        prompt: 'Find the general solution of $\\frac{dy}{dx} + \\frac{y}{x} = x^2$ ($x > 0$).',
        steps: [
          'Compare with $\\frac{dy}{dx} + Py = Q$: here $P = \\frac{1}{x}$ and $Q = x^2$.',
          'Compute Integrating Factor: $\\text{I.F.} = e^{\\int \\frac{1}{x}\\,dx} = e^{\\ln x} = x$.',
          'Apply $y \\cdot x = \\int x^2 \\cdot x\\,dx + C = \\int x^3\\,dx + C = \\frac{x^4}{4} + C \\implies y = \\frac{x^3}{4} + \\frac{C}{x}$.',
        ],
        answer: '$y = \\frac{x^3}{4} + \\frac{C}{x}$',
      },
      quickCheck: {
        question: 'What are the order and degree of $\\frac{d^2y}{dx^2} + \\cos\\left(\\frac{dy}{dx}\\right) = 0$?',
        options: [
          'Order $2$, Degree $1$',
          'Order $1$, Degree $2$',
          'Order $2$, Degree Not Defined',
          'Order $1$, Degree Not Defined',
        ],
        correctIndex: 2,
        explanation: 'Highest derivative is $\\frac{d^2y}{dx^2}$ (Order $= 2$), while $\\cos(y\')$ is not a polynomial in derivatives so Degree is Not Defined.',
      },
      targets: [
        {exerciseId: '12-9-1', exerciseLabel: 'Ex 9.1', questionNumbers: ['1'], goalLabel: 'Order and degree of DEs'},
        {exerciseId: '12-9-3', exerciseLabel: 'Ex 9.3', questionNumbers: ['5'], goalLabel: 'Separable differential equations'},
        {exerciseId: '12-9-5', exerciseLabel: 'Ex 9.5', questionNumbers: ['1'], goalLabel: 'First-order Linear DEs via I.F.'},
      ],
    },
  ],
  '12:10': [
    {
      title: 'Unit Vectors, Dot Product & Cross Product',
      includeVisualizer: true,
      simpleIdea:
        'A unit vector shrinks any vector down to length $1$. Dot product gives a plain number (zero when perpendicular!), while Cross product builds a new 3D vector perpendicular to BOTH inputs.',
      howToSteps: [
        'Unit vector along $\\vec{a}$: $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$; Projection of $\\vec{a}$ on $\\vec{b} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$.',
        'Perpendicular test: set $\\vec{a}\\cdot\\vec{b} = 0$ and solve for unknown scalar $\\lambda$.',
        'Cross product $\\vec{a} \\times \\vec{b}$: expand the $3 \\times 3$ determinant with $\\hat{i}, \\hat{j}, \\hat{k}$; Parallelogram area $= |\\vec{a} \\times \\vec{b}|$, Triangle area $= \\frac{1}{2}|\\vec{a} \\times \\vec{b}|$.',
      ],
      watchOut:
        'Cross product order reverses sign ($\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}$), and don’t forget the minus sign on the $\\hat{j}$ cofactor in the determinant!',
      walkthrough: {
        prompt: 'Find the projection of $\\vec{a} = 2\\hat{i} + 3\\hat{j} + 2\\hat{k}$ on $\\vec{b} = \\hat{i} + 2\\hat{j} + \\hat{k}$.',
        steps: [
          'Compute dot product: $\\vec{a}\\cdot\\vec{b} = (2)(1) + (3)(2) + (2)(1) = 2 + 6 + 2 = 10$.',
          'Compute magnitude of $\\vec{b}$ (the vector projected ONTO): $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 1^2} = \\sqrt{6}$.',
          'Divide: $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{10}{\\sqrt{6}} = \\frac{5\\sqrt{6}}{3}$.',
        ],
        answer: '$\\frac{10}{\\sqrt{6}}$ (or $\\frac{5\\sqrt{6}}{3}$)',
      },
      quickCheck: {
        question: 'If two non-zero vectors $\\vec{a}$ and $\\vec{b}$ are perpendicular, then:',
        options: ['$\\vec{a} \\times \\vec{b} = \\vec{0}$', '$\\vec{a} \\cdot \\vec{b} = 0$', '$|\\vec{a}| = |\\vec{b}|$', '$\\vec{a} + \\vec{b} = \\vec{0}$'],
        correctIndex: 1,
        explanation: '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos 90^\\circ = 0$.',
      },
      targets: [
        {exerciseId: '12-10-2', exerciseLabel: 'Ex 10.2', questionNumbers: ['7'], goalLabel: 'Unit vectors in a given direction'},
        {exerciseId: '12-10-3', exerciseLabel: 'Ex 10.3', questionNumbers: ['10'], goalLabel: 'Perpendicularity via dot product'},
        {exerciseId: '12-10-4', exerciseLabel: 'Ex 10.4', questionNumbers: ['1'], goalLabel: 'Compute |a × b| determinant'},
      ],
    },
  ],
  '12:11': [
    {
      title: '3D Direction Cosines & Skew Lines Distance',
      simpleIdea:
        'Direction cosines $(l, m, n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$ always satisfy $l^2 + m^2 + n^2 = 1$. For two non-parallel skew lines, project the gap vector $(\\vec{a}_2 - \\vec{a}_1)$ onto their common perpendicular $(\\vec{b}_1 \\times \\vec{b}_2)$.',
      howToSteps: [
        'Given direction angles $\\alpha, \\beta, \\gamma$ with axes, take $(\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$; given direction ratios $(a, b, c)$, divide by $\\sqrt{a^2 + b^2 + c^2}$.',
        'For lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$: check first if $\\vec{b}_1 \\parallel \\vec{b}_2$!',
        'If skew (not parallel): compute $\\vec{a}_2 - \\vec{a}_1$ and $\\vec{b}_1 \\times \\vec{b}_2$, then $d = \\left|\\frac{(\\vec{b}_1 \\times \\vec{b}_2)\\cdot(\\vec{a}_2 - \\vec{a}_1)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$.',
      ],
      watchOut:
        'If $\\vec{b}_1$ and $\\vec{b}_2$ are proportional, $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$! Use the parallel-lines formula $d = \\frac{|\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}|}$ instead.',
      walkthrough: {
        prompt: 'Find the direction cosines of a line having direction ratios $2, -1, -2$.',
        steps: [
          'Compute the norm: $\\sqrt{2^2 + (-1)^2 + (-2)^2} = \\sqrt{4 + 1 + 4} = \\sqrt{9} = 3$.',
          'Divide each direction ratio by $\\pm 3$: $l = \\pm\\frac{2}{3}, m = \\mp\\frac{1}{3}, n = \\mp\\frac{2}{3}$.',
          'Quick check: $\\left(\\frac{2}{3}\\right)^2 + \\left(-\\frac{1}{3}\\right)^2 + \\left(-\\frac{2}{3}\\right)^2 = \\frac{4 + 1 + 4}{9} = 1$.',
        ],
        answer: '$\\left(\\frac{2}{3}, -\\frac{1}{3}, -\\frac{2}{3}\\right)$',
      },
      quickCheck: {
        question: 'What is $l^2 + m^2 + n^2$ for the direction cosines $(l, m, n)$ of ANY line in 3D?',
        options: ['$0$', '$1$', '$3$', 'Depends on the line'],
        correctIndex: 1,
        explanation: 'Direction cosines are components of a unit vector, so $l^2 + m^2 + n^2 = 1$ always.',
      },
      targets: [
        {exerciseId: '12-11-1', exerciseLabel: 'Ex 11.1', questionNumbers: ['1'], goalLabel: 'Direction cosines from axis angles'},
        {exerciseId: '12-11-2', exerciseLabel: 'Ex 11.2', questionNumbers: ['14'], goalLabel: 'Shortest distance between skew lines'},
      ],
    },
  ],
  '12:12': [
    {
      title: 'Linear Programming (Corner Point Method)',
      includeVisualizer: true,
      simpleIdea:
        'Plot each inequality as a shaded half-plane to carve out the safe Feasible Region. The maximum or minimum value of $Z = ax + by$ ALWAYS sits at one of that polygon’s sharp corners.',
      howToSteps: [
        'Replace each $\\le$ or $\\ge$ with $=$ and find two easy intercepts ($x = 0$, $y = 0$) to draw the boundary line.',
        'Test $(0, 0)$ in the inequality: if true, shade toward the origin; if false, shade away (with $x \\ge 0, y \\ge 0$ keeping you in Quadrant I).',
        'Find coordinates of EVERY corner point (solve two boundary lines simultaneously where needed) and plug each corner into $Z = ax + by$.',
      ],
      watchOut:
        'If the shaded feasible region opens out to infinity (unbounded), check whether the half-plane $Z > M$ (or $Z < m$) overlaps the feasible region—if it does, no finite maximum/minimum exists!',
      walkthrough: {
        prompt: 'Maximise $Z = 3x + 4y$ subject to $x + y \\le 4$, $x \\ge 0$, $y \\ge 0$.',
        steps: [
          'Boundary line $x + y = 4$ cuts axes at $(4, 0)$ and $(0, 4)$. Testing $(0, 0)$ gives $0 \\le 4$ (true), so shade toward origin in Quadrant I.',
          'List corners of the feasible triangle: $O(0, 0)$, $A(4, 0)$, and $B(0, 4)$.',
          'Evaluate $Z = 3x + 4y$: $Z(0, 0) = 0$, $Z(4, 0) = 12$, $Z(0, 4) = 16$. Maximum is $16$ at $(0, 4)$.',
        ],
        answer: 'Maximum $Z = 16$ at $(0, 4)$',
      },
      quickCheck: {
        question: 'For a bounded feasible region, where does the maximum or minimum of $Z = ax + by$ occur?',
        options: [
          'At the centroid of the region',
          'At a corner point (vertex) of the feasible region',
          'Always at $(0, 0)$',
          'Only where $x = y$',
        ],
        correctIndex: 1,
        explanation: 'By the Fundamental Theorem of LPP, optimal values of a linear objective over a bounded polygon always occur at corner points.',
      },
      targets: [
        {exerciseId: '12-12-1', exerciseLabel: 'Ex 12.1', questionNumbers: ['1', '3'], goalLabel: 'Bounded LPP via corner points'},
      ],
    },
  ],
  '12:13': [
    {
      title: 'Conditional Probability, Independence & Bayes’ Theorem',
      simpleIdea:
        'Conditional probability $P(E|F)$ zooms into the smaller world where $F$ already happened. Bayes’ Theorem works backwards—given an observed result (like drawing a red ball), find which bag it most likely came from.',
      howToSteps: [
        'Conditional: $P(E|F) = \\frac{P(E \\cap F)}{P(F)}$ ($P(F) \\neq 0$).',
        'Independence check: events $A, B$ are independent iff $P(A \\cap B) = P(A)P(B)$; for "at least one solves", compute $1 - P(A\')P(B\')$.',
        'Bayes’ Theorem: draw a quick tree of bags/causes $E_1, E_2$ with prior odds $P(E_i)$ and branch odds $P(A|E_i)$, then put the target branch over the sum of ALL branches!',
      ],
      watchOut:
        'Students mix up $P(E_1 | A)$ and $P(A | E_1)$ in Bayes word problems—remember the event AFTER the vertical bar $|$ is what ALREADY happened!',
      walkthrough: {
        prompt: 'Bag I has $3$ red and $4$ black balls; Bag II has $5$ red and $6$ black balls. One bag is chosen at random and a red ball is drawn. Find the probability it came from Bag II.',
        steps: [
          'Define $E_1 =$ Bag I, $E_2 =$ Bag II, $A =$ red ball. Priors: $P(E_1) = P(E_2) = \\frac{1}{2}$.',
          'Branch probabilities: $P(A|E_1) = \\frac{3}{7}$ and $P(A|E_2) = \\frac{5}{11}$.',
          'Apply Bayes: $P(E_2|A) = \\frac{\\frac{1}{2}\\cdot\\frac{5}{11}}{\\frac{1}{2}\\cdot\\frac{3}{7} + \\frac{1}{2}\\cdot\\frac{5}{11}} = \\frac{5/11}{3/7 + 5/11} = \\frac{35}{33 + 35} = \\frac{35}{68}$.',
        ],
        answer: '$\\frac{35}{68}$',
      },
      quickCheck: {
        question: 'If $P(A) = \\frac{1}{2}$ and $P(B) = \\frac{1}{3}$ are independent, what is the probability that at least one occurs?',
        options: ['$\\frac{1}{6}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$', '$\\frac{1}{3}$'],
        correctIndex: 1,
        explanation: '$P(\\text{neither}) = P(A\')P(B\') = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$, so $P(\\text{at least one}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.',
      },
      targets: [
        {exerciseId: '12-13-1', exerciseLabel: 'Ex 13.1', questionNumbers: ['1'], goalLabel: 'Conditional probabilities directly'},
        {exerciseId: '12-13-2', exerciseLabel: 'Ex 13.2', questionNumbers: ['14'], goalLabel: 'Independent problem-solving'},
        {exerciseId: '12-13-3', exerciseLabel: 'Ex 13.3', questionNumbers: ['1', '6'], goalLabel: 'Bayes’ Theorem on bag & coin trials'},
      ],
    },
  ],
};
