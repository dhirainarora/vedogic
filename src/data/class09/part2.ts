import type {ChapterData} from '../../types/ncert';

export const CLASS_09_PART_2: ChapterData[] = [
  {
    number: 7,
    slug: 'triangles',
    title: 'Triangles',
    unit: 'Geometry',
    summary:
      'Congruence of triangles (SAS, ASA, AAS, SSS, RHS) and properties of isosceles triangles.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Inequalities in a Triangle (Section 7.6 & old Ex 7.4) dropped; Ex 7.1 to Ex 7.3 retained.',
    visualizer: 'triangle-angles',
    formulas: [
      {name: 'Congruence Criteria', expression: '\\text{SAS, ASA, AAS, SSS, RHS}'},
      {name: 'Isosceles Property', expression: 'AB = AC \\iff \\angle B = \\angle C'},
    ],
    concepts: [
      {
        title: 'Triangle Congruence & CPCT',
        explanation:
          'Two triangles are congruent ($\\triangle ABC \\cong \\triangle PQR$) when corresponding sides and angles are equal. Once proved via SAS, ASA, AAS, SSS, or RHS, remaining parts match by CPCT (Corresponding Parts of Congruent Triangles).',
      },
    ],
    exercises: [
      {
        id: '9-7-1',
        label: 'Ex 7.1',
        title: 'Exercise 7.1',
        topicSummary: 'SAS and ASA triangle congruence proofs',
        questions: [
          {
            id: '9-7-1-1',
            number: '1',
            question: 'In quadrilateral $ACBD$, $AC = AD$ and $AB$ bisects $\\angle A$. Show that $\\triangle ABC \\cong \\triangle ABD$. What can you say about $BC$ and $BD$?',
            steps: [
              '**In $\\triangle ABC$ and $\\triangle ABD$**\n$AC = AD$ (given).',
              '$\\angle CAB = \\angle DAB$ (since $AB$ bisects $\\angle A$).',
              '$AB = AB$ (common side). By SAS congruence, $\\triangle ABC \\cong \\triangle ABD$.',
              'By CPCT, $BC = BD$ (they are of equal length).',
            ],
            answer: '$\\triangle ABC \\cong \\triangle ABD$ (SAS); $BC = BD$ (CPCT).',
          },
        ],
      },
      {
        id: '9-7-2',
        label: 'Ex 7.2',
        title: 'Exercise 7.2',
        topicSummary: 'Properties of isosceles triangles and equal angles opposite equal sides',
        questions: [
          {
            id: '9-7-2-1',
            number: '1',
            question: 'In an isosceles triangle $ABC$ with $AB = AC$, the bisectors of $\\angle B$ and $\\angle C$ intersect each other at $O$. Join $A$ to $O$. Show that (i) $OB = OC$ (ii) $AO$ bisects $\\angle A$.',
            figure: 'isosceles-angle-bisectors',
            steps: [
              'Since $AB = AC$,\n$$\n\\begin{aligned}\n\\angle B &= \\angle C \\\\\n\\frac{1}{2}\\angle B &= \\frac{1}{2}\\angle C \\\\\n\\angle OBC &= \\angle OCB\n\\end{aligned}\n$$',
              'Sides opposite equal angles in $\\triangle OBC$ are equal, so $OB = OC$.',
              '**In $\\triangle AOB$ and $\\triangle AOC$**\n$AB = AC$, $OB = OC$, and $\\angle ABO = \\angle ACO$.',
              'By SAS,\n$$\n\\begin{gathered}\n\\triangle AOB \\cong \\triangle AOC \\\\\n\\angle BAO = \\angle CAO\n\\end{gathered}\n$$\n(CPCT). Thus $AO$ bisects $\\angle A$.',
            ],
            answer: 'Proved via isosceles base angles and SAS congruence.',
            subParts: [
              {
                label: '(i)',
                prompt: 'Show that $OB = OC$.',
                given: '$\\triangle ABC$ with $AB = AC$; $OB$ bisects $\\angle B$ and $OC$ bisects $\\angle C$.',
                formulaUsed: 'Angles opposite equal sides are equal; sides opposite equal angles are equal.',
                steps: [
                  '**Use isosceles property in $\\triangle ABC$**\nSince $AB = AC$, the angles opposite to them are equal:\n$$\\angle ABC = \\angle ACB$$',
                  '**Take halves using angle bisectors**\nDividing both sides by $2$:\n$$\\frac{1}{2}\\angle ABC = \\frac{1}{2}\\angle ACB \\implies \\angle OBC = \\angle OCB$$',
                  '**Apply converse in $\\triangle OBC$**\nSides opposite equal angles of $\\triangle OBC$ are equal, therefore:\n$$OB = OC$$',
                ],
                answer: 'Proved: $OB = OC$.',
              },
              {
                label: '(ii)',
                prompt: 'Show that $AO$ bisects $\\angle A$.',
                given: '$AB = AC$, $OB = OC$ (from part (i)), and $OB, OC$ bisect $\\angle B, \\angle C$.',
                formulaUsed: 'SAS congruence criterion and CPCT (Corresponding Parts of Congruent Triangles).',
                steps: [
                  '**Match equal halves of $\\angle B$ and $\\angle C$**\nSince $\\angle B = \\angle C$ and $OB, OC$ are bisectors:\n$$\\angle ABO = \\frac{1}{2}\\angle B = \\frac{1}{2}\\angle C = \\angle ACO$$',
                  '**Compare $\\triangle AOB$ and $\\triangle AOC$**\n$AB = AC$ (given), $\\angle ABO = \\angle ACO$ (proved above), and $OB = OC$ (from part (i)).',
                  '**Conclude by SAS and CPCT**\nBy SAS congruence, $\\triangle AOB \\cong \\triangle AOC$. By CPCT, $\\angle BAO = \\angle CAO$, which proves that $AO$ bisects $\\angle A$.',
                ],
                answer: 'Proved: $AO$ bisects $\\angle A$.',
                alternateSolution: {
                  title: 'Method 2: SSS Congruence Criterion',
                  whenToUse: 'Uses the common side $AO = AO$ directly after $OB = OC$ is proved.',
                  steps: [
                    '**Compare $\\triangle AOB$ and $\\triangle AOC$**\n$AB = AC$ (given), $OB = OC$ (from part (i)), and $AO = AO$ (common side).',
                    '**Apply SSS congruence**\n$\\triangle AOB \\cong \\triangle AOC \\implies \\angle BAO = \\angle CAO$ (CPCT), so $AO$ bisects $\\angle A$.',
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        id: '9-7-3',
        label: 'Ex 7.3',
        title: 'Exercise 7.3',
        topicSummary: 'SSS and RHS congruence criteria in overlapping triangles',
        questions: [
          {
            id: '9-7-3-4',
            number: '4',
            question: '$BE$ and $CF$ are two equal altitudes of $\\triangle ABC$. Using RHS congruence rule, prove that $\\triangle ABC$ is isosceles.',
            steps: [
              '**In right triangles $\\triangle BEC$ and $\\triangle CFB$**\n$$\\angle BEC = \\angle CFB = 90^\\circ$$',
              'Hypotenuse $BC = CB$ (common) and altitude $BE = CF$ (given).',
              'By RHS congruence,\n$$\n\\begin{gathered}\n\\triangle BEC \\cong \\triangle CFB \\\\\n\\angle BCE = \\angle CBF\n\\end{gathered}\n$$\n(CPCT).',
              'Since $\\angle B = \\angle C$, sides opposite them are equal ($AB = AC$). Hence $\\triangle ABC$ is isosceles.',
            ],
            answer: 'Proved: $\\triangle ABC$ is isosceles ($AB = AC$).',
          },
        ],
      },
    ],
  },
  {
    number: 8,
    slug: 'quadrilaterals',
    title: 'Quadrilaterals',
    unit: 'Geometry',
    summary:
      'Properties of parallelograms, rectangles, rhombuses, squares, and the Mid-point Theorem.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Old Chapter 9 (Areas of Parallelograms and Triangles) deleted; Quadrilaterals Ex 8.1 & Ex 8.2 retained.',
    visualizer: 'circle-chords',
    formulas: [
      {name: 'Angle Sum', expression: '\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ'},
      {name: 'Mid-Point Theorem', expression: 'EF \\parallel BC \\; \\text{and} \\; EF = \\frac{1}{2}BC'},
    ],
    concepts: [
      {
        title: 'Parallelogram Properties & Mid-Point Theorem',
        explanation:
          'In a parallelogram, opposite sides and opposite angles are equal, and diagonals bisect each other. By the Mid-point Theorem, the segment joining mid-points of two sides of a triangle is parallel to the third side and half its length.',
      },
    ],
    exercises: [
      {
        id: '9-8-1',
        label: 'Ex 8.1',
        title: 'Exercise 8.1',
        topicSummary: 'Diagonals of parallelograms, rectangles, and rhombuses',
        questions: [
          {
            id: '9-8-1-1',
            number: '1',
            question: 'If the diagonals of a parallelogram are equal, show that it is a rectangle.',
            steps: [
              'Let $ABCD$ be a parallelogram with $AC = BD$. Compare $\\triangle ABC$ and $\\triangle BAD$:',
              '$AB = BA$ (common), $BC = AD$ (opposite sides of parallelogram), $AC = BD$ (given).',
              'By SSS congruence,\n$$\n\\begin{gathered}\n\\triangle ABC \\cong \\triangle BAD \\\\\n\\angle A = \\angle B\n\\end{gathered}\n$$\n(CPCT).',
              'Since co-interior angles $\\angle A + \\angle B = 180^\\circ$, $\\angle A = \\angle B = 90^\\circ$. Hence $ABCD$ is a rectangle.',
            ],
            answer: 'Proved via SSS congruence and co-interior angles summing to $180^\\circ$.',
          },
        ],
      },
      {
        id: '9-8-2',
        label: 'Ex 8.2',
        title: 'Exercise 8.2',
        topicSummary: 'Applications of the Mid-point Theorem in quadrilaterals',
        questions: [
          {
            id: '9-8-2-1',
            number: '1',
            question: '$ABCD$ is a quadrilateral in which $P, Q, R, S$ are mid-points of sides $AB, BC, CD, DA$. $AC$ is a diagonal. Show that $SR \\parallel AC$ and $SR = \\frac{1}{2}AC$, and $PQRS$ is a parallelogram.',
            figure: 'midpoint-quadrilateral',
            steps: [
              'In $\\triangle ADC$, $S$ and $R$ are mid-points of $AD$ and:\n$$\n\\begin{gathered}\nDC \\\\\nSR \\parallel AC\n\\end{gathered}\n$$\nand $SR = \\frac{1}{2}AC$ (Mid-point Theorem).',
              'Similarly in $\\triangle ABC$, $P$ and $Q$ are mid-points of $AB$ and:\n$$\n\\begin{gathered}\nBC \\\\\nPQ \\parallel AC\n\\end{gathered}\n$$\nand $PQ = \\frac{1}{2}AC$.',
              'Hence $PQ \\parallel SR$ and $PQ = SR$. Since one pair of opposite sides is equal and parallel, $PQRS$ is a parallelogram.',
            ],
            answer: 'Proved via Mid-point Theorem on $\\triangle ADC$ and $\\triangle ABC$.',
          },
        ],
      },
    ],
  },
  {
    number: 9,
    slug: 'circles',
    title: 'Circles',
    unit: 'Geometry',
    summary:
      'Angle subtended by a chord at the centre, perpendicular from centre to chord, angles in the same segment, and cyclic quadrilaterals.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 10 to Ch. 9 (old Constructions chapter removed). Ex 9.1–9.3 retained.',
    visualizer: 'circle-chords',
    formulas: [
      {name: 'Central vs Inscribed Angle', expression: '\\angle AOB = 2 \\angle ACB'},
      {name: 'Angle in Semicircle', expression: '\\angle ACB = 90^\\circ'},
      {name: 'Cyclic Quadrilateral', expression: '\\angle A + \\angle C = 180^\\circ'},
    ],
    concepts: [
      {
        title: 'Chords & Cyclic Quadrilaterals',
        explanation:
          'Equal chords subtend equal angles at the centre and are equidistant from the centre. The angle subtended by an arc at the centre is double the angle subtended by it on the remaining part of the circle. Opposite angles of a cyclic quadrilateral sum to $180^\\circ$.',
      },
    ],
    exercises: [
      {
        id: '9-9-1',
        label: 'Ex 9.1',
        title: 'Exercise 9.1',
        topicSummary: 'Equal chords subtend equal angles at the centre',
        questions: [
          {
            id: '9-9-1-1',
            number: '1',
            question: 'Recall that two circles are congruent if they have the same radii. Prove that equal chords of congruent circles subtend equal angles at their centres.',
            steps: [
              'Let two congruent circles with centres $O$ and $O\'$ (radius $r$) have equal chords $AB = CD$.',
              '**Compare $\\triangle AOB$ and $\\triangle CO\'D$**\n$OA = O\'C = r$, $OB = O\'D = r$, and $AB = CD$ (given).',
              'By SSS congruence,\n$$\n\\begin{gathered}\n\\triangle AOB \\cong \\triangle CO\'D \\\\\n\\angle AOB = \\angle CO\'D\n\\end{gathered}\n$$\n(CPCT).',
            ],
            answer: 'Proved using SSS congruence.',
          },
        ],
      },
      {
        id: '9-9-2',
        label: 'Ex 9.2',
        title: 'Exercise 9.2',
        topicSummary: 'Intersecting chords and equidistant chords from centre',
        questions: [
          {
            id: '9-9-2-2',
            number: '2',
            question: 'If two equal chords of a circle intersect within the circle, prove that the segments of one chord are equal to corresponding segments of the other chord.',
            steps: [
              'Draw perpendiculars $OM \\perp AB$ and $ON \\perp CD$ from centre $O$, and join $OE$ to intersection $E$.',
              'Since $AB = CD$, $OM = ON$ (equal chords are equidistant from centre) and $AM = MB = CN = ND$.',
              '**In right $\\triangle OME$ and $\\triangle ONE$**\n$OE = OE$,\n$$\n\\begin{gathered}\nOM = ON \\\\\n\\triangle OME \\cong \\triangle ONE\n\\end{gathered}\n$$\n(RHS), so $ME = NE$.',
              'Adding $AM = CN$ gives $AE = CE$, and subtracting from $AB = CD$ gives $BE = DE$.',
            ],
            answer: 'Proved via RHS congruence ($AE = CE$ and $BE = DE$).',
          },
        ],
      },
      {
        id: '9-9-3',
        label: 'Ex 9.3',
        title: 'Exercise 9.3',
        topicSummary: 'Angles in the same segment & cyclic quadrilaterals',
        questions: [
          {
            id: '9-9-3-1',
            number: '1',
            question: 'Points $A, B, C$ lie on a circle with centre $O$ such that $\\angle BOC = 30^\\circ$ and $\\angle AOB = 60^\\circ$. If $D$ is a point on the circle other than arc $ABC$, find $\\angle ADC$.',
            figure: 'circle-central-inscribed',
            steps: [
              'Total central angle subtended by arc $ABC$ is:\n$$\\angle AOC = \\angle AOB + \\angle BOC = 60^\\circ + 30^\\circ = 90^\\circ$$',
              'Inscribed angle:\n$$\\angle ADC = \\frac{1}{2} \\angle AOC = \\frac{1}{2}(90^\\circ) = 45^\\circ$$',
            ],
            answer: '$45^\\circ$',
          },
          {
            id: '9-9-3-5',
            number: '5',
            question: 'In a cyclic figure, $A, B, C, D$ lie on a circle and diagonals $AC, BD$ intersect at $E$. If $\\angle BEC = 130^\\circ$ and $\\angle ECD = 20^\\circ$, find $\\angle BAC$.',
            steps: [
              '**By linear pair on straight line $BD$**\n$$\\angle DEC = 180^\\circ - 130^\\circ = 50^\\circ$$',
              '**In $\\triangle ECD$**\n$$\\angle EDC = 180^\\circ - (50^\\circ + 20^\\circ) = 110^\\circ$$',
              '**Angles in the same segment are equal**\n$$\\angle BAC = \\angle BDC = 110^\\circ$$',
            ],
            answer: '$110^\\circ$',
          },
        ],
      },
    ],
  },
  {
    number: 10,
    slug: 'herons-formula',
    title: 'Heron’s Formula',
    unit: 'Mensuration',
    summary:
      'Calculating the area of any triangle directly from its three side lengths $a, b, c$ via the semi-perimeter $s$.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 12 to Ch. 10. Applications to quadrilaterals (old Ex 12.2) removed; Ex 10.1 retained.',
    visualizer: 'heron-triangle',
    formulas: [
      {name: 'Semi-perimeter', expression: 's = \\frac{a + b + c}{2}'},
      {name: 'Heron’s Area', expression: '\\Delta = \\sqrt{s(s - a)(s - b)(s - c)}'},
      {name: 'Equilateral Triangle', expression: '\\Delta = \\frac{\\sqrt{3}}{4}a^2'},
    ],
    concepts: [
      {
        title: 'Area of a Triangle by Heron’s Formula',
        explanation:
          'When only the three sides $a, b, c$ are known (and height is unknown), compute semi-perimeter $s = \\frac{a+b+c}{2}$ and evaluate $\\sqrt{s(s-a)(s-b)(s-c)}$.',
      },
    ],
    exercises: [
      {
        id: '9-10-1',
        label: 'Ex 10.1',
        title: 'Exercise 10.1',
        topicSummary: 'Signal boards, side ratios, and triangular wall/park areas',
        questions: [
          {
            id: '9-10-1-1',
            number: '1',
            question: 'A traffic signal board, indicating "SCHOOL AHEAD", is an equilateral triangle with side $a$. Find the area using Heron’s formula. If its perimeter is $180\\text{ cm}$, what will be the area?',
            figure: 'equilateral-signal-board',
            steps: [
              'Here:\n$$s = \\frac{a + a + a}{2} = \\frac{3a}{2}$$\nTherefore, $s - a = \\frac{a}{2}$.',
              '$$\\text{Area} = \\sqrt{\\frac{3a}{2}\\left(\\frac{a}{2}\\right)^3} = \\frac{\\sqrt{3}}{4}a^2$$',
              'For perimeter $180\\text{ cm}$,\n$$\n\\begin{aligned}\n3a &= 180 \\\\\na &= 60\\text{ cm}\n\\end{aligned}\n$$',
              '$$\\text{Area} = \\frac{\\sqrt{3}}{4}(60)^2 = 900\\sqrt{3}\\text{ cm}^2$$',
            ],
            answer: '$\\frac{\\sqrt{3}}{4}a^2$; for $180\\text{ cm}$ perimeter, $900\\sqrt{3}\\text{ cm}^2$.',
            alternateSolution: {
              title: 'Method 2: Altitude via Pythagoras + $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$',
              whenToUse: 'Useful to cross-check Heron’s formula on equilateral or isosceles triangles.',
              steps: [
                'Drop perpendicular from apex to base $60\\text{ cm}$, bisecting it into $30\\text{ cm}$ segments.',
                'Height:\n$$h = \\sqrt{60^2 - 30^2} = \\sqrt{2700} = 30\\sqrt{3}\\text{ cm}$$',
                '$$\\text{Area} = \\frac{1}{2} \\times 60 \\times 30\\sqrt{3} = 900\\sqrt{3}\\text{ cm}^2$$',
              ],
            },
          },
          {
            id: '9-10-1-4',
            number: '4',
            question: 'Find the area of a triangle two sides of which are $18\\text{ cm}$ and $10\\text{ cm}$ and the perimeter is $42\\text{ cm}$.',
            steps: [
              'Third side $c = 42 - (18 + 10) = 14\\text{ cm}$.',
              'Semi-perimeter $s = \\frac{42}{2} = 21\\text{ cm}$.',
              '$$\n\\begin{aligned}\n\\text{Area} &= \\sqrt{21(21 - 18)(21 - 10)(21 - 14)} \\\\\n&= \\sqrt{21 \\times 3 \\times 11 \\times 7} \\\\\n&= 21\\sqrt{11}\\text{ cm}^2\n\\end{aligned}\n$$',
            ],
            answer: '$21\\sqrt{11}\\text{ cm}^2$',
          },
        ],
      },
    ],
  },
  {
    number: 11,
    slug: 'surface-areas-and-volumes',
    title: 'Surface Areas and Volumes',
    unit: 'Mensuration',
    summary:
      'Curved and total surface areas and volumes of right circular cones, spheres, and hemispheres.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 13 to Ch. 11. Cuboids, cubes, and cylinders removed; Cone, Sphere, and Hemisphere retained as Ex 11.1–11.4.',
    visualizer: 'mensuration-3d',
    formulas: [
      {name: 'Slant Height of Cone', expression: 'l = \\sqrt{r^2 + h^2}'},
      {name: 'Cone CSA & Volume', expression: '\\text{CSA} = \\pi r l, \\quad V = \\frac{1}{3}\\pi r^2 h'},
      {name: 'Sphere SA & Volume', expression: '\\text{SA} = 4\\pi r^2, \\quad V = \\frac{4}{3}\\pi r^3'},
      {name: 'Hemisphere TSA & Volume', expression: '\\text{TSA} = 3\\pi r^2, \\quad V = \\frac{2}{3}\\pi r^3'},
    ],
    concepts: [
      {
        title: 'Cones, Spheres, and Hemispheres',
        explanation:
          'A right circular cone has radius $r$, vertical height $h$, and slant height $l = \\sqrt{r^2+h^2}$. A solid hemisphere adds its flat circular base ($\\pi r^2$) to its curved area ($2\\pi r^2$) giving TSA $= 3\\pi r^2$.',
      },
    ],
    exercises: [
      {
        id: '9-11-1',
        label: 'Ex 11.1',
        title: 'Exercise 11.1',
        topicSummary: 'Curved and total surface area of a right circular cone',
        questions: [
          {
            id: '9-11-1-1',
            number: '1',
            question: 'Diameter of the base of a cone is $10.5\\text{ cm}$ and its slant height is $10\\text{ cm}$. Find its curved surface area.',
            figure: 'cone-dimensions',
            steps: [
              'Radius $r = \\frac{10.5}{2} = 5.25\\text{ cm}$, slant height $l = 10\\text{ cm}$.',
              '$$\\text{CSA} = \\pi r l = \\frac{22}{7} \\times 5.25 \\times 10 = 22 \\times 0.75 \\times 10 = 165\\text{ cm}^2$$',
            ],
            answer: '$165\\text{ cm}^2$',
          },
        ],
      },
      {
        id: '9-11-2',
        label: 'Ex 11.2',
        title: 'Exercise 11.2',
        topicSummary: 'Surface area of spheres and hemispheres',
        questions: [
          {
            id: '9-11-2-1',
            number: '1(i)',
            question: 'Find the surface area of a sphere of radius $10.5\\text{ cm}$.',
            steps: [
              'Surface area of sphere $= 4\\pi r^2$.',
              '$$= 4 \\times \\frac{22}{7} \\times 10.5 \\times 10.5 = 4 \\times 22 \\times 1.5 \\times 10.5 = 1386\\text{ cm}^2$$',
            ],
            answer: '$1386\\text{ cm}^2$',
          },
        ],
      },
      {
        id: '9-11-3',
        label: 'Ex 11.3',
        title: 'Exercise 11.3',
        topicSummary: 'Volume of a right circular cone',
        questions: [
          {
            id: '9-11-3-1',
            number: '1(i)',
            question: 'Find the volume of the right circular cone with radius $6\\text{ cm}$ and height $7\\text{ cm}$.',
            steps: [
              'Volume of cone $V = \\frac{1}{3}\\pi r^2 h$.',
              '$$= \\frac{1}{3} \\times \\frac{22}{7} \\times 6^2 \\times 7 = \\frac{1}{3} \\times 22 \\times 36 = 264\\text{ cm}^3$$',
            ],
            answer: '$264\\text{ cm}^3$',
          },
        ],
      },
      {
        id: '9-11-4',
        label: 'Ex 11.4',
        title: 'Exercise 11.4',
        topicSummary: 'Volume of spheres and hemispheres',
        questions: [
          {
            id: '9-11-4-1',
            number: '1(i)',
            question: 'Find the volume of a sphere whose radius is $7\\text{ cm}$.',
            steps: [
              'Volume of sphere $V = \\frac{4}{3}\\pi r^3$.',
              '$$= \\frac{4}{3} \\times \\frac{22}{7} \\times 7 \\times 7 \\times 7 = \\frac{4312}{3} = 1437\\frac{1}{3}\\text{ cm}^3$$',
            ],
            answer: '$1437\\frac{1}{3}\\text{ cm}^3$',
          },
        ],
      },
    ],
  },
  {
    number: 12,
    slug: 'statistics',
    title: 'Statistics',
    unit: 'Statistics',
    summary:
      'Graphical representation of data using bar graphs, uniform and varying-width histograms, and frequency polygons.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Renumbered from Ch. 14 to Ch. 12. Data collection, frequency tables, and measures of central tendency dropped; Graphical Representation retained as Ex 12.1.',
    visualizer: 'statistics',
    formulas: [
      {name: 'Class Mark', expression: '\\text{Class Mark} = \\frac{\\text{Upper Limit} + \\text{Lower Limit}}{2}'},
      {name: 'Adjusted Frequency', expression: '\\text{Height} = \\frac{\\text{Frequency}}{\\text{Class Width}} \\times \\text{Min Width}'},
    ],
    concepts: [
      {
        title: 'Bar Graphs, Histograms & Frequency Polygons',
        explanation:
          'Bar graphs plot discrete categories with gaps. Histograms plot continuous class intervals without gaps; if class widths vary, rectangle heights must be proportional to frequency density so area represents frequency accurately.',
      },
    ],
    exercises: [
      {
        id: '9-12-1',
        label: 'Ex 12.1',
        title: 'Exercise 12.1',
        topicSummary: 'Bar graphs, histograms with adjusted widths, and frequency polygons',
        questions: [
          {
            id: '9-12-1-8',
            number: '8',
            question: 'When constructing a histogram for class intervals of unequal widths (say width $2$ vs width $5$ with minimum width $1$), how is the rectangle height calculated?',
            steps: [
              'Area of each bar must stay proportional to frequency, not height alone.',
              'Use adjusted frequency (length of rectangle):\n$$\\text{Adjusted frequency} = \\frac{\\text{Frequency of class}}{\\text{Width of class}} \\times \\text{Minimum class size}$$',
            ],
            answer: '$\\text{Length of rectangle} = \\frac{\\text{Frequency}}{\\text{Class size}} \\times \\text{Minimum class size}$.',
          },
        ],
      },
    ],
  },
];
