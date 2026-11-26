import type {ChapterData} from '../../types/ncert';

export const CHAPTER_12: ChapterData = {
  number: 12,
  slug: 'limits-and-derivatives',
  title: 'Limits and Derivatives',
  unit: 'Calculus',
  summary:
    'Complete NCERT coverage of Limits (polynomial, rational, and trigonometric), LHL/RHL existence, First Principle of Differentiation, Product Rule, Quotient Rule, and Derivatives of standard algebraic & trig functions.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Renumbered from Ch. 13 to Ch. 12. All exercises (12.1, 12.2, and Miscellaneous) are retained in full.',
  visualizer: 'derivative',
  formulas: [
    {name: 'Power Limit', expression: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}'},
    {name: 'Trig Limits', expression: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0'},
    {name: 'First Principle', expression: 'f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}'},
    {name: 'Product Rule', expression: '(uv)\' = u\'v + uv\''},
    {name: 'Quotient Rule', expression: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}'},
    {name: 'Standard Derivatives', expression: '\\frac{d}{dx}(x^n)=nx^{n-1}, \\; (\\sin x)\'=\\cos x, \\; (\\cos x)\'=-\\sin x, \\; (\\tan x)\'=\\sec^2 x'},
  ],
  concepts: [
    {
      title: 'Existence & Algebra of Limits',
      explanation:
        '$\\lim_{x \\to a} f(x) = l$ if and only if Left-Hand Limit $\\lim_{x \\to a^-} f(x)$ and Right-Hand Limit $\\lim_{x \\to a^+} f(x)$ both exist and equal $l$.',
      formula: '\\lim_{x \\to a} [f(x) \\cdot g(x)] = \\lim_{x \\to a} f(x) \\cdot \\lim_{x \\to a} g(x)',
    },
    {
      title: 'Standard Derivatives Table',
      explanation: 'Every derivative rule below is proved in NCERT Class 11 from the First Principle.',
      table: {
        headers: ['Function $f(x)$', 'Derivative $f\'(x)$'],
        rows: [
          ['$c$ (constant)', '$0$'],
          ['$x^n$', '$nx^{n-1}$'],
          ['$\\sin x$', '$\\cos x$'],
          ['$\\cos x$', '$-\\sin x$'],
          ['$\\tan x$', '$\\sec^2 x$'],
        ],
      },
    },
  ],
  exercises: [
    {
      id: '12-1',
      label: 'Ex 12.1',
      title: 'Exercise 12.1',
      topicSummary: 'All 32 Questions: Polynomial, rational, trigonometric, and piecewise limits',
      questions: [
        {
          id: '12-1-1',
          number: '1',
          question: 'Evaluate $\\lim_{x \\to 3} (x + 3)$.',
          steps: [
            'Since $x + 3$ is a polynomial, evaluate directly by substituting $x = 3$:',
            '$$\\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$$',
          ],
          answer: '$6$',
        },
        {
          id: '12-1-2',
          number: '2',
          question: 'Evaluate $\\lim_{x \\to \\pi} \\left(x - \\frac{22}{7}\\right)$.',
          steps: [
            'Direct substitution of $x = \\pi$ into the linear polynomial gives:',
            '$$\\lim_{x \\to \\pi} \\left(x - \\frac{22}{7}\\right) = \\pi - \\frac{22}{7}$$',
          ],
          answer: '$\\pi - \\frac{22}{7}$',
        },
        {
          id: '12-1-3',
          number: '3',
          question: 'Evaluate $\\lim_{r \\to 1} \\pi r^2$.',
          steps: [
            'Substitute $r = 1$ directly into $\\pi r^2$:',
            '$\\pi (1)^2 = \\pi$.',
          ],
          answer: '$\\pi$',
        },
        {
          id: '12-1-4',
          number: '4',
          question: 'Evaluate $\\lim_{x \\to 4} \\frac{4x + 3}{x - 2}$.',
          steps: [
            '**Check denominator at $x = 4$**\n$4 - 2 = 2 \\neq 0$, so direct substitution applies.',
            '$$\\frac{4(4) + 3}{4 - 2} = \\frac{16 + 3}{2} = \\frac{19}{2}$$',
          ],
          answer: '$\\frac{19}{2}$',
        },
        {
          id: '12-1-5',
          number: '5',
          question: 'Evaluate $\\lim_{x \\to -1} \\frac{x^{10} + x^5 + 1}{x - 1}$.',
          steps: [
            'Denominator at $x = -1$ is $-1 - 1 = -2 \\neq 0$. Substitute $x = -1$:',
            '$$\\frac{(-1)^{10} + (-1)^5 + 1}{-1 - 1} = \\frac{1 - 1 + 1}{-2} = -\\frac{1}{2}$$',
          ],
          answer: '$-\\frac{1}{2}$',
        },
        {
          id: '12-1-6',
          number: '6',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{(x + 1)^5 - 1}{x}$.',
          steps: [
            'Direct substitution gives $\\frac{0}{0}$. Let $y = x + 1$, so $x = y - 1$ and $y \\to 1$ as $x \\to 0$.',
            'Limit becomes $\\lim_{y \\to 1} \\frac{y^5 - 1^5}{y - 1}$.',
            '**Using $\\lim_{y \\to a} \\frac{y^n - a^n}{y - a} = n a^{n-1}$**\n$5(1)^{5-1} = 5$.',
          ],
          answer: '$5$',
        },
        {
          id: '12-1-7',
          number: '7',
          question: 'Evaluate $\\lim_{x \\to 2} \\frac{3x^2 - x - 10}{x^2 - 4}$.',
          steps: [
            'At $x = 2$, form is $\\frac{0}{0}$. Factor numerator and denominator:',
            '$3x^2 - x - 10 = (3x + 5)(x - 2)$ and $x^2 - 4 = (x - 2)(x + 2)$.',
            '**Cancel $(x - 2)$ for $x \\neq 2$**\n$$\\lim_{x \\to 2} \\frac{3x + 5}{x + 2} = \\frac{3(2) + 5}{2 + 2} = \\frac{11}{4}$$',
          ],
          answer: '$\\frac{11}{4}$',
        },
        {
          id: '12-1-8',
          number: '8',
          question: 'Evaluate $\\lim_{x \\to 3} \\frac{x^4 - 81}{2x^2 - 5x - 3}$.',
          steps: [
            '**At $x = 3$, form is $\\frac{0}{0}$. Factor numerator**\n$$x^4 - 81 = (x^2 - 9)(x^2 + 9) = (x - 3)(x + 3)(x^2 + 9)$$',
            '**Factor denominator**\n$2x^2 - 5x - 3 = (2x + 1)(x - 3)$.',
            '**Cancel $(x - 3)$**\n$$\\lim_{x \\to 3} \\frac{(x + 3)(x^2 + 9)}{2x + 1} = \\frac{(3 + 3)(9 + 9)}{6 + 1} = \\frac{108}{7}$$',
          ],
          answer: '$\\frac{108}{7}$',
          alternateSolution: {
            title: 'Method 2: Standard Power-Limit Formula',
            whenToUse: 'Avoids factoring higher-degree polynomials like $x^4 - 81$.',
            steps: [
              'Rewrite as $\\lim_{x \\to 3} \\frac{x^4 - 3^4}{x - 3} \\cdot \\frac{1}{2x + 1}$.',
              '**Apply $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = na^{n-1}$**\n$$(4 \\cdot 3^3) \\cdot \\frac{1}{2(3) + 1} = \\frac{108}{7}$$',
            ],
          },
        },
        {
          id: '12-1-9',
          number: '9',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{ax + b}{cx + 1}$.',
          steps: [
            'At $x = 0$, denominator is $0 + 1 = 1 \\neq 0$.',
            '**Substitute $x = 0$**\n$\\frac{a(0) + b}{c(0) + 1} = b$.',
          ],
          answer: '$b$',
        },
        {
          id: '12-1-10',
          number: '10',
          question: 'Evaluate $\\lim_{z \\to 1} \\frac{z^{1/3} - 1}{z^{1/6} - 1}$.',
          steps: [
            'At $z = 1$, form is $\\frac{0}{0}$. Put $z = y^6$, so $y \\to 1$ as $z \\to 1$.',
            '$z^{1/3} = y^2$ and $z^{1/6} = y$, so limit becomes:\n$$\\lim_{y \\to 1} \\frac{y^2 - 1}{y - 1} = \\lim_{y \\to 1} (y + 1) = 2$$',
          ],
          answer: '$2$',
          alternateSolution: {
            title: 'Method 2: Divide Numerator & Denominator by $(z - 1)$',
            whenToUse: 'Directly applies the $n a^{n-1}$ power limit identity without substitution.',
            steps: [
              'Write as $\\frac{\\lim_{z \\to 1} \\frac{z^{1/3} - 1^{1/3}}{z - 1}}{\\lim_{z \\to 1} \\frac{z^{1/6} - 1^{1/6}}{z - 1}}$.',
              '**Evaluate both limits**\n$$\\frac{\\frac{1}{3}(1)^{-2/3}}{\\frac{1}{6}(1)^{-5/6}} = \\frac{1/3}{1/6} = 2$$',
            ],
          },
        },
        {
          id: '12-1-11',
          number: '11',
          question: 'Evaluate $\\lim_{x \\to 1} \\frac{ax^2 + bx + c}{cx^2 + bx + a}$, where $a + b + c \\neq 0$.',
          steps: [
            'Denominator at $x = 1$ is $c + b + a \\neq 0$.',
            '**Substitute $x = 1$**\n$\\frac{a + b + c}{c + b + a} = 1$.',
          ],
          answer: '$1$',
        },
        {
          id: '12-1-12',
          number: '12',
          question: 'Evaluate $\\lim_{x \\to -2} \\frac{\\frac{1}{x} + \\frac{1}{2}}{x + 2}$.',
          steps: [
            '**Combine terms in the numerator**\n$$\\frac{1}{x} + \\frac{1}{2} = \\frac{2 + x}{2x}$$',
            'Limit becomes:\n$$\\lim_{x \\to -2} \\frac{x + 2}{2x(x + 2)} = \\lim_{x \\to -2} \\frac{1}{2x} = \\frac{1}{2(-2)} = -\\frac{1}{4}$$',
          ],
          answer: '$-\\frac{1}{4}$',
        },
        {
          id: '12-1-13',
          number: '13',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin ax}{bx}$.',
          steps: [
            '**Multiply and divide by $a$**\n$\\lim_{x \\to 0} \\frac{a}{b} \\cdot \\frac{\\sin ax}{ax}$.',
            'As $x \\to 0$, $ax \\to 0$, so:\n$$\\lim_{ax \\to 0} \\frac{\\sin ax}{ax} = 1$$\nThus limit $= \\frac{a}{b}$.',
          ],
          answer: '$\\frac{a}{b}$',
        },
        {
          id: '12-1-14',
          number: '14',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin ax}{\\sin bx}$, $a, b \\neq 0$.',
          steps: [
            '**Divide numerator and denominator by $x$**\n$\\lim_{x \\to 0} \\frac{a \\cdot \\frac{\\sin ax}{ax}}{b \\cdot \\frac{\\sin bx}{bx}}$.',
            'Since $\\frac{\\sin ax}{ax} \\to 1$ and $\\frac{\\sin bx}{bx} \\to 1$, the limit equals $\\frac{a}{b}$.',
          ],
          answer: '$\\frac{a}{b}$',
        },
        {
          id: '12-1-15',
          number: '15',
          question: 'Evaluate $\\lim_{x \\to \\pi} \\frac{\\sin(\\pi - x)}{\\pi(\\pi - x)}$.',
          steps: [
            'Let $y = \\pi - x$. As $x \\to \\pi$, $y \\to 0$.',
            'Limit becomes:\n$$\\frac{1}{\\pi} \\lim_{y \\to 0} \\frac{\\sin y}{y} = \\frac{1}{\\pi} \\cdot 1 = \\frac{1}{\\pi}$$',
          ],
          answer: '$\\frac{1}{\\pi}$',
        },
        {
          id: '12-1-16',
          number: '16',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\cos x}{\\pi - x}$.',
          steps: [
            'At $x = 0$, numerator is $\\cos 0 = 1$ and denominator is $\\pi - 0 = \\pi \\neq 0$.',
            'By direct substitution, the limit is $\\frac{1}{\\pi}$.',
          ],
          answer: '$\\frac{1}{\\pi}$',
        },
        {
          id: '12-1-17',
          number: '17',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\cos 2x - 1}{\\cos x - 1}$.',
          steps: [
            'Use half-angle identity $1 - \\cos 2\\theta = 2\\sin^2\\theta$:',
            '$$\\frac{-(1 - \\cos 2x)}{-(1 - \\cos x)} = \\frac{2\\sin^2 x}{2\\sin^2(x/2)} = \\frac{(\\sin x / x)^2}{(\\sin(x/2)/(x/2))^2 \\cdot \\frac{1}{4}}$$',
            'As $x \\to 0$, limit:\n$$= \\frac{1^2}{1^2 \\cdot \\frac{1}{4}} = 4$$',
          ],
          answer: '$4$',
        },
        {
          id: '12-1-18',
          number: '18',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{ax + x\\cos x}{b\\sin x}$.',
          steps: [
            'Factor $x$ from numerator and rewrite as $\\lim_{x \\to 0} \\frac{a + \\cos x}{b \\cdot \\frac{\\sin x}{x}}$.',
            '**Substitute $x \\to 0$ ($cos 0 = 1, \\; \\frac{\\sin x}{x} \\to 1$)**\n$$\\frac{a + 1}{b \\cdot 1} = \\frac{a + 1}{b}$$',
          ],
          answer: '$\\frac{a + 1}{b}$',
        },
        {
          id: '12-1-19',
          number: '19',
          question: 'Evaluate $\\lim_{x \\to 0} x \\sec x$.',
          steps: [
            'Write as $\\lim_{x \\to 0} \\frac{x}{\\cos x}$.',
            'At $x = 0$, $\\cos 0 = 1 \\neq 0$, so limit $= \\frac{0}{1} = 0$.',
          ],
          answer: '$0$',
        },
        {
          id: '12-1-20',
          number: '20',
          question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin ax + bx}{ax + \\sin bx}$, $a, b, a + b \\neq 0$.',
          steps: [
            '**Divide numerator and denominator by $x$**\n$\\lim_{x \\to 0} \\frac{a\\frac{\\sin ax}{ax} + b}{a + b\\frac{\\sin bx}{bx}}$.',
            '**Evaluate as $x \\to 0$**\n$$\\frac{a(1) + b}{a + b(1)} = \\frac{a + b}{a + b} = 1$$',
          ],
          answer: '$1$',
        },
        {
          id: '12-1-21',
          number: '21',
          question: 'Evaluate $\\lim_{x \\to 0} (\\csc x - \\cot x)$.',
          steps: [
            '**Convert to $\\sin x$ and $\\cos x$**\n$\\lim_{x \\to 0} \\frac{1 - \\cos x}{\\sin x}$.',
            '**Use half-angle identities**\n$$\\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{2\\sin(x/2)\\cos(x/2)} = \\lim_{x \\to 0} \\tan\\frac{x}{2} = 0$$',
          ],
          answer: '$0$',
        },
        {
          id: '12-1-22',
          number: '22',
          question: 'Evaluate $\\lim_{x \\to \\pi/2} \\frac{\\tan 2x}{x - \\pi/2}$.',
          steps: [
            'Put $y = x - \\frac{\\pi}{2}$, so $x = \\frac{\\pi}{2} + y$ and $y \\to 0$.',
            '$$\\tan 2x = \\tan(\\pi + 2y) = \\tan 2y$$',
            'Limit becomes:\n$$\\lim_{y \\to 0} \\frac{\\tan 2y}{y} = \\lim_{y \\to 0} 2 \\cdot \\frac{\\sin 2y}{2y} \\cdot \\frac{1}{\\cos 2y} = 2(1)(1) = 2$$',
          ],
          answer: '$2$',
        },
        {
          id: '12-1-23',
          number: '23',
          question: 'Find $\\lim_{x \\to 0} f(x)$ and $\\lim_{x \\to 1} f(x)$, where $f(x) = \\begin{cases} 2x + 3, & x \\le 0 \\\\ 3(x + 1), & x > 0 \\end{cases}$.',
          steps: [
            '**At $x = 0$**\nLHL $= \\lim_{x \\to 0^-} (2x + 3) = 3$; RHL $= \\lim_{x \\to 0^+} 3(x + 1) = 3$. Hence $\\lim_{x \\to 0} f(x) = 3$.',
            '**At $x = 1$**\nFor $x$ near $1$ ($x > 0$), $f(x) = 3(x + 1)$, so:\n$$\\lim_{x \\to 1} f(x) = 3(1 + 1) = 6$$',
          ],
          answer: '$\\lim_{x \\to 0} f(x) = 3$ and $\\lim_{x \\to 1} f(x) = 6$',
        },
        {
          id: '12-1-24',
          number: '24',
          question: 'Find $\\lim_{x \\to 1} f(x)$, where $f(x) = \\begin{cases} x^2 - 1, & x \\le 1 \\\\ -x^2 - 1, & x > 1 \\end{cases}$.',
          steps: [
            '$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 1^-} (x^2 - 1) \\\\\n&= 1^2 - 1 \\\\\n&= 0\n\\end{aligned}\n$$',
            '$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 1^+} (-x^2 - 1) \\\\\n&= -1^2 - 1 \\\\\n&= -2\n\\end{aligned}\n$$',
            'Since LHL $\\neq$ RHL, $\\lim_{x \\to 1} f(x)$ does not exist.',
          ],
          answer: 'Does not exist',
        },
        {
          id: '12-1-25',
          number: '25',
          question: 'Evaluate $\\lim_{x \\to 0} f(x)$, where $f(x) = \\begin{cases} \\frac{|x|}{x}, & x \\neq 0 \\\\ 0, & x = 0 \\end{cases}$.',
          steps: [
            '$$\\text{LHL} = \\lim_{x \\to 0^-} \\frac{-x}{x} = -1$$',
            '$$\\text{RHL} = \\lim_{x \\to 0^+} \\frac{x}{x} = 1$$',
            'Since LHL $\\neq$ RHL, $\\lim_{x \\to 0} f(x)$ does not exist.',
          ],
          answer: 'Does not exist',
        },
        {
          id: '12-1-26',
          number: '26',
          question: 'Find $\\lim_{x \\to 0} f(x)$, where $f(x) = \\begin{cases} \\frac{x}{|x|}, & x \\neq 0 \\\\ 0, & x = 0 \\end{cases}$.',
          steps: [
            '$$\\text{LHL} = \\lim_{x \\to 0^-} \\frac{x}{-x} = -1$$',
            '$$\\text{RHL} = \\lim_{x \\to 0^+} \\frac{x}{x} = 1$$',
            'Since LHL $\\neq$ RHL, the limit does not exist.',
          ],
          answer: 'Does not exist',
        },
        {
          id: '12-1-27',
          number: '27',
          question: 'Find $\\lim_{x \\to 5} f(x)$, where $f(x) = |x| - 5$.',
          steps: [
            'Near $x = 5$ ($x > 0$), $|x| = x$, so $f(x) = x - 5$.',
            'LHL $= \\lim_{x \\to 5^-} (x - 5) = 0$ and RHL $= \\lim_{x \\to 5^+} (x - 5) = 0$.',
          ],
          answer: '$0$',
        },
        {
          id: '12-1-28',
          number: '28',
          question: 'Suppose $f(x) = \\begin{cases} a + bx, & x < 1 \\\\ 4, & x = 1 \\\\ b - ax, & x > 1 \\end{cases}$ and if $\\lim_{x \\to 1} f(x) = f(1)$, find $a$ and $b$.',
          steps: [
            '$$\\text{LHL} = \\lim_{x \\to 1^-} (a + bx) = a + b$$',
            '$$\\text{RHL} = \\lim_{x \\to 1^+} (b - ax) = b - a$$',
            '**Since $\\lim_{x \\to 1} f(x) = f(1) = 4$**\n$a + b = 4$ and $b - a = 4$.',
            '**Add the two equations**\n$2b = 8 \\implies b = 4$, and therefore $a = 0$.',
          ],
          answer: '$a = 0, \\; b = 4$',
        },
        {
          id: '12-1-29',
          number: '29',
          question: 'Let $a_1, a_2, \\dots, a_n$ be fixed real numbers and define $f(x) = (x - a_1)(x - a_2)\\cdots(x - a_n)$. Find $\\lim_{x \\to a_1} f(x)$ and $\\lim_{x \\to a} f(x)$ for any $a \\neq a_i$.',
          steps: [
            'Since $f(x)$ is a polynomial in $x$, limits equal direct function values:',
            '$$\\lim_{x \\to a_1} f(x) = (a_1 - a_1)(a_1 - a_2)\\cdots(a_1 - a_n) = 0$$',
            '$$\\lim_{x \\to a} f(x) = (a - a_1)(a - a_2)\\cdots(a - a_n)$$',
          ],
          answer: '$0$ and $(a - a_1)(a - a_2)\\cdots(a - a_n)$',
        },
        {
          id: '12-1-30',
          number: '30',
          question: 'If $f(x) = \\begin{cases} |x| + 1, & x < 0 \\\\ 0, & x = 0 \\\\ |x| - 1, & x > 0 \\end{cases}$, for what values of $a$ does $\\lim_{x \\to a} f(x)$ exist?',
          steps: [
            '**At $a = 0$**\nLHL $= \\lim_{x \\to 0^-} (-x + 1) = 1$, while RHL $= \\lim_{x \\to 0^+} (x - 1) = -1$. Limit DNE at $a = 0$.',
            'For any $a < 0$, near $a$ we have $f(x) = -x + 1$, which is continuous, so limit $= 1 - a$.',
            'For any $a > 0$, near $a$ we have $f(x) = x - 1$, which is continuous, so limit $= a - 1$.',
          ],
          answer: 'Exists for all $a \\in \\mathbb{R} \\setminus \\{0\\}$',
        },
        {
          id: '12-1-31',
          number: '31',
          question: 'If $f(x)$ satisfies $\\lim_{x \\to 1} \\frac{f(x) - 2}{x^2 - 1} = \\pi$, evaluate $\\lim_{x \\to 1} f(x)$.',
          steps: [
            'Write:\n$$f(x) - 2 = \\frac{f(x) - 2}{x^2 - 1} \\cdot (x^2 - 1)$$',
            '**Take limits as $x \\to 1$**\n$$\\lim_{x \\to 1}(f(x) - 2) = \\left(\\lim_{x \\to 1}\\frac{f(x)-2}{x^2-1}\\right)\\left(\\lim_{x \\to 1}(x^2-1)\\right) = \\pi \\cdot 0 = 0$$',
            'Hence $\\lim_{x \\to 1} f(x) = 2$.',
          ],
          answer: '$2$',
        },
        {
          id: '12-1-32',
          number: '32',
          question: 'If $f(x) = \\begin{cases} mx^2 + n, & x < 0 \\\\ nx + m, & 0 \\le x \\le 1 \\\\ nx^3 + m, & x > 1 \\end{cases}$, for what integers $m$ and $n$ do both $\\lim_{x \\to 0} f(x)$ and $\\lim_{x \\to 1} f(x)$ exist?',
          steps: [
            '**At $x = 0$**\nLHL $= \\lim_{x \\to 0^-} (mx^2 + n) = n$, RHL $= \\lim_{x \\to 0^+} (nx + m) = m$. Exists iff $m = n$.',
            '**At $x = 1$**\n$$\\text{LHL} = \\lim_{x \\to 1^-} (nx + m) = n + m$$\n$$\\text{RHL} = \\lim_{x \\to 1^+} (nx^3 + m) = n + m$$\nAlways equal for any $m, n$.',
          ],
          answer: 'At $0$: $m = n$; at $1$: any integers $m, n$',
        },
      ],
    },
    {
      id: '12-2',
      label: 'Ex 12.2',
      title: 'Exercise 12.2',
      topicSummary: 'All 11 Questions: First principle, power rule, product rule, quotient rule & trig derivatives',
      questions: [
        {
          id: '12-2-1',
          number: '1',
          question: 'Find the derivative of $x^2 - 2$ at $x = 10$.',
          steps: [
            'Let $f(x) = x^2 - 2$. By first principle (or power rule), $f\'(x) = 2x$.',
            '**At $x = 10$**\n$f\'(10) = 2(10) = 20$.',
          ],
          answer: '$20$',
        },
        {
          id: '12-2-2',
          number: '2',
          question: 'Find the derivative of $99x$ at $x = 100$.',
          steps: [
            'For $f(x) = 99x$,\n$$f\'(x) = \\lim_{h \\to 0} \\frac{99(x+h) - 99x}{h} = 99$$',
            'At $x = 100$, the derivative remains constant at $99$.',
          ],
          answer: '$99$',
        },
        {
          id: '12-2-3',
          number: '3',
          question: 'Find the derivative of $x$ at $x = 1$.',
          steps: [
            'For $f(x) = x$,\n$$f\'(x) = \\lim_{h \\to 0} \\frac{(x+h) - x}{h} = 1$$',
            'Hence $f\'(1) = 1$.',
          ],
          answer: '$1$',
        },
        {
          id: '12-2-4',
          number: '4',
          question: 'Find the derivative of the following functions from first principle: (i) $x^3 - 27$, (ii) $(x - 1)(x - 2)$, (iii) $\\frac{1}{x^2}$, (iv) $\\frac{x + 1}{x - 1}$.',
          steps: [
            '**Part (i)**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{(x+h)^3 - x^3}{h} = \\lim_{h \\to 0} (3x^2 + 3xh + h^2) = 3x^2$$',
            '**Part (ii)**\n$$\n\\begin{aligned}\nf(x) &= x^2 - 3x + 2 \\\\\nf\'(x) &= \\lim_{h \\to 0} \\frac{((x+h)^2 - 3(x+h) + 2) - (x^2 - 3x + 2)}{h} = \\lim_{h \\to 0} (2x + h - 3) = 2x - 3\n\\end{aligned}\n$$',
            '**Part (iii)**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\frac{1}{(x+h)^2} - \\frac{1}{x^2}}{h} = \\lim_{h \\to 0} \\frac{-2xh - h^2}{h x^2 (x+h)^2} = \\frac{-2x}{x^4} = -\\frac{2}{x^3}$$',
            '**Part (iv)**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\frac{x+h+1}{x+h-1} - \\frac{x+1}{x-1}}{h} = \\lim_{h \\to 0} \\frac{-2h}{h(x+h-1)(x-1)} = -\\frac{2}{(x - 1)^2}$$',
          ],
          answer: '(i) $3x^2$, (ii) $2x - 3$, (iii) $-\\frac{2}{x^3}$, (iv) $-\\frac{2}{(x - 1)^2}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the derivative of $f(x) = x^3 - 27$ from the first principle.',
              given: '$f(x) = x^3 - 27$.',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Compute $f(x + h) - f(x)$**\n$$\\begin{aligned} f(x + h) - f(x) &= [(x + h)^3 - 27] - [x^3 - 27] \\\\ &= (x^3 + 3x^2h + 3xh^2 + h^3) - x^3 = 3x^2h + 3xh^2 + h^3 \\end{aligned}$$',
                '**Divide by $h$ and take the limit as $h \\to 0$**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{h(3x^2 + 3xh + h^2)}{h} = \\lim_{h \\to 0} (3x^2 + 3xh + h^2) = 3x^2$$',
              ],
              answer: '$3x^2$',
            },
            {
              label: '(ii)',
              prompt: 'Find the derivative of $f(x) = (x - 1)(x - 2)$ from the first principle.',
              given: '$f(x) = (x - 1)(x - 2) = x^2 - 3x + 2$.',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Write $f(x + h)$ and subtract $f(x)$**\n$$\\begin{aligned} f(x + h) - f(x) &= [(x + h)^2 - 3(x + h) + 2] - [x^2 - 3x + 2] \\\\ &= (x^2 + 2xh + h^2 - 3x - 3h + 2) - (x^2 - 3x + 2) \\\\ &= 2xh + h^2 - 3h \\end{aligned}$$',
                '**Divide by $h$ and evaluate the limit**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{h(2x + h - 3)}{h} = \\lim_{h \\to 0} (2x + h - 3) = 2x - 3$$',
              ],
              answer: '$2x - 3$',
            },
            {
              label: '(iii)',
              prompt: 'Find the derivative of $f(x) = \\frac{1}{x^2}$ from the first principle.',
              given: '$f(x) = \\frac{1}{x^2}$ ($x \\neq 0$).',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Simplify the difference quotient numerator**\n$$f(x + h) - f(x) = \\frac{1}{(x + h)^2} - \\frac{1}{x^2} = \\frac{x^2 - (x + h)^2}{x^2(x + h)^2} = \\frac{-2xh - h^2}{x^2(x + h)^2}$$',
                '**Divide by $h$ and take $h \\to 0$**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{-h(2x + h)}{h x^2 (x + h)^2} = \\frac{-2x}{x^2 \\cdot x^2} = -\\frac{2}{x^3}$$',
              ],
              answer: '$-\\frac{2}{x^3}$',
            },
            {
              label: '(iv)',
              prompt: 'Find the derivative of $f(x) = \\frac{x + 1}{x - 1}$ from the first principle.',
              given: '$f(x) = \\frac{x + 1}{x - 1}$ ($x \\neq 1$).',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Combine $f(x + h) - f(x)$ over a common denominator**\n$$\\begin{aligned} f(x + h) - f(x) &= \\frac{x + h + 1}{x + h - 1} - \\frac{x + 1}{x - 1} \\\\ &= \\frac{(x + h + 1)(x - 1) - (x + 1)(x + h - 1)}{(x + h - 1)(x - 1)} \\\\ &= \\frac{(x^2 + hx - h - 1) - (x^2 + hx + h - 1)}{(x + h - 1)(x - 1)} = \\frac{-2h}{(x + h - 1)(x - 1)} \\end{aligned}$$',
                '**Divide by $h$ and evaluate the limit as $h \\to 0$**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{-2}{(x + h - 1)(x - 1)} = -\\frac{2}{(x - 1)^2}$$',
              ],
              answer: '$-\\frac{2}{(x - 1)^2}$',
            },
          ],
        },
        {
          id: '12-2-5',
          number: '5',
          question: 'For $f(x) = \\frac{x^{100}}{100} + \\frac{x^{99}}{99} + \\dots + \\frac{x^2}{2} + x + 1$, prove that $f\'(1) = 100 f\'(0)$.',
          steps: [
            '**Differentiate term by term**\n$$f\'(x) = \\frac{100x^{99}}{100} + \\frac{99x^{98}}{99} + \\dots + \\frac{2x}{2} + 1 = x^{99} + x^{98} + \\dots + x + 1$$',
            '**Evaluate at $x = 1$**\n$f\'(1) = 1 + 1 + \\dots + 1$ ($100$ times) $= 100$.',
            '**Evaluate at $x = 0$**\n$f\'(0) = 0 + 0 + \\dots + 1 = 1$. Therefore $f\'(1) = 100 f\'(0)$.',
          ],
          answer: 'Proved: $f\'(1) = 100 = 100(1) = 100 f\'(0)$.',
        },
        {
          id: '12-2-6',
          number: '6',
          question: 'Find the derivative of $x^n + a x^{n-1} + a^2 x^{n-2} + \\dots + a^{n-1} x + a^n$ for some fixed real number $a$.',
          steps: [
            'Differentiate term-by-term using $\\frac{d}{dx}(x^k) = kx^{k-1}$ and $\\frac{d}{dx}(a^n) = 0$:',
            '$$f\'(x) = n x^{n-1} + a(n - 1)x^{n-2} + a^2(n - 2)x^{n-3} + \\dots + a^{n-1}$$',
          ],
          answer: '$nx^{n-1} + (n-1)ax^{n-2} + (n-2)a^2 x^{n-3} + \\dots + a^{n-1}$',
        },
        {
          id: '12-2-7',
          number: '7',
          question: 'For constants $a$ and $b$, find the derivative of: (i) $(x - a)(x - b)$, (ii) $(ax^2 + b)^2$, (iii) $\\frac{x - a}{x - b}$.',
          steps: [
            '**Part (i)**\nBy product rule:\n$$(x - a)(1) + (1)(x - b) = 2x - a - b$$',
            '**Part (ii)**\nExpand $(ax^2 + b)^2 = a^2 x^4 + 2abx^2 + b^2 \\implies$ derivative $= 4a^2 x^3 + 4abx = 4ax(ax^2 + b)$.',
            '**Part (iii)**\nBy quotient rule:\n$$\\frac{(x - b)(1) - (x - a)(1)}{(x - b)^2} = \\frac{a - b}{(x - b)^2}$$',
          ],
          answer: '(i) $2x - a - b$, (ii) $4ax(ax^2 + b)$, (iii) $\\frac{a - b}{(x - b)^2}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the derivative of $(x - a)(x - b)$ with respect to $x$.',
              given: '$f(x) = (x - a)(x - b)$, where $a, b$ are constants.',
              formulaUsed: 'Product rule: $(uv)\' = u\'v + uv\'$',
              steps: [
                '**Identify $u = x - a$ and $v = x - b$**\n$$u\' = \\frac{d}{dx}(x - a) = 1, \\qquad v\' = \\frac{d}{dx}(x - b) = 1$$',
                '**Apply the product rule**\n$$f\'(x) = (1)(x - b) + (x - a)(1) = 2x - a - b$$',
              ],
              answer: '$2x - a - b$',
            },
            {
              label: '(ii)',
              prompt: 'Find the derivative of $(ax^2 + b)^2$ with respect to $x$.',
              given: '$f(x) = (ax^2 + b)^2$, where $a, b$ are constants.',
              formulaUsed: '$\\frac{d}{dx}(x^n) = nx^{n-1}$',
              steps: [
                '**Expand $(ax^2 + b)^2$ using $(A + B)^2 = A^2 + 2AB + B^2$**\n$$f(x) = a^2x^4 + 2abx^2 + b^2$$',
                '**Differentiate term by term**\n$$f\'(x) = a^2(4x^3) + 2ab(2x) + 0 = 4a^2x^3 + 4abx = 4ax(ax^2 + b)$$',
              ],
              answer: '$4ax(ax^2 + b)$',
            },
            {
              label: '(iii)',
              prompt: 'Find the derivative of $\\frac{x - a}{x - b}$ with respect to $x$.',
              given: '$f(x) = \\frac{x - a}{x - b}$ ($x \\neq b$).',
              formulaUsed: 'Quotient rule: $\\left(\\frac{u}{v}\\right)\' = \\frac{vu\' - uv\'}{v^2}$',
              steps: [
                '**Identify $u = x - a$ ($u\' = 1$) and $v = x - b$ ($v\' = 1$)**\n$$f\'(x) = \\frac{(x - b)(1) - (x - a)(1)}{(x - b)^2}$$',
                '**Simplify numerator**\n$$f\'(x) = \\frac{x - b - x + a}{(x - b)^2} = \\frac{a - b}{(x - b)^2}$$',
              ],
              answer: '$\\frac{a - b}{(x - b)^2}$',
            },
          ],
        },
        {
          id: '12-2-8',
          number: '8',
          question: 'Find the derivative of $\\frac{x^n - a^n}{x - a}$ for some constant $a$.',
          steps: [
            'Apply the quotient rule with $u = x^n - a^n$ ($u\' = nx^{n-1}$) and $v = x - a$ ($v\' = 1$):',
            '$$\\frac{d}{dx}\\left(\\frac{x^n - a^n}{x - a}\\right) = \\frac{(x - a)nx^{n-1} - (x^n - a^n)(1)}{(x - a)^2} = \\frac{(n - 1)x^n - nax^{n-1} + a^n}{(x - a)^2}$$',
          ],
          answer: '$\\frac{(n - 1)x^n - nax^{n-1} + a^n}{(x - a)^2}$',
        },
        {
          id: '12-2-9',
          number: '9',
          question: 'Find derivatives of: (i) $2x - \\frac{3}{4}$, (ii) $(5x^3 + 3x - 1)(x - 1)$, (iii) $x^{-3}(5 + 3x)$, (iv) $x^5(3 - 6x^{-9})$, (v) $x^{-4}(3 - 4x^{-5})$, (vi) $\\frac{2}{x + 1} - \\frac{x^2}{3x - 1}$.',
          steps: [
            '**Part (i)**\n$2$.',
            '**Part (ii)**\nProduct rule:\n$$(15x^2 + 3)(x - 1) + (5x^3 + 3x - 1) = 20x^3 - 15x^2 + 6x - 4$$',
            '**Part (iii)**\nExpand:\n$$\n\\begin{gathered}\n5x^{-3} + 3x^{-2} \\\\\n-15x^{-4} - 6x^{-3}\n\\end{gathered}\n$$',
            '**Part (iv)**\nExpand:\n$$\n\\begin{gathered}\n3x^5 - 6x^{-4} \\\\\n15x^4 + 24x^{-5}\n\\end{gathered}\n$$',
            '**Part (v)**\nExpand:\n$$\n\\begin{gathered}\n3x^{-4} - 4x^{-9} \\\\\n-12x^{-5} + 36x^{-10}\n\\end{gathered}\n$$',
            '**Part (vi)**\nQuotient rule on each term:\n$$\\frac{-2}{(x+1)^2} - \\frac{2x(3x-1) - 3x^2}{(3x-1)^2} = \\frac{-2}{(x+1)^2} - \\frac{x(3x - 2)}{(3x - 1)^2}$$',
          ],
          answer: '(i) $2$, (ii) $20x^3-15x^2+6x-4$, (iii) $-\\frac{15}{x^4}-\\frac{6}{x^3}$, (iv) $15x^4+\\frac{24}{x^5}$, (v) $-\\frac{12}{x^5}+\\frac{36}{x^{10}}$, (vi) $-\\frac{2}{(x+1)^2}-\\frac{x(3x-2)}{(3x-1)^2}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the derivative of $2x - \\frac{3}{4}$.',
              formulaUsed: '$\\frac{d}{dx}(kx) = k$, $\\frac{d}{dx}(c) = 0$',
              steps: [
                '**Differentiate term by term**\n$$\\frac{d}{dx}\\left(2x - \\frac{3}{4}\\right) = 2\\frac{d}{dx}(x) - \\frac{d}{dx}\\left(\\frac{3}{4}\\right)$$',
                '**Evaluate**\n$$= 2(1) - 0 = 2$$',
              ],
              answer: '$2$',
            },
            {
              label: '(ii)',
              prompt: 'Find the derivative of $(5x^3 + 3x - 1)(x - 1)$.',
              formulaUsed: 'Product rule: $(uv)\' = u\'v + uv\'$',
              steps: [
                '**Let $u = 5x^3 + 3x - 1$ and $v = x - 1$**\n$$u\' = 15x^2 + 3, \\qquad v\' = 1$$',
                '**Apply product rule and expand**\n$$\\begin{aligned} f\'(x) &= (15x^2 + 3)(x - 1) + (5x^3 + 3x - 1)(1) \\\\ &= (15x^3 - 15x^2 + 3x - 3) + (5x^3 + 3x - 1) \\\\ &= 20x^3 - 15x^2 + 6x - 4 \\end{aligned}$$',
              ],
              answer: '$20x^3 - 15x^2 + 6x - 4$',
            },
            {
              label: '(iii)',
              prompt: 'Find the derivative of $x^{-3}(5 + 3x)$.',
              formulaUsed: '$\\frac{d}{dx}(x^n) = nx^{n-1}$',
              steps: [
                '**Distribute $x^{-3}$ inside the brackets**\n$$f(x) = 5x^{-3} + 3x^{-3+1} = 5x^{-3} + 3x^{-2}$$',
                '**Differentiate using the power rule**\n$$f\'(x) = 5(-3x^{-4}) + 3(-2x^{-3}) = -15x^{-4} - 6x^{-3} = -\\frac{15}{x^4} - \\frac{6}{x^3}$$',
              ],
              answer: '$-\\frac{15}{x^4} - \\frac{6}{x^3}$',
            },
            {
              label: '(iv)',
              prompt: 'Find the derivative of $x^5(3 - 6x^{-9})$.',
              formulaUsed: '$\\frac{d}{dx}(x^n) = nx^{n-1}$',
              steps: [
                '**Distribute $x^5$**\n$$f(x) = 3x^5 - 6x^{5-9} = 3x^5 - 6x^{-4}$$',
                '**Differentiate term by term**\n$$f\'(x) = 3(5x^4) - 6(-4x^{-5}) = 15x^4 + 24x^{-5} = 15x^4 + \\frac{24}{x^5}$$',
              ],
              answer: '$15x^4 + \\frac{24}{x^5}$',
            },
            {
              label: '(v)',
              prompt: 'Find the derivative of $x^{-4}(3 - 4x^{-5})$.',
              formulaUsed: '$\\frac{d}{dx}(x^n) = nx^{n-1}$',
              steps: [
                '**Distribute $x^{-4}$**\n$$f(x) = 3x^{-4} - 4x^{-4-5} = 3x^{-4} - 4x^{-9}$$',
                '**Differentiate term by term**\n$$f\'(x) = 3(-4x^{-5}) - 4(-9x^{-10}) = -12x^{-5} + 36x^{-10} = -\\frac{12}{x^5} + \\frac{36}{x^{10}}$$',
              ],
              answer: '$-\\frac{12}{x^5} + \\frac{36}{x^{10}}$',
            },
            {
              label: '(vi)',
              prompt: 'Find the derivative of $\\frac{2}{x + 1} - \\frac{x^2}{3x - 1}$.',
              formulaUsed: 'Quotient rule: $\\left(\\frac{u}{v}\\right)\' = \\frac{vu\' - uv\'}{v^2}$',
              steps: [
                '**Differentiate the first term $\\frac{2}{x + 1}$**\n$$\\frac{d}{dx}\\left(\\frac{2}{x + 1}\\right) = \\frac{(x + 1)(0) - 2(1)}{(x + 1)^2} = -\\frac{2}{(x + 1)^2}$$',
                '**Differentiate the second term $\\frac{x^2}{3x - 1}$**\n$$\\frac{d}{dx}\\left(\\frac{x^2}{3x - 1}\\right) = \\frac{(3x - 1)(2x) - x^2(3)}{(3x - 1)^2} = \\frac{6x^2 - 2x - 3x^2}{(3x - 1)^2} = \\frac{x(3x - 2)}{(3x - 1)^2}$$',
                '**Combine both terms**\n$$f\'(x) = -\\frac{2}{(x + 1)^2} - \\frac{x(3x - 2)}{(3x - 1)^2}$$',
              ],
              answer: '$-\\frac{2}{(x + 1)^2} - \\frac{x(3x - 2)}{(3x - 1)^2}$',
            },
          ],
        },
        {
          id: '12-2-10',
          number: '10',
          question: 'Find the derivative of $\\cos x$ from first principle.',
          steps: [
            '$$f\'(x) = \\lim_{h \\to 0} \\frac{\\cos(x + h) - \\cos x}{h}$$',
            'Use $\\cos C - \\cos D = -2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right)$:',
            '$$f\'(x) = \\lim_{h \\to 0} \\frac{-2\\sin\\left(x + \\frac{h}{2}\\right)\\sin\\left(\\frac{h}{2}\\right)}{h} = -\\lim_{h \\to 0} \\sin\\left(x + \\frac{h}{2}\\right) \\cdot \\frac{\\sin(h/2)}{h/2}$$',
            'Since $\\lim_{h \\to 0} \\frac{\\sin(h/2)}{h/2} = 1$, $f\'(x) = -\\sin x$.',
          ],
          answer: '$-\\sin x$',
        },
        {
          id: '12-2-11',
          number: '11',
          question: 'Find the derivative of: (i) $\\sin x\\cos x$, (ii) $\\sec x$, (iii) $5\\sec x + 4\\cos x$, (iv) $\\csc x$, (v) $3\\cot x + 5\\csc x$, (vi) $5\\sin x - 6\\cos x + 7$, (vii) $2\\tan x - 7\\sec x$.',
          steps: [
            '**Part (i)**\nProduct rule:\n$$\\cos x\\cdot\\cos x + \\sin x(-\\sin x) = \\cos^2 x - \\sin^2 x = \\cos 2x$$',
            '**Part (ii)**\n$$\\frac{d}{dx}(\\cos x)^{-1} = \\frac{-(-\\sin x)}{\\cos^2 x} = \\sec x\\tan x$$',
            '**Part (iii)**\n$5\\sec x\\tan x - 4\\sin x$.',
            '**Part (iv)**\n$$\\frac{d}{dx}(\\sin x)^{-1} = \\frac{-\\cos x}{\\sin^2 x} = -\\csc x\\cot x$$',
            '**Part (v)**\n$-3\\csc^2 x - 5\\csc x\\cot x$.',
            '**Part (vi)**\n$5\\cos x + 6\\sin x$.',
            '**Part (vii)**\n$2\\sec^2 x - 7\\sec x\\tan x$.',
          ],
          answer: '(i) $\\cos 2x$, (ii) $\\sec x\\tan x$, (iii) $5\\sec x\\tan x - 4\\sin x$, (iv) $-\\csc x\\cot x$, (v) $-3\\csc^2 x - 5\\csc x\\cot x$, (vi) $5\\cos x + 6\\sin x$, (vii) $2\\sec^2 x - 7\\sec x\\tan x$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the derivative of $\\sin x\\cos x$.',
              formulaUsed: 'Product rule and $\\cos^2 x - \\sin^2 x = \\cos 2x$',
              steps: [
                '**Apply product rule**\n$$\\frac{d}{dx}(\\sin x\\cos x) = \\left(\\frac{d}{dx}\\sin x\\right)\\cos x + \\sin x\\left(\\frac{d}{dx}\\cos x\\right)$$',
                '**Simplify using trig derivatives and double-angle identity**\n$$= \\cos x\\cos x + \\sin x(-\\sin x) = \\cos^2 x - \\sin^2 x = \\cos 2x$$',
              ],
              answer: '$\\cos 2x$',
            },
            {
              label: '(ii)',
              prompt: 'Find the derivative of $\\sec x$.',
              formulaUsed: 'Quotient rule on $\\sec x = \\frac{1}{\\cos x}$',
              steps: [
                '**Rewrite $\\sec x = \\frac{1}{\\cos x}$ and apply quotient rule**\n$$\\frac{d}{dx}\\left(\\frac{1}{\\cos x}\\right) = \\frac{(\\cos x)(0) - 1(-\\sin x)}{\\cos^2 x} = \\frac{\\sin x}{\\cos^2 x}$$',
                '**Express in $\\sec x, \\tan x$**\n$$= \\frac{1}{\\cos x} \\cdot \\frac{\\sin x}{\\cos x} = \\sec x\\tan x$$',
              ],
              answer: '$\\sec x\\tan x$',
            },
            {
              label: '(iii)',
              prompt: 'Find the derivative of $5\\sec x + 4\\cos x$.',
              formulaUsed: '$(\\sec x)\' = \\sec x\\tan x$, $(\\cos x)\' = -\\sin x$',
              steps: [
                '**Differentiate each term linearly**\n$$\\frac{d}{dx}(5\\sec x + 4\\cos x) = 5\\frac{d}{dx}(\\sec x) + 4\\frac{d}{dx}(\\cos x)$$',
                '**Substitute standard derivatives**\n$$= 5\\sec x\\tan x + 4(-\\sin x) = 5\\sec x\\tan x - 4\\sin x$$',
              ],
              answer: '$5\\sec x\\tan x - 4\\sin x$',
            },
            {
              label: '(iv)',
              prompt: 'Find the derivative of $\\csc x$.',
              formulaUsed: 'Quotient rule on $\\csc x = \\frac{1}{\\sin x}$',
              steps: [
                '**Rewrite $\\csc x = \\frac{1}{\\sin x}$ and apply quotient rule**\n$$\\frac{d}{dx}\\left(\\frac{1}{\\sin x}\\right) = \\frac{(\\sin x)(0) - 1(\\cos x)}{\\sin^2 x} = -\\frac{\\cos x}{\\sin^2 x}$$',
                '**Express in $\\csc x, \\cot x$**\n$$= -\\frac{1}{\\sin x} \\cdot \\frac{\\cos x}{\\sin x} = -\\csc x\\cot x$$',
              ],
              answer: '$-\\csc x\\cot x$',
            },
            {
              label: '(v)',
              prompt: 'Find the derivative of $3\\cot x + 5\\csc x$.',
              formulaUsed: '$(\\cot x)\' = -\\csc^2 x$, $(\\csc x)\' = -\\csc x\\cot x$',
              steps: [
                '**Differentiate each term linearly**\n$$\\frac{d}{dx}(3\\cot x + 5\\csc x) = 3(-\\csc^2 x) + 5(-\\csc x\\cot x)$$',
                '**Simplify**\n$$= -3\\csc^2 x - 5\\csc x\\cot x$$',
              ],
              answer: '$-3\\csc^2 x - 5\\csc x\\cot x$',
            },
            {
              label: '(vi)',
              prompt: 'Find the derivative of $5\\sin x - 6\\cos x + 7$.',
              formulaUsed: '$(\\sin x)\' = \\cos x$, $(\\cos x)\' = -\\sin x$, $(c)\' = 0$',
              steps: [
                '**Differentiate term by term**\n$$5\\frac{d}{dx}(\\sin x) - 6\\frac{d}{dx}(\\cos x) + \\frac{d}{dx}(7)$$',
                '**Substitute standard derivatives**\n$$= 5\\cos x - 6(-\\sin x) + 0 = 5\\cos x + 6\\sin x$$',
              ],
              answer: '$5\\cos x + 6\\sin x$',
            },
            {
              label: '(vii)',
              prompt: 'Find the derivative of $2\\tan x - 7\\sec x$.',
              formulaUsed: '$(\\tan x)\' = \\sec^2 x$, $(\\sec x)\' = \\sec x\\tan x$',
              steps: [
                '**Differentiate each term**\n$$2\\frac{d}{dx}(\\tan x) - 7\\frac{d}{dx}(\\sec x)$$',
                '**Substitute standard derivatives**\n$$= 2\\sec^2 x - 7\\sec x\\tan x$$',
              ],
              answer: '$2\\sec^2 x - 7\\sec x\\tan x$',
            },
          ],
        },
      ],
    },
    {
      id: '12-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 12',
      topicSummary: 'First-principle trig/algebraic derivatives & product/quotient differentiation',
      questions: [
        {
          id: '12-m-1',
          number: '1',
          question: 'Find the derivative from first principle: (i) $-x$, (ii) $(-x)^{-1}$, (iii) $\\sin(x + 1)$, (iv) $\\cos\\left(x - \\frac{\\pi}{8}\\right)$.',
          steps: [
            '**Part (i)**\n$$\\lim_{h \\to 0} \\frac{-(x+h) - (-x)}{h} = -1$$',
            '**Part (ii)**\n$$\\lim_{h \\to 0} \\frac{-\\frac{1}{x+h} + \\frac{1}{x}}{h} = \\lim_{h \\to 0} \\frac{1}{x(x+h)} = \\frac{1}{x^2}$$',
            '**Part (iii)**\n$$\\lim_{h \\to 0} \\frac{\\sin(x+1+h) - \\sin(x+1)}{h} = \\lim_{h \\to 0} \\cos\\left(x + 1 + \\frac{h}{2}\\right) \\frac{\\sin(h/2)}{h/2} = \\cos(x + 1)$$',
            '**Part (iv)**\n$$\\lim_{h \\to 0} \\frac{-2\\sin\\left(x - \\frac{\\pi}{8} + \\frac{h}{2}\\right)\\sin\\frac{h}{2}}{h} = -\\sin\\left(x - \\frac{\\pi}{8}\\right)$$',
          ],
          answer: '(i) $-1$, (ii) $\\frac{1}{x^2}$, (iii) $\\cos(x + 1)$, (iv) $-\\sin\\left(x - \\frac{\\pi}{8}\\right)$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the derivative of $f(x) = -x$ from the first principle.',
              given: '$f(x) = -x$.',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Compute $f(x + h) - f(x)$**\n$$f(x + h) - f(x) = -(x + h) - (-x) = -x - h + x = -h$$',
                '**Divide by $h$ and evaluate limit as $h \\to 0$**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{-h}{h} = \\lim_{h \\to 0} (-1) = -1$$',
              ],
              answer: '$-1$',
            },
            {
              label: '(ii)',
              prompt: 'Find the derivative of $f(x) = (-x)^{-1}$ from the first principle.',
              given: '$f(x) = (-x)^{-1} = -\\frac{1}{x}$ ($x \\neq 0$).',
              formulaUsed: '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$',
              steps: [
                '**Compute $f(x + h) - f(x)$ over a common denominator**\n$$f(x + h) - f(x) = -\\frac{1}{x + h} - \\left(-\\frac{1}{x}\\right) = \\frac{1}{x} - \\frac{1}{x + h} = \\frac{(x + h) - x}{x(x + h)} = \\frac{h}{x(x + h)}$$',
                '**Divide by $h$ and take limit as $h \\to 0$**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{h}{h \\cdot x(x + h)} = \\lim_{h \\to 0} \\frac{1}{x(x + h)} = \\frac{1}{x^2}$$',
              ],
              answer: '$\\frac{1}{x^2}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the derivative of $f(x) = \\sin(x + 1)$ from the first principle.',
              given: '$f(x) = \\sin(x + 1)$.',
              formulaUsed: '$\\sin C - \\sin D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right)$ and $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$',
              steps: [
                '**Write the difference quotient**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\sin(x + h + 1) - \\sin(x + 1)}{h}$$',
                '**Apply $\\sin C - \\sin D$ identity**\n$$= \\lim_{h \\to 0} \\frac{2\\cos\\left(x + 1 + \\frac{h}{2}\\right)\\sin\\left(\\frac{h}{2}\\right)}{h} = \\lim_{h \\to 0} \\cos\\left(x + 1 + \\frac{h}{2}\\right) \\cdot \\frac{\\sin(h/2)}{h/2}$$',
                '**Evaluate the limit as $h \\to 0$**\nSince $\\lim_{h \\to 0} \\frac{\\sin(h/2)}{h/2} = 1$, $f\'(x) = \\cos(x + 1)$.',
              ],
              answer: '$\\cos(x + 1)$',
            },
            {
              label: '(iv)',
              prompt: 'Find the derivative of $f(x) = \\cos\\left(x - \\frac{\\pi}{8}\\right)$ from the first principle.',
              given: '$f(x) = \\cos\\left(x - \\frac{\\pi}{8}\\right)$.',
              formulaUsed: '$\\cos C - \\cos D = -2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right)$',
              steps: [
                '**Write the difference quotient**\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\cos\\left(x + h - \\frac{\\pi}{8}\\right) - \\cos\\left(x - \\frac{\\pi}{8}\\right)}{h}$$',
                '**Apply $\\cos C - \\cos D$ identity**\n$$= \\lim_{h \\to 0} \\frac{-2\\sin\\left(x - \\frac{\\pi}{8} + \\frac{h}{2}\\right)\\sin\\left(\\frac{h}{2}\\right)}{h} = -\\lim_{h \\to 0} \\sin\\left(x - \\frac{\\pi}{8} + \\frac{h}{2}\\right) \\cdot \\frac{\\sin(h/2)}{h/2}$$',
                '**Evaluate as $h \\to 0$**\n$$f\'(x) = -\\sin\\left(x - \\frac{\\pi}{8}\\right)$$',
              ],
              answer: '$-\\sin\\left(x - \\frac{\\pi}{8}\\right)$',
            },
          ],
        },
        {
          id: '12-m-2',
          number: '2',
          question: 'Find the derivative of $f(x) = x + a$ (with respect to $x$).',
          steps: [
            '**Apply the sum rule**\n$$\\frac{d}{dx}(x + a) = \\frac{d}{dx}(x) + \\frac{d}{dx}(a)$$',
            'Since $\\frac{d}{dx}(x) = 1$ and the derivative of constant $a$ is $0$, the result is $1 + 0 = 1$.',
          ],
          answer: '$1$',
        },
        {
          id: '12-m-3',
          number: '3',
          question: 'Find the derivative of $(px + q)\\left(\\frac{r}{x} + s\\right)$.',
          steps: [
            '**Apply product rule**\n$p\\left(\\frac{r}{x} + s\\right) + (px + q)\\left(-\\frac{r}{x^2}\\right)$.',
            '**Simplify**\n$$\\frac{pr}{x} + ps - \\frac{pr}{x} - \\frac{qr}{x^2} = ps - \\frac{qr}{x^2}$$',
          ],
          answer: '$ps - \\frac{qr}{x^2}$',
        },
        {
          id: '12-m-4',
          number: '4',
          question: 'Find the derivative of $(ax + b)(cx + d)^2$.',
          steps: [
            '**By product rule**\n$(ax+b)\\frac{d}{dx}(cx+d)^2 + (cx+d)^2\\frac{d}{dx}(ax+b)$.',
            '$$= (ax+b) \\cdot 2c(cx+d) + a(cx+d)^2 = (cx + d)[2acx + 2bc + acx + ad] = (cx + d)(3acx + ad + 2bc)$$',
          ],
          answer: '$(cx + d)(3acx + ad + 2bc)$',
        },
        {
          id: '12-m-5',
          number: '5',
          question: 'Find the derivative of $\\frac{ax + b}{cx + d}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(cx + d)\\frac{d}{dx}(ax + b) - (ax + b)\\frac{d}{dx}(cx + d)}{(cx + d)^2}$.',
            '$$= \\frac{a(cx + d) - c(ax + b)}{(cx + d)^2} = \\frac{ad - bc}{(cx + d)^2}$$',
          ],
          answer: '$\\frac{ad - bc}{(cx + d)^2}$',
        },
        {
          id: '12-m-6',
          number: '6',
          question: 'Find the derivative of $\\frac{1 + \\frac{1}{x}}{1 - \\frac{1}{x}}$ ($x \\neq 0, 1$).',
          steps: [
            '**Simplify first by multiplying top and bottom by $x$**\n$f(x) = \\frac{x + 1}{x - 1}$.',
            '**Quotient rule**\n$$\\frac{(x - 1)(1) - (x + 1)(1)}{(x - 1)^2} = \\frac{-2}{(x - 1)^2}$$',
          ],
          answer: '$\\frac{-2}{(x - 1)^2}$',
        },
        {
          id: '12-m-7',
          number: '7',
          question: 'Find the derivative of $\\frac{1}{ax^2 + bx + c}$.',
          steps: [
            'Apply quotient rule with $u = 1$ ($u\' = 0$) and $v = ax^2 + bx + c$ ($v\' = 2ax + b$):',
            '$$\\frac{0 \\cdot v - 1(2ax + b)}{(ax^2 + bx + c)^2} = -\\frac{2ax + b}{(ax^2 + bx + c)^2}$$',
          ],
          answer: '$-\\frac{2ax + b}{(ax^2 + bx + c)^2}$',
        },
        {
          id: '12-m-8',
          number: '8',
          question: 'Find the derivative of $\\frac{ax + b}{px^2 + qx + r}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(px^2 + qx + r)(a) - (ax + b)(2px + q)}{(px^2 + qx + r)^2}$.',
            '**Expand numerator**\n$$apx^2 + aqx + ar - (2apx^2 + aqx + 2bpx + bq) = -apx^2 - 2bpx + ar - bq$$',
          ],
          answer: '$\\frac{-apx^2 - 2bpx + ar - bq}{(px^2 + qx + r)^2}$',
        },
        {
          id: '12-m-9',
          number: '9',
          question: 'Find the derivative of $\\frac{px^2 + qx + r}{ax + b}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(ax + b)(2px + q) - (px^2 + qx + r)(a)}{(ax + b)^2}$.',
            '**Simplify numerator**\n$$2apx^2 + aqx + 2bpx + bq - apx^2 - aqx - ar = apx^2 + 2bpx + bq - ar$$',
          ],
          answer: '$\\frac{apx^2 + 2bpx + bq - ar}{(ax + b)^2}$',
        },
        {
          id: '12-m-10',
          number: '10',
          question: 'Find the derivative of $\\frac{a}{x^4} - \\frac{b}{x^2} + \\cos x$.',
          steps: [
            '**Rewrite using negative exponents**\n$a x^{-4} - b x^{-2} + \\cos x$.',
            '**Differentiate term by term**\n$$-4a x^{-5} + 2b x^{-3} - \\sin x = -\\frac{4a}{x^5} + \\frac{2b}{x^3} - \\sin x$$',
          ],
          answer: '$-\\frac{4a}{x^5} + \\frac{2b}{x^3} - \\sin x$',
        },
        {
          id: '12-m-11',
          number: '11',
          question: 'Find the derivative of $4\\sqrt{x} - 2$.',
          steps: [
            'Write as $4x^{1/2} - 2$.',
            '$$\\frac{d}{dx}(4x^{1/2} - 2) = 4 \\cdot \\frac{1}{2}x^{-1/2} - 0 = \\frac{2}{\\sqrt{x}}$$',
          ],
          answer: '$\\frac{2}{\\sqrt{x}}$',
        },
        {
          id: '12-m-12',
          number: '12',
          question: 'Find the derivative of $(ax + b)^n$.',
          steps: [
            '**Let $y = (ax + b)^n$. By first principle or chain rule**\n$$\\frac{dy}{dx} = n(ax + b)^{n-1} \\cdot \\frac{d}{dx}(ax + b)$$',
            'Since $\\frac{d}{dx}(ax + b) = a$, $\\frac{dy}{dx} = na(ax + b)^{n-1}$.',
          ],
          answer: '$na(ax + b)^{n-1}$',
        },
        {
          id: '12-m-13',
          number: '13',
          question: 'Find the derivative of $(ax + b)^n(cx + d)^m$.',
          steps: [
            '**Apply product rule**\n$na(ax + b)^{n-1}(cx + d)^m + mc(ax + b)^n(cx + d)^{m-1}$.',
            '**Factor common powers**\n$(ax + b)^{n-1}(cx + d)^{m-1}[na(cx + d) + mc(ax + b)]$.',
          ],
          answer: '$(ax + b)^{n-1}(cx + d)^{m-1}[na(cx + d) + mc(ax + b)]$',
        },
        {
          id: '12-m-14',
          number: '14',
          question: 'Find the derivative of $\\sin(x + a)$.',
          steps: [
            'Expand using:\n$$\\sin(x + a) = \\sin x\\cos a + \\cos x\\sin a$$',
            '**Differentiate with respect to $x$**\n$$\\cos x\\cos a - \\sin x\\sin a = \\cos(x + a)$$',
          ],
          answer: '$\\cos(x + a)$',
        },
        {
          id: '12-m-15',
          number: '15',
          question: 'Find the derivative of $\\csc x\\cot x$.',
          steps: [
            '**Apply product rule**\n$(\\csc x)(-\\csc^2 x) + (\\cot x)(-\\csc x\\cot x)$.',
            '**Simplify**\n$-\\csc^3 x - \\csc x\\cot^2 x$.',
          ],
          answer: '$-\\csc^3 x - \\csc x\\cot^2 x$',
        },
        {
          id: '12-m-16',
          number: '16',
          question: 'Find the derivative of $\\frac{\\cos x}{1 + \\sin x}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(1 + \\sin x)(-\\sin x) - \\cos x(\\cos x)}{(1 + \\sin x)^2}$.',
            '**Use $\\sin^2 x + \\cos^2 x = 1$**\n$$\\frac{-\\sin x - 1}{(1 + \\sin x)^2} = \\frac{-1}{1 + \\sin x}$$',
          ],
          answer: '$\\frac{-1}{1 + \\sin x}$',
        },
        {
          id: '12-m-17',
          number: '17',
          question: 'Find the derivative of $\\frac{\\sin x + \\cos x}{\\sin x - \\cos x}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(\\sin x - \\cos x)(\\cos x - \\sin x) - (\\sin x + \\cos x)(\\cos x + \\sin x)}{(\\sin x - \\cos x)^2}$.',
            '$$\n\\begin{aligned}\n\\text{Numerator} &= -[(\\sin x - \\cos x)^2 + (\\sin x + \\cos x)^2] \\\\\n&= -2(\\sin^2 x + \\cos^2 x) \\\\\n&= -2\n\\end{aligned}\n$$',
          ],
          answer: '$\\frac{-2}{(\\sin x - \\cos x)^2}$',
        },
        {
          id: '12-m-18',
          number: '18',
          question: 'Find the derivative of $\\frac{\\sec x - 1}{\\sec x + 1}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(\\sec x + 1)(\\sec x\\tan x) - (\\sec x - 1)(\\sec x\\tan x)}{(\\sec x + 1)^2}$.',
            '**Cancel common term in numerator**\n$\\frac{2\\sec x\\tan x}{(\\sec x + 1)^2}$.',
          ],
          answer: '$\\frac{2\\sec x\\tan x}{(\\sec x + 1)^2}$',
        },
        {
          id: '12-m-19',
          number: '19',
          question: 'Find the derivative of $\\sin^n x$.',
          steps: [
            'By product rule / induction on integer $n$ (or chain rule):',
            '$$\\frac{d}{dx}(\\sin^n x) = n\\sin^{n-1}x \\cdot \\frac{d}{dx}(\\sin x) = n\\sin^{n-1}x \\cos x$$',
          ],
          answer: '$n\\sin^{n-1}x \\cos x$',
        },
        {
          id: '12-m-20',
          number: '20',
          question: 'Find the derivative of $\\frac{a + b\\sin x}{c + d\\cos x}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(c + d\\cos x)(b\\cos x) - (a + b\\sin x)(-d\\sin x)}{(c + d\\cos x)^2}$.',
            '**Simplify using $\\cos^2 x + \\sin^2 x = 1$**\n$\\frac{bc\\cos x + ad\\sin x + bd}{(c + d\\cos x)^2}$.',
          ],
          answer: '$\\frac{bc\\cos x + ad\\sin x + bd}{(c + d\\cos x)^2}$',
        },
        {
          id: '12-m-21',
          number: '21',
          question: 'Find the derivative of $\\frac{\\sin(x + a)}{\\cos x}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{\\cos x\\cos(x+a) - \\sin(x+a)(-\\sin x)}{\\cos^2 x}$.',
            '**Recognise $\\cos A\\cos B + \\sin A\\sin B = \\cos(A - B)$**\n$$\\frac{\\cos((x+a) - x)}{\\cos^2 x} = \\frac{\\cos a}{\\cos^2 x}$$',
          ],
          answer: '$\\frac{\\cos a}{\\cos^2 x}$',
        },
        {
          id: '12-m-22',
          number: '22',
          question: 'Find the derivative of $x^4(5\\sin x - 3\\cos x)$.',
          steps: [
            '**Apply product rule**\n$4x^3(5\\sin x - 3\\cos x) + x^4(5\\cos x + 3\\sin x)$.',
            '**Factor $x^3$**\n$x^3[(20 + 3x)\\sin x + (5x - 12)\\cos x]$.',
          ],
          answer: '$x^3[(20 + 3x)\\sin x + (5x - 12)\\cos x]$',
        },
        {
          id: '12-m-23',
          number: '23',
          question: 'Find the derivative of $(x^2 + 1)\\cos x$.',
          steps: [
            'Let $u = x^2 + 1$ and $v = \\cos x$, so $u\' = 2x$ and $v\' = -\\sin x$.',
            '**Apply the product rule $u\'v + uv\'$**\n$$2x\\cos x + (x^2 + 1)(-\\sin x) = 2x\\cos x - (x^2 + 1)\\sin x$$',
          ],
          answer: '$2x\\cos x - (x^2 + 1)\\sin x$',
        },
        {
          id: '12-m-24',
          number: '24',
          question: 'Find the derivative of $(ax^2 + \\sin x)(p + q\\cos x)$.',
          steps: [
            '**Apply product rule**\n$(2ax + \\cos x)(p + q\\cos x) + (ax^2 + \\sin x)(-q\\sin x)$.',
            'Cleanly written as $(2ax + \\cos x)(p + q\\cos x) - q\\sin x(ax^2 + \\sin x)$.',
          ],
          answer: '$(2ax + \\cos x)(p + q\\cos x) - q\\sin x(ax^2 + \\sin x)$',
        },
        {
          id: '12-m-25',
          number: '25',
          question: 'Find the derivative of $(x + \\cos x)(x - \\tan x)$.',
          steps: [
            '**Apply product rule**\n$(1 - \\sin x)(x - \\tan x) + (x + \\cos x)(1 - \\sec^2 x)$.',
            '**Since $1 - \\sec^2 x = -\\tan^2 x$**\n$(1 - \\sin x)(x - \\tan x) - \\tan^2 x(x + \\cos x)$.',
          ],
          answer: '$(1 - \\sin x)(x - \\tan x) - \\tan^2 x(x + \\cos x)$',
        },
        {
          id: '12-m-26',
          number: '26',
          question: 'Find the derivative of $\\frac{4x + 5\\sin x}{3x + 7\\cos x}$.',
          steps: [
            '**Apply quotient rule**\n$\\frac{(3x + 7\\cos x)(4 + 5\\cos x) - (4x + 5\\sin x)(3 - 7\\sin x)}{(3x + 7\\cos x)^2}$.',
            '**Expand numerator**\n$$(12x + 15x\\cos x + 28\\cos x + 35\\cos^2 x) - (12x - 28x\\sin x + 15\\sin x - 35\\sin^2 x) = 15x\\cos x + 28x\\sin x + 28\\cos x - 15\\sin x + 35$$',
          ],
          answer: '$\\frac{15x\\cos x + 28x\\sin x + 28\\cos x - 15\\sin x + 35}{(3x + 7\\cos x)^2}$',
        },
        {
          id: '12-m-27',
          number: '27',
          question: 'Find the derivative of $\\frac{x^2 \\cos(\\pi/4)}{\\sin x}$.',
          steps: [
            'Factor constant $\\cos(\\pi/4) = \\frac{1}{\\sqrt{2}}$ and differentiate $\\frac{x^2}{\\sin x}$:',
            '$$\\frac{1}{\\sqrt{2}} \\cdot \\frac{\\sin x(2x) - x^2\\cos x}{\\sin^2 x} = \\frac{x(2\\sin x - x\\cos x)}{\\sqrt{2}\\sin^2 x}$$',
          ],
          answer: '$\\frac{x(2\\sin x - x\\cos x)}{\\sqrt{2}\\sin^2 x}$',
        },
        {
          id: '12-m-28',
          number: '28',
          question: 'Find the derivative of $\\frac{x}{1 + \\tan x}$.',
          steps: [
            'Let $u = x$ ($u\' = 1$) and $v = 1 + \\tan x$ ($v\' = \\sec^2 x$).',
            '**Apply the quotient rule $\\frac{vu\' - uv\'}{v^2}$**\n$$\\frac{(1 + \\tan x)(1) - x\\sec^2 x}{(1 + \\tan x)^2} = \\frac{1 + \\tan x - x\\sec^2 x}{(1 + \\tan x)^2}$$',
          ],
          answer: '$\\frac{1 + \\tan x - x\\sec^2 x}{(1 + \\tan x)^2}$',
        },
        {
          id: '12-m-29',
          number: '29',
          question: 'Find the derivative of $(x + \\sec x)(x - \\tan x)$.',
          steps: [
            '**Apply product rule**\n$\\frac{d}{dx}(x + \\sec x) \\cdot (x - \\tan x) + (x + \\sec x) \\cdot \\frac{d}{dx}(x - \\tan x)$',
            '$$= (1 + \\sec x\\tan x)(x - \\tan x) + (x + \\sec x)(1 - \\sec^2 x)$$',
            'Using $1 - \\sec^2 x = -\\tan^2 x$, simplify to $(1 + \\sec x\\tan x)(x - \\tan x) - \\tan^2 x(x + \\sec x)$.',
          ],
          answer: '$(1 + \\sec x\\tan x)(x - \\tan x) - \\tan^2 x(x + \\sec x)$',
        },
        {
          id: '12-m-30',
          number: '30',
          question: 'Find the derivative of $\\frac{x}{\\sin^n x}$.',
          steps: [
            'Apply quotient rule with $u = x$ ($u\'=1$) and $v = \\sin^n x$ ($v\' = n\\sin^{n-1}x\\cos x$):',
            '$$\\frac{\\sin^n x - nx\\sin^{n-1}x\\cos x}{\\sin^{2n}x} = \\frac{\\sin x - nx\\cos x}{\\sin^{n+1}x}$$',
          ],
          answer: '$\\frac{\\sin x - nx\\cos x}{\\sin^{n+1}x}$',
        },
      ],
    },
  ],
};
