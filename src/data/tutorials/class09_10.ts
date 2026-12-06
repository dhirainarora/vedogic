import type {
  TutorialQuickCheck,
  TutorialTarget,
  TutorialWalkthrough,
} from '../../types/ncert';

export interface TutorialBlueprint {
  title: string;
  simpleIdea: string;
  howToSteps: string[];
  watchOut: string;
  walkthrough: TutorialWalkthrough;
  quickCheck: TutorialQuickCheck;
  includeVisualizer?: boolean;
  targets: TutorialTarget[];
}

export const CLASS_09_10_TUTORIALS: Record<string, TutorialBlueprint[]> = {
  // ================= CLASS 9 =================
  '9:1': [
    {
      title: 'Rational Numbers & Irrationals on the Number Line',
      includeVisualizer: true,
      simpleIdea:
        'Rational numbers can always be written as a clean fraction $\\frac{p}{q}$, while irrational numbers like $\\sqrt{2}$ and $\\sqrt{5}$ have endless non-repeating decimals—and you can pinpoint them exactly using a right triangle.',
      howToSteps: [
        'To insert $n$ rationals between two numbers, multiply both top and bottom by $(n + 1)$ so you can pick fractions cleanly in between.',
        'To convert a repeating decimal like $0.\\overline{6}$ into $\\frac{p}{q}$, set $x = 0.666\\dots$, multiply by $10$, and subtract to cancel the endless tail.',
        'To place $\\sqrt{n}$ on the number line, build a right triangle whose legs square-sum to $n$ (for $\\sqrt{5}$, use $2^2 + 1^2 = 5$), then swing the hypotenuse down with a compass.',
      ],
      watchOut:
        '$\\frac{22}{7}$ is only a rational approximation; $\\pi$ itself is irrational because its decimal never terminates or repeats.',
      walkthrough: {
        prompt: 'Express $0.\\overline{36}$ as a fraction $\\frac{p}{q}$ in simplest form.',
        steps: [
          'Let $x = 0.363636\\dots$ (two digits repeat under the bar).',
          'Multiply both sides by $100$ (since $2$ digits repeat): $100x = 36.363636\\dots$',
          'Subtract the first equation from the second to wipe out the repeating decimal: $100x - x = 36 \\implies 99x = 36$.',
          'Divide and simplify by $9$: $x = \\frac{36}{99} = \\frac{4}{11}$.',
        ],
        answer: '$\\frac{4}{11}$',
      },
      quickCheck: {
        question: 'Which pair of right-triangle legs gives a hypotenuse of exact length $\\sqrt{5}$?',
        options: ['$1$ and $4$', '$2$ and $1$', '$2$ and $3$', '$3$ and $2$'],
        correctIndex: 1,
        explanation: 'By Pythagoras, $\\sqrt{2^2 + 1^2} = \\sqrt{4 + 1} = \\sqrt{5}$.',
      },
      targets: [
        {exerciseId: '9-1-1', exerciseLabel: 'Ex 1.1', questionNumbers: ['1', '2', '3', '4'], goalLabel: 'Classify integers & insert fractions'},
        {exerciseId: '9-1-2', exerciseLabel: 'Ex 1.2', questionNumbers: ['1', '2', '3'], goalLabel: 'Identify irrationals & construct √5'},
        {exerciseId: '9-1-3', exerciseLabel: 'Ex 1.3', questionNumbers: ['1', '3', '4'], goalLabel: 'Convert repeating decimals to p/q'},
      ],
    },
    {
      title: 'Rationalising Denominators & Laws of Exponents',
      simpleIdea:
        'Leaving a square root in the denominator is messy. Multiplying top and bottom by the opposite-sign conjugate turns $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b})$ into $a - b$, clearing the root immediately.',
      howToSteps: [
        'For a single root like $\\frac{1}{\\sqrt{7}}$, multiply top and bottom by $\\sqrt{7}$.',
        'For two terms like $\\frac{1}{\\sqrt{7} - 2}$, multiply top and bottom by the conjugate $\\sqrt{7} + 2$ and use $(a - b)(a + b) = a^2 - b^2$.',
        'For fractional powers like $125^{-1/3}$, rewrite the base as a prime power ($125 = 5^3$) first, then multiply exponents.',
      ],
      watchOut:
        'When computing $(\\sqrt{7} - 2)(\\sqrt{7} + 2)$, square the integer $2$ too: $(\\sqrt{7})^2 - 2^2 = 7 - 4 = 3$, not $7 - 2$.',
      walkthrough: {
        prompt: 'Rationalise the denominator of $\\frac{1}{\\sqrt{7} - 2}$.',
        steps: [
          'Spot the conjugate of $\\sqrt{7} - 2$: flip the middle sign to get $\\sqrt{7} + 2$.',
          'Multiply numerator and denominator by $\\sqrt{7} + 2$: $\\frac{1 \\cdot (\\sqrt{7} + 2)}{(\\sqrt{7} - 2)(\\sqrt{7} + 2)}$.',
          'Apply $(a - b)(a + b) = a^2 - b^2$ in the denominator: $(\\sqrt{7})^2 - 2^2 = 7 - 4 = 3$.',
        ],
        answer: '$\\frac{\\sqrt{7} + 2}{3}$',
      },
      quickCheck: {
        question: 'What is the value of $32^{2/5}$?',
        options: ['$2$', '$4$', '$8$', '$16$'],
        correctIndex: 1,
        explanation: 'Write $32 = 2^5$. Then $(2^5)^{2/5} = 2^{5 \\times \\frac{2}{5}} = 2^2 = 4$.',
      },
      targets: [
        {exerciseId: '9-1-4', exerciseLabel: 'Ex 1.4', questionNumbers: ['1', '5'], goalLabel: 'Classify surds & rationalise denominators'},
        {exerciseId: '9-1-5', exerciseLabel: 'Ex 1.5', questionNumbers: ['1', '2', '3'], goalLabel: 'Simplify fractional & negative powers'},
      ],
    },
  ],
  '9:2': [
    {
      title: 'Polynomials, Degree & Finding Zeroes',
      includeVisualizer: true,
      simpleIdea:
        'A polynomial only allows whole-number powers ($0, 1, 2, \\dots$) on the variable—no roots like $\\sqrt{x}$ and no variables in the denominator. A zero of $p(x)$ is any number $x$ that makes $p(x) = 0$.',
      howToSteps: [
        'Check exponents on $x$: if any term has $\\sqrt{x}$ ($x^{1/2}$) or $\\frac{1}{x}$ ($x^{-1}$), it is NOT a polynomial.',
        'Read the highest power of $x$ to classify degree ($1$ = linear, $2$ = quadratic, $3$ = cubic).',
        'To find a zero of $p(x)$, set $p(x) = 0$ and solve for $x$.',
      ],
      watchOut:
        'A plain non-zero number like $7$ is a constant polynomial of degree $0$ (because $7 = 7x^0$), not degree $1$.',
      walkthrough: {
        prompt: 'Find the zero of the polynomial $p(x) = 3x - 2$.',
        steps: [
          'Set the polynomial equal to zero: $3x - 2 = 0$.',
          'Add $2$ to both sides: $3x = 2$.',
          'Divide by $3$: $x = \\frac{2}{3}$.',
        ],
        answer: '$x = \\frac{2}{3}$',
      },
      quickCheck: {
        question: 'Which expression is NOT a polynomial?',
        options: ['$4x^2 - 3x + 7$', '$y^2 + \\sqrt{2}$', '$y + \\frac{2}{y}$', '$10$'],
        correctIndex: 2,
        explanation: 'In $y + \\frac{2}{y} = y + 2y^{-1}$, the exponent $-1$ is not a whole number.',
      },
      targets: [
        {exerciseId: '9-2-1', exerciseLabel: 'Ex 2.1', questionNumbers: ['1', '5'], goalLabel: 'Identify valid polynomials & degrees'},
        {exerciseId: '9-2-2', exerciseLabel: 'Ex 2.2', questionNumbers: ['1', '4'], goalLabel: 'Evaluate p(x) and find zeroes'},
      ],
    },
    {
      title: 'Factorisation & Standard Algebraic Identities',
      simpleIdea:
        'To factorise $ax^2 + bx + c$, split the middle term $b$ into two numbers whose sum is $b$ and product is $ac$. For cubics, Factor Theorem lets you guess one root $a$ where $p(a)=0$, then divide out $(x - a)$.',
      howToSteps: [
        'For $ax^2 + bx + c$: find two numbers multiplying to $a \\cdot c$ and adding to $b$, split $bx$, and factor by grouping.',
        'For cubics: test factors of the constant term ($\\pm 1, \\pm 2, \\dots$) until $p(a) = 0$; then $(x - a)$ is one factor.',
        'Spot cube shortcuts: whenever $x + y + z = 0$, immediately use $x^3 + y^3 + z^3 = 3xyz$ instead of cubing giant numbers.',
      ],
      watchOut:
        'Always check BOTH positive and negative trial roots ($+1$ and $-1$) when testing factors of the constant term in a cubic.',
      walkthrough: {
        prompt: 'Factorise $6x^2 + 17x + 5$ by splitting the middle term.',
        steps: [
          'Compute $a \\cdot c = 6 \\times 5 = 30$ and middle coefficient $b = 17$.',
          'Find two numbers multiplying to $30$ and adding to $17$: $15$ and $2$ ($15 \\times 2 = 30$, $15 + 2 = 17$).',
          'Split $17x = 15x + 2x$ and group: $6x^2 + 15x + 2x + 5 = 3x(2x + 5) + 1(2x + 5)$.',
          'Pull out the common bracket $(2x + 5)$: $(3x + 1)(2x + 5)$.',
        ],
        answer: '$(3x + 1)(2x + 5)$',
      },
      quickCheck: {
        question: 'Without calculating cubes, what is $(-12)^3 + 7^3 + 5^3$?',
        options: ['$0$', '$-1260$', '$1260$', '$-420$'],
        correctIndex: 1,
        explanation: 'Since $-12 + 7 + 5 = 0$, $x^3 + y^3 + z^3 = 3(-12)(7)(5) = -1260$.',
      },
      targets: [
        {exerciseId: '9-2-3', exerciseLabel: 'Ex 2.3', questionNumbers: ['4(i)', '5(i)'], goalLabel: 'Factorise quadratics & cubics'},
        {exerciseId: '9-2-4', exerciseLabel: 'Ex 2.4', questionNumbers: ['2(i)', '14(i)'], goalLabel: 'Use identities & cube shortcut'},
      ],
    },
  ],
  '9:3': [
    {
      title: 'The Cartesian Plane, Axes & Quadrants',
      includeVisualizer: true,
      simpleIdea:
        'Think of $(x, y)$ as a street-grid address: always walk left or right ($x$-axis) first, then move up or down ($y$-axis).',
      howToSteps: [
        'Read the $x$-coordinate (abscissa) for horizontal distance from the origin $(0,0)$.',
        'Read the $y$-coordinate (ordinate) for vertical distance.',
        'Check signs to identify the quadrant: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$.',
      ],
      watchOut:
        'Points sitting directly on the X-axis have $y = 0$, and points on the Y-axis have $x = 0$—they do not belong to any quadrant.',
      walkthrough: {
        prompt: 'Find the quadrant or axis of $(-3, 5)$ and $(4, 0)$, and state the abscissa of $(-3, 5)$.',
        steps: [
          'For $(-3, 5)$: $x = -3 < 0$ (left) and $y = 5 > 0$ (up), so it lies in Quadrant II.',
          'The abscissa is simply the $x$-coordinate, which is $-3$.',
          'For $(4, 0)$: $y = 0$, so the point sits right on the positive X-axis.',
        ],
        answer: '$(-3, 5)$ is in Quadrant II with abscissa $-3$; $(4, 0)$ lies on the X-axis.',
      },
      quickCheck: {
        question: 'In which quadrant does $(-6, -2)$ lie?',
        options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
        correctIndex: 2,
        explanation: 'Both $x < 0$ and $y < 0$ correspond to Quadrant III.',
      },
      targets: [
        {exerciseId: '9-3-1', exerciseLabel: 'Ex 3.1', questionNumbers: ['1'], goalLabel: 'Locate grid positions'},
        {exerciseId: '9-3-2', exerciseLabel: 'Ex 3.2', questionNumbers: ['1'], goalLabel: 'Name axes, quadrants & origin'},
      ],
    },
  ],
  '9:4': [
    {
      title: 'Linear Equations in Two Variables',
      includeVisualizer: true,
      simpleIdea:
        'An equation like $2x + y = 7$ describes a straight line, so there isn’t just one answer—every $x$ you pick gives a matching $y$, creating infinitely many $(x, y)$ pairs.',
      howToSteps: [
        'To rewrite in standard form $ax + by + c = 0$, move every term to the left side and leave $0$ on the right.',
        'To generate quick solutions, pick easy values like $x = 0, 1, 2$ and solve for $y$.',
        'To find an unknown constant $k$ given a solution $(p, q)$, plug $x = p$ and $y = q$ directly into the equation.',
      ],
      watchOut:
        'Don’t forget the sign flip when moving the right-hand number across the equals sign: $2x + 3y = 5$ becomes $2x + 3y - 5 = 0$, so $c = -5$.',
      walkthrough: {
        prompt: 'Find three different solutions of the equation $2x + y = 7$.',
        steps: [
          'Rearrange for $y$ so plugging in $x$ is effortless: $y = 7 - 2x$.',
          'Put $x = 0 \\implies y = 7 - 0 = 7$, giving $(0, 7)$.',
          'Put $x = 1 \\implies y = 7 - 2 = 5$, giving $(1, 5)$. Put $x = 2 \\implies y = 3$, giving $(2, 3)$.',
        ],
        answer: '$(0, 7)$, $(1, 5)$, and $(2, 3)$',
      },
      quickCheck: {
        question: 'If $(2, 1)$ is a solution of $2x + 3y = k$, what is $k$?',
        options: ['$5$', '$6$', '$7$', '$8$'],
        correctIndex: 2,
        explanation: 'Substitute $x = 2, y = 1$: $k = 2(2) + 3(1) = 4 + 3 = 7$.',
      },
      targets: [
        {exerciseId: '9-4-1', exerciseLabel: 'Ex 4.1', questionNumbers: ['1', '2(i)'], goalLabel: 'Model statements & standard form'},
        {exerciseId: '9-4-2', exerciseLabel: 'Ex 4.2', questionNumbers: ['2(i)', '4'], goalLabel: 'Find solutions & solve for k'},
      ],
    },
  ],
  '9:5': [
    {
      title: 'Euclid’s Axioms & Segment Proofs',
      simpleIdea:
        'Euclid’s proofs work like balancing scales: if two segments are equal, adding or subtracting the exact same piece from both keeps them equal.',
      howToSteps: [
        'Write down the given segment equality carefully (for example, $AC = BC$).',
        'Add or subtract the same segment on both sides using Euclid’s Axiom 2 or Axiom 3.',
        'State the Axiom used in brackets so the proof step is fully justified.',
      ],
      watchOut:
        'Always mention which Axiom justifies adding/subtracting equal segments—CBSE marking awards a full step mark for naming the axiom.',
      walkthrough: {
        prompt: 'If point $C$ lies between $A$ and $B$ such that $AC = BC$, prove that $AC = \\frac{1}{2}AB$.',
        steps: [
          'Start with the given equality: $AC = BC$.',
          'Add $AC$ to both sides (Euclid’s Axiom 2: equals added to equals are equal): $AC + AC = BC + AC$.',
          'Since $C$ lies between $A$ and $B$, $BC + AC$ coincides with the whole segment $AB$, so $2AC = AB \\implies AC = \\frac{1}{2}AB$.',
        ],
        answer: 'Hence proved: $AC = \\frac{1}{2}AB$.',
      },
      quickCheck: {
        question: 'Which Euclidean axiom justifies subtracting equal segment $BC$ from equal segments $AC = BD$?',
        options: [
          'Things equal to the same thing are equal to one another',
          'If equals are subtracted from equals, the remainders are equal',
          'The whole is greater than the part',
          'Things which coincide are equal',
        ],
        correctIndex: 1,
        explanation: 'Subtracting the same equal piece from both sides is Axiom 3.',
      },
      targets: [
        {exerciseId: '9-5-1', exerciseLabel: 'Ex 5.1', questionNumbers: ['4', '6'], goalLabel: 'Write midpoint & segment proofs'},
      ],
    },
  ],
  '9:6': [
    {
      title: 'Linear Pairs & Parallel-Line Transversals',
      includeVisualizer: true,
      simpleIdea:
        'Angles sitting along one straight line always add up to $180^\\circ$. When a transversal slices across parallel lines, alternating Z-angles are equal and C-shaped co-interior angles add to $180^\\circ$.',
      howToSteps: [
        'Look for a straight line first: adjacent angles along it form a Linear Pair summing to $180^\\circ$.',
        'If two lines cross in an X, opposite angles are equal (Vertically Opposite Angles).',
        'When lines are parallel, match F-shape (Corresponding = equal), Z-shape (Alternate Interior = equal), or C-shape (Co-interior sum = $180^\\circ$).',
      ],
      watchOut:
        'Only use Corresponding or Alternate Interior equalities when the question explicitly tells you the lines are parallel!',
      walkthrough: {
        prompt: 'Two parallel lines are cut by a transversal so that two co-interior angles are in ratio $2 : 3$. Find the larger angle.',
        steps: [
          'Let the two co-interior angles be $2x$ and $3x$.',
          'Because the lines are parallel, co-interior angles add up to $180^\\circ$: $2x + 3x = 180^\\circ$.',
          'Solve for $x$: $5x = 180^\\circ \\implies x = 36^\\circ$.',
          'The larger angle is $3x = 3(36^\\circ) = 108^\\circ$.',
        ],
        answer: '$108^\\circ$',
      },
      quickCheck: {
        question: 'Two adjacent angles on a straight line are $x$ and $2x - 30^\\circ$. Find $x$.',
        options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$', '$80^\\circ$'],
        correctIndex: 2,
        explanation: '$x + (2x - 30^\\circ) = 180^\\circ \\implies 3x = 210^\\circ \\implies x = 70^\\circ$.',
      },
      targets: [
        {exerciseId: '9-6-1', exerciseLabel: 'Ex 6.1', questionNumbers: ['1'], goalLabel: 'Solve ray & linear-pair equations'},
        {exerciseId: '9-6-2', exerciseLabel: 'Ex 6.2', questionNumbers: ['2'], goalLabel: 'Use parallel-line ratios & transversals'},
      ],
    },
  ],
  '9:7': [
    {
      title: 'Triangle Congruence (SAS, ASA, SSS, RHS) & Isosceles Properties',
      includeVisualizer: true,
      simpleIdea:
        'To prove two sides or angles equal in geometry, find two triangles containing them, match 3 valid parts (like SAS or ASA) to lock them congruent, and everything else matches automatically by CPCT.',
      howToSteps: [
        'Identify the two triangles that contain the target sides or angles you want to prove equal.',
        'List $3$ matching pairs with reasons (Given, Common side, Vertically Opposite, or Alternate Angles) to match SAS, ASA, AAS, SSS, or RHS.',
        'Once proved congruent ($\\cong$), conclude the remaining parts are equal by CPCT.',
      ],
      watchOut:
        'For SAS, the equal angle MUST sit directly between the two equal sides—two sides and a non-included angle (SSA) does not guarantee congruence!',
      walkthrough: {
        prompt: 'In $\\triangle ABC$, $AB = AC$ and $AD$ is the altitude to $BC$. Prove $AD$ bisects $BC$.',
        steps: [
          'Compare right triangles $\\triangle ABD$ and $\\triangle ACD$: $\\angle ADB = \\angle ADC = 90^\\circ$ (altitude).',
          'Hypotenuse $AB = AC$ (given) and side $AD = AD$ (common side).',
          'By RHS congruence, $\\triangle ABD \\cong \\triangle ACD$, so $BD = CD$ by CPCT.',
        ],
        answer: 'Hence $AD$ bisects $BC$ ($BD = CD$).',
      },
      quickCheck: {
        question: 'In $\\triangle PQR$, $PQ = PR$ and $\\angle Q = 65^\\circ$. What is $\\angle P$?',
        options: ['$65^\\circ$', '$50^\\circ$', '$115^\\circ$', '$45^\\circ$'],
        correctIndex: 1,
        explanation: 'Opposite equal sides, $\\angle R = \\angle Q = 65^\\circ$, so $\\angle P = 180^\\circ - 65^\\circ - 65^\\circ = 50^\\circ$.',
      },
      targets: [
        {exerciseId: '9-7-1', exerciseLabel: 'Ex 7.1', questionNumbers: ['1'], goalLabel: 'Prove triangle congruence & write CPCT'},
        {exerciseId: '9-7-2', exerciseLabel: 'Ex 7.2', questionNumbers: ['1'], goalLabel: 'Apply isosceles angle properties'},
        {exerciseId: '9-7-3', exerciseLabel: 'Ex 7.3', questionNumbers: ['4'], goalLabel: 'Prove isosceles triangles via RHS'},
      ],
    },
  ],
  '9:8': [
    {
      title: 'Parallelograms & The Mid-Point Theorem',
      simpleIdea:
        'Connecting the midpoints of two sides of any triangle builds a shortcut segment parallel to the third side and exactly half its length.',
      howToSteps: [
        'For any quadrilateral with midpoints marked on its sides, draw ONE diagonal first to split it into two triangles.',
        'Apply the Mid-Point Theorem to each triangle: both midpoint segments become parallel to the same diagonal and equal to half of it.',
        'Conclude the inner figure has one pair of opposite sides parallel and equal, so it is a parallelogram.',
      ],
      watchOut:
        'In diagonal proofs for a rhombus or square, remember: bisecting at $90^\\circ$ gives a rhombus, while equal diagonals bisecting at $90^\\circ$ make a square.',
      walkthrough: {
        prompt: 'In $\\triangle ABC$, $D, E, F$ are midpoints of $BC, CA, AB$ respectively. If $BC = 12\\text{ cm}$, find $EF$.',
        steps: [
          'Notice $E$ is the midpoint of $AC$ and $F$ is the midpoint of $AB$.',
          'By the Mid-Point Theorem, the segment joining midpoints of two sides equals half the third side: $EF = \\frac{1}{2}BC$.',
          'Substitute $BC = 12$: $EF = \\frac{1}{2}(12) = 6\\text{ cm}$.',
        ],
        answer: '$6\\text{ cm}$',
      },
      quickCheck: {
        question: 'If the diagonals of a quadrilateral are equal and bisect each other at right angles, it is a:',
        options: ['Trapezium', 'Parallelogram only', 'Rectangle only', 'Square'],
        correctIndex: 3,
        explanation: 'Equal + bisecting = rectangle; bisecting at $90^\\circ$ = rhombus; both together = square.',
      },
      targets: [
        {exerciseId: '9-8-1', exerciseLabel: 'Ex 8.1', questionNumbers: ['1'], goalLabel: 'Prove diagonal & square properties'},
        {exerciseId: '9-8-2', exerciseLabel: 'Ex 8.2', questionNumbers: ['1'], goalLabel: 'Apply Mid-Point Theorem'},
      ],
    },
  ],
  '9:9': [
    {
      title: 'Circle Chords, Central Angles & Cyclic Quadrilaterals',
      includeVisualizer: true,
      simpleIdea:
        'An arc always makes double the angle at the centre compared to any point on the outer circle—and opposite corners of a 4-sided cyclic figure inside a circle always add up to $180^\\circ$.',
      howToSteps: [
        'Find the central angle $\\angle AOB$ subtended by the arc; halve it to get the inscribed angle $\\angle ACB$ on the remaining circle.',
        'If four vertices touch the circle, use $\\angle A + \\angle C = 180^\\circ$ (opposite angles of a cyclic quadrilateral).',
        'For chord distance problems, drop a perpendicular from centre $O$ to bisect the chord, creating a right triangle.',
      ],
      watchOut:
        'Check which side of the chord the circle point sits on—the inscribed angle corresponds to the arc facing it.',
      walkthrough: {
        prompt: 'Chord $AB$ subtends $\\angle AOB = 100^\\circ$ at the centre $O$, and $C$ is a point on the major arc. If $ABCD$ is a cyclic quadrilateral, find $\\angle ADC$.',
        steps: [
          'The inscribed angle on the major arc is half the central angle: $\\angle ACB = \\frac{1}{2} \\angle AOB = 50^\\circ$.',
          'Wait—if $A, B, C, D$ lie in order on the circle with $D$ on the minor arc opposite $C$, opposite angles of cyclic quad $ACBD$ sum to $180^\\circ$.',
          'Thus $\\angle ADB = 180^\\circ - 50^\\circ = 130^\\circ$.',
        ],
        answer: '$\\angle ACB = 50^\\circ$, and opposite minor-arc angle $= 130^\\circ$.',
      },
      quickCheck: {
        question: 'In a cyclic quadrilateral $PQRS$, if $\\angle P = 72^\\circ$, what is $\\angle R$?',
        options: ['$72^\\circ$', '$108^\\circ$', '$144^\\circ$', '$18^\\circ$'],
        correctIndex: 1,
        explanation: 'Opposite angles of a cyclic quadrilateral sum to $180^\\circ$: $180^\\circ - 72^\\circ = 108^\\circ$.',
      },
      targets: [
        {exerciseId: '9-9-1', exerciseLabel: 'Ex 9.1', questionNumbers: ['1'], goalLabel: 'Relate equal chords to central angles'},
        {exerciseId: '9-9-2', exerciseLabel: 'Ex 9.2', questionNumbers: ['2'], goalLabel: 'Solve chord-intersection geometry'},
        {exerciseId: '9-9-3', exerciseLabel: 'Ex 9.3', questionNumbers: ['1', '5'], goalLabel: 'Calculate central & cyclic angles'},
      ],
    },
  ],
  '9:10': [
    {
      title: 'Triangle Area Using Heron’s Formula',
      includeVisualizer: true,
      simpleIdea:
        'When you only know the three side lengths $a, b, c$ and have no height, Heron’s formula finds the exact area using the half-perimeter $s$.',
      howToSteps: [
        'Compute the semi-perimeter first: $s = \\frac{a + b + c}{2}$.',
        'Calculate the four numbers $s$, $(s - a)$, $(s - b)$, and $(s - c)$ separately.',
        'Factor each inside $\\sqrt{s(s - a)(s - b)(s - c)}$ into pairs so square roots pull out cleanly.',
      ],
      watchOut:
        'Do NOT multiply all four numbers into one huge integer before taking the square root—factor them into squares first!',
      walkthrough: {
        prompt: 'Find the area of a triangle with sides $13\\text{ cm}$, $14\\text{ cm}$, and $15\\text{ cm}$.',
        steps: [
          'Find semi-perimeter: $s = \\frac{13 + 14 + 15}{2} = \\frac{42}{2} = 21\\text{ cm}$.',
          'Compute the differences: $s - a = 8$, $s - b = 7$, $s - c = 6$.',
          'Factor inside the root: $\\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{(3\\cdot 7) \\times (4\\cdot 2) \\times 7 \\times (3\\cdot 2)} = 3 \\times 7 \\times 2 \\times 2 = 84$.',
        ],
        answer: '$84\\text{ cm}^2$',
      },
      quickCheck: {
        question: 'What is the semi-perimeter $s$ of an equilateral triangle with side $a$?',
        options: ['$a$', '$\\frac{3a}{2}$', '$3a$', '$\\frac{a}{2}$'],
        correctIndex: 1,
        explanation: 'Perimeter $= 3a$, so semi-perimeter $s = \\frac{3a}{2}$.',
      },
      targets: [
        {exerciseId: '9-10-1', exerciseLabel: 'Ex 10.1', questionNumbers: ['1', '4'], goalLabel: 'Compute signal-board & scalene areas'},
      ],
    },
  ],
  '9:11': [
    {
      title: 'Cones, Spheres & Hemispheres (Area & Volume)',
      includeVisualizer: true,
      simpleIdea:
        'Every right cone hides a right triangle inside it connecting radius $r$, height $h$, and slant height $l$ ($l^2 = r^2 + h^2$). And a cone holds $\\frac{1}{3}$ the volume of a matching cylinder.',
      howToSteps: [
        'Always halve the given diameter $d$ to get radius $r = d/2$ before touching any formula.',
        'Use $l = \\sqrt{r^2 + h^2}$ whenever you need slant height $l$ for Cone $\\text{CSA} = \\pi r l$.',
        'For spheres/hemispheres: Sphere SA $= 4\\pi r^2$, Sphere Volume $= \\frac{4}{3}\\pi r^3$, Hemisphere TSA $= 3\\pi r^2$.',
      ],
      watchOut:
        'Hemisphere Curved Surface Area is $2\\pi r^2$, while its Total Surface Area adds the flat circular base to become $3\\pi r^2$.',
      walkthrough: {
        prompt: 'Find the curved surface area of a cone with radius $7\\text{ cm}$ and vertical height $24\\text{ cm}$ (use $\\pi = \\frac{22}{7}$).',
        steps: [
          'First find slant height $l$ using Pythagoras: $l = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ cm}$.',
          'Plug $r = 7$ and $l = 25$ into $\\text{CSA} = \\pi r l = \\frac{22}{7} \\times 7 \\times 25$.',
          'Cancel $7$ to get $22 \\times 25 = 550\\text{ cm}^2$.',
        ],
        answer: '$550\\text{ cm}^2$',
      },
      quickCheck: {
        question: 'If the radius of a sphere is doubled, its surface area becomes how many times larger?',
        options: ['$2$ times', '$3$ times', '$4$ times', '$8$ times'],
        correctIndex: 2,
        explanation: 'Surface area $\\propto r^2$, so doubling $r$ multiplies surface area by $2^2 = 4$.',
      },
      targets: [
        {exerciseId: '9-11-1', exerciseLabel: 'Ex 11.1', questionNumbers: ['1'], goalLabel: 'Compute cone curved surface area'},
        {exerciseId: '9-11-2', exerciseLabel: 'Ex 11.2', questionNumbers: ['1(i)'], goalLabel: 'Calculate sphere surface areas'},
        {exerciseId: '9-11-3', exerciseLabel: 'Ex 11.3', questionNumbers: ['1(i)'], goalLabel: 'Compute cone volumes'},
        {exerciseId: '9-11-4', exerciseLabel: 'Ex 11.4', questionNumbers: ['1(i)'], goalLabel: 'Compute sphere volumes'},
      ],
    },
  ],
  '9:12': [
    {
      title: 'Histograms With Equal & Unequal Class Widths',
      simpleIdea:
        'In a histogram, the AREA of each bar represents frequency—so when one interval is twice as wide as the others, you halve its height so the bar isn’t unfairly giant.',
      howToSteps: [
        'Find the width of every class interval and spot the smallest class width ($w_{\\min}$).',
        'Compute Adjusted Frequency $= \\frac{\\text{Frequency}}{\\text{Class Width}} \\times w_{\\min}$ for each row.',
        'Plot intervals along the horizontal axis and Adjusted Frequency along the vertical axis.',
      ],
      watchOut:
        'Only adjust heights when class widths differ; if every interval has the same width, plot raw frequencies directly.',
      walkthrough: {
        prompt: 'If the smallest class width in a table is $2$ and the interval $10\\text{–}16$ (width $6$) has frequency $12$, find its adjusted bar height.',
        steps: [
          'Identify class width $= 16 - 10 = 6$ and minimum class width $= 2$.',
          'Use $\\text{Adjusted Height} = \\frac{\\text{Frequency}}{\\text{Width}} \\times \\text{Min Width} = \\frac{12}{6} \\times 2$.',
          'Simplify: $2 \\times 2 = 4$.',
        ],
        answer: '$4$',
      },
      quickCheck: {
        question: 'Why must frequencies be adjusted before plotting a histogram with unequal class widths?',
        options: [
          'So all bars have the exact same height',
          'So bar area stays proportional to frequency',
          'To convert data into a pie chart',
          'To remove outliers automatically',
        ],
        correctIndex: 1,
        explanation: 'In histograms, area = width × height represents frequency; adjusting height compensates for wider intervals.',
      },
      targets: [
        {exerciseId: '9-12-1', exerciseLabel: 'Ex 12.1', questionNumbers: ['8'], goalLabel: 'Scale unequal widths for histograms'},
      ],
    },
  ],

  // ================= CLASS 10 =================
  '10:1': [
    {
      title: 'Prime Factorisation, HCF & LCM',
      includeVisualizer: true,
      simpleIdea:
        'Every integer breaks down into a unique recipe of prime factors. Once factored, HCF takes the smallest powers of shared primes, while LCM takes the largest powers of every prime present.',
      howToSteps: [
        'Divide each number repeatedly by primes ($2, 3, 5, 7, \\dots$) and write in power form.',
        'For HCF, keep ONLY primes appearing in both numbers using their smallest exponent.',
        'For LCM, include EVERY prime appearing in either number using its largest exponent—or use $\\text{LCM} = \\frac{a \\times b}{\\text{HCF}}$.',
      ],
      watchOut:
        'The shortcut $\\text{HCF} \\times \\text{LCM} = a \\times b$ works ONLY for two numbers—never apply it to three numbers!',
      walkthrough: {
        prompt: 'Find the HCF and LCM of $24$ and $36$ using prime factorisation.',
        steps: [
          'Prime-factorise both numbers: $24 = 2^3 \\times 3^1$ and $36 = 2^2 \\times 3^2$.',
          'Take smallest powers of common primes for HCF: $2^2 \\times 3^1 = 4 \\times 3 = 12$.',
          'Take highest powers of all primes for LCM: $2^3 \\times 3^2 = 8 \\times 9 = 72$.',
        ],
        answer: '$\\text{HCF} = 12$, $\\text{LCM} = 72$',
      },
      quickCheck: {
        question: 'Can $4^n$ end with the digit $0$ for any natural number $n$?',
        options: [
          'Yes, when $n = 5$',
          'Yes, when $n = 10$',
          'No, because its only prime factor is $2$ (no $5$)',
          'Only when $n$ is even',
        ],
        correctIndex: 2,
        explanation: 'Ending in $0$ requires divisibility by $10 = 2 \\times 5$, so prime factor $5$ is mandatory; $4^n = 2^{2n}$ lacks $5$.',
      },
      targets: [
        {exerciseId: '10-1-1', exerciseLabel: 'Ex 1.1', questionNumbers: ['1', '2', '4', '5'], goalLabel: 'Factorise primes, HCF/LCM & 6ⁿ test'},
      ],
    },
    {
      title: 'Proving Irrationality by Contradiction',
      simpleIdea:
        'To prove $\\sqrt{5}$ or $3 + 2\\sqrt{5}$ is irrational, assume the opposite—pretend it equals a reduced fraction $\\frac{a}{b}$—and show that assumption forces an impossible contradiction.',
      howToSteps: [
        'For a single surd like $\\sqrt{5}$: set $\\sqrt{5} = \\frac{a}{b}$ ($a, b$ coprime), square to get $5b^2 = a^2$, and prove $5$ divides both $a$ and $b$.',
        'For mixed expressions like $3 + 2\\sqrt{5}$: set $3 + 2\\sqrt{5} = \\frac{a}{b}$ and isolate $\\sqrt{5}$ alone on the left side.',
        'Conclude the right side is rational while $\\sqrt{5}$ is irrational—impossible, so the original number is irrational.',
      ],
      watchOut:
        'Always state right in line 1 that $a$ and $b$ are coprime integers with $b \\neq 0$—that coprime assumption is what gets contradicted!',
      walkthrough: {
        prompt: 'Prove that $3 + 2\\sqrt{5}$ is irrational (given $\\sqrt{5}$ is irrational).',
        steps: [
          'Assume on the contrary that $3 + 2\\sqrt{5}$ is rational, so $3 + 2\\sqrt{5} = \\frac{a}{b}$ for integers $a, b$ ($b \\neq 0$).',
          'Isolate $\\sqrt{5}$ by subtracting $3$ and dividing by $2$: $\\sqrt{5} = \\frac{a - 3b}{2b}$.',
          'Since $a, b$ are integers, $\\frac{a - 3b}{2b}$ is rational—contradicting the fact that $\\sqrt{5}$ is irrational.',
        ],
        answer: 'Therefore, $3 + 2\\sqrt{5}$ is irrational.',
      },
      quickCheck: {
        question: 'When proving $5 - \\sqrt{3}$ is irrational by setting $5 - \\sqrt{3} = \\frac{a}{b}$, what should you isolate on one side?',
        options: ['$5$', '$\\sqrt{3}$', '$a^2$', '$b^2$'],
        correctIndex: 1,
        explanation: 'Isolate the irrational surd $\\sqrt{3} = 5 - \\frac{a}{b} = \\frac{5b - a}{b}$ so rational = irrational triggers the contradiction.',
      },
      targets: [
        {exerciseId: '10-1-2', exerciseLabel: 'Ex 1.2', questionNumbers: ['1', '2'], goalLabel: 'Write board-exam irrationality proofs'},
      ],
    },
  ],
  '10:2': [
    {
      title: 'Graph Zeroes & Quadratic Zero-Coefficient Rules',
      includeVisualizer: true,
      simpleIdea:
        'On any graph $y = p(x)$, the number of zeroes is literally how many times the curve touches or crosses the X-axis. For quadratics $ax^2 + bx + c$, sum and product of zeroes come straight from $a, b, c$.',
      howToSteps: [
        'On graphs: count distinct X-axis intersections/touches (ignore the Y-axis!).',
        'For $ax^2 + bx + c$: factorise to find zeroes $\\alpha, \\beta$, then verify $\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$.',
        'To build a quadratic from given sum $S$ and product $P$, write $x^2 - Sx + P$.',
      ],
      watchOut:
        'Be careful with the double minus in $-\\frac{b}{a}$: for $x^2 - 5x + 6$, $b = -5$, so sum $= -\\frac{-5}{1} = +5$.',
      walkthrough: {
        prompt: 'Find a quadratic polynomial whose sum of zeroes is $\\frac{1}{4}$ and product of zeroes is $-1$.',
        steps: [
          'Use the standard template $p(x) = k\\big[x^2 - (\\text{Sum})x + (\\text{Product})\\big]$.',
          'Substitute $\\text{Sum} = \\frac{1}{4}$ and $\\text{Product} = -1$: $k\\left(x^2 - \\frac{1}{4}x - 1\\right)$.',
          'Set $k = 4$ to clear the fraction cleanly: $4x^2 - x - 4$.',
        ],
        answer: '$4x^2 - x - 4$',
      },
      quickCheck: {
        question: 'For $3x^2 - 6x + 5$, what is the sum of its zeroes?',
        options: ['$-2$', '$2$', '$\\frac{5}{3}$', '$-\\frac{5}{3}$'],
        correctIndex: 1,
        explanation: 'Sum of zeroes $= -\\frac{b}{a} = -\\frac{-6}{3} = 2$.',
      },
      targets: [
        {exerciseId: '10-2-1', exerciseLabel: 'Ex 2.1', questionNumbers: ['1'], goalLabel: 'Read zeroes from graphs'},
        {exerciseId: '10-2-2', exerciseLabel: 'Ex 2.2', questionNumbers: ['1(i)', '1(v)', '2'], goalLabel: 'Find zeroes & build quadratics'},
      ],
    },
  ],
  '10:3': [
    {
      title: 'Linear Pair Ratios, Substitution & Elimination',
      includeVisualizer: true,
      simpleIdea:
        'Before solving two linear equations, divide their coefficients $\\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2}$ to tell right away whether the lines cross once, run parallel, or overlap.',
      howToSteps: [
        'Write both lines with constants on the same side, then compare $\\frac{a_1}{a_2}$, $\\frac{b_1}{b_2}$, and $\\frac{c_1}{c_2}$.',
        'Substitution: express $x$ (or $y$) from the simpler equation and plug it into the other.',
        'Elimination: multiply one or both equations so the $x$ (or $y$) coefficients match, then add or subtract to eliminate that variable.',
      ],
      watchOut:
        'In two-digit word problems, a number with tens digit $x$ and units digit $y$ equals $10x + y$—and reversing its digits gives $10y + x$.',
      walkthrough: {
        prompt: 'Solve $x + y = 14$ and $x - y = 4$ by Elimination.',
        steps: [
          'Notice the $y$ terms already have opposite signs ($+y$ and $-y$).',
          'Add both equations straight down: $(x + y) + (x - y) = 14 + 4 \\implies 2x = 18 \\implies x = 9$.',
          'Substitute $x = 9$ into $x + y = 14$: $9 + y = 14 \\implies y = 5$.',
        ],
        answer: '$x = 9, \\; y = 5$',
      },
      quickCheck: {
        question: 'If $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$, the two lines are:',
        options: ['Intersecting (1 solution)', 'Parallel (no solution)', 'Coincident (infinite solutions)', 'Perpendicular'],
        correctIndex: 1,
        explanation: 'Equal $x, y$ slopes with different intercepts describe parallel lines that never intersect.',
      },
      targets: [
        {exerciseId: '10-3-1', exerciseLabel: 'Ex 3.1', questionNumbers: ['2(i)'], goalLabel: 'Compare coefficient ratios'},
        {exerciseId: '10-3-2', exerciseLabel: 'Ex 3.2', questionNumbers: ['1(i)', '1(ii)'], goalLabel: 'Solve pairs by Substitution'},
        {exerciseId: '10-3-3', exerciseLabel: 'Ex 3.3', questionNumbers: ['2(iii)'], goalLabel: 'Solve word problems by Elimination'},
      ],
    },
  ],
  '10:4': [
    {
      title: 'Quadratics, Factorisation & Discriminant Nature',
      includeVisualizer: true,
      simpleIdea:
        'Inside the quadratic formula, the discriminant $D = b^2 - 4ac$ tells you immediately whether real roots exist: $D > 0$ means 2 distinct roots, $D = 0$ means 2 equal roots, and $D < 0$ means no real roots.',
      howToSteps: [
        'Expand everything into $ax^2 + bx + c = 0$ first so $a, b, c$ have the right signs.',
        'To factorise surds like $\\sqrt{2}x^2 + 7x + 5\\sqrt{2} = 0$, compute $a \\cdot c = \\sqrt{2} \\cdot 5\\sqrt{2} = 10$ first, then split $7 = 5 + 2$.',
        'For "two equal real roots" questions, immediately set $b^2 - 4ac = 0$ and solve for the unknown.',
      ],
      watchOut:
        'Always expand and cancel both sides before deciding if an equation is quadratic—sometimes the $x^2$ terms cancel out completely!',
      walkthrough: {
        prompt: 'Find the values of $k$ for which $2x^2 + kx + 3 = 0$ has two equal real roots.',
        steps: [
          'Compare with $ax^2 + bx + c = 0$: $a = 2$, $b = k$, $c = 3$.',
          'For equal real roots, set discriminant $D = b^2 - 4ac = 0$: $k^2 - 4(2)(3) = 0$.',
          'Solve: $k^2 = 24 \\implies k = \\pm\\sqrt{24} = \\pm 2\\sqrt{6}$.',
        ],
        answer: '$k = \\pm 2\\sqrt{6}$',
      },
      quickCheck: {
        question: 'If $D = b^2 - 4ac < 0$, how many real roots does $ax^2 + bx + c = 0$ have?',
        options: ['$2$ distinct real roots', '$2$ equal real roots', '$1$ real root', 'No real roots'],
        correctIndex: 3,
        explanation: 'You cannot take the real square root of a negative number $D$, so no real roots exist.',
      },
      targets: [
        {exerciseId: '10-4-1', exerciseLabel: 'Ex 4.1', questionNumbers: ['1(i)'], goalLabel: 'Test standard quadratic form'},
        {exerciseId: '10-4-2', exerciseLabel: 'Ex 4.2', questionNumbers: ['1(iii)'], goalLabel: 'Solve surd quadratics'},
        {exerciseId: '10-4-3', exerciseLabel: 'Ex 4.3', questionNumbers: ['2'], goalLabel: 'Solve k for equal roots'},
      ],
    },
  ],
  '10:5': [
    {
      title: 'Arithmetic Progressions ($a_n$ and $S_n$)',
      includeVisualizer: true,
      simpleIdea:
        'An AP adds the exact same step $d$ every turn. Reaching the $n$-th term takes $(n - 1)$ steps from $a$, and the sum pairs the first and last terms.',
      howToSteps: [
        'Write down what you know ($a$, $d$, $a_n$, $n$, or $S_n$).',
        'Use $a_n = a + (n - 1)d$ to link terms; if two terms like $a_3$ and $a_7$ are given, subtract their equations to eliminate $a$ and solve $d$.',
        'Use $S_n = \\frac{n}{2}[2a + (n - 1)d]$ (or $\\frac{n}{2}(a + l)$ when last term $l$ is known).',
      ],
      watchOut:
        'The jump count from $a_1$ to $a_n$ is $(n - 1)$, NOT $n$. For example, $a_{10} = a + 9d$.',
      walkthrough: {
        prompt: 'Find the $10$th term and sum of first $10$ terms of the AP: $2, 7, 12, \\dots$',
        steps: [
          'Read first term $a = 2$ and common difference $d = 7 - 2 = 5$.',
          'Compute $a_{10} = a + (10 - 1)d = 2 + 9(5) = 2 + 45 = 47$.',
          'Compute $S_{10} = \\frac{10}{2}(a + a_{10}) = 5(2 + 47) = 5 \\times 49 = 245$.',
        ],
        answer: '$a_{10} = 47, \\; S_{10} = 245$',
      },
      quickCheck: {
        question: 'In an AP, if $a_7 - a_3 = 24$, what is the common difference $d$?',
        options: ['$4$', '$6$', '$8$', '$12$'],
        correctIndex: 1,
        explanation: '$(a + 6d) - (a + 2d) = 4d = 24 \\implies d = 6$.',
      },
      targets: [
        {exerciseId: '10-5-1', exerciseLabel: 'Ex 5.1', questionNumbers: ['2(i)'], goalLabel: 'Write AP terms from a and d'},
        {exerciseId: '10-5-2', exerciseLabel: 'Ex 5.2', questionNumbers: ['7'], goalLabel: 'Solve two-term AP systems'},
        {exerciseId: '10-5-3', exerciseLabel: 'Ex 5.3', questionNumbers: ['9'], goalLabel: 'Compute Sₙ from partial sums'},
      ],
    },
  ],
  '10:6': [
    {
      title: 'Thales’ Theorem (BPT) & Triangle Similarity',
      simpleIdea:
        'A line parallel to one side of a triangle splits the other two sides in the exact same proportion. Similar triangles have identical angles and scaled-up sides.',
      howToSteps: [
        'Spot parallel lines inside triangles or trapeziums → apply BPT: $\\frac{AD}{DB} = \\frac{AE}{EC}$.',
        'To prove triangles similar, look first for AA (two matching angles, e.g., a shared angle + parallel/given equal angle) or SAS (proportional sides around an equal angle).',
        'Write vertices in exact matching order ($\\triangle PQS \\sim \\triangle TQR$) before reading off side ratios!',
      ],
      watchOut:
        'Getting even two letters swapped in $\\triangle ABC \\sim \\triangle DEF$ breaks the corresponding side proportions completely.',
      walkthrough: {
        prompt: 'In $\\triangle ABC$, $DE \\parallel BC$ with $AD = 3\\text{ cm}$, $DB = 6\\text{ cm}$, and $AE = 4\\text{ cm}$. Find $EC$.',
        steps: [
          'Since $DE \\parallel BC$, apply Basic Proportionality Theorem (Thales): $\\frac{AD}{DB} = \\frac{AE}{EC}$.',
          'Plug in the lengths: $\\frac{3}{6} = \\frac{4}{EC} \\implies \\frac{1}{2} = \\frac{4}{EC}$.',
          'Cross-multiply: $EC = 8\\text{ cm}$.',
        ],
        answer: '$EC = 8\\text{ cm}$',
      },
      quickCheck: {
        question: 'Two triangles have the exact same shape and equal corresponding angles, though one is zoomed $2\\times$ larger. They are:',
        options: ['Congruent only', 'Similar', 'Neither', 'Right-angled'],
        correctIndex: 1,
        explanation: 'Same angles with scaled sides defines similarity (congruent only if scale factor is $1$).',
      },
      targets: [
        {exerciseId: '10-6-1', exerciseLabel: 'Ex 6.1', questionNumbers: ['1'], goalLabel: 'Distinguish congruence vs similarity'},
        {exerciseId: '10-6-2', exerciseLabel: 'Ex 6.2', questionNumbers: ['9'], goalLabel: 'Prove trapezium ratios via BPT'},
        {exerciseId: '10-6-3', exerciseLabel: 'Ex 6.3', questionNumbers: ['4'], goalLabel: 'Prove SAS triangle similarity'},
      ],
    },
  ],
  '10:7': [
    {
      title: 'Distance Formula & Section Formula',
      simpleIdea:
        'Distance between two points is just Pythagoras using horizontal difference $(x_2 - x_1)$ and vertical difference $(y_2 - y_1)$. Section formula blends the two endpoints using the split ratio $m_1 : m_2$.',
      howToSteps: [
        'For distance: $PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. To equate two distances, square both sides to remove roots!',
        'To find an unknown split ratio on a line segment, assume the ratio is $k : 1$ so you only solve for ONE variable $k$.',
        'For missing parallelogram vertex problems, equate the midpoint of diagonal $AC$ to the midpoint of diagonal $BD$.',
      ],
      watchOut:
        'A point on the X-axis is ALWAYS $(x, 0)$ (never $(0, y)$), and a point on the Y-axis is ALWAYS $(0, y)$.',
      walkthrough: {
        prompt: 'Find the ratio in which the line segment joining $A(1, -5)$ and $B(-4, 5)$ is divided by the X-axis.',
        steps: [
          'Let the X-axis cut $AB$ at $P(x, 0)$ in ratio $k : 1$.',
          'Write the $y$-coordinate using Section Formula: $0 = \\frac{k(5) + 1(-5)}{k + 1}$.',
          'Set numerator to $0$: $5k - 5 = 0 \\implies k = 1$, so the ratio is $1 : 1$.',
        ],
        answer: '$1 : 1$',
      },
      quickCheck: {
        question: 'What is the midpoint of the segment joining $(4, -6)$ and $(8, 2)$?',
        options: ['$(2, 4)$', '$(6, -2)$', '$(6, 2)$', '$(12, -4)$'],
        correctIndex: 1,
        explanation: 'Midpoint $= \\left(\\frac{4 + 8}{2}, \\frac{-6 + 2}{2}\\right) = (6, -2)$.',
      },
      targets: [
        {exerciseId: '10-7-1', exerciseLabel: 'Ex 7.1', questionNumbers: ['7'], goalLabel: 'Find equidistant points on axes'},
        {exerciseId: '10-7-2', exerciseLabel: 'Ex 7.2', questionNumbers: ['4', '6'], goalLabel: 'Find split ratios & missing vertices'},
      ],
    },
  ],
  '10:8': [
    {
      title: 'Trigonometric Ratios, Values & Identities',
      includeVisualizer: true,
      simpleIdea:
        'Right-triangle ratios ($\\sin, \\cos, \\tan$) depend strictly on the angle, not the triangle’s size. When stuck on a trig proof, rewriting everything into $\\sin\\theta$ and $\\cos\\theta$ almost always cracks it open.',
      howToSteps: [
        'If given one ratio (like $\\cot\\theta = \\frac{7}{8}$), draw a right triangle, find the third side via Pythagoras, and read off $\\sin\\theta, \\cos\\theta$.',
        'Memorise the $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$ table cleanly for direct substitution.',
        'For identity proofs: rewrite $\\tan, \\cot, \\sec, \\csc$ into $\\sin$ and $\\cos$, take a common denominator, and apply $\\sin^2\\theta + \\cos^2\\theta = 1$.',
      ],
      watchOut:
        'Never cancel terms across $+$ or $-$ inside a fraction; factor out common factors or multiply by a conjugate like $(1 + \\sin A)$ instead.',
      walkthrough: {
        prompt: 'Evaluate $\\sin 60^\\circ \\cos 30^\\circ + \\sin 30^\\circ \\cos 60^\\circ$.',
        steps: [
          'Substitute standard values: $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$.',
          'Multiply each pair: $\\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{3}{4} + \\frac{1}{4}$.',
          'Add: $\\frac{4}{4} = 1$.',
        ],
        answer: '$1$',
      },
      quickCheck: {
        question: 'Which identity is true for all acute angles $\\theta$?',
        options: [
          '$\\sec^2\\theta - \\tan^2\\theta = 1$',
          '$\\sin^2\\theta - \\cos^2\\theta = 1$',
          '$\\tan^2\\theta + \\cot^2\\theta = 1$',
          '$\\sec\\theta + \\tan\\theta = 1$',
        ],
        correctIndex: 0,
        explanation: 'Dividing $\\sin^2\\theta + \\cos^2\\theta = 1$ by $\\cos^2\\theta$ gives $\\tan^2\\theta + 1 = \\sec^2\\theta \\implies \\sec^2\\theta - \\tan^2\\theta = 1$.',
      },
      targets: [
        {exerciseId: '10-8-1', exerciseLabel: 'Ex 8.1', questionNumbers: ['7'], goalLabel: 'Evaluate expressions from right triangles'},
        {exerciseId: '10-8-2', exerciseLabel: 'Ex 8.2', questionNumbers: ['1(i)'], goalLabel: 'Compute with standard angle values'},
        {exerciseId: '10-8-3', exerciseLabel: 'Ex 8.3', questionNumbers: ['4(i)', '4(v)'], goalLabel: 'Prove trigonometric identities'},
      ],
    },
  ],
  '10:9': [
    {
      title: 'Heights and Distances (Angle of Elevation)',
      includeVisualizer: true,
      simpleIdea:
        'Every height-and-distance word problem is just a labeled right triangle. Sketch it first, mark the known side (usually horizontal ground) and the target side, then pick $\\tan$, $\\sin$, or $\\cos$.',
      howToSteps: [
        'Draw the right triangle and clearly label the $90^\\circ$ ground angle and the elevation angle $\\theta$.',
        'Use $\\tan\\theta = \\frac{\\text{Height}}{\\text{Base}}$ when linking vertical height and horizontal ground distance.',
        'Use $\\cos\\theta = \\frac{\\text{Base}}{\\text{Hypotenuse}}$ when you need a slanted length like a ladder or broken tree top.',
      ],
      watchOut:
        'In the broken-tree problem, the tree’s original height is BOTH the standing vertical stump PLUS the fallen slanted top (the hypotenuse)!',
      walkthrough: {
        prompt: 'From a point $15\\text{ m}$ away from the foot of a tower, the angle of elevation of its top is $60^\\circ$. Find the tower’s height.',
        steps: [
          'Sketch right triangle $ABC$ with horizontal base $BC = 15\\text{ m}$ and $\\angle C = 60^\\circ$.',
          'Link opposite height $AB$ and adjacent base $BC$ using $\\tan 60^\\circ$: $\\tan 60^\\circ = \\frac{AB}{15}$.',
          'Substitute $\\tan 60^\\circ = \\sqrt{3}$: $AB = 15\\sqrt{3}\\text{ m}$.',
        ],
        answer: '$15\\sqrt{3}\\text{ m}$',
      },
      quickCheck: {
        question: 'If a $10\\text{ m}$ pole casts a $10\\text{ m}$ shadow on level ground, what is the Sun’s angle of elevation?',
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correctIndex: 1,
        explanation: '$\\tan\\theta = \\frac{\\text{Height}}{\\text{Shadow}} = \\frac{10}{10} = 1 \\implies \\theta = 45^\\circ$.',
      },
      targets: [
        {exerciseId: '10-9-1', exerciseLabel: 'Ex 9.1', questionNumbers: ['2'], goalLabel: 'Solve broken-tree height problem'},
      ],
    },
  ],
  '10:10': [
    {
      title: 'Circle Tangents & Equal External Tangents',
      simpleIdea:
        'A tangent skims a circle at one exact point and always sits perpendicular ($90^\\circ$) to the radius there. And two tangents drawn from the same outside point always have the exact same length.',
      howToSteps: [
        'Whenever radius meets tangent at $P$, mark $\\angle OPQ = 90^\\circ$ so Pythagoras applies directly ($OQ^2 = OP^2 + PQ^2$).',
        'Whenever a polygon wraps around a circle, label equal tangent segments from each corner ($AP = AS$, $BP = BQ$, etc.).',
        'Add the four equal-tangent equations together to prove opposite-side sum identities like $AB + CD = AD + BC$.',
      ],
      watchOut:
        'Be careful in $\\triangle OPQ$: the $90^\\circ$ angle sits at contact point $P$, so $OQ$ (centre to external point) is the hypotenuse—never $PQ$!',
      walkthrough: {
        prompt: 'A tangent $PQ$ at point $P$ of a circle of radius $5\\text{ cm}$ meets a line through centre $O$ at $Q$ so that $OQ = 13\\text{ cm}$. Find $PQ$.',
        steps: [
          'By Theorem 10.1, radius $OP \\perp PQ$, so $\\triangle OPQ$ is right-angled at $P$.',
          'Apply Pythagoras with hypotenuse $OQ = 13$: $PQ^2 = OQ^2 - OP^2 = 13^2 - 5^2$.',
          'Calculate: $PQ^2 = 169 - 25 = 144 \\implies PQ = 12\\text{ cm}$.',
        ],
        answer: '$12\\text{ cm}$',
      },
      quickCheck: {
        question: 'From an external point $T$, two tangents $TP$ and $TQ$ touch a circle with centre $O$. If $\\angle POQ = 110^\\circ$, what is $\\angle PTQ$?',
        options: ['$55^\\circ$', '$70^\\circ$', '$90^\\circ$', '$110^\\circ$'],
        correctIndex: 1,
        explanation: 'Since $\\angle OPT = \\angle OQT = 90^\\circ$, angles in quad $OPTQ$ give $\\angle PTQ = 180^\\circ - 110^\\circ = 70^\\circ$.',
      },
      targets: [
        {exerciseId: '10-10-1', exerciseLabel: 'Ex 10.1', questionNumbers: ['3'], goalLabel: 'Solve tangent lengths via Pythagoras'},
        {exerciseId: '10-10-2', exerciseLabel: 'Ex 10.2', questionNumbers: ['8'], goalLabel: 'Prove circumscribed quad side sums'},
      ],
    },
  ],
  '10:11': [
    {
      title: 'Areas of Sectors and Segments of a Circle',
      simpleIdea:
        'A sector is just a fraction $\\frac{\\theta}{360^\\circ}$ of a full pizza $\\pi r^2$. Subtracting the inner triangle from that slice leaves the curved crust area (the segment).',
      howToSteps: [
        'Compute Sector Area $= \\frac{\\theta}{360^\\circ} \\times \\pi r^2$ (for a clock hand, each minute sweeps $\\frac{360^\\circ}{60} = 6^\\circ$).',
        'For a Segment, compute the triangle inside: $\\frac{1}{2}r^2$ when $\\theta = 90^\\circ$, or $\\frac{\\sqrt{3}}{4}r^2$ when $\\theta = 60^\\circ$.',
        'Minor Segment Area $= \\text{Sector Area} - \\text{Triangle Area}$; Major Sector $= \\pi r^2 - \\text{Minor Sector}$.',
      ],
      watchOut:
        'Check whether the question specifies $\\pi = 3.14$ or $\\pi = \\frac{22}{7}$—using the wrong one changes decimal precision.',
      walkthrough: {
        prompt: 'Find the area of a sector of a circle of radius $6\\text{ cm}$ if the angle of the sector is $60^\\circ$ (leave answer in terms of $\\pi$, or use $\\pi = \\frac{22}{7}$).',
        steps: [
          'Use $\\text{Area of Sector} = \\frac{\\theta}{360^\\circ} \\pi r^2$ with $\\theta = 60^\\circ$ and $r = 6$.',
          'Simplify the angle fraction: $\\frac{60}{360} = \\frac{1}{6}$.',
          'Multiply: $\\frac{1}{6} \\times \\frac{22}{7} \\times 6 \\times 6 = \\frac{132}{7}\\text{ cm}^2$.',
        ],
        answer: '$\\frac{132}{7}\\text{ cm}^2$ ($6\\pi\\text{ cm}^2$)',
      },
      quickCheck: {
        question: 'Through what angle does the minute hand of a clock sweep in $10$ minutes?',
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correctIndex: 2,
        explanation: 'Minute hand moves $6^\\circ$ per minute ($360^\\circ / 60$), so in $10$ minutes it sweeps $60^\\circ$.',
      },
      targets: [
        {exerciseId: '10-11-1', exerciseLabel: 'Ex 11.1', questionNumbers: ['3', '4'], goalLabel: 'Compute clock-hand sectors & segments'},
      ],
    },
  ],
  '10:12': [
    {
      title: 'Combined Solids: Surface Area & Total Volume',
      simpleIdea:
        'When solids are glued together, their volumes simply add up—but Surface Area counts ONLY the outside faces you can actually paint, never the hidden circles glued inside!',
      howToSteps: [
        'Sketch the combined solid and list ONLY the exposed outer surfaces (e.g., cylinder CSA + 2 hemisphere CSAs).',
        'Check shared dimensions carefully: for a capsule of total length $L$, subtract BOTH hemisphere radii ($2r$) to get the cylinder’s length $h = L - 2r$.',
        'To find total volume, add the individual solid volumes directly.',
      ],
      watchOut:
        'Factor out common $\\pi r^2$ or $\\pi r$ terms BEFORE substituting $\\pi = \\frac{22}{7}$—it cuts arithmetic in half!',
      walkthrough: {
        prompt: 'A toy is a cone of radius $3.5\\text{ cm}$ mounted on a hemisphere of the same radius. If the cone’s slant height is $12.5\\text{ cm}$, find the total surface area.',
        steps: [
          'The circular joint is hidden inside, so Visible TSA $= \\text{CSA of Cone} + \\text{CSA of Hemisphere} = \\pi r l + 2\\pi r^2$.',
          'Factor out $\\pi r$: $\\pi r(l + 2r) = \\frac{22}{7} \\times 3.5 \\times (12.5 + 7)$.',
          'Compute: $11 \\times 19.5 = 214.5\\text{ cm}^2$.',
        ],
        answer: '$214.5\\text{ cm}^2$',
      },
      quickCheck: {
        question: 'Two cubes each of volume $64\\text{ cm}^3$ are joined end-to-end. What is the length of the resulting cuboid?',
        options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
        correctIndex: 1,
        explanation: 'Each cube has side $\\sqrt[3]{64} = 4\\text{ cm}$, so joining two end-to-end makes length $4 + 4 = 8\\text{ cm}$.',
      },
      targets: [
        {exerciseId: '10-12-1', exerciseLabel: 'Ex 12.1', questionNumbers: ['6'], goalLabel: 'Compute capsule total surface area'},
        {exerciseId: '10-12-2', exerciseLabel: 'Ex 12.2', questionNumbers: ['1'], goalLabel: 'Compute cone + hemisphere volume'},
      ],
    },
  ],
  '10:13': [
    {
      title: 'Mean, Mode & Median of Grouped Data',
      simpleIdea:
        'For grouped tables: Mean uses interval midpoints $x_i$, Mode zooms into the tallest frequency bar and compares its neighbours, and Median climbs cumulative frequencies ($cf$) to the halfway mark $n/2$.',
      howToSteps: [
        'For Mean (Step-Deviation): pick a central midpoint $a$, set $u_i = \\frac{x_i - a}{h}$, and compute $\\bar{x} = a + \\left(\\frac{\\sum f_i u_i}{\\sum f_i}\\right) h$.',
        'For Mode: pick the class with highest frequency $f_1$, note previous $f_0$ and next $f_2$, then apply $l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} h$.',
        'For Median: find cumulative frequency $cf$ strictly BEFORE the median class (where $cf \\ge n/2$), then apply $l + \\frac{n/2 - cf}{f} h$.',
      ],
      watchOut:
        'In the Median formula, $cf$ is ALWAYS the cumulative frequency of the row ABOVE the median class—never the median class’s own $cf$!',
      walkthrough: {
        prompt: 'In a grouped table, the modal class is $30\\text{–}40$ with $f_1 = 16$, preceding frequency $f_0 = 10$, following frequency $f_2 = 12$. Find the Mode.',
        steps: [
          'Identify $l = 30$, class width $h = 10$, $f_1 = 16$, $f_0 = 10$, $f_2 = 12$.',
          'Substitute into $\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h = 30 + \\left(\\frac{16 - 10}{32 - 10 - 12}\\right) \\times 10$.',
          'Simplify: $30 + \\frac{6}{10} \\times 10 = 30 + 6 = 36$.',
        ],
        answer: '$36$',
      },
      quickCheck: {
        question: 'In the empirical relation between Mean, Median, and Mode, $3\\,\\text{Median} =$ ?',
        options: [
          '$\\text{Mode} + 2\\,\\text{Mean}$',
          '$\\text{Mean} + 2\\,\\text{Mode}$',
          '$2\\,\\text{Mode} - \\text{Mean}$',
          '$\\text{Mode} - \\text{Mean}$',
        ],
        correctIndex: 0,
        explanation: 'The empirical formula is $3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}$.',
      },
      targets: [
        {exerciseId: '10-13-1', exerciseLabel: 'Ex 13.1', questionNumbers: ['2'], goalLabel: 'Calculate Mean by Step-Deviation'},
        {exerciseId: '10-13-2', exerciseLabel: 'Ex 13.2', questionNumbers: ['1'], goalLabel: 'Find Mode of grouped intervals'},
        {exerciseId: '10-13-3', exerciseLabel: 'Ex 13.3', questionNumbers: ['2'], goalLabel: 'Solve missing frequencies from Median'},
      ],
    },
  ],
  '10:14': [
    {
      title: 'Classical Probability (Cards, Dice & Complements)',
      simpleIdea:
        'Count total equally likely outcomes first ($52$ cards, $6$ on one die, $36$ on two dice), count how many match what you want, and divide: $P(E) = \\frac{\\text{Favourable}}{\\text{Total}}$.',
      howToSteps: [
        'For a 52-card deck: remember $26$ Red ($13$ Hearts, $13$ Diamonds) + $26$ Black ($13$ Spades, $13$ Clubs), and $12$ Face cards (J, Q, K in all 4 suits).',
        'For two dice: write down $36$ total pairs; list matching pairs systematically so none are missed.',
        'For "not $E$" or "at least once", calculate the simpler opposite event and subtract from $1$: $P(\\overline{E}) = 1 - P(E)$.',
      ],
      watchOut:
        'Aces are NOT face cards! Only Kings, Queens, and Jacks ($4 \\times 3 = 12$ cards) are face cards.',
      walkthrough: {
        prompt: 'One card is drawn from a well-shuffled deck of $52$ cards. Find the probability of getting (a) a red face card and (b) neither a king nor a queen.',
        steps: [
          'Total outcomes $= 52$. Red suits are Hearts and Diamonds, each with $3$ face cards (J, Q, K), giving $6$ red face cards.',
          'So $P(\\text{red face card}) = \\frac{6}{52} = \\frac{3}{26}$.',
          'There are $4$ Kings and $4$ Queens ($8$ total), leaving $52 - 8 = 44$ other cards: $P(\\text{neither K nor Q}) = \\frac{44}{52} = \\frac{11}{13}$.',
        ],
        answer: '(a) $\\frac{3}{26}$, (b) $\\frac{11}{13}$',
      },
      quickCheck: {
        question: 'If $P(E) = 0.05$, what is the probability of "not $E$"?',
        options: ['$0.05$', '$0.5$', '$0.95$', '$1.05$'],
        correctIndex: 2,
        explanation: '$P(\\text{not } E) = 1 - P(E) = 1 - 0.05 = 0.95$.',
      },
      targets: [
        {exerciseId: '10-14-1', exerciseLabel: 'Ex 14.1', questionNumbers: ['14', '24'], goalLabel: 'Solve 52-card & two-dice problems'},
      ],
    },
  ],
};
