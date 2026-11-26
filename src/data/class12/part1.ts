import type {ChapterData} from '../../types/ncert';

export const CLASS_12_PART_1: ChapterData[] = [
  {
    number: 1,
    slug: 'relations-and-functions',
    title: 'Relations and Functions',
    unit: 'Relations and Functions',
    summary:
      'Types of relations (reflexive, symmetric, transitive, equivalence relations and classes) and types of functions (one-one / injective, onto / surjective, bijective).',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Composition of functions & invertible functions (old Ex 1.3) and Binary Operations (old Ex 1.4) are removed; Ex 1.1, Ex 1.2, and rationalised Misc retained.',
    visualizer: 'function-graphs',
    formulas: [
      {name: 'Reflexive Relation', expression: '(a, a) \\in R \\; \\forall a \\in A'},
      {name: 'Symmetric Relation', expression: '(a, b) \\in R \\implies (b, a) \\in R'},
      {name: 'Transitive Relation', expression: '(a, b) \\in R \\text{ and } (b, c) \\in R \\implies (a, c) \\in R'},
      {name: 'Injective (One-One)', expression: 'f(x_1) = f(x_2) \\implies x_1 = x_2'},
      {name: 'Surjective (Onto)', expression: '\\text{Range}(f) = \\text{Codomain}'},
    ],
    concepts: [
      {
        title: 'Equivalence Relations & Equivalence Classes',
        explanation:
          'A relation $R$ on set $A$ that is reflexive, symmetric, and transitive is an equivalence relation. It partitions $A$ into pairwise disjoint equivalence classes $[a] = \\{x \\in A : (x, a) \\in R\\}$.',
      },
      {
        title: 'Injective, Surjective & Bijective Functions',
        explanation:
          'To test onto ($f: A \\to B$), set $y = f(x)$, solve for $x$ in terms of $y$, and verify whether $x \\in A$ for every $y \\in B$. On finite sets of equal size ($|A| = |B|$), one-one $\\iff$ onto.',
      },
    ],
    exercises: [
      {
        id: '12-1-1',
        label: 'Ex 1.1',
        title: 'Exercise 1.1',
        topicSummary: 'Testing reflexivity, symmetry, transitivity, and equivalence classes',
        questions: [
          {
            id: '12-1-1-8',
            number: '8',
            question:
              'Show that the relation $R$ in the set $A = \\{1, 2, 3, 4, 5\\}$ given by $R = \\{(a, b) : |a - b| \\text{ is even}\\}$ is an equivalence relation. Show that all elements of $\\{1, 3, 5\\}$ are related to each other.',
            given: '$A = \\{1, 2, 3, 4, 5\\}$, relation $R = \\{(a, b) : |a - b| \\text{ is even}\\}$.',
            formulaUsed: 'Equivalence relation $\\iff$ Reflexive, Symmetric, and Transitive.',
            steps: [
              '**Reflexive**\nFor every $a \\in A$, $|a - a| = 0$, which is even, so $(a, a) \\in R$.',
              '**Symmetric**\nLet $(a, b) \\in R$. Then $|a - b|$ is even, so $|b - a| = |a - b|$ is also even, meaning $(b, a) \\in R$.',
              '**Transitive**\nLet $(a, b) \\in R$ and $(b, c) \\in R$. Then $|a - b|$ and $|b - c|$ are even, so $(a - b)$ and $(b - c)$ are both even integers.',
              'Their sum $(a - b) + (b - c) = a - c$ is even, so $|a - c|$ is even and $(a, c) \\in R$. Hence $R$ is an equivalence relation.',
              'Every element in $\\{1, 3, 5\\}$ is odd, and the difference of any two odd numbers is even, so all elements of $\\{1, 3, 5\\}$ are related to each other.',
            ],
            answer: 'Equivalence relation with equivalence classes $\\{1,3,5\\}$ and $\\{2,4\\}$.',
          },
        ],
      },
      {
        id: '12-1-2',
        label: 'Ex 1.2',
        title: 'Exercise 1.2',
        topicSummary: 'Injectivity and surjectivity of functions on $\\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$',
        questions: [
          {
            id: '12-1-2-10',
            number: '10',
            question:
              'Let $A = \\mathbb{R} - \\{3\\}$ and $B = \\mathbb{R} - \\{1\\}$. Consider $f: A \\to B$ defined by $f(x) = \\frac{x - 2}{x - 3}$. Is $f$ one-one and onto?',
            given: '$f: \\mathbb{R} - \\{3\\} \\to \\mathbb{R} - \\{1\\}$, $f(x) = \\frac{x - 2}{x - 3}$.',
            formulaUsed: 'One-one: $f(x_1) = f(x_2) \\implies x_1 = x_2$; Onto: $\\forall y \\in B, \\; \\exists x \\in A$ with $f(x) = y$.',
            steps: [
              '**One-one**\nSuppose $f(x_1) = f(x_2)$ for $x_1, x_2 \\in A$, so:\n$$\\frac{x_1-2}{x_1-3} = \\frac{x_2-2}{x_2-3}$$',
              'Cross-multiplying gives:\n$$(x_1 - 2)(x_2 - 3) = (x_2 - 2)(x_1 - 3)$$\nWhich expands to:\n$$x_1x_2 - 3x_1 - 2x_2 + 6 = x_1x_2 - 3x_2 - 2x_1 + 6$$',
              'Cancelling $x_1x_2 + 6$ yields:\n$$\n\\begin{aligned}\n-3x_1 - 2x_2 &= -3x_2 - 2x_1 \\\\\nx_1 &= x_2\n\\end{aligned}\n$$\nThus $f$ is one-one.',
              '**Onto**\nLet $y \\in B = \\mathbb{R} - \\{1\\}$. Setting $y = \\frac{x - 2}{x - 3}$ gives:\n$$\n\\begin{aligned}\nxy - 3y &= x - 2 \\\\\nx(y - 1) &= 3y - 2 \\\\\nx &= \\frac{3y - 2}{y - 1}\n\\end{aligned}\n$$',
              'Since $y \\neq 1$, $x$ is a real number, and $x \\neq 3$ (since:\n$$\n\\begin{aligned}\n\\frac{3y-2}{y-1} &= 3 \\\\\n-2 &= -3\n\\end{aligned}\n$$\nImpossible). Also $f(x) = y$, so $f$ is onto.',
            ],
            answer: 'Yes, $f$ is both one-one and onto (bijective).',
            alternateSolution: {
              title: 'Method 2: Algebraic Division Check',
              whenToUse: 'Quickly establishes injectivity and pre-image without cross-multiplying quadratics.',
              steps: [
                'Rewrite $f(x) = \\frac{(x - 3) + 1}{x - 3} = 1 + \\frac{1}{x - 3}$ for $x \\in A$.',
                'From $1 + \\frac{1}{x_1 - 3} = 1 + \\frac{1}{x_2 - 3}$, subtracting $1$ and taking reciprocals directly gives:\n$$\n\\begin{aligned}\nx_1 - 3 &= x_2 - 3 \\\\\nx_1 &= x_2\n\\end{aligned}\n$$',
                'Solving $y = 1 + \\frac{1}{x - 3}$ yields $x = 3 + \\frac{1}{y - 1} \\in A$ for every $y \\in B$, proving $f$ is onto.',
              ],
            },
          },
        ],
      },
      {
        id: '12-1-misc',
        label: 'Misc. Exercise',
        title: 'Miscellaneous Exercise on Chapter 1',
        topicSummary: 'Examples of relations and functions satisfying mixed conditions',
        questions: [
          {
            id: '12-1-misc-1',
            number: '1',
            question:
              'Show that the function $f : \\mathbb{R} \\to \\{x \\in \\mathbb{R} : -1 < x < 1\\}$ defined by $f(x) = \\frac{x}{1 + |x|}$, $x \\in \\mathbb{R}$ is one-one and onto.',
            given: '$f: \\mathbb{R} \\to (-1, 1)$ defined by $f(x) = \\frac{x}{1 + |x|}$.',
            formulaUsed: 'Casewise check for $x \\ge 0$ ($|x| = x$) and $x < 0$ ($|x| = -x$).',
            steps: [
              '**One-one**\nLet $f(x_1) = f(x_2)$. Notice $f(x)$ has the same sign as $x$ because $1 + |x| > 0$. So $x_1$ and $x_2$ must have the same sign (or both be $0$).',
              '**If $x_1, x_2 \\ge 0$**\n$$\n\\begin{aligned}\n\\frac{x_1}{1+x_1} &= \\frac{x_2}{1+x_2} \\\\\nx_1 + x_1x_2 &= x_2 + x_1x_2 \\\\\nx_1 &= x_2\n\\end{aligned}\n$$',
              '**If $x_1, x_2 < 0$**\n$$\n\\begin{aligned}\n\\frac{x_1}{1-x_1} &= \\frac{x_2}{1-x_2} \\\\\nx_1 - x_1x_2 &= x_2 - x_1x_2 \\\\\nx_1 &= x_2\n\\end{aligned}\n$$\nThus $f$ is one-one.',
              '**Onto**\nLet $y \\in (-1, 1)$. If $y \\ge 0$, take $x = \\frac{y}{1 - y} \\ge 0$, giving:\n$$f(x) = \\frac{y/(1-y)}{1 + y/(1-y)} = y$$',
              'If $-1 < y < 0$, take $x = \\frac{y}{1 + y} < 0$, giving $|x| = \\frac{-y}{1+y}$ and:\n$$f(x) = \\frac{y/(1+y)}{1 - y/(1+y)} = y$$\nHence $f$ is onto.',
            ],
            answer: '$f$ is both one-one and onto (bijective).',
          },
        ],
      },
    ],
  },
  {
    number: 2,
    slug: 'inverse-trigonometric-functions',
    title: 'Inverse Trigonometric Functions',
    unit: 'Relations and Functions',
    summary:
      'Domains, principal value branches, and simplifying inverse trigonometric expressions.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Graphs of inverse trig functions and heavy algebraic properties pruned; Ex 2.1, rationalised Ex 2.2 & Misc retained.',
    visualizer: 'inverse-trig',
    formulas: [
      {name: 'sin⁻¹ Range', expression: '\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]'},
      {name: 'cos⁻¹ Range', expression: '[0, \\pi]'},
      {name: 'tan⁻¹ Range', expression: '\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)'},
      {name: 'Negative Argument', expression: '\\sin^{-1}(-x) = -\\sin^{-1}x, \\quad \\cos^{-1}(-x) = \\pi - \\cos^{-1}x'},
    ],
    concepts: [
      {
        title: 'Principal Value Branches',
        explanation:
          'Because trigonometric functions are periodic, domains are restricted around $0$ to define inverses. Watch signs carefully: $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$, whereas $\\sin^{-1}(-x) = -\\sin^{-1}x$.',
        table: {
          headers: ['Function', 'Domain', 'Principal Value Branch (Range)'],
          rows: [
            ['$\\sin^{-1} x$', '$[-1, 1]$', '$[-\\pi/2, \\pi/2]$'],
            ['$\\cos^{-1} x$', '$[-1, 1]$', '$[0, \\pi]$'],
            ['$\\tan^{-1} x$', '$\\mathbb{R}$', '$(-\\pi/2, \\pi/2)$'],
            ['$\\cot^{-1} x$', '$\\mathbb{R}$', '$(0, \\pi)$'],
          ],
        },
      },
    ],
    exercises: [
      {
        id: '12-2-1',
        label: 'Ex 2.1',
        title: 'Exercise 2.1',
        topicSummary: 'Finding principal values of inverse trigonometric functions',
        questions: [
          {
            id: '12-2-1-5',
            number: '5',
            question: 'Find the principal value of $\\cos^{-1}\\left(-\\frac{1}{2}\\right)$.',
            given: 'Expression $\\cos^{-1}\\left(-\\frac{1}{2}\\right)$.',
            formulaUsed: 'Principal value branch of $\\cos^{-1} x$ is $[0, \\pi]$; $\\cos(\\pi - \\alpha) = -\\cos\\alpha$.',
            steps: [
              'Let:\n$$\\theta = \\cos^{-1}\\left(-\\frac{1}{2}\\right)$$\nThen $\\cos\\theta = -\\frac{1}{2}$, where $\\theta$ must lie in the principal branch $[0, \\pi]$.',
              'Since $\\cos\\frac{\\pi}{3} = \\frac{1}{2}$ and $\\cos(\\pi - \\alpha) = -\\cos\\alpha$, we get:\n$$\\cos\\left(\\pi - \\frac{\\pi}{3}\\right) = -\\frac{1}{2}$$',
              'Thus $\\theta = \\frac{2\\pi}{3}$, which belongs to $[0, \\pi]$.',
            ],
            answer: '$\\frac{2\\pi}{3}$',
          },
        ],
      },
      {
        id: '12-2-2',
        label: 'Ex 2.2',
        title: 'Exercise 2.2',
        topicSummary: 'Simplifying inverse trigonometric expressions via identities',
        questions: [
          {
            id: '12-2-2-7',
            number: '7',
            question:
              'Write $\\tan^{-1}\\left(\\frac{\\cos x - \\sin x}{\\cos x + \\sin x}\\right)$, $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$ in the simplest form.',
            given: '$\\tan^{-1}\\left(\\frac{\\cos x - \\sin x}{\\cos x + \\sin x}\\right)$ with $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$.',
            formulaUsed: '$\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A \\tan B}$',
            steps: [
              'Since $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$, examine the expression by dividing numerator and denominator by $\\cos x$ (when $\\cos x \\neq 0$, and note at $x=\\frac{\\pi}{2}$ it gives $\\tan^{-1}(-1) = -\\frac{\\pi}{4} = \\frac{\\pi}{4}-\\frac{\\pi}{2}$):',
              '$$\\frac{\\cos x - \\sin x}{\\cos x + \\sin x} = \\frac{1 - \\tan x}{1 + \\tan x} = \\frac{\\tan\\frac{\\pi}{4} - \\tan x}{1 + \\tan\\frac{\\pi}{4}\\tan x} = \\tan\\left(\\frac{\\pi}{4} - x\\right)$$',
              'From $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$, multiplying by $-1$ and adding $\\frac{\\pi}{4}$ gives $-\\frac{\\pi}{2} < \\frac{\\pi}{4} - x < \\frac{\\pi}{2}$, which lies strictly inside the principal branch of $\\tan^{-1}$.',
              'Hence:\n$$\\tan^{-1}\\left(\\tan\\left(\\frac{\\pi}{4} - x\\right)\\right) = \\frac{\\pi}{4} - x$$',
            ],
            answer: '$\\frac{\\pi}{4} - x$',
          },
        ],
      },
      {
        id: '12-2-misc',
        label: 'Misc. Exercise',
        title: 'Miscellaneous Exercise on Chapter 2',
        topicSummary: 'Evaluating inverse trigonometric values outside standard intervals',
        questions: [
          {
            id: '12-2-misc-1',
            number: '1',
            question: 'Find the value of $\\cos^{-1}\\left(\\cos \\frac{13\\pi}{6}\\right)$.',
            given: '$\\cos^{-1}\\left(\\cos \\frac{13\\pi}{6}\\right)$.',
            formulaUsed: '$\\cos(2\\pi + \\theta) = \\cos\\theta$; $\\cos^{-1}(\\cos\\theta) = \\theta$ for $\\theta \\in [0, \\pi]$.',
            steps: [
              'Notice that $\\frac{13\\pi}{6} \\notin [0, \\pi]$, so we cannot directly cancel $\\cos^{-1}$ and $\\cos$.',
              '**Rewrite the angle**\n$$\\frac{13\\pi}{6} = 2\\pi + \\frac{\\pi}{6}$$\nTherefore,\n$$\\cos\\left(\\frac{13\\pi}{6}\\right) = \\cos\\left(2\\pi + \\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{6}$$',
              'Since $\\frac{\\pi}{6} \\in [0, \\pi]$,\n$$\\cos^{-1}\\left(\\cos\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6}$$',
            ],
            answer: '$\\frac{\\pi}{6}$',
          },
        ],
      },
    ],
  },
  {
    number: 3,
    slug: 'matrices',
    title: 'Matrices',
    unit: 'Algebra',
    summary:
      'Matrix order, types, addition, scalar/matrix multiplication, transpose, and decomposition into symmetric + skew-symmetric matrices.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Inverse of a matrix by elementary operations (old Ex 3.4) dropped; Ex 3.1 to Ex 3.3 & Misc retained.',
    visualizer: 'matrices-det',
    formulas: [
      {name: 'Transpose Product', expression: '(AB)\' = B\'A\''},
      {name: 'Symmetric / Skew', expression: 'A\' = A \\;\\text{(Sym)}, \\quad A\' = -A \\;\\text{(Skew)}'},
      {name: 'Unique Decomposition', expression: 'A = \\frac{1}{2}(A + A\') + \\frac{1}{2}(A - A\')'},
    ],
    concepts: [
      {
        title: 'Matrix Multiplication & Transpose Decomposition',
        explanation:
          '$AB$ is defined only when columns of $A$ equal rows of $B$, and in general $AB \\neq BA$. Every square matrix $A$ splits uniquely into symmetric $\\frac{1}{2}(A + A\')$ and skew-symmetric $\\frac{1}{2}(A - A\')$.',
      },
    ],
    exercises: [
      {
        id: '12-3-1',
        label: 'Ex 3.1',
        title: 'Exercise 3.1',
        topicSummary: 'Order of a matrix and identifying elements',
        questions: [
          {
            id: '12-3-1-1',
            number: '1',
            question:
              'In the matrix $A = \\begin{bmatrix} 2 & 5 & 19 & -7 \\\\ 35 & -2 & \\frac{5}{2} & 12 \\\\ \\sqrt{3} & 1 & -5 & 17 \\end{bmatrix}$, write: (i) the order of the matrix, (ii) the number of elements, (iii) the elements $a_{13}, a_{21}, a_{33}, a_{24}, a_{23}$.',
            steps: [
              '**Part (i)**\n$A$ has $3$ rows and $4$ columns, so its order is $3 \\times 4$.',
              '**Part (ii)**\nTotal number of elements $= 3 \\times 4 = 12$.',
              '**Part (iii)**\nReading entry $a_{ij}$ at row $i$, column $j$: $a_{13} = 19$, $a_{21} = 35$, $a_{33} = -5$, $a_{24} = 12$, $a_{23} = \\frac{5}{2}$.',
            ],
            answer: '(i) $3 \\times 4$, (ii) $12$, (iii) $19, 35, -5, 12, \\frac{5}{2}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Write the order of the matrix $A$.',
                formulaUsed: 'Order of a matrix $= (\\text{Number of rows}) \\times (\\text{Number of columns})$.',
                steps: [
                  '**Count horizontal rows ($m$) and vertical columns ($n$)**\nMatrix $A$ has $m = 3$ horizontal rows and $n = 4$ vertical columns.',
                  '**Write the order**\nOrder of $A = 3 \\times 4$.',
                ],
                answer: '$3 \\times 4$',
              },
              {
                label: '(ii)',
                prompt: 'Write the total number of elements in $A$.',
                formulaUsed: 'Number of elements in an $m \\times n$ matrix $= m \\times n$.',
                steps: [
                  '**Multiply rows by columns**\nSince $A$ has order $3 \\times 4$, total entries $= 3 \\times 4 = 12$.',
                  '**Verify directly**\nEach of the $3$ rows has $4$ entries, giving $12$ elements in total.',
                ],
                answer: '$12$',
              },
              {
                label: '(iii)',
                prompt: 'Write the elements $a_{13}, a_{21}, a_{33}, a_{24}, a_{23}$.',
                formulaUsed: '$a_{ij}$ denotes the element in the $i$-th row and $j$-th column.',
                steps: [
                  '**Locate row $1$, col $3$ and row $2$, col $1$**\n$a_{13}$ (1st row, 3rd col) $= 19$; $a_{21}$ (2nd row, 1st col) $= 35$.',
                  '**Locate remaining entries**\n$a_{33}$ (3rd row, 3rd col) $= -5$; $a_{24}$ (2nd row, 4th col) $= 12$; $a_{23}$ (2nd row, 3rd col) $= \\frac{5}{2}$.',
                ],
                answer: '$a_{13} = 19, \\; a_{21} = 35, \\; a_{33} = -5, \\; a_{24} = 12, \\; a_{23} = \\frac{5}{2}$',
              },
            ],
          },
        ],
      },
      {
        id: '12-3-2',
        label: 'Ex 3.2',
        title: 'Exercise 3.2',
        topicSummary: 'Matrix multiplication and evaluating matrix polynomials',
        questions: [
          {
            id: '12-3-2-15',
            number: '15',
            question:
              'Find $A^2 - 5A + 6I$, if $A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 2 & 1 & 3 \\\\ 1 & -1 & 0 \\end{bmatrix}$.',
            given: '$3 \\times 3$ matrix $A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 2 & 1 & 3 \\\\ 1 & -1 & 0 \\end{bmatrix}$.',
            formulaUsed: '$A^2 = A \\cdot A$; $I = \\text{diag}(1, 1, 1)$.',
            steps: [
              'Compute:\n$$A^2 = A \\cdot A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 2 & 1 & 3 \\\\ 1 & -1 & 0 \\end{bmatrix}\\begin{bmatrix} 2 & 0 & 1 \\\\ 2 & 1 & 3 \\\\ 1 & -1 & 0 \\end{bmatrix} = \\begin{bmatrix} 5 & -1 & 2 \\\\ 9 & -2 & 5 \\\\ 0 & -1 & -2 \\end{bmatrix}$$',
              'Compute:\n$$5A = \\begin{bmatrix} 10 & 0 & 5 \\\\ 10 & 5 & 15 \\\\ 5 & -5 & 0 \\end{bmatrix}$$\nand:\n$$6I = \\begin{bmatrix} 6 & 0 & 0 \\\\ 0 & 6 & 0 \\\\ 0 & 0 & 6 \\end{bmatrix}$$',
              'Combine:\n$$A^2 - 5A + 6I = \\begin{bmatrix} 5-10+6 & -1-0+0 & 2-5+0 \\\\ 9-10+0 & -2-5+6 & 5-15+0 \\\\ 0-5+0 & -1+5+0 & -2-0+6 \\end{bmatrix} = \\begin{bmatrix} 1 & -1 & -3 \\\\ -1 & -1 & -10 \\\\ -5 & 4 & 4 \\end{bmatrix}$$',
            ],
            answer: '$\\begin{bmatrix} 1 & -1 & -3 \\\\ -1 & -1 & -10 \\\\ -5 & 4 & 4 \\end{bmatrix}$',
          },
        ],
      },
      {
        id: '12-3-3',
        label: 'Ex 3.3',
        title: 'Exercise 3.3',
        topicSummary: 'Transpose of a matrix, symmetric and skew-symmetric decompositions',
        questions: [
          {
            id: '12-3-3-10i',
            number: '10(i)',
            question:
              'Express the matrix $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$ as the sum of a symmetric and a skew-symmetric matrix.',
            given: '$A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$.',
            formulaUsed: '$A = P + Q$ where $P = \\frac{1}{2}(A + A\')$ (symmetric) and $Q = \\frac{1}{2}(A - A\')$ (skew-symmetric).',
            steps: [
              '**Find the transpose**\n$$A\' = \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}$$',
              'Let symmetric part:\n$$P = \\frac{1}{2}(A + A\') = \\frac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & -2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$$\nNotice $P\' = P$.',
              'Let skew-symmetric part:\n$$Q = \\frac{1}{2}(A - A\') = \\frac{1}{2}\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$$\nNotice $Q\' = -Q$.',
              '**Verify**\n$$P + Q = \\begin{bmatrix} 3+0 & 3+2 \\\\ 3-2 & -1+0 \\end{bmatrix} = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix} = A$$',
            ],
            answer: '$\\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix} + \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$',
          },
        ],
      },
    ],
  },
  {
    number: 4,
    slug: 'determinants',
    title: 'Determinants',
    unit: 'Algebra',
    summary:
      'Expansion of $2\\times 2$ and $3\\times 3$ determinants, area of triangles, minors, cofactors, adjoint, matrix inverse $A^{-1} = \\frac{1}{|A|}\\text{adj }A$, and Martin’s rule for linear systems.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Properties of Determinants (old Ex 4.2) dropped; remaining exercises renumbered to Ex 4.1–4.5.',
    visualizer: 'matrices-det',
    formulas: [
      {name: 'Scalar Multiple Det', expression: '|kA| = k^n |A| \\quad (A \\text{ of order } n)'},
      {name: 'Adjoint Identity', expression: 'A(\\text{adj }A) = (\\text{adj }A)A = |A|I'},
      {name: 'Inverse Formula', expression: 'A^{-1} = \\frac{1}{|A|}\\text{adj }A \\quad (|A| \\ne 0)'},
      {name: 'Linear System Solution', expression: 'X = A^{-1}B'},
    ],
    concepts: [
      {
        title: 'Adjoint, Inverse & Solving $AX = B$',
        explanation:
          'A square matrix is invertible iff $|A| \\neq 0$ (non-singular). For a system $AX = B$: if $|A| \\neq 0$, unique solution $X = A^{-1}B$; if $|A| = 0$ and $(\\text{adj }A)B \\neq O$, no solution; if $(\\text{adj }A)B = O$, either infinitely many or no solution.',
      },
    ],
    exercises: [
      {
        id: '12-4-1',
        label: 'Ex 4.1',
        title: 'Exercise 4.1',
        topicSummary: 'Evaluating determinants and scalar multiple property $|kA| = k^n|A|$',
        questions: [
          {
            id: '12-4-1-3',
            number: '3',
            question: 'If $A = \\begin{bmatrix} 1 & 2 \\\\ 4 & 2 \\end{bmatrix}$, then show that $|2A| = 4|A|$.',
            given: '$2 \\times 2$ matrix $A = \\begin{bmatrix} 1 & 2 \\\\ 4 & 2 \\end{bmatrix}$.',
            formulaUsed: '$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc$',
            steps: [
              'Compute:\n$$2A = 2\\begin{bmatrix} 1 & 2 \\\\ 4 & 2 \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 8 & 4 \\end{bmatrix}$$',
              '$$\n\\begin{aligned}\n\\text{LHS} &= |2A| \\\\\n&= (2)(4) - (8)(4) \\\\\n&= 8 - 32 \\\\\n&= -24\n\\end{aligned}\n$$',
              'Compute:\n$$|A| = (1)(2) - (4)(2) = 2 - 8 = -6$$',
              'RHS $= 4|A| = 4(-6) = -24$. Thus LHS $=$ RHS.',
            ],
            answer: 'Verified: $|2A| = -24 = 4|A|$.',
          },
        ],
      },
      {
        id: '12-4-2',
        label: 'Ex 4.2',
        title: 'Exercise 4.2',
        topicSummary: 'Area of triangles and collinearity using determinants',
        questions: [
          {
            id: '12-4-2-3i',
            number: '3(i)',
            question:
              'Find values of $k$ if area of triangle is $4$ sq. units and vertices are $(k, 0), (4, 0), (0, 2)$.',
            given: 'Vertices $(k, 0), (4, 0), (0, 2)$ and area $\\Delta = 4$ sq. units.',
            formulaUsed: '$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|$',
            steps: [
              'Area:\n$$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} k & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 0 & 2 & 1 \\end{vmatrix}\\right| = 4$$',
              '**Expand along column 2**\n$$\n\\begin{aligned}\n\\frac{1}{2}|-2(k - 4)| &= 4 \\\\\n|4 - k| &= 4\n\\end{aligned}\n$$',
              'Therefore $4 - k = \\pm 4$, giving $k = 0$ or $k = 8$.',
            ],
            answer: '$k = 0$ or $k = 8$',
          },
        ],
      },
      {
        id: '12-4-5',
        label: 'Ex 4.5',
        title: 'Exercise 4.5',
        topicSummary: 'Solving systems of linear equations by matrix inverse method',
        questions: [
          {
            id: '12-4-5-11',
            number: '11',
            question:
              'Solve the system of linear equations using matrix method: $2x + y + z = 1$, $x - 2y - z = \\frac{3}{2}$, $3y - 5z = 9$.',
            given: 'System: $2x + y + z = 1$, $x - 2y - z = \\frac{3}{2}$, $3y - 5z = 9$.',
            formulaUsed: '$AX = B \\implies X = A^{-1}B = \\frac{1}{|A|}(\\text{adj } A)B$',
            steps: [
              '**Multiply the second equation by $2$ to clear fractions**\n$2x - 4y - 2z = 3$.',
              'Write in matrix form $AX = B$ with:\n$$A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 2 & -4 & -2 \\\\ 0 & 3 & -5 \\end{bmatrix}$$\n\n$$X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}$$\n\n$$B = \\begin{bmatrix} 1 \\\\ 3 \\\\ 9 \\end{bmatrix}$$',
              'Compute:\n$$|A| = 2(20 + 6) - 1(-10 - 0) + 1(6 - 0) = 52 + 10 + 6 = 68 \\neq 0$$\nTherefore, $A^{-1}$ exists.',
              '**Compute cofactors of $A$**\n$$C_{11}=26, C_{12}=10, C_{13}=6;\\; C_{21}=8, C_{22}=-10, C_{23}=-6;\\; C_{31}=2, C_{32}=6, C_{33}=-10$$',
              'Transpose to get:\n$$\\text{adj }A = \\begin{bmatrix} 26 & 8 & 2 \\\\ 10 & -10 & 6 \\\\ 6 & -6 & -10 \\end{bmatrix}$$',
              'Thus:\n$$X = \\frac{1}{68}(\\text{adj }A)B = \\frac{1}{68}\\begin{bmatrix} 26+24+18 \\\\ 10-30+54 \\\\ 6-18-90 \\end{bmatrix} = \\frac{1}{68}\\begin{bmatrix} 68 \\\\ 34 \\\\ -102 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1/2 \\\\ -3/2 \\end{bmatrix}$$',
            ],
            answer: '$x = 1, \\; y = \\frac{1}{2}, \\; z = -\\frac{3}{2}$',
          },
        ],
      },
    ],
  },
  {
    number: 5,
    slug: 'continuity-and-differentiability',
    title: 'Continuity and Differentiability',
    unit: 'Calculus',
    summary:
      'Left/right limits for continuity, differentiability, chain rule, implicit differentiation, inverse trig derivatives, logarithmic differentiation, parametric forms, and second-order derivatives.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Rolle’s & Lagrange’s Mean Value Theorems (old Ex 5.8) dropped; Ex 5.1 to Ex 5.7 & Misc retained.',
    visualizer: 'derivative',
    formulas: [
      {name: 'Continuity at c', expression: '\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)'},
      {name: 'Parametric Derivative', expression: '\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}'},
      {name: 'Exponential / Log', expression: '\\frac{d}{dx}(a^x) = a^x \\ln a, \\quad \\frac{d}{dx}(\\ln x) = \\frac{1}{x}'},
    ],
    concepts: [
      {
        title: 'Logarithmic & Parametric Differentiation',
        explanation:
          'Whenever the variable appears in BOTH base and exponent ($u(x)^{v(x)}$) or inside a messy product/quotient, take $\\ln$ on both sides before differentiating.',
      },
    ],
    exercises: [
      {
        id: '12-5-1',
        label: 'Ex 5.1',
        title: 'Exercise 5.1',
        topicSummary: 'Continuity of piecewise functions at transition points',
        questions: [
          {
            id: '12-5-1-26',
            number: '26',
            question:
              'Find the value of $k$ so that $f(x) = \\begin{cases} \\frac{k\\cos x}{\\pi - 2x}, & \\text{if } x \\neq \\frac{\\pi}{2} \\\\ 3, & \\text{if } x = \\frac{\\pi}{2} \\end{cases}$ is continuous at $x = \\frac{\\pi}{2}$.',
            given: '$f(x)$ is continuous at $x = \\frac{\\pi}{2}$ with $f\\left(\\frac{\\pi}{2}\\right) = 3$.',
            formulaUsed: '$\\lim_{x \\to c} f(x) = f(c)$ and $\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$',
            steps: [
              'For continuity at $x = \\frac{\\pi}{2}$, we require:\n$$\\lim_{x\\to \\pi/2} f(x) = f(\\frac{\\pi}{2}) = 3$$',
              'Substitute $x = \\frac{\\pi}{2} + h$, so as $x \\to \\frac{\\pi}{2}$, $h \\to 0$ and $\\pi - 2x = -2h$.',
              '$$\\lim_{h\\to 0} \\frac{k\\cos(\\frac{\\pi}{2} + h)}{-2h} = \\lim_{h\\to 0} \\frac{-k\\sin h}{-2h} = \\frac{k}{2} \\lim_{h\\to 0}\\frac{\\sin h}{h} = \\frac{k}{2}$$',
              'Equating $\\frac{k}{2} = 3$ gives $k = 6$.',
            ],
            answer: '$k = 6$',
          },
        ],
      },
      {
        id: '12-5-3',
        label: 'Ex 5.3',
        title: 'Exercise 5.3',
        topicSummary: 'Implicit differentiation and inverse trigonometric derivatives',
        questions: [
          {
            id: '12-5-3-10',
            number: '10',
            question:
              'Find $\\frac{dy}{dx}$ if $y = \\tan^{-1}\\left(\\frac{3x - x^3}{1 - 3x^2}\\right)$, $-\\frac{1}{\\sqrt{3}} < x < \\frac{1}{\\sqrt{3}}$.',
            given: '$y = \\tan^{-1}\\left(\\frac{3x - x^3}{1 - 3x^2}\\right)$, $-\\frac{1}{\\sqrt{3}} < x < \\frac{1}{\\sqrt{3}}$.',
            formulaUsed: '$\\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}$ and $\\frac{d}{dx}(\\tan^{-1} x) = \\frac{1}{1+x^2}$',
            steps: [
              'Substitute $x = \\tan\\theta$, so $\\theta = \\tan^{-1}x$. Since $-\\frac{1}{\\sqrt{3}} < x < \\frac{1}{\\sqrt{3}}$, we have $-\\frac{\\pi}{6} < \\theta < \\frac{\\pi}{6}$.',
              'Then:\n$$\\frac{3x - x^3}{1 - 3x^2} = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta} = \\tan 3\\theta$$',
              'Since $3\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$,\n$$y = \\tan^{-1}(\\tan 3\\theta) = 3\\theta = 3\\tan^{-1}x$$',
              '**Differentiating with respect to $x$**\n$\\frac{dy}{dx} = \\frac{3}{1 + x^2}$.',
            ],
            answer: '$\\frac{3}{1 + x^2}$',
            alternateSolution: {
              title: 'Method 2: Direct Chain Rule + Quotient Rule',
              whenToUse: 'Confirms the answer directly if you do not recall the $\\tan 3\\theta$ triple-angle identity.',
              steps: [
                '$$\\frac{dy}{dx} = \\frac{1}{1 + \\left(\\frac{3x-x^3}{1-3x^2}\\right)^2} \\cdot \\frac{(1-3x^2)(3-3x^2) - (3x-x^3)(-6x)}{(1-3x^2)^2}$$',
                '**Denominator simplifies**\n$$(1-3x^2)^2 + (3x-x^3)^2 = 1 + 3x^2 + 3x^4 + x^6 = (1+x^2)^3$$',
                '**Numerator simplifies**\n$3 + 6x^2 + 3x^4 = 3(1+x^2)^2$, so:\n$$\\frac{dy}{dx} = \\frac{3(1+x^2)^2}{(1+x^2)^3} = \\frac{3}{1+x^2}$$',
              ],
            },
          },
        ],
      },
      {
        id: '12-5-5',
        label: 'Ex 5.5',
        title: 'Exercise 5.5',
        topicSummary: 'Logarithmic differentiation of variable-base variable-power expressions',
        questions: [
          {
            id: '12-5-5-6',
            number: '6',
            question:
              'Differentiate $y = \\left(x + \\frac{1}{x}\\right)^x + x^{1 + \\frac{1}{x}}$ with respect to $x$.',
            hint: 'NEVER take $\\ln$ across a $+$ sign! Split as $y = u + v$, differentiate $u$ and $v$ separately via $\\ln$, then add.',
            given: '$y = \\left(x + \\frac{1}{x}\\right)^x + x^{1 + \\frac{1}{x}}$.',
            formulaUsed: 'Logarithmic differentiation: $\\frac{d}{dx}[f(x)^{g(x)}] = f(x)^{g(x)} \\frac{d}{dx}[g(x)\\ln f(x)]$',
            steps: [
              'Let $u = \\left(x + \\frac{1}{x}\\right)^x$ and $v = x^{1 + \\frac{1}{x}}$, so $y = u + v$ and:\n$$\\frac{dy}{dx} = \\frac{du}{dx} + \\frac{dv}{dx}$$',
              '**Taking log on $u$**\n$$\\ln u = x \\ln\\left(x + \\frac{1}{x}\\right)$$\nDifferentiate both sides:\n$$\\frac{1}{u}\\frac{du}{dx} = \\ln\\left(x + \\frac{1}{x}\\right) + x\\frac{1 - 1/x^2}{x + 1/x} = \\ln\\left(x + \\frac{1}{x}\\right) + \\frac{x^2 - 1}{x^2 + 1}$$',
              '**Taking log on $v$**\n$$\\ln v = \\left(1 + \\frac{1}{x}\\right)\\ln x$$\nDifferentiate both sides:\n$$\\frac{1}{v}\\frac{dv}{dx} = \\left(1 + \\frac{1}{x}\\right)\\frac{1}{x} + (\\ln x)\\left(-\\frac{1}{x^2}\\right) = \\frac{x + 1 - \\ln x}{x^2}$$',
              'Multiply back by $u$ and $v$ and add $\\frac{du}{dx} + \\frac{dv}{dx}$.',
            ],
            answer:
              '$\\left(x+\\frac{1}{x}\\right)^x\\left[\\ln\\left(x+\\frac{1}{x}\\right)+\\frac{x^2-1}{x^2+1}\\right] + x^{1+\\frac{1}{x}}\\left[\\frac{x+1-\\ln x}{x^2}\\right]$',
          },
        ],
      },
      {
        id: '12-5-6',
        label: 'Ex 5.6',
        title: 'Exercise 5.6',
        topicSummary: 'Derivatives of functions in parametric forms',
        questions: [
          {
            id: '12-5-6-7',
            number: '7',
            question:
              'Find $\\frac{dy}{dx}$ when $x = \\frac{\\sin^3 t}{\\sqrt{\\cos 2t}}$ and $y = \\frac{\\cos^3 t}{\\sqrt{\\cos 2t}}$.',
            given: 'Parametric equations $x = \\frac{\\sin^3 t}{\\sqrt{\\cos 2t}}$ and $y = \\frac{\\cos^3 t}{\\sqrt{\\cos 2t}}$.',
            formulaUsed: '$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$',
            steps: [
              '**Differentiate $x$**\n$$\\frac{dx}{dt} = \\frac{\\sqrt{\\cos 2t}\\cdot 3\\sin^2 t\\cos t - \\sin^3 t\\cdot\\frac{-\\sin 2t}{\\sqrt{\\cos 2t}}}{\\cos 2t} = \\frac{\\sin^2 t(3\\cos t\\cos 2t + \\sin t\\sin 2t)}{(\\cos 2t)^{3/2}}$$',
              '**Using $\\cos 2t = 1 - 2\\sin^2 t$ and $\\sin 2t = 2\\sin t\\cos t$**\n$$3\\cos t(1-2\\sin^2 t)+2\\sin^2 t\\cos t = \\cos t(3 - 4\\sin^2 t)$$\nTherefore,\n$$\\frac{dx}{dt} = \\frac{\\sin^2 t\\cos t(3 - 4\\sin^2 t)}{(\\cos 2t)^{3/2}}$$',
              '**Differentiate $y$**\n$$\\frac{dy}{dt} = \\frac{-\\cos^2 t(3\\sin t\\cos 2t - \\cos t\\sin 2t)}{(\\cos 2t)^{3/2}}$$\nUsing $\\cos 2t = 2\\cos^2 t - 1$ gives:\n$$3\\sin t(2\\cos^2 t - 1) - 2\\sin t\\cos^2 t = \\sin t(4\\cos^2 t - 3)$$\nTherefore,\n$$\\frac{dy}{dt} = \\frac{\\sin t\\cos^2 t(3 - 4\\cos^2 t)}{(\\cos 2t)^{3/2}}$$',
              'Divide:\n$$\\frac{dy/dt}{dx/dt} = \\frac{\\cos t(3 - 4\\cos^2 t)}{\\sin t(3 - 4\\sin^2 t)} = \\frac{-(4\\cos^3 t - 3\\cos t)}{3\\sin t - 4\\sin^3 t} = -\\frac{\\cos 3t}{\\sin 3t} = -\\cot 3t$$',
            ],
            answer: '$-\\cot 3t$',
          },
        ],
      },
      {
        id: '12-5-7',
        label: 'Ex 5.7',
        title: 'Exercise 5.7',
        topicSummary: 'Second-order derivatives and differential identities',
        questions: [
          {
            id: '12-5-7-17',
            number: '17',
            question:
              'If $y = (\\tan^{-1} x)^2$, show that $(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1 = 2$.',
            given: '$y = (\\tan^{-1} x)^2$.',
            formulaUsed: '$\\frac{d}{dx}(\\tan^{-1} x) = \\frac{1}{1+x^2}$ and Product Rule',
            steps: [
              '**Differentiate once**\n$$y_1 = 2(\\tan^{-1} x)\\cdot\\frac{1}{1+x^2}$$',
              '**Multiply by $(1 + x^2)$ before taking the second derivative**\n$(1 + x^2)y_1 = 2\\tan^{-1} x$.',
              '**Differentiate both sides with respect to $x$ using the product rule**\n$$(1 + x^2)y_2 + 2x y_1 = \\frac{2}{1 + x^2}$$',
              '**Multiply throughout by $(1 + x^2)$**\n$$(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1 = 2$$',
            ],
            answer: 'Shown: $(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1 = 2$.',
          },
        ],
      },
    ],
  },
  {
    number: 6,
    slug: 'application-of-derivatives',
    title: 'Application of Derivatives',
    unit: 'Calculus',
    summary:
      'Rate of change of quantities, strictly increasing/decreasing intervals via $f\'(x)$, local maxima & minima (First and Second Derivative Tests), and absolute extrema on $[a, b]$.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Tangents & Normals (old Ex 6.3) and Approximations (old Ex 6.4) removed; Rate of Change, Monotonicity, and Maxima/Minima retained as Ex 6.1–6.3 & Misc.',
    visualizer: 'derivative',
    formulas: [
      {name: 'Increasing / Decreasing', expression: 'f\'(x) > 0 \\text{ (strictly inc.)},\\; f\'(x) < 0 \\text{ (strictly dec.)}'},
      {name: 'Second Derivative Test', expression: 'f\'(c)=0 \\text{ and } f\'\'(c) < 0 \\implies \\text{Local Max}'},
      {name: 'Local Minimum', expression: 'f\'(c)=0 \\text{ and } f\'\'(c) > 0 \\implies \\text{Local Min}'},
    ],
    concepts: [
      {
        title: 'First vs Second Derivative Test for Extrema',
        explanation:
          'Find critical points where $f\'(x) = 0$. If $f\'\'(c) < 0$, $c$ is a local maximum; if $f\'\'(c) > 0$, local minimum. If $f\'\'(c) = 0$, fall back to checking the sign change of $f\'(x)$ around $c$.',
      },
    ],
    exercises: [
      {
        id: '12-6-1',
        label: 'Ex 6.1',
        title: 'Exercise 6.1',
        topicSummary: 'Rate of change of area, volume, and moving quantities',
        questions: [
          {
            id: '12-6-1-5',
            number: '5',
            question:
              'A stone is dropped into a quiet lake and waves move in circles at the speed of $5\\text{ cm/s}$. At the instant when the radius of the circular wave is $8\\text{ cm}$, how fast is the enclosed area increasing?',
            given: '$\\frac{dr}{dt} = 5\\text{ cm/s}$, instant radius $r = 8\\text{ cm}$.',
            formulaUsed: '$A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$',
            steps: [
              'Let $r$ be the radius at time $t$; given $\\frac{dr}{dt} = 5\\text{ cm/s}$.',
              '**Area $A = \\pi r^2$. Differentiating with respect to $t$**\n$$\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$$',
              '**At $r = 8\\text{ cm}$**\n$$\\frac{dA}{dt} = 2\\pi(8)(5) = 80\\pi\\text{ cm}^2/\\text{s}$$',
            ],
            answer: '$80\\pi\\text{ cm}^2/\\text{s}$',
          },
        ],
      },
      {
        id: '12-6-2',
        label: 'Ex 6.2',
        title: 'Exercise 6.2',
        topicSummary: 'Finding intervals where a function is strictly increasing or decreasing',
        questions: [
          {
            id: '12-6-2-6a',
            number: '6(a)',
            question:
              'Find the intervals in which $f(x) = x^2 + 2x - 5$ is strictly increasing or strictly decreasing.',
            given: '$f(x) = x^2 + 2x - 5$.',
            formulaUsed: 'Strictly increasing when $f\'(x) > 0$; strictly decreasing when $f\'(x) < 0$.',
            steps: [
              '**Differentiate**\n$f\'(x) = 2x + 2 = 2(x + 1)$.',
              'Set:\n$$\n\\begin{aligned}\nf\'(x) &= 0 \\\\\nx &= -1\n\\end{aligned}\n$$\nDividing $\\mathbb{R}$ into $(-\\infty, -1)$ and $(-1, \\infty)$.',
              'On $(-\\infty, -1)$, $f\'(x) < 0$ (strictly decreasing); on $(-1, \\infty)$, $f\'(x) > 0$ (strictly increasing).',
            ],
            answer: 'Strictly increasing on $(-1, \\infty)$, strictly decreasing on $(-\\infty, -1)$.',
          },
        ],
      },
      {
        id: '12-6-3',
        label: 'Ex 6.3',
        title: 'Exercise 6.3',
        topicSummary: 'Maxima, minima, and geometry/container optimization word problems',
        questions: [
          {
            id: '12-6-3-18',
            number: '18',
            question:
              'A square piece of tin of side $18\\text{ cm}$ is to be made into a box without top, by cutting a square from each corner and folding up the flaps. What should be the side of the square to be cut off so that the volume of the box is maximum?',
            figure: 'tin-box-cutout',
            given: 'Square tin side $= 18\\text{ cm}$; corner square side cut off $= x\\text{ cm}$.',
            formulaUsed: 'Volume $V(x) = x(18 - 2x)^2$; Second Derivative Test ($V\'(c) = 0, \\; V\'\'(c) < 0$)',
            steps: [
              'Let the side of each corner square cut off be $x\\text{ cm}$ ($0 < x < 9$). The base of the open box has dimensions $(18 - 2x) \\times (18 - 2x)$ and height $x$.',
              'Volume $V(x) = x(18 - 2x)^2 = 4x(9 - x)^2$.',
              '**Differentiate**\n$$V\'(x) = 4[(9 - x)^2 + x \\cdot 2(9 - x)(-1)] = 4(9 - x)(9 - 3x) = 12(9 - x)(3 - x)$$',
              'Setting $V\'(x) = 0$ gives $x = 3$ or $x = 9$ (reject $x = 9$ as base becomes $0$).',
              '$V\'\'(x) = 12(2x - 12)$. At $x = 3$, $V\'\'(3) = 12(-6) = -72 < 0$, confirming maximum volume.',
            ],
            answer: '$3\\text{ cm}$',
          },
        ],
      },
    ],
  },
];
