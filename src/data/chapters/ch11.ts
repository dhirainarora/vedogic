import type {ChapterData} from '../../types/ncert';

export const CHAPTER_11: ChapterData = {
  number: 11,
  slug: 'three-dimensional-geometry',
  title: 'Introduction to Three Dimensional Geometry',
  unit: 'Coordinate Geometry',
  summary:
    'Complete rationalised NCERT coverage of 3D coordinate axes and planes, octant signs, coordinates of points in space, and the 3D distance formula.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Renumbered from Ch. 12 to Ch. 11. Section formula in 3D (old Ex 12.3) has been dropped.',
  visualizer: 'axes-3d',
  formulas: [
    {name: '3D Distance Formula', expression: 'PQ = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}'},
    {name: 'Distance from Origin', expression: 'OP = \\sqrt{x^2 + y^2 + z^2}'},
    {name: '$XY$-Plane Equation', expression: 'z = 0'},
    {name: '$YZ$-Plane Equation', expression: 'x = 0'},
    {name: '$ZX$-Plane Equation', expression: 'y = 0'},
  ],
  concepts: [
    {
      title: 'Coordinate Axes, Planes & The Eight Octants',
      explanation:
        'Three mutually perpendicular axes ($X\'OX, Y\'OY, Z\'OZ$) intersect at the origin $O(0,0,0)$ and define three coordinate planes dividing space into 8 octants.',
      table: {
        headers: ['Octant', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'],
        rows: [
          ['$x$', '$+$', '$-$', '$-$', '$+$', '$+$', '$-$', '$-$', '$+$'],
          ['$y$', '$+$', '$+$', '$-$', '$-$', '$+$', '$+$', '$-$', '$-$'],
          ['$z$', '$+$', '$+$', '$+$', '$+$', '$-$', '$-$', '$-$', '$-$'],
        ],
      },
    },
  ],
  exercises: [
    {
      id: '11-1',
      label: 'Ex 11.1',
      title: 'Exercise 11.1',
      topicSummary: 'All 4 Questions: Axes, coordinate planes, and octant sign rules in 3D space',
      questions: [
        {
          id: '11-1-1',
          number: '1',
          question: 'A point lies on the $x$-axis. What are its $y$-coordinate and $z$-coordinates?',
          steps: [
            'Every point on the $x$-axis has zero perpendicular distance from both the $XY$-plane and the $XZ$-plane.',
            'Therefore its coordinates take the form $(x, 0, 0)$, meaning both $y = 0$ and $z = 0$.',
          ],
          answer: 'Both $y$-coordinate and $z$-coordinate are $0$.',
        },
        {
          id: '11-1-2',
          number: '2',
          question: 'A point lies in the $XZ$-plane. What can you say about its $y$-coordinate?',
          steps: [
            'Any point on the $XZ$-plane has zero offset along the $y$-axis.',
            'Hence its coordinates have the form $(x, 0, z)$, so its $y$-coordinate is $0$.',
          ],
          answer: 'Its $y$-coordinate is $0$.',
        },
        {
          id: '11-1-3',
          number: '3',
          question: 'Name the octants in which the following points lie: $(1, 2, 3), (4, -2, 3), (4, -2, -5), (4, 2, -5), (-4, 2, -5), (-4, 2, 5), (-3, -1, 6), (2, -4, -7)$.',
          steps: [
            '**Recall octant sign tuples $(x, y, z)$**\nI $(+,+,+)$, II $(-,+,+)$, III $(-,-,+)$, IV $(+,-,+)$, V $(+,+,-)$, VI $(-,+,-)$, VII $(-,-,-)$, VIII $(+,-,-)$.',
            '**$(1, 2, 3)$**\n$(+, +, +) \\implies$ Octant I; $(4, -2, 3)$: $(+, -, +) \\implies$ Octant IV.',
            '**$(4, -2, -5)$**\n$(+, -, -) \\implies$ Octant VIII; $(4, 2, -5)$: $(+, +, -) \\implies$ Octant V.',
            '**$(-4, 2, -5)$**\n$(-, +, -) \\implies$ Octant VI; $(-4, 2, 5)$: $(-, +, +) \\implies$ Octant II.',
            '**$(-3, -1, 6)$**\n$(-, -, +) \\implies$ Octant III; $(2, -4, -7)$: $(+, -, -) \\implies$ Octant VIII.',
          ],
          answer: 'I, IV, VIII, V, VI, II, III, VIII respectively',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the octant of the point $(1, 2, 3)$.',
              given: '$x = 1 > 0, \\; y = 2 > 0, \\; z = 3 > 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nAll three coordinates are positive: $(+, +, +)$.',
                '**Match with the 8 octants**\nSign $(+, +, +)$ lies in **Octant I**.',
              ],
              answer: 'Octant I',
            },
            {
              label: '(ii)',
              prompt: 'Find the octant of the point $(4, -2, 3)$.',
              given: '$x = 4 > 0, \\; y = -2 < 0, \\; z = 3 > 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(+, -, +)$ ($z > 0$, upper half-space).',
                '**Match with the 8 octants**\nIn the upper half ($z > 0$), $(+, -, +)$ corresponds to **Octant IV**.',
              ],
              answer: 'Octant IV',
            },
            {
              label: '(iii)',
              prompt: 'Find the octant of the point $(4, -2, -5)$.',
              given: '$x = 4 > 0, \\; y = -2 < 0, \\; z = -5 < 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(+, -, -)$ ($z < 0$, lower half-space).',
                '**Match with the 8 octants**\nJust below Octant IV ($z < 0$) is **Octant VIII**.',
              ],
              answer: 'Octant VIII',
            },
            {
              label: '(iv)',
              prompt: 'Find the octant of the point $(4, 2, -5)$.',
              given: '$x = 4 > 0, \\; y = 2 > 0, \\; z = -5 < 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(+, +, -)$.',
                '**Match with the 8 octants**\nDirectly below Octant I ($z < 0$) is **Octant V**.',
              ],
              answer: 'Octant V',
            },
            {
              label: '(v)',
              prompt: 'Find the octant of the point $(-4, 2, -5)$.',
              given: '$x = -4 < 0, \\; y = 2 > 0, \\; z = -5 < 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(-, +, -)$.',
                '**Match with the 8 octants**\nDirectly below Octant II ($z < 0$) is **Octant VI**.',
              ],
              answer: 'Octant VI',
            },
            {
              label: '(vi)',
              prompt: 'Find the octant of the point $(-4, 2, 5)$.',
              given: '$x = -4 < 0, \\; y = 2 > 0, \\; z = 5 > 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(-, +, +)$.',
                '**Match with the 8 octants**\nIn the upper half-space ($z > 0$), $(-, +, +)$ is **Octant II**.',
              ],
              answer: 'Octant II',
            },
            {
              label: '(vii)',
              prompt: 'Find the octant of the point $(-3, -1, 6)$.',
              given: '$x = -3 < 0, \\; y = -1 < 0, \\; z = 6 > 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(-, -, +)$.',
                '**Match with the 8 octants**\nIn the upper half-space ($z > 0$), $(-, -, +)$ is **Octant III**.',
              ],
              answer: 'Octant III',
            },
            {
              label: '(viii)',
              prompt: 'Find the octant of the point $(2, -4, -7)$.',
              given: '$x = 2 > 0, \\; y = -4 < 0, \\; z = -7 < 0$.',
              steps: [
                '**Check sign pattern $(x, y, z)$**\nSign tuple is $(+, -, -)$.',
                '**Match with the 8 octants**\n$(+, -, -)$ corresponds to **Octant VIII**.',
              ],
              answer: 'Octant VIII',
            },
          ],
        },
        {
          id: '11-1-4',
          number: '4',
          question: 'Fill in the blanks: (i) The $x$-axis and $y$-axis taken together determine a plane known as ____. (ii) Coordinates of points in the $XY$-plane are of the form ____. (iii) Coordinate planes divide the space into ____ octants.',
          steps: [
            '**Part (i)**\n$x$-axis and $y$-axis span the $XY$-plane.',
            '**Part (ii)**\nIn the $XY$-plane, $z = 0$, so points have the form $(x, y, 0)$.',
            '**Part (iii)**\nThe three mutually perpendicular coordinate planes divide space into $8$ octants.',
          ],
          answer: '(i) $XY$-plane, (ii) $(x, y, 0)$, (iii) eight',
          subParts: [
            {
              label: '(i)',
              prompt: 'The $x$-axis and $y$-axis taken together determine a plane known as ____.',
              steps: [
                '**Identify the coordinate plane spanned by $X\'OX$ and $Y\'OY$**\nAny plane containing both the $x$-axis and the $y$-axis is called the $XY$-plane.',
                '**Write the fill-in-the-blank answer**\n$XY$-plane.',
              ],
              answer: '$XY$-plane',
            },
            {
              label: '(ii)',
              prompt: 'Coordinates of points in the $XY$-plane are of the form ____.',
              steps: [
                '**Check the height ($z$-coordinate) on the $XY$-plane**\nEvery point lying in the $XY$-plane has zero perpendicular distance from it, so $z = 0$.',
                '**Write the general ordered triple**\n$(x, y, 0)$.',
              ],
              answer: '$(x, y, 0)$',
            },
            {
              label: '(iii)',
              prompt: 'Coordinate planes divide the space into ____ octants.',
              steps: [
                '**Count the regions formed by the 3 perpendicular planes**\nThe $XY$-, $YZ$-, and $ZX$-planes intersect at right angles at the origin.',
                '**Determine total compartments**\nEach of the $3$ coordinates $(x, y, z)$ has $2$ sign choices ($+$ or $-$), giving $2 \\times 2 \\times 2 = 8$ octants.',
              ],
              answer: 'eight ($8$)',
            },
          ],
        },
      ],
    },
    {
      id: '11-2',
      label: 'Ex 11.2',
      title: 'Exercise 11.2',
      topicSummary: 'All 5 Questions: 3D distance formula, collinearity, triangles, parallelograms & locus',
      questions: [
        {
          id: '11-2-1',
          number: '1',
          question: 'Find the distance between the pairs of points: (i) $(2, 3, 5)$ and $(4, 3, 1)$, (ii) $(-3, 7, 2)$ and $(2, 4, -1)$, (iii) $(-1, 3, -4)$ and $(1, -3, 4)$, (iv) $(2, -1, 3)$ and $(-2, 1, 3)$.',
          steps: [
            'Apply $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$:',
            '**Part (i)**\n$$\\sqrt{(4-2)^2 + (3-3)^2 + (1-5)^2} = \\sqrt{4 + 0 + 16} = \\sqrt{20} = 2\\sqrt{5}$$',
            '**Part (ii)**\n$$\\sqrt{(2+3)^2 + (4-7)^2 + (-1-2)^2} = \\sqrt{25 + 9 + 9} = \\sqrt{43}$$',
            '**Part (iii)**\n$$\\sqrt{(1+1)^2 + (-3-3)^2 + (4+4)^2} = \\sqrt{4 + 36 + 64} = \\sqrt{104} = 2\\sqrt{26}$$',
            '**Part (iv)**\n$$\\sqrt{(-2-2)^2 + (1+1)^2 + (3-3)^2} = \\sqrt{16 + 4 + 0} = \\sqrt{20} = 2\\sqrt{5}$$',
          ],
          answer: '(i) $2\\sqrt{5}$, (ii) $\\sqrt{43}$, (iii) $2\\sqrt{26}$, (iv) $2\\sqrt{5}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the distance between $(2, 3, 5)$ and $(4, 3, 1)$.',
              given: '$P(2, 3, 5)$ and $Q(4, 3, 1)$.',
              formulaUsed: '$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$',
              steps: [
                '**Substitute coordinates into the 3D distance formula**\n$$PQ = \\sqrt{(4 - 2)^2 + (3 - 3)^2 + (1 - 5)^2}$$',
                '**Evaluate squares and add**\n$$PQ = \\sqrt{2^2 + 0^2 + (-4)^2} = \\sqrt{4 + 0 + 16} = \\sqrt{20}$$',
                '**Simplify radical**\n$$PQ = \\sqrt{4 \\times 5} = 2\\sqrt{5}$$',
              ],
              answer: '$2\\sqrt{5}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the distance between $(-3, 7, 2)$ and $(2, 4, -1)$.',
              given: '$P(-3, 7, 2)$ and $Q(2, 4, -1)$.',
              formulaUsed: '$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$',
              steps: [
                '**Substitute coordinates into the 3D distance formula**\n$$PQ = \\sqrt{(2 - (-3))^2 + (4 - 7)^2 + (-1 - 2)^2}$$',
                '**Simplify differences and square**\n$$PQ = \\sqrt{5^2 + (-3)^2 + (-3)^2} = \\sqrt{25 + 9 + 9} = \\sqrt{43}$$',
              ],
              answer: '$\\sqrt{43}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the distance between $(-1, 3, -4)$ and $(1, -3, 4)$.',
              given: '$P(-1, 3, -4)$ and $Q(1, -3, 4)$.',
              formulaUsed: '$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$',
              steps: [
                '**Substitute coordinates into the 3D distance formula**\n$$PQ = \\sqrt{(1 - (-1))^2 + (-3 - 3)^2 + (4 - (-4))^2}$$',
                '**Square and sum**\n$$PQ = \\sqrt{2^2 + (-6)^2 + 8^2} = \\sqrt{4 + 36 + 64} = \\sqrt{104}$$',
                '**Simplify radical**\n$$PQ = \\sqrt{4 \\times 26} = 2\\sqrt{26}$$',
              ],
              answer: '$2\\sqrt{26}$',
            },
            {
              label: '(iv)',
              prompt: 'Find the distance between $(2, -1, 3)$ and $(-2, 1, 3)$.',
              given: '$P(2, -1, 3)$ and $Q(-2, 1, 3)$.',
              formulaUsed: '$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$',
              steps: [
                '**Substitute coordinates into the 3D distance formula**\n$$PQ = \\sqrt{(-2 - 2)^2 + (1 - (-1))^2 + (3 - 3)^2}$$',
                '**Square and simplify**\n$$PQ = \\sqrt{(-4)^2 + 2^2 + 0^2} = \\sqrt{16 + 4} = \\sqrt{20} = 2\\sqrt{5}$$',
              ],
              answer: '$2\\sqrt{5}$',
            },
          ],
        },
        {
          id: '11-2-2',
          number: '2',
          question: 'Show that the points $(-2, 3, 5), (1, 2, 3),$ and $(7, 0, -1)$ are collinear.',
          steps: [
            'Let $P(-2, 3, 5), Q(1, 2, 3), R(7, 0, -1)$. Compute pairwise distances:',
            '$$PQ = \\sqrt{(1+2)^2 + (2-3)^2 + (3-5)^2} = \\sqrt{9 + 1 + 4} = \\sqrt{14}$$',
            '$$QR = \\sqrt{(7-1)^2 + (0-2)^2 + (-1-3)^2} = \\sqrt{36 + 4 + 16} = \\sqrt{56} = 2\\sqrt{14}$$',
            '$$PR = \\sqrt{(7+2)^2 + (0-3)^2 + (-1-5)^2} = \\sqrt{81 + 9 + 36} = \\sqrt{126} = 3\\sqrt{14}$$',
            'Since $PQ + QR = \\sqrt{14} + 2\\sqrt{14} = 3\\sqrt{14} = PR$, the points are collinear.',
          ],
          answer: 'Collinear since $PQ + QR = PR = 3\\sqrt{14}$.',
        },
        {
          id: '11-2-3',
          number: '3',
          question: 'Verify that: (i) $(0, 7, -10), (1, 6, -6), (4, 9, -6)$ are vertices of an isosceles triangle; (ii) $(0, 7, 10), (-1, 6, 6), (-4, 9, 6)$ form a right triangle; (iii) $(-1, 2, 1), (1, -2, 5), (4, -7, 8), (2, -3, 4)$ form a parallelogram.',
          steps: [
            '**Part (i)**\n$AB = \\sqrt{1 + 1 + 16} = 3\\sqrt{2}$, $BC = \\sqrt{9 + 9 + 0} = 3\\sqrt{2}$, $AC = \\sqrt{16 + 4 + 16} = 6$. Since $AB = BC$, $\\triangle ABC$ is isosceles.',
            '**Part (ii)**\n$AB^2 = 1 + 1 + 16 = 18$, $BC^2 = 9 + 9 + 0 = 18$, $AC^2 = 16 + 4 + 16 = 36$. Since $AB^2 + BC^2 = 36 = AC^2$, it is right-angled at $B$.',
            '**Part (iii)**\n$AB = \\sqrt{4+16+16} = 6$ and $CD = \\sqrt{4+16+16} = 6$; $BC = \\sqrt{9+25+9} = \\sqrt{43}$ and $DA = \\sqrt{9+25+9} = \\sqrt{43}$. Equal opposite sides (and unequal diagonals $AC \\neq BD$) confirm a parallelogram.',
          ],
          answer: 'All three geometric properties verified by 3D distance formula.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Verify that $(0, 7, -10), (1, 6, -6), (4, 9, -6)$ are vertices of an isosceles triangle.',
              given: 'Let $A(0, 7, -10)$, $B(1, 6, -6)$, and $C(4, 9, -6)$.',
              formulaUsed: '3D distance formula $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$',
              steps: [
                '**Calculate side lengths $AB$, $BC$, and $AC$**\n$$\\begin{aligned} AB &= \\sqrt{(1-0)^2 + (6-7)^2 + (-6+10)^2} = \\sqrt{1 + 1 + 16} = \\sqrt{18} = 3\\sqrt{2} \\\\ BC &= \\sqrt{(4-1)^2 + (9-6)^2 + (-6+6)^2} = \\sqrt{9 + 9 + 0} = \\sqrt{18} = 3\\sqrt{2} \\\\ AC &= \\sqrt{(4-0)^2 + (9-7)^2 + (-6+10)^2} = \\sqrt{16 + 4 + 16} = \\sqrt{36} = 6 \\end{aligned}$$',
                '**Check isosceles condition**\nSince $AB = BC = 3\\sqrt{2}$ (two sides are equal) and $AB + BC = 6\\sqrt{2} > 6 = AC$, $\\triangle ABC$ is an isosceles triangle.',
              ],
              answer: 'Verified: $AB = BC = 3\\sqrt{2}$, so $\\triangle ABC$ is isosceles.',
            },
            {
              label: '(ii)',
              prompt: 'Verify that $(0, 7, 10), (-1, 6, 6), (-4, 9, 6)$ are vertices of a right-angled triangle.',
              given: 'Let $A(0, 7, 10)$, $B(-1, 6, 6)$, and $C(-4, 9, 6)$.',
              formulaUsed: 'Converse of Pythagoras Theorem: $AB^2 + BC^2 = AC^2$',
              steps: [
                '**Calculate squared side lengths $AB^2$, $BC^2$, and $AC^2$**\n$$\\begin{aligned} AB^2 &= (-1 - 0)^2 + (6 - 7)^2 + (6 - 10)^2 = 1 + 1 + 16 = 18 \\\\ BC^2 &= (-4 + 1)^2 + (9 - 6)^2 + (6 - 6)^2 = 9 + 9 + 0 = 18 \\\\ AC^2 &= (-4 - 0)^2 + (9 - 7)^2 + (6 - 10)^2 = 16 + 4 + 16 = 36 \\end{aligned}$$',
                '**Verify Pythagoras Theorem**\n$$AB^2 + BC^2 = 18 + 18 = 36 = AC^2$$\nThus $\\triangle ABC$ is right-angled at $B$.',
              ],
              answer: 'Verified: $AB^2 + BC^2 = 36 = AC^2$, right triangle at $B$.',
            },
            {
              label: '(iii)',
              prompt: 'Verify that $(-1, 2, 1), (1, -2, 5), (4, -7, 8), (2, -3, 4)$ are vertices of a parallelogram.',
              given: 'Let $A(-1, 2, 1)$, $B(1, -2, 5)$, $C(4, -7, 8)$, and $D(2, -3, 4)$.',
              formulaUsed: 'Mid-point formula (or opposite sides equal & diagonals unequal)',
              steps: [
                '**Compute lengths of opposite sides $AB$ and $CD$**\n$$\\begin{aligned} AB &= \\sqrt{(1+1)^2 + (-2-2)^2 + (5-1)^2} = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6 \\\\ CD &= \\sqrt{(2-4)^2 + (-3+7)^2 + (4-8)^2} = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6 \\end{aligned}$$',
                '**Compute lengths of opposite sides $BC$ and $DA$**\n$$\\begin{aligned} BC &= \\sqrt{(4-1)^2 + (-7+2)^2 + (8-5)^2} = \\sqrt{9 + 25 + 9} = \\sqrt{43} \\\\ DA &= \\sqrt{(-1-2)^2 + (2+3)^2 + (1-4)^2} = \\sqrt{9 + 25 + 9} = \\sqrt{43} \\end{aligned}$$',
                '**Confirm diagonals are not equal (not a rectangle) and opposite sides are equal**\nSince $AB = CD = 6$ and $BC = DA = \\sqrt{43}$ (and mid-points of $AC$ and $BD$ coincide at $\\left(\\frac{3}{2}, -\\frac{5}{2}, \\frac{9}{2}\\right)$), $ABCD$ is a parallelogram.',
              ],
              answer: 'Verified: $AB = CD = 6$ and $BC = DA = \\sqrt{43}$, forming a parallelogram.',
            },
          ],
        },
        {
          id: '11-2-4',
          number: '4',
          question: 'Find the equation of the set of points which are equidistant from the points $(1, 2, 3)$ and $(3, 2, -1)$.',
          steps: [
            'Let $P(x, y, z)$ be equidistant from $A(1, 2, 3)$ and $B(3, 2, -1)$, so $PA^2 = PB^2$.',
            '$$(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = (x - 3)^2 + (y - 2)^2 + (z + 1)^2$$',
            '**Cancel $(y - 2)^2$ and expand**\n$$x^2 - 2x + 1 + z^2 - 6z + 9 = x^2 - 6x + 9 + z^2 + 2z + 1$$',
            '**Simplify**\n$$\n\\begin{aligned}\n4x - 8z &= 0 \\\\\nx - 2z &= 0\n\\end{aligned}\n$$',
          ],
          answer: '$x - 2z = 0$',
        },
        {
          id: '11-2-5',
          number: '5',
          question: 'Find the equation of the set of points $P$, the sum of whose distances from $A(4, 0, 0)$ and $B(-4, 0, 0)$ is equal to $10$.',
          steps: [
            'Let $P(x, y, z)$ satisfy:\n$$\n\\begin{aligned}\nPA + PB &= 10 \\\\\n\\sqrt{(x - 4)^2 + y^2 + z^2} &= 10 - \\sqrt{(x + 4)^2 + y^2 + z^2}\n\\end{aligned}\n$$',
            '**Square both sides**\n$$(x - 4)^2 + y^2 + z^2 = 100 - 20\\sqrt{(x + 4)^2 + y^2 + z^2} + (x + 4)^2 + y^2 + z^2$$',
            '**Simplify**\n$$\n\\begin{aligned}\n-16x - 100 &= -20\\sqrt{(x + 4)^2 + y^2 + z^2} \\\\\n4x + 25 &= 5\\sqrt{(x + 4)^2 + y^2 + z^2}\n\\end{aligned}\n$$',
            '**Square again**\n$$\n\\begin{aligned}\n16x^2 + 200x + 625 &= 25(x^2 + 8x + 16 + y^2 + z^2) \\\\\n9x^2 + 25y^2 + 25z^2 &= 225\n\\end{aligned}\n$$',
          ],
          answer: '$9x^2 + 25y^2 + 25z^2 = 225$',
        },
      ],
    },
    {
      id: '11-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 11 (Rationalised)',
      topicSummary: 'All 4 Questions: Parallelogram vertex, medians, centroid, and points on coordinate axis',
      questions: [
        {
          id: '11-m-1',
          number: '1',
          question: 'Three vertices of a parallelogram $ABCD$ are $A(3, -1, 2), B(1, 2, -4),$ and $C(-1, 1, 2)$. Find the coordinates of the fourth vertex $D$.',
          steps: [
            'Let $D = (x, y, z)$. In parallelogram $ABCD$, diagonals $AC$ and $BD$ bisect each other.',
            'Mid-point of:\n$$AC = \\left(\\frac{3 - 1}{2}, \\frac{-1 + 1}{2}, \\frac{2 + 2}{2}\\right) = (1, 0, 2)$$',
            'Equate to mid-point of $BD = \\left(\\frac{1 + x}{2}, \\frac{2 + y}{2}, \\frac{-4 + z}{2}\\right)$:',
            '**Equate corresponding coordinates**\n$$\n\\begin{aligned}\n\\frac{1+x}{2} &= 1 \\implies x = 1 \\\\\n\\frac{2+y}{2} &= 0 \\implies y = -2 \\\\\n\\frac{-4+z}{2} &= 2 \\implies z = 8\n\\end{aligned}\n$$',
          ],
          answer: '$D(1, -2, 8)$',
        },
        {
          id: '11-m-2',
          number: '2',
          question: 'Find the lengths of the medians of the triangle with vertices $A(0, 0, 6), B(0, 4, 0),$ and $C(6, 0, 0)$.',
          steps: [
            '**Mid-points of opposite sides**\n$D$ (of $BC$) $= (3, 2, 0)$, $E$ (of $AC$) $= (3, 0, 3)$, $F$ (of $AB$) $= (0, 2, 3)$.',
            '$$AD = \\sqrt{(3 - 0)^2 + (2 - 0)^2 + (0 - 6)^2} = \\sqrt{9 + 4 + 36} = \\sqrt{49} = 7$$',
            '$$BE = \\sqrt{(3 - 0)^2 + (0 - 4)^2 + (3 - 0)^2} = \\sqrt{9 + 16 + 9} = \\sqrt{34}$$',
            '$$CF = \\sqrt{(0 - 6)^2 + (2 - 0)^2 + (3 - 0)^2} = \\sqrt{36 + 4 + 9} = \\sqrt{49} = 7$$',
          ],
          answer: '$7, \\; \\sqrt{34}, \\; 7$',
        },
        {
          id: '11-m-3',
          number: '3',
          question: 'If the origin is the centroid of $\\triangle PQR$ with vertices $P(2a, 2, 6), Q(-4, 3b, -10),$ and $R(8, 14, 2c)$, find the values of $a, b,$ and $c$.',
          steps: [
            '**Centroid formula**\n$$\\left(\\frac{x_1+x_2+x_3}{3}, \\frac{y_1+y_2+y_3}{3}, \\frac{z_1+z_2+z_3}{3}\\right) = (0, 0, 0)$$',
            '$$\n\\begin{aligned}\n\\frac{2a - 4 + 8}{3} &= 0 \\\\\n2a + 4 &= 0 \\\\\na &= -2\n\\end{aligned}\n$$',
            '$$\n\\begin{aligned}\n\\frac{2 + 3b + 14}{3} &= 0 \\\\\n3b + 16 &= 0 \\\\\nb &= -\\frac{16}{3}\n\\end{aligned}\n$$',
            '$$\n\\begin{aligned}\n\\frac{6 - 10 + 2c}{3} &= 0 \\\\\n2c - 4 &= 0 \\\\\nc &= 2\n\\end{aligned}\n$$',
          ],
          answer: '$a = -2, \\; b = -\\frac{16}{3}, \\; c = 2$',
        },
        {
          id: '11-m-4',
          number: '4',
          question: 'If $A$ and $B$ be the points $(3, 4, 5)$ and $(-1, 3, -7)$ respectively, find the equation of the set of points $P$ such that $PA^2 + PB^2 = k^2$ (or find points on $y$-axis at distance $5\\sqrt{2}$ from $P(3, -2, 5)$).',
          steps: [
            '**For $PA^2 + PB^2 = k^2$ with $P(x, y, z)$**\n$$[(x-3)^2 + (y-4)^2 + (z-5)^2] + [(x+1)^2 + (y-3)^2 + (z+7)^2] = k^2$$',
            '**Simplify**\n$$\n\\begin{aligned}\n2x^2 + 2y^2 + 2z^2 - 4x - 14y + 4z + 109 &= k^2 \\\\\nx^2 + y^2 + z^2 - 2x - 7y + 2z &= \\frac{k^2 - 109}{2}\n\\end{aligned}\n$$',
            'Also for point $(0, y, 0)$ on $y$-axis at distance $5\\sqrt{2}$ from $(3, -2, 5)$:\n$$\n\\begin{aligned}\n3^2 + (y+2)^2 + 5^2 &= 50 \\\\\n(y+2)^2 &= 16 \\\\\ny &= 2\n\\end{aligned}\n$$\nor $-6$.',
          ],
          answer: '$x^2+y^2+z^2-2x-7y+2z = \\frac{k^2-109}{2}$; $y$-axis points: $(0, 2, 0)$ and $(0, -6, 0)$',
        },
      ],
    },
  ],
};
