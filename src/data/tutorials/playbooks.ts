import type {TutorialQuestionType} from '../../types/ncert';

export interface TutorialPlaybookEnrichment {
  questionTypes: TutorialQuestionType[];
  checklist: string[];
}

export const TUTORIAL_PLAYBOOKS: Record<string, TutorialPlaybookEnrichment> = {
  // ===== CLASS 9 =====
  '9:1:0': {
    questionTypes: [
      {
        pattern: 'Insert $n$ rational numbers between $a$ and $b$',
        clue: 'Asks for "five rationals between $1$ and $2$" or "$\\frac{3}{5}$ and $\\frac{4}{5}$"',
        strategy: 'Multiply both numerator and denominator by $(n + 1)$, then read off the $n$ integers strictly between the two numerators.',
      },
      {
        pattern: 'Convert repeating decimal to $\\frac{p}{q}$',
        clue: 'Bar notation like $0.\\overline{6}$, $0.4\\overline{7}$, or $0.\\overline{001}$',
        strategy: 'Set $x$ equal to the decimal, multiply by $10^k$ ($k =$ digits under bar), subtract to wipe out the repeating tail, and reduce.',
      },
      {
        pattern: 'Locate $\\sqrt{n}$ on the number line',
        clue: 'Construct $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$ geometrically',
        strategy: 'Build a right triangle on the number line whose legs satisfy $a^2 + b^2 = n$ (e.g. $2^2 + 1^2 = 5$), then swing the hypotenuse arc down.',
      },
    ],
    checklist: [
      'Tell rational vs irrational decimals apart at a glance',
      'Convert any recurring decimal $0.\\overline{ab}$ into lowest $\\frac{p}{q}$',
      'Draw the right-triangle compass construction for $\\sqrt{5}$',
    ],
  },
  '9:1:1': {
    questionTypes: [
      {
        pattern: 'Rationalise a single or binomial root denominator',
        clue: 'Denominator contains $\\sqrt{7}$ or $\\sqrt{a} \\pm \\sqrt{b}$',
        strategy: 'Multiply top and bottom by the opposite-sign conjugate $\\sqrt{a} \\mp \\sqrt{b}$ and use $(x+y)(x-y) = x^2 - y^2$.',
      },
      {
        pattern: 'Simplify fractional or negative exponents',
        clue: 'Expressions like $32^{2/5}$ or $125^{-1/3}$',
        strategy: 'Factor the base into a prime power first ($32 = 2^5$, $125 = 5^3$), then multiply the exponents.',
      },
    ],
    checklist: [
      'Clear square roots from binomial denominators without sign mistakes',
      'Simplify fractional powers by rewriting bases as prime powers',
    ],
  },
  '9:2:0': {
    questionTypes: [
      {
        pattern: 'Test if an expression is a polynomial & state degree',
        clue: 'Asks "which is a polynomial in one variable" or "write the degree"',
        strategy: 'Reject any term with $\\sqrt{x}$, $x^{-1}$, or $x$ in a denominator; otherwise read the highest power of $x$.',
      },
      {
        pattern: 'Find $p(0), p(1), p(2)$ or find zeroes',
        clue: 'Given $p(x)$, evaluate or solve $p(x) = 0$',
        strategy: 'Plug values inside parentheses carefully; to find a zero, set $p(x) = 0$ and isolate $x$.',
      },
    ],
    checklist: [
      'Spot non-polynomials like $x + \\frac{1}{x}$ or $\\sqrt{x}$ immediately',
      'Find the zero of any linear polynomial $ax + b$',
    ],
  },
  '9:2:1': {
    questionTypes: [
      {
        pattern: 'Factorise $ax^2 + bx + c$',
        clue: 'Quadratic trinomial like $6x^2 + 17x + 5$',
        strategy: 'Find two numbers multiplying to $ac$ and summing to $b$, split $bx$ into two terms, and factor by grouping.',
      },
      {
        pattern: 'Factorise a cubic $x^3 + ax^2 + bx + c$',
        clue: 'Degree-3 polynomial to factor completely',
        strategy: 'Test factors of constant $c$ ($\\pm 1, \\pm 2, \\dots$) until $p(r) = 0$; factor out $(x - r)$ and split the remaining quadratic.',
      },
      {
        pattern: 'Evaluate $x^3 + y^3 + z^3$ without cubing',
        clue: 'Three cubes added, like $(-12)^3 + 7^3 + 5^3$',
        strategy: 'Check if $x + y + z = 0$; if yes, answer directly as $3xyz$.',
      },
    ],
    checklist: [
      'Split middle terms cleanly even when $a \\neq 1$',
      'Use Factor Theorem to factor a cubic into 3 linear brackets',
    ],
  },
  '9:3:0': {
    questionTypes: [
      {
        pattern: 'Read coordinates, abscissa, ordinate & quadrant',
        clue: 'Given a point $(x, y)$ or plotted grid',
        strategy: 'Walk horizontally ($x$, abscissa) first, vertically ($y$, ordinate) second; check sign pair for Quadrant I–IV.',
      },
    ],
    checklist: [
      'Distinguish abscissa ($x$) from ordinate ($y$)',
      'Recognize $(x, 0)$ lies on the X-axis and $(0, y)$ on the Y-axis',
    ],
  },
  '9:4:0': {
    questionTypes: [
      {
        pattern: 'Rewrite in $ax + by + c = 0$ form',
        clue: 'Given $2x + 3y = 9.3\\overline{5}$ or $y - 2 = 0$',
        strategy: 'Move all terms to LHS leaving $0$ on RHS; supply $0x$ or $0y$ if one variable is missing.',
      },
      {
        pattern: 'Find $4$ solutions or solve for unknown $k$',
        clue: 'Find pairs $(x, y)$ or "if $(2, 1)$ is a solution, find $k$"',
        strategy: 'Isolate the simpler variable and test $x = 0, 1, 2, -1$; for $k$, plug the given point $(x, y)$ directly in.',
      },
    ],
    checklist: [
      'Read off $a, b, c$ with exact signs after setting RHS $= 0$',
      'Generate clean integer solutions for any linear equation',
    ],
  },
  '9:5:0': {
    questionTypes: [
      {
        pattern: 'Segment equality & midpoint proofs',
        clue: 'Points on a line with $AC = BC$ or $AC = BD$',
        strategy: 'Add or subtract the same segment on both sides and cite Euclid’s Axiom 2 (addition) or Axiom 3 (subtraction).',
      },
    ],
    checklist: [
      'State the exact Euclidean axiom used inside brackets during proofs',
    ],
  },
  '9:6:0': {
    questionTypes: [
      {
        pattern: 'Ratio of angles on a straight line',
        clue: 'Intersecting lines with $\\angle POR : \\angle ROQ = 5 : 7$',
        strategy: 'Set angles to $5x$ and $7x$, equate sum to $180^\\circ$ (Linear Pair), then use Vertically Opposite Angles.',
      },
      {
        pattern: 'Parallel lines with a bend / transversal',
        clue: '$PQ \\parallel ST$ meeting at a middle vertex $R$',
        strategy: 'Draw a helper line through the middle vertex parallel to both lines and apply co-interior ($180^\\circ$) or alternate interior angles.',
      },
    ],
    checklist: [
      'Apply Linear Pair, Vertically Opposite, Alternate Interior, and Co-Interior angles accurately',
    ],
  },
  '9:7:0': {
    questionTypes: [
      {
        pattern: 'Prove two triangles congruent (SAS, ASA, SSS, RHS)',
        clue: 'Show two sides/angles are equal via CPCT',
        strategy: 'Pick the two triangles containing your target sides/angles, list 3 matching parts with reasons, state the congruence rule, then write CPCT.',
      },
    ],
    checklist: [
      'Name triangle vertices in matching correspondence order',
      'Use equal sides $\\implies$ equal opposite angles in isosceles triangles',
    ],
  },
  '9:8:0': {
    questionTypes: [
      {
        pattern: 'Parallelogram / Rectangle / Rhombus proofs',
        clue: 'Diagonals bisect, perpendicular diagonals, or angle ratios',
        strategy: 'Pair adjacent triangles formed by diagonals and use congruence + co-interior angle sum $= 180^\\circ$.',
      },
      {
        pattern: 'Mid-Point Theorem applications',
        clue: 'Midpoints $D, E, F$ of triangle or quadrilateral sides',
        strategy: 'Join midpoints to get a segment parallel to and half the third side; for quadrilaterals, draw one diagonal first.',
      },
    ],
    checklist: [
      'Apply Mid-Point Theorem by drawing a diagonal inside a quadrilateral',
    ],
  },
  '9:9:0': {
    questionTypes: [
      {
        pattern: 'Central vs Inscribed angle or Same Segment',
        clue: 'Angle at centre $O$ vs point $C$ on circle, or two points looking at chord $AB$',
        strategy: 'Central angle $= 2 \\times$ inscribed angle; angles subtended by the same chord in the same segment are equal.',
      },
      {
        pattern: 'Cyclic quadrilateral angle solving',
        clue: '4 vertices lie on a circle',
        strategy: 'Set opposite angles summing to $180^\\circ$ ($\angle A + \\angle C = 180^\\circ$).',
      },
    ],
    checklist: [
      'Spot cyclic quadrilaterals and semicircle right angles ($90^\\circ$)',
    ],
  },
  '9:10:0': {
    questionTypes: [
      {
        pattern: 'Triangle area from 3 sides or perimeter + ratio',
        clue: '3 sides given, or ratio $12:17:25$ with perimeter',
        strategy: 'Find actual sides first if in ratio, compute $s = \\frac{a+b+c}{2}$, factor inside $\\sqrt{s(s-a)(s-b)(s-c)}$ into pairs before multiplying.',
      },
    ],
    checklist: [
      'Factor terms under the square root into square pairs cleanly',
    ],
  },
  '9:11:0': {
    questionTypes: [
      {
        pattern: 'Cone CSA/TSA/Volume when $h$ or $l$ is missing',
        clue: 'Tent height & radius given, or slant height & radius given',
        strategy: 'Always compute the missing dimension from $l^2 = r^2 + h^2$ before applying $\\pi r l$ (CSA) or $\\frac{1}{3}\\pi r^2 h$ (Volume).',
      },
      {
        pattern: 'Sphere & Hemisphere surface area / volume',
        clue: 'Hemispherical bowl or solid sphere',
        strategy: 'Check whether the problem asks for curved area ($2\\pi r^2$) or total solid area ($3\\pi r^2$).',
      },
    ],
    checklist: [
      'Never confuse vertical height $h$ with slant height $l$ in cones',
    ],
  },
  '9:12:0': {
    questionTypes: [
      {
        pattern: 'Draw Bar Graph, Histogram (equal/unequal), or Frequency Polygon',
        clue: 'Class intervals with varying widths like $0$–$20, 20$–$30$',
        strategy: 'Divide frequency by class width and multiply by the minimum width so bar areas stay proportional.',
      },
    ],
    checklist: [
      'Adjust bar heights whenever class intervals have unequal widths',
    ],
  },

  // ===== CLASS 10 =====
  '10:1:0': {
    questionTypes: [
      {
        pattern: 'Find HCF & LCM and verify $\\text{HCF} \\times \\text{LCM} = a \\times b$',
        clue: 'Two integers given (or HCF given, find LCM)',
        strategy: 'Prime factorise both numbers; take lowest common prime powers for HCF and highest powers for LCM.',
      },
      {
        pattern: 'Check if $4^n$ or $6^n$ can end with digit $0$',
        clue: 'Number raised to power $n$ ending in $0$',
        strategy: 'Show prime factorisation lacks $5$ (or $2$), then cite uniqueness in the Fundamental Theorem of Arithmetic.',
      },
    ],
    checklist: [
      'Remember $\\text{HCF} \\times \\text{LCM} = a \\times b$ works for 2 numbers',
      'Write the prime-factor argument for ending-in-zero questions',
    ],
  },
  '10:1:1': {
    questionTypes: [
      {
        pattern: 'Prove $\\sqrt{p}$ ($\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$) is irrational',
        clue: 'Single prime inside square root',
        strategy: 'Assume $\\sqrt{p} = \\frac{a}{b}$ coprime, square both sides, deduce $p \\mid a$ then $p \\mid b$ to contradict coprimality.',
      },
      {
        pattern: 'Prove composite surd like $3 + 2\\sqrt{5}$ is irrational',
        clue: 'Rational numbers combined with a known irrational $\\sqrt{p}$',
        strategy: 'Assume equal to $\\frac{p}{q}$ and isolate $\\sqrt{5}$ alone on one side—the other side is rational, contradiction!',
      },
    ],
    checklist: [
      'Isolate the root term in 2 lines for composite irrationality proofs',
    ],
  },
  '10:2:0': {
    questionTypes: [
      {
        pattern: 'Count zeroes from graph $y = p(x)$',
        clue: 'Curve intersecting X-axis and Y-axis',
        strategy: 'Count ONLY intersections/touches with the horizontal X-axis (ignore Y-axis crossings).',
      },
      {
        pattern: 'Find zeroes & verify $\\alpha+\\beta = -b/a, \\alpha\\beta = c/a$',
        clue: 'Quadratic $ax^2 + bx + c$',
        strategy: 'Factorise to get $\\alpha, \\beta$, then evaluate both LHS and RHS of sum and product separately.',
      },
      {
        pattern: 'Construct quadratic given sum $S$ and product $P$',
        clue: '"Sum and product of zeroes are..."',
        strategy: 'Substitute straight into $k(x^2 - Sx + P)$ and clear fractions by choosing $k$.',
      },
    ],
    checklist: [
      'Handle missing $x$ or constant terms (like $4u^2 + 8u$ or $t^2 - 15$) smoothly',
    ],
  },
  '10:3:0': {
    questionTypes: [
      {
        pattern: 'Check consistency (unique, parallel, coincident)',
        clue: 'Compare ratios $\\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2}$',
        strategy: '$\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$ (unique); all 3 equal (infinite); first two equal $\\neq$ third (parallel / no solution).',
      },
      {
        pattern: 'Solve linear system by Substitution or Elimination',
        clue: 'Word problems (ages, fractions, two-digit numbers)',
        strategy: 'Assign $x, y$ clearly, form 2 equations, multiply one to match a coefficient, and add/subtract to eliminate.',
      },
    ],
    checklist: [
      'Convert $a_1x + b_1y + c_1 = 0$ cleanly before comparing ratios',
    ],
  },
  '10:4:0': {
    questionTypes: [
      {
        pattern: 'Find roots by factorisation or quadratic formula',
        clue: 'Quadratic equation $ax^2 + bx + c = 0$',
        strategy: 'Try middle-term splitting first; if roots look irrational or coefficients are large, use $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$.',
      },
      {
        pattern: 'Find $k$ for equal real roots',
        clue: '"Has two equal roots"',
        strategy: 'Set Discriminant $D = b^2 - 4ac = 0$ and solve for $k$.',
      },
    ],
    checklist: [
      'Check $D = b^2 - 4ac$ sign before solving for real roots',
    ],
  },
  '10:5:0': {
    questionTypes: [
      {
        pattern: 'Find $n$-th term, number of terms, or missing $a, d$',
        clue: '"Which term is...", "$10^{\\text{th}}$ term from end", or two terms given',
        strategy: 'Write both facts using $a_n = a + (n-1)d$ and subtract the two equations to find $d$ immediately.',
      },
      {
        pattern: 'Find sum $S_n$ or how many terms sum to $S$',
        clue: 'Given $S_n$, first & last terms, or asked for number of terms $n$',
        strategy: 'Use $\\frac{n}{2}(a + l)$ when last term is known; otherwise use $\\frac{n}{2}[2a + (n-1)d]$ and discard negative/fractional $n$.',
      },
    ],
    checklist: [
      'Reject negative or fractional $n$ when solving for term count',
    ],
  },
  '10:6:0': {
    questionTypes: [
      {
        pattern: 'Parallel line inside triangle (BPT / Thales)',
        clue: '$DE \\parallel BC$ with segment lengths or ratios',
        strategy: 'Apply $\\frac{AD}{DB} = \\frac{AE}{EC}$ directly (or $\\frac{AD}{AB} = \\frac{AE}{AC}$ for full-side problems).',
      },
      {
        pattern: 'Prove triangles similar (AA, SAS, SSS)',
        clue: 'Prove ratio products like $OA\\cdot OB = OC\\cdot OD$ or $CA^2 = CB\\cdot CD$',
        strategy: 'Rewrite the target product as a proportion $\\frac{CA}{CB} = \\frac{CD}{CA}$ to spot which two triangles to prove similar via AA!',
      },
    ],
    checklist: [
      'Convert product-to-prove equations into fractions to find the right pair of triangles',
    ],
  },
  '10:7:0': {
    questionTypes: [
      {
        pattern: 'Equidistant point / Collinearity / Triangle type',
        clue: '"Equidistant from $A$ and $B$" or "Point on X-axis/Y-axis"',
        strategy: 'Put $(x, 0)$ for X-axis or $(0, y)$ for Y-axis, then square $PA = PB$ into $PA^2 = PB^2$ to kill roots.',
      },
      {
        pattern: 'Section Formula & Ratio finding',
        clue: 'Divide in $m_1:m_2$ or trisection or find ratio',
        strategy: 'Assume $k:1$ when ratio is unknown; use midpoint $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$ for parallelogram 4th vertex.',
      },
    ],
    checklist: [
      'Use Midpoint of Diagonals Match for any 4th-vertex parallelogram question',
    ],
  },
  '10:8:0': {
    questionTypes: [
      {
        pattern: 'Evaluate expression given one trig ratio',
        clue: 'Given $\\sin A = \\frac{3}{4}$ or $\\cot\\theta = \\frac{7}{8}$',
        strategy: 'Draw a right triangle with sides $Pk, Bk$, find $H$ by Pythagoras, or simplify algebraically with identities first.',
      },
      {
        pattern: 'Prove trigonometric identity (Ex 8.3)',
        clue: 'LHS $=$ RHS with $\\sec, \\csc, \\tan, \\cot$',
        strategy: 'Convert everything to $\\sin\\theta$ and $\\cos\\theta$, combine fractions, and apply $\\sin^2\\theta + \\cos^2\\theta = 1$ (or rationalise root denominators).',
      },
    ],
    checklist: [
      'Convert tricky LHS identities into $\\sin\\theta$ and $\\cos\\theta$ when stuck',
    ],
  },
  '10:9:0': {
    questionTypes: [
      {
        pattern: 'Single or double right-triangle elevation/depression',
        clue: 'Tower, broken tree, flagstaff, or moving car/boat',
        strategy: 'Sketch labeled right triangles first; solve for the shared side in one triangle and substitute into the second.',
      },
    ],
    checklist: [
      'Draw the horizontal eye-level line so angle of depression equals alternate elevation',
    ],
  },
  '10:10:0': {
    questionTypes: [
      {
        pattern: 'Tangent length or radius via Pythagoras',
        clue: 'Distance from centre $O$ to external point $Q$ given',
        strategy: 'Mark $90^\\circ$ at the point of contact ($OP \\perp PQ$) and apply Pythagoras $OQ^2 = OP^2 + PQ^2$.',
      },
      {
        pattern: 'Equal tangents from external point ($PQ = PR$)',
        clue: 'Circumscribed quadrilateral or multiple tangents',
        strategy: 'Label all tangent pairs from each corner ($AP = AS, BP = BQ, \\dots$) and add equations together.',
      },
    ],
    checklist: [
      'Always mark the $90^\\circ$ radius-to-tangent angle on your diagram',
    ],
  },
  '10:11:0': {
    questionTypes: [
      {
        pattern: 'Area of Sector vs Segment',
        clue: 'Central angle $\\theta$ and radius $r$ given',
        strategy: 'Sector $= \\frac{\\theta}{360}\\pi r^2$; Segment $= \\text{Sector} - \\text{Triangle}$ (use $\\frac{\\sqrt{3}}{4}r^2$ for $60^\\circ$ and $\\frac{1}{2}r^2$ for $90^\\circ$).',
      },
    ],
    checklist: [
      'Check if the question asks for Major Segment ($\\pi r^2 - \\text{Minor Segment}$) or Minor Segment',
    ],
  },
  '10:12:0': {
    questionTypes: [
      {
        pattern: 'Surface Area & Volume of combined solids',
        clue: 'Capsule, tent, gulab jamun, toy (cone + hemisphere)',
        strategy: 'For Volume: ADD individual volumes. For Surface Area: ADD ONLY visible outer curved surfaces (exclude glued flat circles).',
      },
    ],
    checklist: [
      'Subtract hemisphere radius $r$ from total height to get cylinder/cone height',
    ],
  },
  '10:13:0': {
    questionTypes: [
      {
        pattern: 'Mean, Mode, or Median of grouped data',
        clue: 'Class intervals + frequencies table',
        strategy: 'Mean: use Assumed Mean $a + \\frac{\\sum f_i d_i}{\\sum f_i}$. Mode: pick max $f_1$. Median: build cumulative frequency $cf$ and locate $\\frac{N}{2}$.',
      },
    ],
    checklist: [
      'Verify your final Mean/Mode/Median sits cleanly inside the expected class range',
    ],
  },
  '10:14:0': {
    questionTypes: [
      {
        pattern: 'Coins, Dice, Marbles, or 52-card Deck',
        clue: 'At least, at most, face card, prime number, or "not E"',
        strategy: 'List sample space size $n(S)$ carefully ($6^2 = 36$ for two dice, $52$ for cards) and use $1 - P(E)$ for complements.',
      },
    ],
    checklist: [
      'Memorise the 52-card deck breakdown ($4$ suits $\\times$ $13$ cards; $12$ face cards)',
    ],
  },

  // ===== CLASS 11 =====
  '11:1:0': {
    questionTypes: [
      {
        pattern: 'Test well-defined sets & convert Roster $\\leftrightarrow$ Set-Builder',
        clue: '"Most talented", "best", or listing solutions / rule patterns',
        strategy: 'Reject opinion words; for set-builder, spot the $n$-formula and state exact bounds like $n \\in \\mathbb{N}, 1 \\le n \\le 6$.',
      },
      {
        pattern: 'Membership $\\in$ vs Subset $\\subset$ & Real Intervals',
        clue: 'Nested sets like $\\{1, 2, \\{3, 4\\}\\}$ or writing $[-3, 0)$',
        strategy: 'An inner brace $\\{3,4\\}$ is an ELEMENT ($\\in$), so it needs an extra brace $\\{\\{3,4\\}\\}$ to be a subset ($\\subset$).',
      },
    ],
    checklist: [
      'Use $\\in$ for elements and $\\subset$ strictly between two sets',
      'Translate $<, >$ to `(` `)` and $\\le, \\ge$ to `[` `]` without hesitation',
    ],
  },
  '11:1:1': {
    questionTypes: [
      {
        pattern: 'Compute $\\cup, \\cap, A - B,$ and $A\'$',
        clue: 'Explicit sets or universal set $U$ given',
        strategy: 'For $A - B$, cross out elements of $B$ from $A$; for $A\'$, take $U - A$.',
      },
      {
        pattern: 'Prove set identities (Algebraic or De Morgan’s)',
        clue: 'Show $A = B$ or $(A \\cup B)\' = A\' \\cap B\'$',
        strategy: 'Either apply Distributive / De Morgan laws step-by-step, or show $A \\subseteq B$ and $B \\subseteq A$ using an arbitrary $x$.',
      },
    ],
    checklist: [
      'Remember $A - B = A \\cap B\'$ for algebraic set proofs',
    ],
  },
  '11:2:0': {
    questionTypes: [
      {
        pattern: 'Ordered pair equality & $A \\times B$',
        clue: '$(x+1, y-2) = (3, 1)$ or $A \\times (B \\cap C)$',
        strategy: 'Equate first coordinates and second coordinates separately; total relations from $A$ to $B$ is $2^{n(A)n(B)}$.',
      },
      {
        pattern: 'Domain, Codomain & Range of Relation $R$',
        clue: 'Rule $R = \\{(x, y) : y = \\dots\\}$ on set $A$',
        strategy: 'Filter valid pairs $(x, y)$, list first elements for Domain and second elements for Range (Codomain is the full target set).',
      },
    ],
    checklist: [
      'Distinguish Range (used outputs) from Codomain (entire target set)',
    ],
  },
  '11:2:1': {
    questionTypes: [
      {
        pattern: 'Domain of rational or square-root functions',
        clue: '$f(x) = \\frac{1}{\\dots}$ or $\\sqrt{9 - x^2}$',
        strategy: 'Exclude zeroes of any denominator AND solve expression inside $\\sqrt{\\cdot} \\ge 0$.',
      },
      {
        pattern: 'Range of quadratic, modulus, or radical functions',
        clue: 'Find Range of $2 - 3x$, $x^2 + 2$, or $\\sqrt{9 - x^2}$',
        strategy: 'Start from $x^2 \\ge 0$ or $|x| \\ge 0$ and build $f(x)$ outward using inequalities.',
      },
    ],
    checklist: [
      'Remember $\\sqrt{u} \\ge 0$ always, never negative',
    ],
  },
  '11:3:0': {
    questionTypes: [
      {
        pattern: 'Degrees $\\leftrightarrow$ Radians & $l = r\\theta$',
        clue: 'Convert $-47^\\circ 30\'$ or find arc length / wheel revolutions',
        strategy: 'Convert minutes to degrees ($30\' = \\frac{1}{2}^\\circ$), multiply by $\\frac{\\pi}{180}$ for radians, and only use $l = r\\theta$ with radians.',
      },
      {
        pattern: 'Find other 5 trig ratios given one + quadrant',
        clue: '$\\cos x = -\\frac{1}{2}, x$ in Quadrant III',
        strategy: 'Compute magnitude from a right triangle, then assign $+$ or $-$ strictly from ASTC (All–Sin–Tan–Cos).',
      },
    ],
    checklist: [
      'Convert degrees to radians before using $l = r\\theta$',
      'Apply ASTC signs accurately in all four quadrants',
    ],
  },
  '11:3:1': {
    questionTypes: [
      {
        pattern: 'Prove 3-term or 4-term trig sums (Ex 3.3)',
        clue: '$\\sin x + \\sin 3x + \\sin 5x + \\sin 7x$',
        strategy: 'Pair largest + smallest angles using $C$-$D$ formulas so their average $\\frac{C+D}{2}$ matches across pairs and factors out.',
      },
      {
        pattern: 'Half-angle Misc proofs given quadrant of $x$',
        clue: 'Find $\\sin\\frac{x}{2}, \\cos\\frac{x}{2}, \\tan\\frac{x}{2}$',
        strategy: 'Halve the quadrant interval first (e.g. $90^\\circ < x < 180^\\circ \\implies 45^\\circ < \\frac{x}{2} < 90^\\circ$) to determine the sign of $\\frac{x}{2}$!',
      },
    ],
    checklist: [
      'Pick the right $\\cos 2x$ form ($1 - 2\\sin^2 x$ or $2\\cos^2 x - 1$) to cancel $+1/-1$',
    ],
  },
  '11:4:0': {
    questionTypes: [
      {
        pattern: 'Reduce powers of $i$ & write in $a + ib$ form',
        clue: '$i^{39}$ or fraction $\\frac{1+i}{1-i}$ or multiplicative inverse',
        strategy: 'Replace $i^k$ by $i^{k \\bmod 4}$; multiply numerator and denominator by the conjugate $a - ib$ to clear $i$ from below.',
      },
      {
        pattern: 'Modulus proofs like $x + iy = \\sqrt{\\frac{a+ib}{c+id}}$',
        clue: 'Prove $x^2 + y^2 = \\dots$ or $(x^2+y^2)^2 = \\dots$',
        strategy: 'Take modulus $|\\cdot|$ on both sides (or multiply the equation by its complex conjugate) to eliminate $i$ in one shot.',
      },
    ],
    checklist: [
      'Remember $i^2 = -1$, so $(a+ib)(a-ib) = a^2 + b^2$ (PLUS, not minus!)',
    ],
  },
  '11:5:0': {
    questionTypes: [
      {
        pattern: 'Solve linear inequality & graph on number line',
        clue: 'Single or double inequality like $-8 \\le 5x - 3 < 7$',
        strategy: 'Isolate $x$ cleanly; FLIP the inequality direction whenever multiplying/dividing by a negative; use closed dot `[` for $\\le/\\ge$ and open dot `(` for $</>$.',
      },
    ],
    checklist: [
      'Flip the inequality sign every time you multiply or divide by a negative number',
    ],
  },
  '11:6:0': {
    questionTypes: [
      {
        pattern: 'Slot-filling with constraints & repeating letters',
        clue: '"Even 3-digit numbers", "no repetition", or word MISSISSIPPI',
        strategy: 'Fill the most restricted slot FIRST (like units digit for even/odd), then multiply remaining choices; divide by $p!$ for repeated letters.',
      },
    ],
    checklist: [
      'Treat glued items ("vowels together") as ONE super-block, then multiply by their internal permutations',
    ],
  },
  '11:6:1': {
    questionTypes: [
      {
        pattern: 'Committee / Card selection ("at least" / "at most")',
        clue: 'Select $r$ from $n$ items with no order',
        strategy: 'Break into mutually exclusive cases, multiply counts within each case ($\\text{AND} \\to \\times$), and add across cases ($\\text{OR} \\to +$).',
      },
    ],
    checklist: [
      'Use $^nC_r = {^nC_{n-r}}$ to simplify big combinations quickly',
    ],
  },
  '11:7:0': {
    questionTypes: [
      {
        pattern: 'Expand $(a \\pm b)^n$ or evaluate $99^5, (1.01)^{1000000}$',
        clue: 'Direct expansion or numerical approximation/comparison',
        strategy: 'Rewrite $99 = 100 - 1$ or $1.01 = 1 + 0.01$, expand with $^nC_r$ alternating signs for minus.',
      },
      {
        pattern: 'Divisibility proof like $9^{n+1} - 8n - 9$ divisible by $64$',
        clue: 'Prove $A^n - Bn - C$ divisible by $k$',
        strategy: 'Write $9 = 1 + 8$, expand $(1+8)^{n+1}$ by Binomial Theorem, cancel the first two terms $1 + 8(n+1)$, and factor out $8^2 = 64$.',
      },
    ],
    checklist: [
      'Track alternating $+$ and $-$ signs cleanly in $(a - b)^n$',
    ],
  },
  '11:8:0': {
    questionTypes: [
      {
        pattern: 'G.P. $n$-th term, $S_n$, or $7 + 77 + 777 + \\dots$',
        clue: 'Constant ratio $r = a_{k+1}/a_k$',
        strategy: 'For $7+77+\\dots$, factor $7/9$ and write $99\\dots 9 = 10^k - 1$; for standard G.P., solve $ar^{n-1}$ equations by dividing them.',
      },
    ],
    checklist: [
      'Check $r = 1$ vs $r \\neq 1$ before using $\\frac{a(r^n-1)}{r-1}$',
    ],
  },
  '11:8:1': {
    questionTypes: [
      {
        pattern: 'Insert $k$ Geometric Means or use $\\text{AM} \\ge \\text{GM}$',
        clue: '"Insert GMs between $a$ and $b$" or "AM and GM of two numbers"',
        strategy: 'When inserting $k$ GMs, the second endpoint $b$ is term $(k + 2)$, so $b = a r^{k+1}$; solve for $r$ directly.',
      },
    ],
    checklist: [
      'Use $a, ar, ar^2$ (or $a/r, a, ar$ when product is given) for 3 G.P. numbers',
    ],
  },
  '11:9:0': {
    questionTypes: [
      {
        pattern: 'Slope, collinearity, or angle between two lines',
        clue: 'Given points or slopes $m_1, m_2$',
        strategy: 'Parallel $\\implies m_1 = m_2$; Perpendicular $\\implies m_1 m_2 = -1$; Acute angle $\\implies \\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
      },
    ],
    checklist: [
      'Remember vertical lines have undefined slope and horizontal lines have slope $0$',
    ],
  },
  '11:9:1': {
    questionTypes: [
      {
        pattern: 'Write line equation & convert between forms',
        clue: 'Intercepts, slope-point, or perpendicular distance from point/parallel lines',
        strategy: 'Use $y - y_1 = m(x - x_1)$ whenever you have a point + slope; use $\\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2+B^2}}$ for distance.',
      },
    ],
    checklist: [
      'Match $A, B$ coefficients before applying parallel-lines distance $\\frac{|C_1 - C_2|}{\\sqrt{A^2+B^2}}$',
    ],
  },
  '11:10:0': {
    questionTypes: [
      {
        pattern: 'Circle equation from centre/radius or completing square',
        clue: 'General form $x^2 + y^2 + 2gx + 2fy + c = 0$ or passing through points',
        strategy: 'Complete squares on $(x^2 + \\dots)$ and $(y^2 + \\dots)$ to read $(h, k)$ and $r$; remember to add the constants to BOTH sides.',
      },
    ],
    checklist: [
      'Flip signs inside $(x - h)^2 + (y - k)^2 = r^2$ when reading the centre',
    ],
  },
  '11:10:1': {
    questionTypes: [
      {
        pattern: 'Parabola, Ellipse & Hyperbola standard parameters',
        clue: 'Find focus, vertex, eccentricity, directrix, latus rectum',
        strategy: 'Match the bigger denominator $a^2$ in Ellipse ($a^2 = b^2 + c^2$) vs the POSITIVE term $a^2$ in Hyperbola ($c^2 = a^2 + b^2$).',
      },
    ],
    checklist: [
      'Never mix up $c^2 = a^2 - b^2$ (Ellipse) with $c^2 = a^2 + b^2$ (Hyperbola)',
    ],
  },
  '11:11:0': {
    questionTypes: [
      {
        pattern: 'Octants, 3D distance & collinearity',
        clue: 'Points $(x, y, z)$ in space',
        strategy: 'Determine octant from signs of $(x, y, z)$; for collinearity, simplify roots and check if $AB + BC = AC$.',
      },
    ],
    checklist: [
      'Write points on XY-plane as $(x, y, 0)$ and on Z-axis as $(0, 0, z)$',
    ],
  },
  '11:12:0': {
    questionTypes: [
      {
        pattern: 'Evaluate $\\frac{0}{0}$ algebraic or trig limits',
        clue: 'Polynomial fractions, $(1+x)^n$, or $\\frac{\\sin ax}{bx}$',
        strategy: 'Factor and cancel the $(x - a)$ hole, use $\\lim_{x\\to a}\\frac{x^n-a^n}{x-a} = na^{n-1}$, or scale $\\frac{\\sin\\theta}{\\theta} \\to 1$.',
      },
    ],
    checklist: [
      'Always plug $x = a$ first—only manipulate if it gives $\\frac{0}{0}$',
    ],
  },
  '11:12:1': {
    questionTypes: [
      {
        pattern: 'First Principle derivative & Product/Quotient rules',
        clue: '"From first principle" or differentiate product/fraction of trig/poly',
        strategy: 'First Principle uses $\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$; Quotient rule keeps denominator squared: $\\frac{vu\' - uv\'}{v^2}$.',
      },
    ],
    checklist: [
      'Keep $v u\' - u v\'$ in strict order in Quotient Rule',
    ],
  },
  '11:13:0': {
    questionTypes: [
      {
        pattern: 'Mean Deviation & Variance / SD',
        clue: 'Ungrouped or grouped frequency table',
        strategy: 'For Mean Deviation, ALWAYS take absolute values $|x_i - \\bar{x}|$; for Variance, use $\\frac{\\sum f_i x_i^2}{N} - \\bar{x}^2$ shortcut when numbers are large.',
      },
    ],
    checklist: [
      'Take positive square root of Variance to report Standard Deviation $\\sigma$',
    ],
  },
  '11:14:0': {
    questionTypes: [
      {
        pattern: 'Probability of compound events ($A \\cup B$, $A\' \\cap B\'$)',
        clue: '"At least one", "neither A nor B", or "A but not B"',
        strategy: 'Use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ and De Morgan $P(A\' \\cap B\') = 1 - P(A \\cup B)$.',
      },
    ],
    checklist: [
      'Verify all probabilities satisfy $0 \\le P(E) \\le 1$',
    ],
  },

  // ===== CLASS 12 =====
  '12:1:0': {
    questionTypes: [
      {
        pattern: 'Prove Equivalence Relation (Reflexive, Symmetric, Transitive)',
        clue: 'Relation $R$ on set $A$ or $A \\times A$',
        strategy: 'Check all 3 properties with arbitrary elements $a, b, c$ (never just numerical examples unless disproving!).',
      },
      {
        pattern: 'Test One-One (Injective) and Onto (Surjective)',
        clue: 'Function $f: A \\to B$',
        strategy: 'One-one: set $f(x_1) = f(x_2)$ and deduce $x_1 = x_2$. Onto: solve $y = f(x)$ for $x$ and verify $x \\in A$ for all $y \\in B$.',
      },
    ],
    checklist: [
      'Check the domain & codomain ($\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$) before concluding one-one/onto',
    ],
  },
  '12:2:0': {
    questionTypes: [
      {
        pattern: 'Principal value & simplifying $\\tan^{-1}$ expressions',
        clue: 'Negative inputs inside $\\cos^{-1}, \\cot^{-1}, \\sec^{-1}$ or $\\sqrt{1 - x^2}$',
        strategy: 'Use $\\pi - \\theta$ for negative inputs in $[0, \\pi]$ family; substitute $x = \\sin\\theta$ for $\\sqrt{1-x^2}$ and $x = \\tan\\theta$ for $\\sqrt{1+x^2}$.',
      },
    ],
    checklist: [
      'Confirm every final angle lies strictly inside the function’s principal value branch',
    ],
  },
  '12:3:0': {
    questionTypes: [
      {
        pattern: 'Matrix multiplication & Symmetric/Skew-symmetric split',
        clue: 'Express $A = P + Q$ or verify $(AB)^T = B^T A^T$',
        strategy: 'Multiply rows by columns carefully; split any square matrix using $P = \\frac{1}{2}(A+A^T)$ and $Q = \\frac{1}{2}(A-A^T)$.',
      },
    ],
    checklist: [
      'Remember matrix multiplication is NOT commutative ($AB \\neq BA$ in general)',
    ],
  },
  '12:4:0': {
    questionTypes: [
      {
        pattern: 'Find $A^{-1}$ and solve linear system $AX = B$',
        clue: '3-variable system or matrix equation $A^2 - 5A + 7I = O$',
        strategy: 'Check $|A| \\neq 0$, compute cofactor matrix and transpose for $\\text{adj}(A)$, then multiply $X = A^{-1}B$.',
      },
    ],
    checklist: [
      'Check cofactors’ checkerboard signs $(+ - + / - + - / + - +)$ before transposing',
    ],
  },
  '12:5:0': {
    questionTypes: [
      {
        pattern: 'Continuity at $x = c$ & Logarithmic / Parametric differentiation',
        clue: 'Piecewise function continuity, $y = x^{\\sin x}$, or $x(t), y(t)$',
        strategy: 'Continuity needs $\\text{LHL} = \\text{RHL} = f(c)$; take $\\log$ for variable exponents; compute $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ for parametric.',
      },
    ],
    checklist: [
      'When differentiating $y = u(x) + v(x)$ with variable powers, take logs on $u$ and $v$ SEPARATELY',
    ],
  },
  '12:6:0': {
    questionTypes: [
      {
        pattern: 'Rate of change, Increasing/Decreasing & Maxima/Minima',
        clue: 'Sign of $f\'(x)$ or Second Derivative Test $f\'\'(c)$',
        strategy: 'Solve $f\'(x) = 0$ for critical points; check sign intervals for monotonicity and $f\'\'(c) < 0$ (max) / $f\'\'(c) > 0$ (min).',
      },
    ],
    checklist: [
      'In word optimization problems, express the target quantity in ONE variable before differentiating',
    ],
  },
  '12:7:0': {
    questionTypes: [
      {
        pattern: 'Choose Substitution, Partial Fractions, By-Parts, or King’s Property',
        clue: 'Spot $f\'(x)$ inside integrand, factored denominator, or $[0, a]$ definite integral',
        strategy: 'Substitution if derivative appears; Partial Fractions for proper rational functions; ILATE for products; King’s $a - x$ for $[0, a]$ trig/root integrals.',
      },
    ],
    checklist: [
      'Update limits immediately whenever substituting inside a definite integral',
    ],
  },
  '12:8:0': {
    questionTypes: [
      {
        pattern: 'Area bounded by circle, ellipse, parabola, or lines',
        clue: 'Sketch curve, identify symmetry, integrate $\\int_a^b y\\,dx$',
        strategy: 'Always draw a clean rough sketch, use 2- or 4-fold symmetry, and integrate $\\sqrt{a^2 - x^2}$ accurately.',
      },
    ],
    checklist: [
      'Report areas with `sq. units` and verify answers with geometry formulas ($\pi r^2$, $\\pi ab$)',
    ],
  },
  '12:9:0': {
    questionTypes: [
      {
        pattern: 'Order/Degree, Variable Separable, Homogeneous, or Linear DE',
        clue: '$\\frac{dy}{dx} + Py = Q$ or $f(y/x)$',
        strategy: 'Separate $y\\,dy$ and $x\\,dx$ first if possible; substitute $y = vx$ if homogeneous; compute $\\text{IF} = e^{\\int P\\,dx}$ for linear DEs.',
      },
    ],
    checklist: [
      'Check if a differential equation is polynomial in derivatives before stating Degree',
    ],
  },
  '12:10:0': {
    questionTypes: [
      {
        pattern: 'Dot Product (angle/projection) vs Cross Product (normal/area)',
        clue: 'Perpendicular check or triangle/parallelogram area',
        strategy: 'Use $\\vec{a} \\cdot \\vec{b} = 0$ for perpendicularity; use $\\vec{a} \\times \\vec{b}$ to get a perpendicular vector or area ($|\\vec{a} \\times \\vec{b}|$).',
      },
    ],
    checklist: [
      'Divide by $|\\vec{c}|$ whenever asked for a UNIT vector',
    ],
  },
  '12:11:0': {
    questionTypes: [
      {
        pattern: 'Direction cosines & shortest distance between skew/parallel lines',
        clue: '3D lines $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$',
        strategy: 'Check if $\\vec{b}_1 \\parallel \\vec{b}_2$ first; for skew lines, compute $\\vec{b}_1 \\times \\vec{b}_2$ and dot with $(\\vec{a}_2 - \\vec{a}_1)$.',
      },
    ],
    checklist: [
      'Verify $l^2 + m^2 + n^2 = 1$ for direction cosines',
    ],
  },
  '12:12:0': {
    questionTypes: [
      {
        pattern: 'Graphical Corner Point Method',
        clue: 'Maximise/Minimise $Z = ax + by$ under linear inequalities',
        strategy: 'Plot boundary lines, shade feasible region using $(0, 0)$ test, find exact corner coordinates, and evaluate $Z$ in a table.',
      },
    ],
    checklist: [
      'For unbounded feasible regions, verify the open half-plane test for $Z > M$ or $Z < m$',
    ],
  },
  '12:13:0': {
    questionTypes: [
      {
        pattern: 'Conditional Probability, Independence, or Bayes’ Theorem',
        clue: '"Given that..." (conditional) or "drawn from Bag I/II given red" (Bayes)',
        strategy: 'For Bayes’, list priors $P(E_i)$ and likelihoods $P(A|E_i)$ neatly before plugging into the fraction.',
      },
    ],
    checklist: [
      'Confirm independence using $P(A \\cap B) = P(A)\\cdot P(B)$',
    ],
  },
};
