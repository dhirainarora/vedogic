import type {ChapterData} from '../../types/ncert';

export const CLASS_10_PART_2: ChapterData[] = [
  {
    number: 8,
    slug: 'introduction-to-trigonometry',
    title: 'Introduction to Trigonometry',
    unit: 'Trigonometry',
    summary:
      'Trigonometric ratios of an acute angle in a right triangle, exact values at $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$, and the three Pythagorean trigonometric identities.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Trigonometric Ratios of Complementary Angles (old Ex 8.3) dropped; Identities exercise renumbered from Ex 8.4 to Ex 8.3.',
    visualizer: 'unit-circle',
    formulas: [
      {name: 'Pythagorean Identity 1', expression: '\\sin^2 A + \\cos^2 A = 1'},
      {name: 'Pythagorean Identity 2', expression: '1 + \\tan^2 A = \\sec^2 A'},
      {name: 'Pythagorean Identity 3', expression: '1 + \\cot^2 A = \\csc^2 A'},
      {name: 'Quotient Relations', expression: '\\tan A = \\frac{\\sin A}{\\cos A}, \\quad \\cot A = \\frac{\\cos A}{\\sin A}'},
    ],
    concepts: [
      {
        title: 'Standard Angle Table ($0^\\circ$ to $90^\\circ$) & Identities',
        explanation:
          'Memorising $\\sin A$ as $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ gives all six ratios instantly.',
        table: {
          headers: ['$\\theta$', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
          rows: [
            ['$\\sin\\theta$', '$0$', '$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
            ['$\\cos\\theta$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$', '$0$'],
            ['$\\tan\\theta$', '$0$', '$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'Not defined'],
          ],
        },
      },
    ],
    exercises: [
      {
        id: '10-8-1',
        label: 'Ex 8.1',
        title: 'Exercise 8.1',
        topicSummary: 'Right-triangle trigonometric ratios',
        questions: [
          {
            id: '10-8-1-7',
            number: '7',
            question: 'If $\\cot\\theta = \\frac{7}{8}$, evaluate $\\frac{(1+\\sin\\theta)(1-\\sin\\theta)}{(1+\\cos\\theta)(1-\\cos\\theta)}$.',
            solutionFigure: 'trig-right-triangle',
            given: '$\\cot\\theta = \\frac{7}{8}$',
            formulaUsed: '$\\text{Hypotenuse}^2 = \\text{Adjacent}^2 + \\text{Opposite}^2$',
            steps: [
              '**Find triangle sides**\nLet adjacent $= 7k$ and opposite $= 8k$:\n$$\n\\begin{aligned}\n\\text{Hypotenuse} &= \\sqrt{(7k)^2 + (8k)^2} \\\\\n&= \\sqrt{49+64}\\,k = \\sqrt{113}\\,k\n\\end{aligned}\n$$',
              '$$\\sin\\theta = \\frac{8}{\\sqrt{113}}, \\; \\cos\\theta = \\frac{7}{\\sqrt{113}}$$',
              '$$\n\\begin{aligned}\n\\text{Expression} &= \\frac{1 - \\frac{64}{113}}{1 - \\frac{49}{113}} \\\\\n&= \\frac{49/113}{64/113} \\\\\n&= \\frac{49}{64}\n\\end{aligned}\n$$',
            ],
            answer: '$\\frac{49}{64}$',
            alternateSolution: {
              title: 'Method 2: Algebraic Identity Shortcut (Zero Triangle Needed)',
              whenToUse: 'Solves in 2 lines—avoids computing the hypotenuse $\\sqrt{113}$ completely!',
              steps: [
                'Use $(1-\\sin^2\\theta) = \\cos^2\\theta$ and $(1-\\cos^2\\theta) = \\sin^2\\theta$.',
                'Expression simplifies to:\n$$\\frac{1-\\sin^2\\theta}{1-\\cos^2\\theta} = \\frac{\\cos^2\\theta}{\\sin^2\\theta} = \\cot^2\\theta = \\left(\\frac{7}{8}\\right)^2 = \\frac{49}{64}$$',
              ],
            },
          },
        ],
      },
      {
        id: '10-8-2',
        label: 'Ex 8.2',
        title: 'Exercise 8.2',
        topicSummary: 'Exact values of trigonometric ratios at special angles',
        questions: [
          {
            id: '10-8-2-1',
            number: '1(i)',
            question: 'Evaluate $\\sin 60^\\circ \\cos 30^\\circ + \\sin 30^\\circ \\cos 60^\\circ$.',
            steps: [
              '**Substitute standard values**\n$$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\; \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}, \\; \\sin 30^\\circ = \\frac{1}{2}, \\; \\cos 60^\\circ = \\frac{1}{2}$$',
              '$$\\left(\\frac{\\sqrt{3}}{2}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right) = \\frac{3}{4} + \\frac{1}{4} = 1$$',
            ],
            answer: '$1$',
          },
        ],
      },
      {
        id: '10-8-3',
        label: 'Ex 8.3',
        title: 'Exercise 8.3',
        topicSummary: 'Proving fundamental trigonometric identities',
        questions: [
          {
            id: '10-8-3-4i',
            number: '4(i)',
            question: 'Prove the identity $(\\csc\\theta - \\cot\\theta)^2 = \\frac{1 - \\cos\\theta}{1 + \\cos\\theta}$.',
            given: '$\\text{LHS} = (\\csc\\theta - \\cot\\theta)^2$.',
            formulaUsed: '$\\csc\\theta = \\frac{1}{\\sin\\theta}, \\; \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}, \\; \\sin^2\\theta = 1 - \\cos^2\\theta$',
            steps: [
              '**Convert LHS to $\\sin\\theta$ and $\\cos\\theta$**\n$$\\left(\\frac{1}{\\sin\\theta} - \\frac{\\cos\\theta}{\\sin\\theta}\\right)^2 = \\frac{(1 - \\cos\\theta)^2}{\\sin^2\\theta}$$',
              'Replace:\n$$\\sin^2\\theta = 1 - \\cos^2\\theta = (1 - \\cos\\theta)(1 + \\cos\\theta)$$',
              'Cancel $(1 - \\cos\\theta)$ from numerator and denominator to obtain:\n$$\\frac{1 - \\cos\\theta}{1 + \\cos\\theta} = \\text{RHS}$$',
            ],
            answer: 'Identity proved.',
          },
          {
            id: '10-8-3-4v',
            number: '4(v)',
            question: 'Prove that $\\frac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1} = \\csc A + \\cot A$, using identity $\\csc^2 A = 1 + \\cot^2 A$.',
            given: '$\\text{LHS} = \\frac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1}$.',
            formulaUsed: '$\\csc^2 A - \\cot^2 A = (\\csc A - \\cot A)(\\csc A + \\cot A) = 1$',
            steps: [
              '**Divide numerator and denominator of LHS by $\\sin A$**\n$\\frac{\\cot A - 1 + \\csc A}{\\cot A + 1 - \\csc A}$.',
              'Replace $1$ in the numerator by:\n$$\\csc^2 A - \\cot^2 A = (\\csc A - \\cot A)(\\csc A + \\cot A)$$',
              '**Factor $(\\csc A + \\cot A)$ in numerator**\n$$(\\csc A + \\cot A)\\frac{1 - \\csc A + \\cot A}{\\cot A + 1 - \\csc A} = \\csc A + \\cot A = \\text{RHS}$$',
            ],
            answer: 'Identity proved.',
          },
        ],
      },
    ],
  },
  {
    number: 9,
    slug: 'some-applications-of-trigonometry',
    title: 'Some Applications of Trigonometry',
    unit: 'Trigonometry',
    summary:
      'Heights and distances using line of sight, angle of elevation, and angle of depression.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Ex 9.1 retained (15 core Heights & Distances problems).',
    visualizer: 'trig-heights',
    formulas: [
      {name: 'Height via Angle', expression: '\\tan\\theta = \\frac{\\text{Opposite (Height)}}{\\text{Adjacent (Distance)}}'},
      {name: 'Elevation = Depression', expression: '\\text{By alternate interior angles on horizontal lines}'},
    ],
    concepts: [
      {
        title: 'Angles of Elevation & Depression',
        explanation:
          'When looking upwards from the horizontal, the angle formed with the line of sight is the angle of elevation; looking downwards gives the angle of depression (equal to elevation from the lower point).',
      },
    ],
    exercises: [
      {
        id: '10-9-1',
        label: 'Ex 9.1',
        title: 'Exercise 9.1',
        topicSummary: 'Towers, broken trees, pedestals, and moving-observer elevation problems',
        questions: [
          {
            id: '10-9-1-2',
            number: '2',
            question: 'A tree breaks due to storm and the broken part bends so that the top of the tree touches the ground making an angle $30^\\circ$ with it. The distance between the foot of the tree to the point where the top touches the ground is $8\\text{ m}$. Find the height of the tree.',
            figure: 'broken-tree-elevation',
            given: 'Distance from foot to top on ground $= 8\\text{ m}$; angle of elevation $= 30^\\circ$.',
            formulaUsed: '$\\tan\\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}}, \\; \\cos\\theta = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}}$',
            steps: [
              'Let standing part $= h$, bent hypotenuse $= l$, and horizontal distance $= 8\\text{ m}$.',
              '$$\n\\begin{aligned}\n\\tan 30^\\circ &= \\frac{h}{8} \\\\\nh &= \\frac{8}{\\sqrt{3}}\\text{ m}\n\\end{aligned}\n$$',
              '$$\n\\begin{aligned}\n\\cos 30^\\circ &= \\frac{8}{l} \\\\\nl &= \\frac{16}{\\sqrt{3}}\\text{ m}\n\\end{aligned}\n$$',
              '$$\n\\begin{aligned}\n\\text{Total height} &= h + l \\\\\n&= \\frac{24}{\\sqrt{3}} \\\\\n&= 8\\sqrt{3}\\text{ m}\n\\end{aligned}\n$$',
            ],
            answer: '$8\\sqrt{3}\\text{ m}$',
          },
        ],
      },
    ],
  },
  {
    number: 10,
    slug: 'circles',
    title: 'Circles',
    unit: 'Geometry',
    summary:
      'Tangent to a circle perpendicular to radius at point of contact, and equal lengths of two tangents from an external point.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Ex 10.1 and Ex 10.2 retained in full.',
    visualizer: 'circle-chords',
    formulas: [
      {name: 'Theorem 10.1', expression: 'OP \\perp XY \\text{ at point of contact } P'},
      {name: 'Theorem 10.2', expression: 'PQ = PR \\text{ (tangents from external point } P)'},
    ],
    concepts: [
      {
        title: 'Tangent Theorems',
        explanation:
          'A tangent intersects a circle at exactly one point and is perpendicular to the radius through the point of contact. Tangents drawn from an external point $P$ have equal length and subtend equal angles at the centre.',
      },
    ],
    exercises: [
      {
        id: '10-10-1',
        label: 'Ex 10.1',
        title: 'Exercise 10.1',
        topicSummary: 'Tangent properties and perpendicularity to radius',
        questions: [
          {
            id: '10-10-1-3',
            number: '3',
            question: 'A tangent $PQ$ at a point $P$ of a circle of radius $5\\text{ cm}$ meets a line through the centre $O$ at a point $Q$ so that $OQ = 12\\text{ cm}$. Find length $PQ$.',
            given: 'Radius $OP = 5\\text{ cm}$, $OQ = 12\\text{ cm}$.',
            formulaUsed: 'Tangent $\\perp$ Radius at point of contact; Pythagoras’ Theorem.',
            steps: [
              'By Theorem 10.1, $\\angle OPQ = 90^\\circ$.',
              '**Apply Pythagoras in $\\triangle OPQ$**\n$$\n\\begin{aligned}\nOQ^2 &= OP^2 + PQ^2 \\\\\n12^2 &= 5^2 + PQ^2\n\\end{aligned}\n$$',
              '$$\n\\begin{aligned}\nPQ^2 &= 144 - 25 = 119 \\\\\nPQ &= \\sqrt{119}\\text{ cm}\n\\end{aligned}\n$$',
            ],
            answer: '$\\sqrt{119}\\text{ cm}$',
          },
        ],
      },
      {
        id: '10-10-2',
        label: 'Ex 10.2',
        title: 'Exercise 10.2',
        topicSummary: 'Tangents from an external point and circumscribed quadrilaterals',
        questions: [
          {
            id: '10-10-2-8',
            number: '8',
            question: 'A quadrilateral $ABCD$ is drawn to circumscribe a circle. Prove that $AB + CD = AD + BC$.',
            figure: 'circumscribed-quadrilateral',
            given: 'Quadrilateral $ABCD$ circumscribes a circle touching sides at $P, Q, R, S$.',
            formulaUsed: 'Theorem 10.2: Lengths of tangents from an external point to a circle are equal.',
            steps: [
              'Let the circle touch $AB, BC, CD, DA$ at $P, Q, R, S$ respectively.',
              '**Tangents from external vertices are equal**\n$AP=AS$, $BP=BQ$, $CR=CQ$, $DR=DS$.',
              '**Add all four**\n$$\n\\begin{aligned}\n(AP+BP) + (CR+DR) &= (AS+DS) + (BQ+CQ) \\\\\nAB + CD &= AD + BC\n\\end{aligned}\n$$',
            ],
            answer: 'Proved ($AB + CD = AD + BC$).',
          },
        ],
      },
    ],
  },
  {
    number: 11,
    slug: 'areas-related-to-circles',
    title: 'Areas Related to Circles',
    unit: 'Mensuration',
    summary:
      'Length of an arc, area of minor/major sectors, and area of circular segments.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Old Ch. 11 (Constructions) deleted; this chapter renumbered from Ch. 12 to Ch. 11, and Areas of Combinations of Figures (old Ex 12.3) dropped, leaving Ex 11.1.',
    visualizer: 'circle-chords',
    formulas: [
      {name: 'Length of Arc', expression: 'L = \\frac{\\theta}{360^\\circ} \\times 2\\pi r'},
      {name: 'Area of Sector', expression: 'A_{\\text{sector}} = \\frac{\\theta}{360^\\circ} \\times \\pi r^2'},
      {name: 'Area of Segment', expression: 'A_{\\text{segment}} = A_{\\text{sector}} - \\frac{1}{2}r^2\\sin\\theta'},
    ],
    concepts: [
      {
        title: 'Sectors and Segments of a Circle',
        explanation:
          'A sector is bounded by two radii and an arc; a segment is bounded by a chord and an arc. Subtract the area of the central triangle from the sector area to get the minor segment area.',
      },
    ],
    exercises: [
      {
        id: '10-11-1',
        label: 'Ex 11.1',
        title: 'Exercise 11.1',
        topicSummary: 'Clock hands, sectors, and circular segments',
        questions: [
          {
            id: '10-11-1-3',
            number: '3',
            question: 'The length of the minute hand of a clock is $14\\text{ cm}$. Find the area swept by the minute hand in $5$ minutes.',
            given: 'Radius $r = 14\\text{ cm}$, time interval $= 5\\text{ min}$.',
            formulaUsed: '$\\text{Area of sector} = \\frac{\\theta}{360^\\circ} \\pi r^2$',
            steps: [
              'Minute hand sweeps $360^\\circ$ in $60$ minutes, so in $5$ minutes:\n$$\\theta = \\frac{360^\\circ}{60} \\times 5 = 30^\\circ$$',
              '$$\n\\begin{aligned}\n\\text{Area swept} &= \\frac{\\theta}{360^\\circ}\\pi r^2 \\\\\n&= \\frac{30}{360} \\times \\frac{22}{7} \\times 14 \\times 14 \\\\\n&= \\frac{154}{3}\\text{ cm}^2\n\\end{aligned}\n$$',
            ],
            answer: '$\\frac{154}{3}\\text{ cm}^2$',
          },
          {
            id: '10-11-1-4',
            number: '4',
            question: 'A chord of a circle of radius $10\\text{ cm}$ subtends a right angle at the centre. Find the area of the corresponding minor segment (use $\\pi = 3.14$).',
            solutionFigure: 'circle-sector-segment',
            given: 'Radius $r = 10\\text{ cm}$, central angle $\\theta = 90^\\circ$, $\\pi = 3.14$.',
            formulaUsed: '$\\text{Area of minor segment} = \\text{Area of minor sector} - \\text{Area of } \\triangle AOB$',
            steps: [
              '$$\\text{Minor sector area } (\\theta = 90^\\circ) = \\frac{90}{360} \\times 3.14 \\times 10^2 = 78.5\\text{ cm}^2$$',
              '$$\\text{Right triangle area} = \\frac{1}{2} \\times 10 \\times 10 = 50\\text{ cm}^2$$',
              'Minor segment area $= 78.5 - 50 = 28.5\\text{ cm}^2$.',
            ],
            answer: '$28.5\\text{ cm}^2$',
          },
        ],
      },
    ],
  },
  {
    number: 12,
    slug: 'surface-areas-and-volumes',
    title: 'Surface Areas and Volumes',
    unit: 'Mensuration',
    summary:
      'Surface areas and volumes of combinations of standard solids (cubes, cuboids, cylinders, cones, spheres, hemispheres).',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 13 to Ch. 12. Conversion of solid shapes (old Ex 13.3) and Frustum of a Cone (old Ex 13.4) dropped; Ex 12.1 & Ex 12.2 retained.',
    visualizer: 'mensuration-3d',
    formulas: [
      {name: 'Cylinder CSA / Vol', expression: '2\\pi rh, \\quad \\pi r^2 h'},
      {name: 'Cone CSA / Vol', expression: '\\pi r l, \\quad \\frac{1}{3}\\pi r^2 h'},
      {name: 'Hemisphere CSA / Vol', expression: '2\\pi r^2, \\quad \\frac{2}{3}\\pi r^3'},
    ],
    concepts: [
      {
        title: 'Surface Area & Volume of Combined Solids',
        explanation:
          'Total volume of a composite solid is always the direct sum of component volumes. For surface area, sum ONLY the exposed outer surfaces—exclude hidden interfaces glued inside!',
      },
    ],
    exercises: [
      {
        id: '10-12-1',
        label: 'Ex 12.1',
        title: 'Exercise 12.1',
        topicSummary: 'Surface areas of combined solids',
        questions: [
          {
            id: '10-12-1-6',
            number: '6',
            question: 'A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is $14\\text{ mm}$ and the diameter is $5\\text{ mm}$. Find its surface area.',
            figure: 'capsule-cylinder-hemispheres',
            given: 'Total capsule length $= 14\\text{ mm}$, diameter $= 5\\text{ mm}$ ($r = 2.5\\text{ mm}$).',
            formulaUsed: '$\\text{Surface Area} = 2\\pi r h + 2(2\\pi r^2) = 2\\pi r(h + 2r)$',
            steps: [
              'Radius $r = 2.5\\text{ mm}$. Two hemispheres take up $2r = 5\\text{ mm}$, so cylinder length $h = 14 - 5 = 9\\text{ mm}$.',
              '$$\n\\begin{aligned}\n\\text{Surface area} &= \\text{CSA(cylinder)} + 2 \\times \\text{CSA(hemisphere)} \\\\\n&= 2\\pi r h + 4\\pi r^2 \\\\\n&= 2\\pi r(h + 2r)\n\\end{aligned}\n$$',
              '$$= 2 \\times \\frac{22}{7} \\times 2.5 \\times 14 = 220\\text{ mm}^2$$',
            ],
            answer: '$220\\text{ mm}^2$',
          },
        ],
      },
      {
        id: '10-12-2',
        label: 'Ex 12.2',
        title: 'Exercise 12.2',
        topicSummary: 'Volumes of combinations of solids',
        questions: [
          {
            id: '10-12-2-1',
            number: '1',
            question: 'A solid is in the shape of a cone standing on a hemisphere with both radii equal to $1\\text{ cm}$ and height of the cone equal to its radius. Find the volume of the solid in terms of $\\pi$.',
            given: '$r = 1\\text{ cm}$, cone height $h = 1\\text{ cm}$.',
            formulaUsed: '$V = \\frac{1}{3}\\pi r^2 h + \\frac{2}{3}\\pi r^3$',
            steps: [
              'Given $r = 1\\text{ cm}$ and cone height $h = r = 1\\text{ cm}$.',
              '$$\\text{Total Volume} = V_{\\text{cone}} + V_{\\text{hemisphere}} = \\frac{1}{3}\\pi r^2 h + \\frac{2}{3}\\pi r^3$$',
              '$$= \\frac{1}{3}\\pi(1)^2(1) + \\frac{2}{3}\\pi(1)^3 = \\pi\\text{ cm}^3$$',
            ],
            answer: '$\\pi\\text{ cm}^3$',
          },
        ],
      },
    ],
  },
  {
    number: 13,
    slug: 'statistics',
    title: 'Statistics',
    unit: 'Statistics and Probability',
    summary:
      'Mean of grouped data (Direct, Assumed Mean, Step-Deviation), Mode, and Median of grouped frequency distributions.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 14 to Ch. 13. Cumulative Frequency Graph / Ogive (old Ex 14.4) removed; Ex 13.1–13.3 retained.',
    visualizer: 'statistics',
    formulas: [
      {name: 'Assumed Mean Method', expression: '\\bar{x} = a + \\frac{\\sum f_i d_i}{\\sum f_i}'},
      {name: 'Mode (Grouped)', expression: '\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h'},
      {name: 'Median (Grouped)', expression: '\\text{Median} = l + \\left(\\frac{\\frac{n}{2} - cf}{f}\\right)h'},
      {name: 'Empirical Relation', expression: '3\\text{Median} = \\text{Mode} + 2\\text{Mean}'},
    ],
    concepts: [
      {
        title: 'Mean, Mode, and Median of Grouped Data',
        explanation:
          'Grouped mean has three methods giving the exact same answer: Direct ($\\sum f_i x_i / \\sum f_i$), Assumed Mean ($d_i = x_i - a$), and Step-Deviation ($u_i = \\frac{x_i - a}{h}$), which drastically shrinks arithmetic on large class marks.',
      },
    ],
    exercises: [
      {
        id: '10-13-1',
        label: 'Ex 13.1',
        title: 'Exercise 13.1',
        topicSummary: 'Mean of grouped data (Direct, Assumed Mean & Step-Deviation)',
        questions: [
          {
            id: '10-13-1-2',
            number: '2',
            question: 'Daily wages of $50$ workers are distributed in intervals $500\\text{–}520$ ($12$), $520\\text{–}540$ ($14$), $540\\text{–}560$ ($8$), $560\\text{–}580$ ($6$), $580\\text{–}600$ ($10$). Find the mean daily wages.',
            given: 'Total workers $\\sum f_i = 50$, class width $h = 20$.',
            formulaUsed: 'Step-Deviation Method: $\\bar{x} = a + h\\frac{\\sum f_i u_i}{\\sum f_i}$',
            steps: [
              '**Class marks $x_i$**\n$510, 530, 550, 570, 590$. Choose assumed mean $a = 550$, width $h = 20$.',
              '**Compute $u_i = \\frac{x_i - 550}{20}$**\n$-2, -1, 0, 1, 2$.',
              '$$\\sum f_i u_i = 12(-2) + 14(-1) + 8(0) + 6(1) + 10(2) = -12$$',
              'Mean $= a + h\\frac{\\sum f_i u_i}{\\sum f_i} = 550 + 20\\left(\\frac{-12}{50}\\right) = 550 - 4.8 =$ ₹$545.20$.',
            ],
            answer: '₹$545.20$',
            alternateSolution: {
              title: 'Method 2: Direct Method ($\\sum f_i x_i / \\sum f_i$)',
              whenToUse: 'Straightforward when you have plenty of time and want zero sign mistakes.',
              steps: [
                '**Multiply each $f_i x_i$**\n$$12(510)+14(530)+8(550)+6(570)+10(590) = 6120+7420+4400+3420+5900 = 27260$$',
                '**Divide by total workers $\\sum f_i = 50$**\n$\\bar{x} = \\frac{27260}{50} =$ ₹$545.20$.',
              ],
            },
          },
        ],
      },
      {
        id: '10-13-2',
        label: 'Ex 13.2',
        title: 'Exercise 13.2',
        topicSummary: 'Mode of grouped frequency distributions',
        questions: [
          {
            id: '10-13-2-1',
            number: '1',
            question: 'Ages of patients in a hospital: $5\\text{–}15$ ($6$), $15\\text{–}25$ ($11$), $25\\text{–}35$ ($21$), $35\\text{–}45$ ($23$), $45\\text{–}55$ ($14$), $55\\text{–}65$ ($5$). Find the mode.',
            given: 'Modal class $35\\text{–}45$ ($f_1 = 23, \\; f_0 = 21, \\; f_2 = 14, \\; h = 10$).',
            formulaUsed: '$\\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h$',
            steps: [
              '**Modal class (highest frequency $23$) is $35\\text{–}45$**\n$$l = 35, \\; h = 10, \\; f_1 = 23, \\; f_0 = 21, \\; f_2 = 14$$',
              '$$\n\\begin{aligned}\n\\text{Mode} &= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h \\\\\n&= 35 + \\frac{23 - 21}{46 - 21 - 14} \\times 10 \\\\\n&= 35 + \\frac{20}{11} \\approx 36.8\\text{ years}\n\\end{aligned}\n$$',
            ],
            answer: '$36.8\\text{ years}$',
          },
        ],
      },
      {
        id: '10-13-3',
        label: 'Ex 13.3',
        title: 'Exercise 13.3',
        topicSummary: 'Median of grouped data & missing frequencies',
        questions: [
          {
            id: '10-13-3-2',
            number: '2',
            question: 'If the median of a distribution of $n = 60$ items is $28.5$, with median class $20\\text{–}30$ ($f = 20$) and cumulative frequency before it equal to $5 + x$, find $x$ (and $y$ given $45 + x + y = 60$).',
            given: '$n = 60$, $\\text{Median} = 28.5$, median class $20\\text{–}30$ ($l = 20, \\; f = 20, \\; h = 10, \\; cf = 5 + x$).',
            formulaUsed: '$\\text{Median} = l + \\frac{\\frac{n}{2} - cf}{f} \\times h$',
            steps: [
              'Apply $\\text{Median} = l + \\frac{\\frac{n}{2} - cf}{f} \\times h$ with $l = 20, \\; h = 10, \\; n/2 = 30$:',
              '$$\n\\begin{aligned}\n28.5 &= 20 + \\frac{30 - (5 + x)}{20} \\times 10 \\\\\n8.5 &= \\frac{25 - x}{2} \\\\\n17 &= 25 - x \\\\\nx &= 8\n\\end{aligned}\n$$',
              'Substitute into total frequency:\n$$\n\\begin{aligned}\n45 + 8 + y &= 60 \\\\\ny &= 7\n\\end{aligned}\n$$',
            ],
            answer: '$x = 8, \\; y = 7$',
          },
        ],
      },
    ],
  },
  {
    number: 14,
    slug: 'probability',
    title: 'Probability',
    unit: 'Statistics and Probability',
    summary:
      'Theoretical (classical) probability, elementary events, sure/impossible events, complementary events $P(E) + P(\\bar{E}) = 1$, dice, coins, and playing cards.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 15 to Ch. 14; Ex 14.1 retained in full.',
    visualizer: 'probability',
    formulas: [
      {name: 'Theoretical Probability', expression: 'P(E) = \\frac{\\text{Favourable outcomes}}{\\text{Total equally likely outcomes}}'},
      {name: 'Range & Complement', expression: '0 \\le P(E) \\le 1, \\quad P(\\bar{E}) = 1 - P(E)'},
    ],
    concepts: [
      {
        title: 'Equally Likely Outcomes, Cards & Dice',
        explanation:
          'A standard deck has $52$ cards: $4$ suits of $13$ cards ($26$ red Hearts/Diamonds, $26$ black Spades/Clubs) and $12$ face cards ($4$ J, $4$ Q, $4$ K).',
      },
    ],
    exercises: [
      {
        id: '10-14-1',
        label: 'Ex 14.1',
        title: 'Exercise 14.1',
        topicSummary: 'Coins, dice, marbles, defective bulbs, and playing cards',
        questions: [
          {
            id: '10-14-1-14',
            number: '14',
            question: 'One card is drawn from a well-shuffled deck of $52$ cards. Find probability of getting: (i) a king of red colour, (ii) a face card, (iii) the jack of hearts.',
            steps: [
              'Total outcomes $n(S) = 52$.',
              '**Part (i)**\nThere are $2$ red kings (hearts & diamonds): $P = \\frac{2}{52} = \\frac{1}{26}$.',
              '**Part (ii)**\nThere are $12$ face cards ($4$ J, $4$ Q, $4$ K): $P = \\frac{12}{52} = \\frac{3}{13}$.',
              '**Part (iii)**\nOnly $1$ jack of hearts: $P = \\frac{1}{52}$.',
            ],
            answer: '(i) $\\frac{1}{26}$, (ii) $\\frac{3}{13}$, (iii) $\\frac{1}{52}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find the probability of drawing a king of red colour.',
                given: 'Total number of cards $n(S) = 52$.',
                formulaUsed: '$P(E) = \\frac{\\text{Number of favourable outcomes}}{\\text{Total number of outcomes}}$',
                steps: [
                  '**Count red kings in a standard $52$-card deck**\nThere are $2$ red suits (Hearts and Diamonds), each containing $1$ King, so favourable outcomes $= 2$.',
                  '**Compute probability**\n$$P(\\text{red king}) = \\frac{2}{52} = \\frac{1}{26}$$',
                ],
                answer: '$\\frac{1}{26}$',
              },
              {
                label: '(ii)',
                prompt: 'Find the probability of drawing a face card.',
                given: 'Total number of cards $n(S) = 52$.',
                formulaUsed: '$P(E) = \\frac{n(E)}{n(S)}$',
                steps: [
                  '**Count face cards across all $4$ suits**\nEach of the $4$ suits (Spades, Clubs, Hearts, Diamonds) has $3$ face cards (Jack, Queen, King), so total face cards $= 4 \\times 3 = 12$.',
                  '**Compute probability**\n$$P(\\text{face card}) = \\frac{12}{52} = \\frac{3}{13}$$',
                ],
                answer: '$\\frac{3}{13}$',
              },
              {
                label: '(iii)',
                prompt: 'Find the probability of drawing the jack of hearts.',
                given: 'Total number of cards $n(S) = 52$.',
                formulaUsed: '$P(E) = \\frac{n(E)}{n(S)}$',
                steps: [
                  '**Count Jacks of Hearts**\nThere is exactly $1$ Jack of Hearts in a standard deck of $52$ cards.',
                  '**Compute probability**\n$$P(\\text{jack of hearts}) = \\frac{1}{52}$$',
                ],
                answer: '$\\frac{1}{52}$',
              },
            ],
          },
          {
            id: '10-14-1-24',
            number: '24',
            question: 'A die is thrown twice. What is the probability that $5$ will not come up either time?',
            given: 'Two throws of a fair $6$-sided die ($n(S) = 36$).',
            formulaUsed: '$P(E) = \\frac{n(E)}{n(S)}$',
            steps: [
              'Total outcomes for two die throws $= 6 \\times 6 = 36$.',
              'Each throw must be from $\\{1, 2, 3, 4, 6\\}$ ($5$ choices).',
              '$$\n\\begin{aligned}\n\\text{Favourable outcomes} &= 5 \\times 5 = 25 \\\\\nP(\\text{no } 5) &= \\frac{25}{36}\n\\end{aligned}\n$$',
            ],
            answer: '$\\frac{25}{36}$',
            alternateSolution: {
              title: 'Method 2: Complement Method for Two Dice',
              whenToUse: 'Great check when counting "at least once" vs "never".',
              steps: [
                '**Outcomes where $5$ appears at least once**\n$(5,1..6)$ [6] $+ (1..4,5), (6,5)$ [5] $= 11$.',
                'So:\n$$P(\\text{no } 5) = 1 - \\frac{11}{36} = \\frac{25}{36}$$',
              ],
            },
          },
        ],
      },
    ],
  },
];
