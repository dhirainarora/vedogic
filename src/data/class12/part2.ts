import type {ChapterData} from '../../types/ncert';

export const CLASS_12_PART_2: ChapterData[] = [
  {
    number: 7,
    slug: 'integrals',
    title: 'Integrals',
    unit: 'Calculus',
    summary:
      'Indefinite integration by inspection, substitution, trigonometric identities, partial fractions, integration by parts, and definite integrals using the Fundamental Theorem and symmetry properties.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Definite Integral as the Limit of a Sum (old Ex 7.8) removed; remaining exercises renumbered to Ex 7.1–7.10 & Misc.',
    visualizer: 'definite-integral',
    formulas: [
      {name: 'Integration by Parts', expression: '\\int u v\\,dx = u\\int v\\,dx - \\int\\left(u\' \\int v\\,dx\\right)dx'},
      {name: 'e^x Cancellation Rule', expression: '\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C'},
      {name: 'King’s Property', expression: '\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx'},
      {name: 'Even / Odd Symmetry', expression: '\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx \\text{ (even)},\\; 0 \\text{ (odd)}'},
    ],
    concepts: [
      {
        title: 'Standard Integration Techniques & Definite Properties',
        explanation:
          'Choose $u$ in Integration by Parts using ILATE (Inverse, Log, Algebraic, Trig, Exponential). In definite integrals on $[0, a]$ or $[-a, a]$, always test King’s Property $x \\mapsto a - x$ or odd/even parity before computing antiderivatives.',
      },
    ],
    exercises: [
      {
        id: '12-7-2',
        label: 'Ex 7.2',
        title: 'Exercise 7.2',
        topicSummary: 'Integration by substitution',
        questions: [
          {
            id: '12-7-2-3',
            number: '3',
            question: 'Integrate the function $\\frac{1}{x + x\\log x}$.',
            given: 'Integrand $f(x) = \\frac{1}{x + x\\log x}$.',
            formulaUsed: 'Substitution $t = 1 + \\log x$; $\\int \\frac{1}{t}\\,dt = \\log|t| + C$',
            steps: [
              '**Factor $x$ from the denominator**\n$\\int \\frac{1}{x(1 + \\log x)}\\,dx$.',
              'Let $t = 1 + \\log x$, so:\n$$\n\\begin{aligned}\n\\frac{dt}{dx} &= \\frac{1}{x} \\\\\ndt &= \\frac{dx}{x}\n\\end{aligned}\n$$',
              'The integral becomes:\n$$\\int \\frac{1}{t}\\,dt = \\log|t| + C = \\log|1 + \\log x| + C$$',
            ],
            answer: '$\\log|1 + \\log x| + C$',
          },
        ],
      },
      {
        id: '12-7-5',
        label: 'Ex 7.5',
        title: 'Exercise 7.5',
        topicSummary: 'Integration by partial fractions',
        questions: [
          {
            id: '12-7-5-1',
            number: '1',
            question: 'Integrate the rational function $\\frac{x}{(x+1)(x+2)}$.',
            given: 'Proper rational function $\\frac{x}{(x+1)(x+2)}$.',
            formulaUsed: '$\\frac{x}{(x+1)(x+2)} = \\frac{A}{x+1} + \\frac{B}{x+2}$',
            steps: [
              '**Decompose into partial fractions**\n$$\\frac{x}{(x+1)(x+2)} = \\frac{A}{x+1} + \\frac{B}{x+2}$$',
              '**Multiply both sides by $(x+1)(x+2)$**\n$x = A(x+2) + B(x+1)$.',
              '**Put $x = -1$**\n$$\n\\begin{aligned}\n-1 &= A(1) \\\\\nA &= -1\n\\end{aligned}\n$$\nPut $x = -2$:\n$$\n\\begin{aligned}\n-2 &= B(-1) \\\\\nB &= 2\n\\end{aligned}\n$$',
              '**Integrate term by term**\n$$\\int \\left(\\frac{-1}{x+1} + \\frac{2}{x+2}\\right)dx = -\\log|x+1| + 2\\log|x+2| + C = \\log\\frac{(x+2)^2}{|x+1|} + C$$',
            ],
            answer: '$\\log\\frac{(x+2)^2}{|x+1|} + C$',
            alternateSolution: {
              title: 'Method 2: Numerator Split Without Partial-Fraction Constants',
              whenToUse: 'Saves solving $A, B$ equations when the numerator degree matches denominator factors.',
              steps: [
                '**Split the numerator**\nWrite $x = 2(x+1) - (x+2)$ (since $2x + 2 - x - 2 = x$).',
                '**Split the fraction**\n$$\\frac{2(x+1) - (x+2)}{(x+1)(x+2)} = \\frac{2}{x+2} - \\frac{1}{x+1}$$',
                '**Integrate term by term**\n$2\\log|x+2| - \\log|x+1| + C$.',
              ],
            },
          },
        ],
      },
      {
        id: '12-7-6',
        label: 'Ex 7.6',
        title: 'Exercise 7.6',
        topicSummary: 'Integration by parts and the $e^x[f(x)+f\'(x)]$ form',
        questions: [
          {
            id: '12-7-6-16',
            number: '16',
            question: 'Integrate the function $e^x(\\sin x + \\cos x)$.',
            given: 'Integrand $e^x(\\sin x + \\cos x)$.',
            formulaUsed: '$\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$',
            steps: [
              'Compare with the standard identity:\n$$\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$$',
              'Let $f(x) = \\sin x$, then $f\'(x) = \\cos x$.',
              '**By parts on the first term**\n$$\\int e^x \\sin x\\,dx = \\sin x\\, e^x - \\int \\cos x\\, e^x\\,dx$$',
              '**Adding $\\int e^x \\cos x\\,dx$ cancels the remaining integral**\n$$\\int e^x(\\sin x + \\cos x)\\,dx = e^x\\sin x + C$$',
            ],
            answer: '$e^x \\sin x + C$',
          },
        ],
      },
      {
        id: '12-7-10',
        label: 'Ex 7.10',
        title: 'Exercise 7.10',
        topicSummary: 'Properties of definite integrals',
        questions: [
          {
            id: '12-7-10-2',
            number: '2',
            question:
              'Evaluate $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.',
            given: '$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.',
            formulaUsed: 'King’s Property: $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$',
            steps: [
              'Let:\n$$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx \\quad \\text{--- (1)}$$',
              'Apply King’s property $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$ with $a = \\frac{\\pi}{2}$:',
              '$$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin(\\frac{\\pi}{2}-x)}}{\\sqrt{\\sin(\\frac{\\pi}{2}-x)} + \\sqrt{\\cos(\\frac{\\pi}{2}-x)}}\\,dx = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx \\quad \\text{--- (2)}$$',
              '**Add (1) and (2)**\n$$2I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x} + \\sqrt{\\cos x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$$',
              'Divide by $2$ to get $I = \\frac{\\pi}{4}$.',
            ],
            answer: '$\\frac{\\pi}{4}$',
          },
        ],
      },
    ],
  },
  {
    number: 8,
    slug: 'application-of-integrals',
    title: 'Application of Integrals',
    unit: 'Calculus',
    summary:
      'Finding area enclosed under simple curves (lines, circles, parabolas, ellipses in standard form).',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Area between two curves (old Ex 8.2) removed; Area under simple curves retained as Ex 8.1 & rationalised Misc.',
    visualizer: 'definite-integral',
    formulas: [
      {name: 'Area wrt X-axis', expression: 'A = \\int_a^b |y|\\,dx'},
      {name: 'Area wrt Y-axis', expression: 'A = \\int_c^d |x|\\,dy'},
      {name: 'Full Ellipse Area', expression: 'A = \\pi ab \\quad \\left(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\right)'},
    ],
    concepts: [
      {
        title: 'Area Bounded by Standard Curves',
        explanation:
          'Always sketch the curve first, check symmetry across axes, and integrate $y\\,dx$ (vertical strip) or $x\\,dy$ (horizontal strip).',
      },
    ],
    exercises: [
      {
        id: '12-8-1',
        label: 'Ex 8.1',
        title: 'Exercise 8.1',
        topicSummary: 'Area enclosed by circles and ellipses in standard form',
        questions: [
          {
            id: '12-8-1-1',
            number: '1',
            question:
              'Find the area of the region bounded by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$.',
            solutionFigure: 'ellipse-area-shaded',
            given: 'Ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ ($a = 4, \\; b = 3$).',
            formulaUsed: '$A = 4\\int_0^a y\\,dx$; $\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a}$',
            steps: [
              'The ellipse $\\frac{x^2}{4^2} + \\frac{y^2}{3^2} = 1$ is symmetric about both coordinate axes, so total area $= 4 \\times$ area in the first quadrant.',
              '**In Quadrant I ($0 \\le x \\le 4$, $y \\ge 0$)**\n$$\n\\begin{aligned}\n\\frac{y^2}{9} &= 1 - \\frac{x^2}{16} \\\\\ny &= \\frac{3}{4}\\sqrt{16 - x^2}\n\\end{aligned}\n$$',
              'Total Area:\n$$A = 4 \\int_0^4 \\frac{3}{4}\\sqrt{16 - x^2}\\,dx = 3\\left[\\frac{x}{2}\\sqrt{16 - x^2} + \\frac{16}{2}\\sin^{-1}\\frac{x}{4}\\right]_0^4$$',
              '**Evaluating at limits**\n$3\\left[(0 + 8\\sin^{-1}(1)) - 0\\right] = 3\\left(8 \\cdot \\frac{\\pi}{2}\\right) = 12\\pi$ sq. units.',
            ],
            answer: '$12\\pi$ sq. units',
            alternateSolution: {
              title: 'Method 2: Horizontal Strip ($\\int x\\,dy$)',
              whenToUse: 'Equally clean when integrating along $y \\in [0, 3]$.',
              steps: [
                'Express $x = \\frac{4}{3}\\sqrt{9 - y^2}$ in Quadrant I for $0 \\le y \\le 3$.',
                '$A = 4 \\cdot \\frac{4}{3}\\int_0^3 \\sqrt{3^2 - y^2}\\,dy = \\frac{16}{3}\\left[\\frac{y}{2}\\sqrt{9-y^2} + \\frac{9}{2}\\sin^{-1}\\frac{y}{3}\\right]_0^3 = \\frac{16}{3}\\left(\\frac{9}{2}\\cdot\\frac{\\pi}{2}\\right) = 12\\pi$ sq. units.',
              ],
            },
          },
        ],
      },
      {
        id: '12-8-misc',
        label: 'Misc. Exercise',
        title: 'Miscellaneous Exercise on Chapter 8',
        topicSummary: 'Area bounded by parabolas, lines, and latus rectum',
        questions: [
          {
            id: '12-8-misc-3',
            number: '3',
            question:
              'Find the area bounded by the curve $y^2 = 4ax$ and the line $x = a$ (latus rectum).',
            given: 'Parabola $y^2 = 4ax$ and vertical line $x = a$.',
            formulaUsed: '$A = 2\\int_0^a y\\,dx$ (by symmetry about the $x$-axis)',
            steps: [
              'The parabola $y^2 = 4ax$ opens rightwards with vertex $(0, 0)$ and is symmetric about the $x$-axis.',
              'The region between $x = 0$ and $x = a$ has total area:\n$$A = 2\\int_0^a 2\\sqrt{a}\\sqrt{x}\\,dx$$',
              '**Integrating**\n$A = 4\\sqrt{a}\\left[\\frac{x^{3/2}}{3/2}\\right]_0^a = \\frac{8}{3}\\sqrt{a}\\,a^{3/2} = \\frac{8}{3}a^2$ sq. units.',
            ],
            answer: '$\\frac{8}{3}a^2$ sq. units',
          },
        ],
      },
    ],
  },
  {
    number: 9,
    slug: 'differential-equations',
    title: 'Differential Equations',
    unit: 'Calculus',
    summary:
      'Order and degree, general vs particular solutions, variable separable, homogeneous differential equations ($y = vx$), and first-order linear differential equations.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Formation of differential equations whose general solution is given (old Ex 9.3) dropped; Ex 9.1–9.5 & Misc retained.',
    visualizer: 'derivative',
    formulas: [
      {name: 'Linear DE Form', expression: '\\frac{dy}{dx} + Py = Q'},
      {name: 'Integrating Factor', expression: '\\text{IF} = e^{\\int P\\,dx}'},
      {name: 'Linear DE Solution', expression: 'y(\\text{IF}) = \\int Q(\\text{IF})\\,dx + C'},
    ],
    concepts: [
      {
        title: 'Three Standard Solution Methods',
        explanation:
          '(1) Variable Separable: group $y\\,dy = g(x)\\,dx$. (2) Homogeneous: substitute $y = vx$ so $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$. (3) Linear DE: multiply by $\\text{IF} = e^{\\int P\\,dx}$.',
      },
    ],
    exercises: [
      {
        id: '12-9-1',
        label: 'Ex 9.1',
        title: 'Exercise 9.1',
        topicSummary: 'Order and degree of differential equations',
        questions: [
          {
            id: '12-9-1-1',
            number: '1',
            question:
              'Determine order and degree (if defined) of the differential equation $\\frac{d^4 y}{dx^4} + \\sin(y\'\'\') = 0$.',
            steps: [
              'The highest order derivative present in the equation is $\\frac{d^4 y}{dx^4}$, so the order is $4$.',
              'The equation contains $\\sin(y\'\'\')$, so it cannot be expressed as a polynomial equation in derivatives.',
              'Hence, the degree is not defined.',
            ],
            answer: 'Order $= 4$, Degree is not defined.',
          },
        ],
      },
      {
        id: '12-9-3',
        label: 'Ex 9.3',
        title: 'Exercise 9.3',
        topicSummary: 'Solving differential equations by variable separation',
        questions: [
          {
            id: '12-9-3-5',
            number: '5',
            question:
              'Find the general solution of the differential equation $(e^x + e^{-x})\\,dy - (e^x - e^{-x})\\,dx = 0$.',
            given: '$(e^x + e^{-x})\\,dy - (e^x - e^{-x})\\,dx = 0$.',
            formulaUsed: 'Variable separable method: $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\log|f(x)| + C$',
            steps: [
              '**Separate variables**\n$$dy = \\frac{e^x - e^{-x}}{e^x + e^{-x}}\\,dx$$',
              '**Integrate both sides**\n$$\\int dy = \\int \\frac{e^x - e^{-x}}{e^x + e^{-x}}\\,dx$$',
              'Put $t = e^x + e^{-x}$, so $dt = (e^x - e^{-x})\\,dx$, giving $y = \\log|e^x + e^{-x}| + C$.',
            ],
            answer: '$y = \\log(e^x + e^{-x}) + C$',
          },
        ],
      },
      {
        id: '12-9-5',
        label: 'Ex 9.5',
        title: 'Exercise 9.5',
        topicSummary: 'Solving first-order linear differential equations using Integrating Factor',
        questions: [
          {
            id: '12-9-5-1',
            number: '1',
            question: 'Find the general solution of the differential equation $\\frac{dy}{dx} + 2y = \\sin x$.',
            given: 'First-order linear DE $\\frac{dy}{dx} + 2y = \\sin x$ ($P = 2, \\; Q = \\sin x$).',
            formulaUsed: '$\\text{IF} = e^{\\int P\\,dx}$, solution $y(\\text{IF}) = \\int Q(\\text{IF})\\,dx + C$',
            steps: [
              'Comparing with the standard linear form $\\frac{dy}{dx} + Py = Q$, we get $P = 2$ and $Q = \\sin x$.',
              '**Find the Integrating Factor**\n$$\\text{IF} = e^{\\int P\\,dx} = e^{\\int 2\\,dx} = e^{2x}$$',
              'The general solution is:\n$$\n\\begin{aligned}\ny(\\text{IF}) &= \\int Q(\\text{IF})\\,dx + C \\\\\ny e^{2x} &= \\int e^{2x}\\sin x\\,dx + C\n\\end{aligned}\n$$',
              'Using $\\int e^{ax}\\sin bx\\,dx = \\frac{e^{ax}}{a^2 + b^2}(a\\sin bx - b\\cos bx)$ with $a=2, b=1$ gives:\n$$y e^{2x} = \\frac{e^{2x}}{5}(2\\sin x - \\cos x) + C$$',
              'Dividing by $e^{2x}$ yields:\n$$y = \\frac{1}{5}(2\\sin x - \\cos x) + C e^{-2x}$$',
            ],
            answer: '$y = \\frac{1}{5}(2\\sin x - \\cos x) + C e^{-2x}$',
          },
        ],
      },
    ],
  },
  {
    number: 10,
    slug: 'vector-algebra',
    title: 'Vector Algebra',
    unit: 'Vectors and Three-Dimensional Geometry',
    summary:
      'Unit vectors, direction cosines, section formula, scalar (dot) product, projection of a vector, and vector (cross) product.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Core Ex 10.1–10.4 & Misc retained (supplementary Scalar Triple Product excluded).',
    visualizer: 'vector-3d',
    formulas: [
      {name: 'Unit Vector', expression: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}'},
      {name: 'Dot Product', expression: '\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta'},
      {name: 'Projection of a on b', expression: '\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}'},
      {name: 'Cross Product Area', expression: '\\text{Area}(\\triangle) = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|'},
    ],
    concepts: [
      {
        title: 'Dot Product vs Cross Product',
        explanation:
          'Dot product $\\vec{a}\\cdot\\vec{b}$ produces a scalar ($0$ when perpendicular). Cross product $\\vec{a}\\times\\vec{b}$ produces a vector perpendicular to both ($\\vec{0}$ when parallel), and its magnitude gives parallelogram area.',
      },
    ],
    exercises: [
      {
        id: '12-10-2',
        label: 'Ex 10.2',
        title: 'Exercise 10.2',
        topicSummary: 'Unit vectors, direction ratios, and section formula',
        questions: [
          {
            id: '12-10-2-7',
            number: '7',
            question: 'Find the unit vector in the direction of the vector $\\vec{a} = \\hat{i} + \\hat{j} + 2\\hat{k}$.',
            given: '$\\vec{a} = \\hat{i} + \\hat{j} + 2\\hat{k}$.',
            formulaUsed: '$\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$ where $|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}$',
            steps: [
              '**Calculate magnitude**\n$$|\\vec{a}| = \\sqrt{1^2 + 1^2 + 2^2} = \\sqrt{1 + 1 + 4} = \\sqrt{6}$$',
              'Unit vector:\n$$\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|} = \\frac{1}{\\sqrt{6}}(\\hat{i} + \\hat{j} + 2\\hat{k}) = \\frac{1}{\\sqrt{6}}\\hat{i} + \\frac{1}{\\sqrt{6}}\\hat{j} + \\frac{2}{\\sqrt{6}}\\hat{k}$$',
            ],
            answer: '$\\frac{1}{\\sqrt{6}}\\hat{i} + \\frac{1}{\\sqrt{6}}\\hat{j} + \\frac{2}{\\sqrt{6}}\\hat{k}$',
          },
        ],
      },
      {
        id: '12-10-3',
        label: 'Ex 10.3',
        title: 'Exercise 10.3',
        topicSummary: 'Scalar (dot) product, orthogonality, and vector projection',
        questions: [
          {
            id: '12-10-3-10',
            number: '10',
            question:
              'If $\\vec{a} = 2\\hat{i}+2\\hat{j}+3\\hat{k}$, $\\vec{b} = -\\hat{i}+2\\hat{j}+\\hat{k}$, and $\\vec{c} = 3\\hat{i}+\\hat{j}$ are such that $\\vec{a} + \\lambda\\vec{b}$ is perpendicular to $\\vec{c}$, then find the value of $\\lambda$.',
            solutionFigure: 'vector-projection',
            given: '$\\vec{a} = 2\\hat{i}+2\\hat{j}+3\\hat{k}$, $\\vec{b} = -\\hat{i}+2\\hat{j}+\\hat{k}$, $\\vec{c} = 3\\hat{i}+\\hat{j}$; $(\\vec{a} + \\lambda\\vec{b}) \\perp \\vec{c}$.',
            formulaUsed: 'Two vectors are perpendicular $\\iff$ their dot product is $0$.',
            steps: [
              'First compute:\n$$\\vec{a} + \\lambda\\vec{b} = (2 - \\lambda)\\hat{i} + (2 + 2\\lambda)\\hat{j} + (3 + \\lambda)\\hat{k}$$',
              'Since $\\vec{a} + \\lambda\\vec{b}$ is perpendicular to $\\vec{c}$, their dot product must be zero:\n$$(\\vec{a} + \\lambda\\vec{b}) \\cdot \\vec{c} = 0$$',
              '**Expand dot product with $\\vec{c} = 3\\hat{i} + 1\\hat{j} + 0\\hat{k}$**\n$$3(2 - \\lambda) + 1(2 + 2\\lambda) + 0(3 + \\lambda) = 0$$',
              '**Simplify**\n$$\n\\begin{aligned}\n6 - 3\\lambda + 2 + 2\\lambda &= 0 \\\\\n8 - \\lambda &= 0 \\\\\n\\lambda &= 8\n\\end{aligned}\n$$',
            ],
            answer: '$\\lambda = 8$',
          },
        ],
      },
      {
        id: '12-10-4',
        label: 'Ex 10.4',
        title: 'Exercise 10.4',
        topicSummary: 'Vector (cross) product and area of triangles/parallelograms',
        questions: [
          {
            id: '12-10-4-1',
            number: '1',
            question:
              'Find $|\\vec{a} \\times \\vec{b}|$, if $\\vec{a} = \\hat{i} - 7\\hat{j} + 7\\hat{k}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 2\\hat{k}$.',
            given: '$\\vec{a} = \\hat{i} - 7\\hat{j} + 7\\hat{k}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 2\\hat{k}$.',
            formulaUsed: '$\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$',
            steps: [
              'Compute:\n$$\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -7 & 7 \\\\ 3 & -2 & 2 \\end{vmatrix}$$',
              '**Expand**\n$$\\hat{i}(-14 + 14) - \\hat{j}(2 - 21) + \\hat{k}(-2 + 21) = 0\\hat{i} + 19\\hat{j} + 19\\hat{k}$$',
              'Magnitude:\n$$|\\vec{a} \\times \\vec{b}| = \\sqrt{0^2 + 19^2 + 19^2} = 19\\sqrt{2}$$',
            ],
            answer: '$19\\sqrt{2}$',
          },
        ],
      },
    ],
  },
  {
    number: 11,
    slug: 'three-dimensional-geometry',
    title: 'Three Dimensional Geometry',
    unit: 'Vectors and Three-Dimensional Geometry',
    summary:
      'Direction cosines and direction ratios, vector and Cartesian equations of a line in space, angle between lines, and shortest distance between skew/parallel lines.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Planes, coplanarity, and angle/distance with planes (old Ex 11.3) removed; Ex 11.1, Ex 11.2 & rationalised Misc retained.',
    visualizer: 'vector-3d',
    formulas: [
      {name: 'Direction Cosines', expression: 'l^2 + m^2 + n^2 = 1'},
      {name: 'Line (Vector Form)', expression: '\\vec{r} = \\vec{a} + \\lambda\\vec{b}'},
      {name: 'Skew Lines Distance', expression: 'd = \\left|\\frac{(\\vec{b}_1 \\times \\vec{b}_2)\\cdot(\\vec{a}_2 - \\vec{a}_1)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|'},
      {name: 'Parallel Lines Distance', expression: 'd = \\left|\\frac{\\vec{b}\\times(\\vec{a}_2 - \\vec{a}_1)}{|\\vec{b}|}\\right|'},
    ],
    concepts: [
      {
        title: 'Lines & Shortest Distance in 3D Space',
        explanation:
          'Before applying the skew-line shortest distance formula, check if $\\vec{b}_1$ and $\\vec{b}_2$ are proportional! If $\\vec{b}_1 \\parallel \\vec{b}_2$, $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$ and you must use the parallel-lines distance formula instead.',
      },
    ],
    exercises: [
      {
        id: '12-11-1',
        label: 'Ex 11.1',
        title: 'Exercise 11.1',
        topicSummary: 'Direction cosines and direction ratios of a line',
        questions: [
          {
            id: '12-11-1-1',
            number: '1',
            question:
              'If a line makes angles $90^\\circ, 135^\\circ, 45^\\circ$ with the $x, y$ and $z$-axes respectively, find its direction cosines.',
            steps: [
              'Direction cosines are $l = \\cos\\alpha$, $m = \\cos\\beta$, $n = \\cos\\gamma$.',
              '$l = \\cos 90^\\circ = 0$, $m = \\cos 135^\\circ = -\\frac{1}{\\sqrt{2}}$,\n$$n = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$$',
              '**Check**\n$$l^2 + m^2 + n^2 = 0 + \\frac{1}{2} + \\frac{1}{2} = 1$$',
            ],
            answer: '$0, -\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}$',
          },
        ],
      },
      {
        id: '12-11-2',
        label: 'Ex 11.2',
        title: 'Exercise 11.2',
        topicSummary: 'Vector/Cartesian equations of lines and shortest distance between skew lines',
        questions: [
          {
            id: '12-11-2-14',
            number: '14',
            question:
              'Find the shortest distance between the lines $\\vec{r} = (\\hat{i}+2\\hat{j}+\\hat{k}) + \\lambda(\\hat{i}-\\hat{j}+\\hat{k})$ and $\\vec{r} = (2\\hat{i}-\\hat{j}-\\hat{k}) + \\mu(2\\hat{i}+\\hat{j}+2\\hat{k})$.',
            given: '$\\vec{a}_1 = \\hat{i}+2\\hat{j}+\\hat{k}, \\; \\vec{b}_1 = \\hat{i}-\\hat{j}+\\hat{k}$ and $\\vec{a}_2 = 2\\hat{i}-\\hat{j}-\\hat{k}, \\; \\vec{b}_2 = 2\\hat{i}+\\hat{j}+2\\hat{k}$.',
            formulaUsed: '$d = \\left|\\frac{(\\vec{b}_1 \\times \\vec{b}_2)\\cdot(\\vec{a}_2 - \\vec{a}_1)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$',
            steps: [
              'Identify $\\vec{a}_1 = \\hat{i}+2\\hat{j}+\\hat{k}$, $\\vec{b}_1 = \\hat{i}-\\hat{j}+\\hat{k}$ and $\\vec{a}_2 = 2\\hat{i}-\\hat{j}-\\hat{k}$,\n$$\\vec{b}_2 = 2\\hat{i}+\\hat{j}+2\\hat{k}$$',
              'Compute:\n$$\\vec{a}_2 - \\vec{a}_1 = (2-1)\\hat{i} + (-1-2)\\hat{j} + (-1-1)\\hat{k} = \\hat{i} - 3\\hat{j} - 2\\hat{k}$$',
              'Compute:\n$$\\vec{b}_1 \\times \\vec{b}_2 = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -1 & 1 \\\\ 2 & 1 & 2 \\end{vmatrix} = -3\\hat{i} + 0\\hat{j} + 3\\hat{k}$$\nTherefore,\n$$|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{(-3)^2 + 3^2} = 3\\sqrt{2}$$',
              '**Dot product**\n$$(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1) = (-3)(1) + 0(-3) + 3(-2) = -9$$',
              'Shortest distance $d = \\left|\\frac{-9}{3\\sqrt{2}}\\right| = \\frac{3}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$ units.',
            ],
            answer: '$\\frac{3\\sqrt{2}}{2}$ units',
          },
        ],
      },
    ],
  },
  {
    number: 12,
    slug: 'linear-programming',
    title: 'Linear Programming',
    unit: 'Linear Programming',
    summary:
      'Formulating constraints, plotting feasible regions, and maximizing or minimizing $Z = ax + by$ via the Corner Point Method.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Different types of LPP word problems (old Ex 12.2) and Misc dropped; Ex 12.1 retained.',
    visualizer: 'lpp-region',
    formulas: [
      {name: 'Objective Function', expression: 'Z = ax + by'},
      {name: 'Bounded Feasible Region', expression: '\\text{Max and Min occur at corner points}'},
    ],
    concepts: [
      {
        title: 'Corner Point Method',
        explanation:
          'Plot all linear inequalities to shade the common feasible region. Evaluate $Z = ax + by$ at every vertex (corner point). If the region is unbounded, verify via the open half-plane test whether $ax+by > M$ intersects the feasible region.',
      },
    ],
    exercises: [
      {
        id: '12-12-1',
        label: 'Ex 12.1',
        title: 'Exercise 12.1',
        topicSummary: 'Maximizing and minimizing $Z = ax + by$ over bounded and unbounded regions',
        questions: [
          {
            id: '12-12-1-1',
            number: '1',
            question:
              'Maximise $Z = 3x + 4y$ subject to the constraints: $x + y \\le 4$, $x \\ge 0$, $y \\ge 0$.',
            steps: [
              'The feasible region determined by $x + y \\le 4$, $x \\ge 0$, $y \\ge 0$ is a bounded triangle in Quadrant I.',
              'Its corner points are $O(0, 0)$, $A(4, 0)$, and $B(0, 4)$.',
              '**Evaluate $Z = 3x + 4y$ at each corner**\n$Z(0, 0) = 0$, $Z(4, 0) = 12$, $Z(0, 4) = 16$.',
              'The largest value is $16$ at $(0, 4)$.',
            ],
            answer: 'Maximum $Z = 16$ at $(0, 4)$.',
          },
          {
            id: '12-12-1-3',
            number: '3',
            question:
              'Maximise $Z = 5x + 3y$ subject to $3x + 5y \\le 15$, $5x + 2y \\le 10$, $x \\ge 0$, $y \\ge 0$.',
            solutionFigure: 'lpp-feasible-corner',
            given: 'Objective $Z = 5x + 3y$; constraints $3x + 5y \\le 15$, $5x + 2y \\le 10$, $x, y \\ge 0$.',
            formulaUsed: 'Corner Point Method: extrema of $Z$ over a bounded polygon occur at its vertices.',
            steps: [
              'Plot $3x + 5y = 15$ (passes through $(5,0)$ and $(0,3)$) and $5x + 2y = 10$ (passes through $(2,0)$ and $(0,5)$). Both include the origin.',
              '**Solve $3x + 5y = 15$ and $5x + 2y = 10$ simultaneously**\nmultiplying gives $15x + 25y = 75$ and $15x + 6y = 30$, so:\n$$\n\\begin{aligned}\n19y &= 45 \\\\\ny &= \\frac{45}{19}\n\\end{aligned}\n$$\nand $x = \\frac{20}{19}$.',
              'Corner points of the bounded feasible region are $O(0,0)$, $A(2,0)$, $B\\left(\\frac{20}{19}, \\frac{45}{19}\\right)$, and $C(0,3)$.',
              '**Evaluate $Z = 5x + 3y$**\n$Z(0,0)=0$, $Z(2,0)=10$, $Z(0,3)=9$, and:\n$$Z\\left(\\frac{20}{19}, \\frac{45}{19}\\right) = \\frac{100 + 135}{19} = \\frac{235}{19} \\approx 12.37$$',
            ],
            answer: 'Maximum $Z = \\frac{235}{19}$ at $\\left(\\frac{20}{19}, \\frac{45}{19}\\right)$.',
          },
        ],
      },
    ],
  },
  {
    number: 13,
    slug: 'probability',
    title: 'Probability',
    unit: 'Probability',
    summary:
      'Conditional probability $P(E|F)$, multiplication theorem, independent events, total probability theorem, Bayes’ theorem, and probability distribution of a random variable.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Variance of a random variable and Bernoulli Trials / Binomial Distribution (old Ex 13.5) removed; Ex 13.1–13.4 (distribution only) & rationalised Misc retained.',
    visualizer: 'probability',
    formulas: [
      {name: 'Conditional Probability', expression: 'P(E|F) = \\frac{P(E \\cap F)}{P(F)}, \\quad P(F) > 0'},
      {name: 'Independent Events', expression: 'P(E \\cap F) = P(E)P(F)'},
      {name: 'Bayes’ Theorem', expression: 'P(E_i | A) = \\frac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}'},
    ],
    concepts: [
      {
        title: 'Bayes’ Theorem & Independence',
        explanation:
          'Bayes’ theorem reverses conditioning: given an observed outcome $A$, it updates the posterior probability that cause $E_i$ produced $A$.',
      },
    ],
    exercises: [
      {
        id: '12-13-1',
        label: 'Ex 13.1',
        title: 'Exercise 13.1',
        topicSummary: 'Conditional probability $P(E|F)$',
        questions: [
          {
            id: '12-13-1-1',
            number: '1',
            question:
              'Given that $E$ and $F$ are events such that $P(E) = 0.6$, $P(F) = 0.3$ and $P(E \\cap F) = 0.2$, find $P(E|F)$ and $P(F|E)$.',
            given: '$P(E) = 0.6, \\; P(F) = 0.3, \\; P(E \\cap F) = 0.2$.',
            formulaUsed: '$P(E|F) = \\frac{P(E \\cap F)}{P(F)}$ and $P(F|E) = \\frac{P(E \\cap F)}{P(E)}$',
            steps: [
              'By definition,\n$$P(E|F) = \\frac{P(E \\cap F)}{P(F)} = \\frac{0.2}{0.3} = \\frac{2}{3}$$',
              'Similarly,\n$$P(F|E) = \\frac{P(E \\cap F)}{P(E)} = \\frac{0.2}{0.6} = \\frac{1}{3}$$',
            ],
            answer: '$P(E|F) = \\frac{2}{3}$, $P(F|E) = \\frac{1}{3}$',
          },
        ],
      },
      {
        id: '12-13-2',
        label: 'Ex 13.2',
        title: 'Exercise 13.2',
        topicSummary: 'Multiplication theorem and independent events',
        questions: [
          {
            id: '12-13-2-14',
            number: '14',
            question:
              'Probability of solving a specific problem independently by $A$ and $B$ are $\\frac{1}{2}$ and $\\frac{1}{3}$ respectively. If both try to solve the problem independently, find the probability that (i) the problem is solved, (ii) exactly one of them solves the problem.',
            given: '$P(A) = \\frac{1}{2}, \\; P(B) = \\frac{1}{3}$ (independent events).',
            formulaUsed: '$P(A \\cap B) = P(A)P(B)$; $P(\\text{at least one}) = 1 - P(A\')P(B\')$',
            steps: [
              'Given $P(A) = \\frac{1}{2}$ and $P(B) = \\frac{1}{3}$ are independent, so $P(A\') = \\frac{1}{2}$ and $P(B\') = \\frac{2}{3}$.',
              '**Part (i)**\n$$P(\\text{solved}) = 1 - P(\\text{neither solves}) = 1 - P(A\')P(B\') = 1 - \\frac{1}{2}\\cdot\\frac{2}{3} = 1 - \\frac{1}{3} = \\frac{2}{3}$$',
              '**Part (ii)**\n$$P(\\text{exactly one}) = P(A)P(B\') + P(A\')P(B) = \\frac{1}{2}\\cdot\\frac{2}{3} + \\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$$',
            ],
            answer: '(i) $\\frac{2}{3}$, (ii) $\\frac{1}{2}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find the probability that the problem is solved.',
                given: '$P(A) = \\frac{1}{2}, \\; P(B) = \\frac{1}{3}$ (independent events).',
                formulaUsed: '$P(A \\cup B) = 1 - P(A\')P(B\')$ for independent events.',
                steps: [
                  '**Find complement probabilities**\n$$P(A\') = 1 - \\frac{1}{2} = \\frac{1}{2}, \\qquad P(B\') = 1 - \\frac{1}{3} = \\frac{2}{3}$$',
                  '**Find probability that neither solves the problem**\nSince $A$ and $B$ are independent, $A\'$ and $B\'$ are also independent:\n$$P(A\' \\cap B\') = P(A\')P(B\') = \\frac{1}{2} \\times \\frac{2}{3} = \\frac{1}{3}$$',
                  '**Subtract from $1$**\n$$P(\\text{problem solved}) = 1 - P(A\' \\cap B\') = 1 - \\frac{1}{3} = \\frac{2}{3}$$',
                ],
                answer: '$\\frac{2}{3}$',
                alternateSolution: {
                  title: 'Method 2: Direct Inclusion–Exclusion ($P(A \\cup B)$)',
                  whenToUse: 'Uses $P(A) + P(B) - P(A)P(B)$ directly without complements.',
                  steps: [
                    '**Compute $P(A \\cap B)$**\n$P(A \\cap B) = P(A)P(B) = \\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6}$.',
                    '**Apply Addition Rule**\n$$P(A \\cup B) = \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{6} = \\frac{3 + 2 - 1}{6} = \\frac{4}{6} = \\frac{2}{3}$$',
                  ],
                },
              },
              {
                label: '(ii)',
                prompt: 'Find the probability that exactly one of them solves the problem.',
                given: '$P(A) = \\frac{1}{2}, \\; P(B) = \\frac{1}{3}, \\; P(A\') = \\frac{1}{2}, \\; P(B\') = \\frac{2}{3}$.',
                formulaUsed: '$P(\\text{exactly one}) = P(A)P(B\') + P(A\')P(B)$',
                steps: [
                  '**Split into two mutually exclusive cases**\nEither ($A$ solves AND $B$ fails) OR ($A$ fails AND $B$ solves).',
                  '**Compute probability of each case by independence**\n$$P(A \\cap B\') = \\frac{1}{2} \\times \\frac{2}{3} = \\frac{1}{3}, \\qquad P(A\' \\cap B) = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$$',
                  '**Add both probabilities**\n$$P(\\text{exactly one}) = \\frac{1}{3} + \\frac{1}{6} = \\frac{2 + 1}{6} = \\frac{3}{6} = \\frac{1}{2}$$',
                ],
                answer: '$\\frac{1}{2}$',
              },
            ],
          },
        ],
      },
      {
        id: '12-13-3',
        label: 'Ex 13.3',
        title: 'Exercise 13.3',
        topicSummary: 'Law of Total Probability and Bayes’ Theorem',
        questions: [
          {
            id: '12-13-3-1',
            number: '1',
            question:
              'An urn contains $5$ red and $5$ black balls. A ball is drawn at random, its colour is noted and is returned to the urn. Moreover, $2$ additional balls of the colour drawn are put in the urn and then a ball is drawn at random. What is the probability that the second ball is red?',
            steps: [
              'Let $R_1$ and $B_1$ be the events that the first ball drawn is red or black respectively. Initially $P(R_1) = \\frac{5}{10} = \\frac{1}{2}$ and $P(B_1) = \\frac{1}{2}$.',
              'If $R_1$ occurs, $2$ more red balls are added ($7$ red, $5$ black, total $12$), so $P(R_2 | R_1) = \\frac{7}{12}$.',
              'If $B_1$ occurs, $2$ more black balls are added ($5$ red, $7$ black, total $12$), so $P(R_2 | B_1) = \\frac{5}{12}$.',
              '**By the Law of Total Probability**\n$$P(R_2) = P(R_1)P(R_2|R_1) + P(B_1)P(R_2|B_1) = \\frac{1}{2}\\cdot\\frac{7}{12} + \\frac{1}{2}\\cdot\\frac{5}{12} = \\frac{12}{24} = \\frac{1}{2}$$',
            ],
            answer: '$\\frac{1}{2}$',
            alternateSolution: {
              title: 'Method 2: Symmetry Intuition Check',
              whenToUse: 'Instant verification for competitive & objective exams!',
              steps: [
                'Initially, the urn is completely symmetric between Red ($5$) and Black ($5$).',
                'The replacement rule ($+2$ of whatever colour was drawn) treats Red and Black symmetrically.',
                'Therefore, at every subsequent draw,\n$$P(\\text{Red}) = P(\\text{Black}) = \\frac{1}{2}$$',
              ],
            },
          },
          {
            id: '12-13-3-6',
            number: '6',
            question:
              'There are three coins. One is a two-headed coin, another is a biased coin that comes up heads $75\\%$ of the time, and the third is an unbiased coin. One of the three coins is chosen at random and tossed; it shows heads. What is the probability that it was the two-headed coin?',
            given: '$P(E_1) = P(E_2) = P(E_3) = \\frac{1}{3}$; $P(A|E_1)=1, \\; P(A|E_2)=0.75, \\; P(A|E_3)=0.5$.',
            formulaUsed: 'Bayes’ Theorem: $P(E_1|A) = \\frac{P(E_1)P(A|E_1)}{\\sum_{j=1}^3 P(E_j)P(A|E_j)}$',
            steps: [
              'Let $E_1, E_2, E_3$ be choosing the two-headed, biased, and unbiased coin respectively, so:\n$$P(E_1) = P(E_2) = P(E_3) = \\frac{1}{3}$$',
              '**Let $A$ be the event of getting heads**\n$P(A|E_1) = 1$, $P(A|E_2) = \\frac{75}{100} = \\frac{3}{4}$, $P(A|E_3) = \\frac{1}{2}$.',
              '**By Bayes’ Theorem**\n$$P(E_1 | A) = \\frac{P(E_1)P(A|E_1)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2) + P(E_3)P(A|E_3)}$$',
              '**Substitute values**\n$$P(E_1 | A) = \\frac{\\frac{1}{3}(1)}{\\frac{1}{3}(1 + \\frac{3}{4} + \\frac{1}{2})} = \\frac{1}{9/4} = \\frac{4}{9}$$',
            ],
            answer: '$\\frac{4}{9}$',
          },
        ],
      },
    ],
  },
];
