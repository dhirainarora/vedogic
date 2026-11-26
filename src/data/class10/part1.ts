import type {ChapterData} from '../../types/ncert';

export const CLASS_10_PART_1: ChapterData[] = [
  {
    number: 1,
    slug: 'real-numbers',
    title: 'Real Numbers',
    unit: 'Number Systems',
    summary:
      'Fundamental Theorem of Arithmetic (unique prime factorisation), HCF and LCM relationship, and proving irrationality of $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$ and composite surds.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Euclid’s Division Lemma (old Ex 1.1) and Decimal Expansions of Rational Numbers (old Ex 1.4) are removed; Ex 1.1 & Ex 1.2 retained.',
    visualizer: 'number-system',
    formulas: [
      {name: 'HCF × LCM Identity', expression: '\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b'},
      {name: 'Prime Divisibility Theorem', expression: 'p \\mid a^2 \\implies p \\mid a \\quad (p \\text{ prime})'},
      {name: 'Fundamental Theorem', expression: 'n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}'},
    ],
    concepts: [
      {
        title: 'Fundamental Theorem of Arithmetic',
        explanation:
          'Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.',
        formula: '\\text{HCF} = \\text{product of smallest powers of common primes}, \\quad \\text{LCM} = \\text{greatest powers of all primes}',
        example: {
          label: 'NCERT Example',
          prompt: 'Find the HCF and LCM of $6$ and $20$ by prime factorisation.',
          solution: '$6 = 2^1 \\times 3^1$ and $20 = 2^2 \\times 5^1$. Hence $\\text{HCF} = 2^1 = 2$ and $\\text{LCM} = 2^2 \\times 3^1 \\times 5^1 = 60$. Notice $2 \\times 60 = 120 = 6 \\times 20$.',
        },
      },
      {
        title: 'Revisiting Irrational Numbers',
        explanation:
          'To prove $\\sqrt{p}$ ($p$ prime) is irrational, assume $\\sqrt{p} = \\frac{a}{b}$ with $\\gcd(a, b) = 1$, square both sides ($p b^2 = a^2$), deduce $p \\mid a$ and $p \\mid b$, contradicting coprimality.',
      },
    ],
    exercises: [
      {
        id: '10-1-1',
        label: 'Ex 1.1',
        title: 'Exercise 1.1',
        topicSummary: 'Prime factorisation, HCF × LCM verification, and ending-in-zero tests',
        questions: [
          {
            id: '10-1-1-1',
            number: '1',
            question: 'Express each number as a product of its prime factors: (i) $140$, (ii) $156$, (iii) $3825$.',
            steps: [
              '**Part (i)**\n$$140 = 2 \\times 70 = 2^2 \\times 5 \\times 7$$',
              '**Part (ii)**\n$$156 = 2 \\times 78 = 2^2 \\times 3 \\times 13$$',
              '**Part (iii)**\n$3825 = 3^2 \\times 5^2 \\times 17$.',
            ],
            answer: '(i) $2^2\\times 5\\times 7$, (ii) $2^2\\times 3\\times 13$, (iii) $3^2\\times 5^2\\times 17$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Express $140$ as a product of its prime factors.',
                formulaUsed: 'Fundamental Theorem of Arithmetic (prime factorisation tree / division).',
                steps: [
                  '**Divide successively by prime factors**\n$140 \\div 2 = 70$, then $70 \\div 2 = 35$, then $35 \\div 5 = 7$ ($7$ is prime).',
                  '**Write in exponential prime-product form**\n$$140 = 2 \\times 2 \\times 5 \\times 7 = 2^2 \\times 5 \\times 7$$',
                ],
                answer: '$2^2 \\times 5 \\times 7$',
              },
              {
                label: '(ii)',
                prompt: 'Express $156$ as a product of its prime factors.',
                formulaUsed: 'Fundamental Theorem of Arithmetic.',
                steps: [
                  '**Divide successively by smallest primes**\n$156 \\div 2 = 78$, then $78 \\div 2 = 39$, then $39 \\div 3 = 13$ ($13$ is prime).',
                  '**Write in exponential prime-product form**\n$$156 = 2 \\times 2 \\times 3 \\times 13 = 2^2 \\times 3 \\times 13$$',
                ],
                answer: '$2^2 \\times 3 \\times 13$',
              },
              {
                label: '(iii)',
                prompt: 'Express $3825$ as a product of its prime factors.',
                formulaUsed: 'Divisibility by $3$ (sum of digits $3+8+2+5 = 18$) and $5$.',
                steps: [
                  '**Divide successively by $3$**\n$3825 \\div 3 = 1275$, and $1275 \\div 3 = 425$.',
                  '**Divide successively by $5$**\n$425 \\div 5 = 85$, and $85 \\div 5 = 17$ ($17$ is prime).',
                  '**Combine all prime factors**\n$$3825 = 3 \\times 3 \\times 5 \\times 5 \\times 17 = 3^2 \\times 5^2 \\times 17$$',
                ],
                answer: '$3^2 \\times 5^2 \\times 17$',
              },
            ],
          },
          {
            id: '10-1-1-2',
            number: '2',
            question: 'Find the LCM and HCF of $26$ and $91$, $510$ and $92$, and $336$ and $54$, and verify $\\text{LCM} \\times \\text{HCF} = \\text{product of the two numbers}$.',
            given: 'Three pairs: $(26, 91)$, $(510, 92)$, and $(336, 54)$.',
            formulaUsed: '$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$',
            steps: [
              '$26 = 2 \\times 13$,\n$$\n\\begin{aligned}\n91 &= 7 \\times 13 \\\\\n\\text{HCF} &= 13\n\\end{aligned}\n$$\n$\\text{LCM} = 182$. Check:\n$$13 \\times 182 = 2366 = 26 \\times 91$$',
              '$510 = 2 \\times 3 \\times 5 \\times 17$,\n$$\n\\begin{aligned}\n92 &= 2^2 \\times 23 \\\\\n\\text{HCF} &= 2\n\\end{aligned}\n$$\n$\\text{LCM} = 23460$. Check:\n$$2 \\times 23460 = 46920 = 510 \\times 92$$',
              '$336 = 2^4 \\times 3 \\times 7$,\n$$\n\\begin{aligned}\n54 &= 2 \\times 3^3 \\\\\n\\text{HCF} &= 6\n\\end{aligned}\n$$\n$\\text{LCM} = 3024$. Check:\n$$6 \\times 3024 = 18144 = 336 \\times 54$$',
            ],
            answer: '$(13, 182)$, $(2, 23460)$, $(6, 3024)$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find HCF and LCM of $26$ and $91$, and verify $\\text{LCM} \\times \\text{HCF} = \\text{product}$.',
                given: 'Integers $26$ and $91$.',
                formulaUsed: '$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$',
                steps: [
                  '**Prime factorise both numbers**\n$$26 = 2^1 \\times 13^1, \\qquad 91 = 7^1 \\times 13^1$$',
                  '**Find HCF and LCM**\n$\\text{HCF} = 13$ (smallest power of common prime $13$). $\\text{LCM} = 2 \\times 7 \\times 13 = 182$.',
                  '**Verify product relation**\n$$\\text{HCF} \\times \\text{LCM} = 13 \\times 182 = 2366, \\qquad 26 \\times 91 = 2366$$',
                ],
                answer: '$\\text{HCF} = 13, \\; \\text{LCM} = 182$ (verified: $2366 = 2366$)',
              },
              {
                label: '(ii)',
                prompt: 'Find HCF and LCM of $510$ and $92$, and verify $\\text{LCM} \\times \\text{HCF} = \\text{product}$.',
                given: 'Integers $510$ and $92$.',
                formulaUsed: '$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$',
                steps: [
                  '**Prime factorise both numbers**\n$$510 = 2^1 \\times 3^1 \\times 5^1 \\times 17^1, \\qquad 92 = 2^2 \\times 23^1$$',
                  '**Find HCF and LCM**\n$\\text{HCF} = 2^1 = 2$. $\\text{LCM} = 2^2 \\times 3 \\times 5 \\times 17 \\times 23 = 23460$.',
                  '**Verify product relation**\n$$\\text{HCF} \\times \\text{LCM} = 2 \\times 23460 = 46920, \\qquad 510 \\times 92 = 46920$$',
                ],
                answer: '$\\text{HCF} = 2, \\; \\text{LCM} = 23460$ (verified: $46920 = 46920$)',
              },
              {
                label: '(iii)',
                prompt: 'Find HCF and LCM of $336$ and $54$, and verify $\\text{LCM} \\times \\text{HCF} = \\text{product}$.',
                given: 'Integers $336$ and $54$.',
                formulaUsed: '$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$',
                steps: [
                  '**Prime factorise both numbers**\n$$336 = 2^4 \\times 3^1 \\times 7^1, \\qquad 54 = 2^1 \\times 3^3$$',
                  '**Find HCF and LCM**\n$\\text{HCF} = 2^1 \\times 3^1 = 6$. $\\text{LCM} = 2^4 \\times 3^3 \\times 7 = 16 \\times 27 \\times 7 = 3024$.',
                  '**Verify product relation**\n$$\\text{HCF} \\times \\text{LCM} = 6 \\times 3024 = 18144, \\qquad 336 \\times 54 = 18144$$',
                ],
                answer: '$\\text{HCF} = 6, \\; \\text{LCM} = 3024$ (verified: $18144 = 18144$)',
              },
            ],
          },
          {
            id: '10-1-1-4',
            number: '4',
            question: 'Given that $\\text{HCF}(306, 657) = 9$, find $\\text{LCM}(306, 657)$.',
            given: 'Numbers $a = 306, \\; b = 657$; $\\text{HCF}(306, 657) = 9$.',
            formulaUsed: '$\\text{LCM}(a, b) = \\frac{a \\times b}{\\text{HCF}(a, b)}$',
            steps: [
              'Use:\n$$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$$',
              '$$\\text{LCM}(306, 657) = \\frac{306 \\times 657}{9} = 34 \\times 657 = 22338$$',
            ],
            answer: '$22338$',
          },
          {
            id: '10-1-1-5',
            number: '5',
            question: 'Check whether $6^n$ can end with the digit $0$ for any natural number $n$.',
            given: 'Expression $6^n$, $n \\in \\mathbb{N}$.',
            formulaUsed: 'Fundamental Theorem of Arithmetic (uniqueness of prime factorisation).',
            steps: [
              'For a number $6^n$ to end with digit $0$, it must be divisible by $10 = 2 \\times 5$, so $5$ must be a prime factor.',
              'Prime factorisation gives:\n$$6^n = (2 \\times 3)^n = 2^n \\times 3^n$$',
              'By uniqueness in the Fundamental Theorem of Arithmetic, $5$ does not divide $6^n$. Hence $6^n$ never ends with $0$.',
            ],
            answer: 'No, $6^n$ cannot end with the digit $0$ for any natural number $n$.',
          },
        ],
      },
      {
        id: '10-1-2',
        label: 'Ex 1.2',
        title: 'Exercise 1.2',
        topicSummary: 'Proofs of irrationality by contradiction',
        questions: [
          {
            id: '10-1-2-1',
            number: '1',
            question: 'Prove that $\\sqrt{5}$ is irrational.',
            given: 'Real number $\\sqrt{5}$.',
            formulaUsed: 'If a prime $p$ divides $a^2$, then $p$ divides $a$.',
            steps: [
              '**Assume on the contrary that $\\sqrt{5}$ is rational**\n$\\sqrt{5} = \\frac{a}{b}$ with coprime integers $a, b$ ($b \\neq 0$).',
              '**Squaring both sides**\n$$\n\\begin{gathered}\n5b^2 = a^2 \\\\\n5 \\mid a^2 \\\\\n5 \\mid a\n\\end{gathered}\n$$\n(since $5$ is prime).',
              'Write $a = 5c$ ($c \\in \\mathbb{Z}$):\n$$\n\\begin{gathered}\n5b^2 = 25c^2 \\\\\nb^2 = 5c^2 \\\\\n5 \\mid b\n\\end{gathered}\n$$',
              'Thus $a$ and $b$ share factor $5$, contradicting $\\gcd(a, b) = 1$. Hence $\\sqrt{5}$ is irrational.',
            ],
            answer: 'Proved by contradiction that $\\sqrt{5}$ is irrational.',
          },
          {
            id: '10-1-2-2',
            number: '2',
            question: 'Prove that $3 + 2\\sqrt{5}$ is irrational.',
            given: '$3 + 2\\sqrt{5}$, knowing $\\sqrt{5}$ is irrational.',
            formulaUsed: 'Proof by contradiction: rational arithmetic ($+, -, \\times, \\div$) cannot yield an irrational number.',
            steps: [
              'Assume $3 + 2\\sqrt{5} = \\frac{p}{q}$ for integers $p, q$ ($q \\neq 0$).',
              '**Isolate $\\sqrt{5}$**\n$$\n\\begin{aligned}\n2\\sqrt{5} &= \\frac{p}{q} - 3 = \\frac{p - 3q}{q} \\\\\n\\sqrt{5} &= \\frac{p - 3q}{2q}\n\\end{aligned}\n$$',
              'Since $p, q$ are integers, $\\frac{p - 3q}{2q}$ is rational, which contradicts the fact that $\\sqrt{5}$ is irrational.',
            ],
            answer: 'Proved by contradiction that $3 + 2\\sqrt{5}$ is irrational.',
          },
        ],
      },
    ],
  },
  {
    number: 2,
    slug: 'polynomials',
    title: 'Polynomials',
    unit: 'Algebra',
    summary:
      'Geometrical meaning of zeroes on a graph and the relationship between zeroes and coefficients of quadratic polynomials.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Division Algorithm for Polynomials (old Ex 2.3) is removed; Ex 2.1 & Ex 2.2 retained.',
    visualizer: 'polynomial-zeros',
    formulas: [
      {name: 'Sum of Zeroes', expression: '\\alpha + \\beta = -\\frac{b}{a}'},
      {name: 'Product of Zeroes', expression: '\\alpha \\beta = \\frac{c}{a}'},
      {name: 'Quadratic from Zeroes', expression: 'p(x) = k\\left(x^2 - (\\alpha+\\beta)x + \\alpha\\beta\\right)'},
    ],
    concepts: [
      {
        title: 'Geometrical Meaning & Coefficient Relations',
        explanation:
          'The zeroes of $y = p(x)$ are the $x$-coordinates where its graph intersects the X-axis. For $ax^2 + bx + c$ ($a \\neq 0$), $\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$.',
      },
    ],
    exercises: [
      {
        id: '10-2-1',
        label: 'Ex 2.1',
        title: 'Exercise 2.1',
        topicSummary: 'Reading the number of real zeroes from a graph $y = p(x)$',
        questions: [
          {
            id: '10-2-1-1',
            number: '1',
            question: 'How is the number of zeroes of a polynomial $y = p(x)$ determined from its graph?',
            steps: [
              'Every point where the curve $y = p(x)$ meets the $x$-axis has $y = 0$, i.e. $p(x) = 0$.',
              'Therefore, count the total number of distinct points where the graph intersects (or touches) the $x$-axis.',
              'If a line is parallel to the $x$-axis ($y = c \\neq 0$), it has $0$ zeroes; a parabola opening upward can have $0, 1,$ or $2$ zeroes.',
            ],
            answer: 'Number of distinct intersections of $y = p(x)$ with the $x$-axis.',
          },
        ],
      },
      {
        id: '10-2-2',
        label: 'Ex 2.2',
        title: 'Exercise 2.2',
        topicSummary: 'Finding zeroes, verifying sum/product relations & constructing quadratics',
        questions: [
          {
            id: '10-2-2-1',
            number: '1(i)',
            question: 'Find the zeroes of $x^2 - 2x - 8$ and verify the relationship between zeroes and coefficients.',
            solutionFigure: 'parabola-zeros',
            given: 'Quadratic polynomial $p(x) = x^2 - 2x - 8$ ($a = 1, \\; b = -2, \\; c = -8$).',
            formulaUsed: '$\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$',
            steps: [
              '**Factorise**\n$$x^2 - 2x - 8 = x^2 - 4x + 2x - 8 = (x - 4)(x + 2)$$',
              'Zeroes are $\\alpha = 4$ and $\\beta = -2$. Here $a = 1, b = -2, c = -8$.',
              '**Verify Sum**\n$$\\alpha + \\beta = 4 + (-2) = 2 = -\\frac{-2}{1} = -\\frac{b}{a}$$',
              '**Verify Product**\n$$\\alpha\\beta = 4(-2) = -8 = \\frac{-8}{1} = \\frac{c}{a}$$',
            ],
            answer: 'Zeroes $4$ and $-2$; sum $= 2$, product $= -8$ verified.',
          },
          {
            id: '10-2-2-1v',
            number: '1(v)',
            question: 'Find the zeroes of $t^2 - 15$ and verify the relationship between zeroes and coefficients.',
            given: '$p(t) = t^2 - 15$ ($a = 1, \\; b = 0, \\; c = -15$).',
            formulaUsed: '$a^2 - b^2 = (a - b)(a + b)$; $\\alpha + \\beta = -\\frac{b}{a}, \\; \\alpha\\beta = \\frac{c}{a}$',
            steps: [
              '**Factorise via difference of squares**\n$$t^2 - (\\sqrt{15})^2 = (t - \\sqrt{15})(t + \\sqrt{15})$$',
              '**Zeroes**\n$$\\alpha = \\sqrt{15}, \\; \\beta = -\\sqrt{15}$$\nHere $a = 1, b = 0, c = -15$.',
              'Sum $= \\sqrt{15} + (-\\sqrt{15}) = 0 = -\\frac{0}{1}$; $$\n\\begin{aligned}\n\\text{Product} &= (\\sqrt{15})(-\\sqrt{15}) \\\\\n&= -15 \\\\\n&= \\frac{-15}{1}\n\\end{aligned}\n$$',
            ],
            answer: 'Zeroes $\\sqrt{15}$ and $-\\sqrt{15}$.',
          },
          {
            id: '10-2-2-2',
            number: '2',
            question: 'Find a quadratic polynomial with the given sum and product of its zeroes respectively: (i) $\\frac{1}{4}, -1$; (ii) $\\sqrt{2}, \\frac{1}{3}$.',
            given: '(i) $\\alpha + \\beta = \\frac{1}{4}, \\; \\alpha\\beta = -1$; (ii) $\\alpha + \\beta = \\sqrt{2}, \\; \\alpha\\beta = \\frac{1}{3}$.',
            formulaUsed: '$p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right]$',
            steps: [
              '**Part (i)**\n$$p(x) = k\\left(x^2 - \\frac{1}{4}x - 1\\right)$$\nTaking $k = 4$ clears fractions: $4x^2 - x - 4$.',
              '**Part (ii)**\n$$p(x) = k\\left(x^2 - \\sqrt{2}x + \\frac{1}{3}\\right)$$\nTaking $k = 3$: $3x^2 - 3\\sqrt{2}x + 1$.',
            ],
            answer: '(i) $4x^2 - x - 4$, (ii) $3x^2 - 3\\sqrt{2}x + 1$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find a quadratic polynomial whose sum and product of zeroes are $\\frac{1}{4}$ and $-1$.',
                given: 'Sum $\\alpha + \\beta = \\frac{1}{4}$, Product $\\alpha\\beta = -1$.',
                formulaUsed: '$p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right]$ ($k \\neq 0$).',
                steps: [
                  '**Substitute $\\alpha + \\beta$ and $\\alpha\\beta$ into the template**\n$$p(x) = k\\left(x^2 - \\frac{1}{4}x + (-1)\\right) = k\\left(x^2 - \\frac{1}{4}x - 1\\right)$$',
                  '**Clear denominator by choosing $k = 4$**\n$$p(x) = 4\\left(x^2 - \\frac{1}{4}x - 1\\right) = 4x^2 - x - 4$$',
                ],
                answer: '$4x^2 - x - 4$',
                alternateSolution: {
                  title: 'Method 2: Direct Coefficient Ratio Matching',
                  whenToUse: 'Fast board-exam check directly matching $-b/a$ and $c/a$.',
                  steps: [
                    '**Match $-\\frac{b}{a} = \\frac{1}{4}$ and $\\frac{c}{a} = -1 = \\frac{-4}{4}$**\nWith common denominator $a = 4$, we read $b = -1$ and $c = -4$.',
                    '**Write $ax^2 + bx + c$**\n$$4x^2 - x - 4$$',
                  ],
                },
              },
              {
                label: '(ii)',
                prompt: 'Find a quadratic polynomial whose sum and product of zeroes are $\\sqrt{2}$ and $\\frac{1}{3}$.',
                given: 'Sum $\\alpha + \\beta = \\sqrt{2}$, Product $\\alpha\\beta = \\frac{1}{3}$.',
                formulaUsed: '$p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right]$ ($k \\neq 0$).',
                steps: [
                  '**Substitute $\\alpha + \\beta$ and $\\alpha\\beta$ into the template**\n$$p(x) = k\\left(x^2 - \\sqrt{2}\\,x + \\frac{1}{3}\\right)$$',
                  '**Clear denominator by choosing $k = 3$**\n$$p(x) = 3\\left(x^2 - \\sqrt{2}\\,x + \\frac{1}{3}\\right) = 3x^2 - 3\\sqrt{2}\\,x + 1$$',
                ],
                answer: '$3x^2 - 3\\sqrt{2}x + 1$',
                alternateSolution: {
                  title: 'Method 2: Direct Coefficient Ratio Matching',
                  whenToUse: 'Matches $-b/a$ and $c/a$ directly with denominator $a = 3$.',
                  steps: [
                    '**Match $-\\frac{b}{a} = \\sqrt{2} = \\frac{3\\sqrt{2}}{3}$ and $\\frac{c}{a} = \\frac{1}{3}$**\nTake $a = 3$, giving $b = -3\\sqrt{2}$ and $c = 1$.',
                    '**Write $ax^2 + bx + c$**\n$$3x^2 - 3\\sqrt{2}x + 1$$',
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    slug: 'pair-of-linear-equations-in-two-variables',
    title: 'Pair of Linear Equations in Two Variables',
    unit: 'Algebra',
    summary:
      'Consistent/inconsistent line pairs ($a_1/a_2, b_1/b_2, c_1/c_2$), graphical solution, substitution method, and elimination method.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Cross-multiplication method (old Ex 3.5) and equations reducible to linear form (old Ex 3.6) removed; Ex 3.1 to Ex 3.3 retained.',
    visualizer: 'linear-pair',
    formulas: [
      {name: 'Intersecting (Unique)', expression: '\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}'},
      {name: 'Coincident (Infinite)', expression: '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}'},
      {name: 'Parallel (No Solution)', expression: '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}'},
    ],
    concepts: [
      {
        title: 'Graphical & Algebraic Consistency Criteria',
        explanation:
          'Two lines $a_1x+b_1y+c_1=0$ and $a_2x+b_2y+c_2=0$ either intersect at one point (consistent, unique), coincide (dependent, infinitely many), or stay parallel (inconsistent, none).',
        table: {
          headers: ['Ratio Comparison', 'Graphical Representation', 'Algebraic Interpretation'],
          rows: [
            ['$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$', 'Intersecting lines', 'Exactly one (unique) solution'],
            ['$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Coincident lines', 'Infinitely many solutions'],
            ['$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$', 'Parallel lines', 'No solution'],
          ],
        },
      },
    ],
    exercises: [
      {
        id: '10-3-1',
        label: 'Ex 3.1',
        title: 'Exercise 3.1',
        topicSummary: 'Comparing coefficient ratios for intersecting, parallel, or coincident lines',
        questions: [
          {
            id: '10-3-1-2',
            number: '2(i)',
            question: 'On comparing ratios $\\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2}$, find out whether lines $5x - 4y + 8 = 0$ and $7x + 6y - 9 = 0$ intersect at a point, are parallel, or coincident.',
            given: '$5x - 4y + 8 = 0$ and $7x + 6y - 9 = 0$.',
            formulaUsed: '$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2} \\implies$ intersecting lines.',
            steps: [
              'Here $\\frac{a_1}{a_2} = \\frac{5}{7}$ and:\n$$\\frac{b_1}{b_2} = \\frac{-4}{6} = -\\frac{2}{3}$$',
              'Since $\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$, the two lines intersect at a unique point.',
            ],
            answer: 'Intersecting lines (consistent, unique solution).',
          },
        ],
      },
      {
        id: '10-3-2',
        label: 'Ex 3.2',
        title: 'Exercise 3.2',
        topicSummary: 'Solving linear pairs by the Substitution Method',
        questions: [
          {
            id: '10-3-2-1',
            number: '1(i)',
            question: 'Solve the linear system by substitution method: $x + y = 14$ and $x - y = 4$.',
            solutionFigure: 'linear-system-intersect',
            given: '$x + y = 14$ and $x - y = 4$.',
            formulaUsed: 'Substitution Method',
            steps: [
              'From the second equation $x - y = 4$, express $x = y + 4$.',
              '**Substitute into $x + y = 14$**\n$$\n\\begin{aligned}\n(y + 4) + y &= 14 \\\\\n2y + 4 &= 14 \\\\\n2y &= 10 \\\\\ny &= 5\n\\end{aligned}\n$$',
              '**Back-substitute into $x = y + 4$**\n$x = 5 + 4 = 9$.',
            ],
            answer: '$x = 9, \\; y = 5$',
            alternateSolution: {
              title: 'Method 2: Elimination Method (Adding Equations)',
              whenToUse: 'Much faster whenever opposite coefficients ($+y$ and $-y$) appear directly.',
              steps: [
                '**Add $x + y = 14$ and $x - y = 4$ vertically**\n$y$ cancels immediately.',
                '$$\n\\begin{aligned}\n2x &= 18 \\\\\nx &= 9\n\\end{aligned}\n$$',
                'Back-substitute:\n$$\n\\begin{aligned}\n9 + y &= 14 \\\\\ny &= 5\n\\end{aligned}\n$$',
              ],
            },
          },
          {
            id: '10-3-2-1ii',
            number: '1(ii)',
            question: 'Solve by substitution method: $s - t = 3$ and $\\frac{s}{3} + \\frac{t}{2} = 6$.',
            steps: [
              'From $s - t = 3$, get $s = t + 3$.',
              '**Multiply second equation by $6$**\n$2s + 3t = 36$.',
              '**Substitute $s = t + 3$**\n$$\n\\begin{aligned}\n2(t + 3) + 3t &= 36 \\\\\n5t + 6 &= 36 \\\\\nt &= 6\n\\end{aligned}\n$$\nTherefore, $s = 9$.',
            ],
            answer: '$s = 9, \\; t = 6$',
          },
        ],
      },
      {
        id: '10-3-3',
        label: 'Ex 3.3',
        title: 'Exercise 3.3',
        topicSummary: 'Solving linear pairs and digit/fraction word problems by Elimination Method',
        questions: [
          {
            id: '10-3-3-2',
            number: '2(iii)',
            question: 'The sum of the digits of a two-digit number is $9$. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.',
            given: 'Two-digit number $10x + y$ with $x + y = 9$ and $9(10x + y) = 2(10y + x)$.',
            formulaUsed: 'Elimination Method on simultaneous linear equations',
            steps: [
              'Let units digit $= y$ and tens digit $= x$, so the number is $10x + y$.',
              '**Equations**\n$x + y = 9$ and:\n$$\n\\begin{aligned}\n9(10x + y) &= 2(10y + x) \\\\\n88x - 11y &= 0 \\\\\n8x - y &= 0\n\\end{aligned}\n$$',
              '**Add $x + y = 9$ and $8x - y = 0$**\n$$\n\\begin{aligned}\n9x &= 9 \\\\\nx &= 1\n\\end{aligned}\n$$\nThen $y = 8$. Number is $18$.',
            ],
            answer: '$18$',
          },
        ],
      },
    ],
  },
  {
    number: 4,
    slug: 'quadratic-equations',
    title: 'Quadratic Equations',
    unit: 'Algebra',
    summary:
      'Standard form $ax^2 + bx + c = 0$, solving by factorisation and the quadratic formula, and discriminant $D = b^2 - 4ac$ nature of roots.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Method of Completing the Square is removed; Factorisation, Quadratic Formula, and Nature of Roots retained as Ex 4.1–4.3.',
    visualizer: 'quadratic-roots',
    formulas: [
      {name: 'Quadratic Formula', expression: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'},
      {name: 'Discriminant', expression: 'D = b^2 - 4ac'},
      {name: 'Nature of Roots', expression: 'D > 0 \\text{ (2 distinct)},\\; D=0 \\text{ (equal)},\\; D<0 \\text{ (no real)}'},
    ],
    concepts: [
      {
        title: 'Discriminant & Nature of Roots',
        explanation:
          'For $ax^2 + bx + c = 0$ ($a \\neq 0$), $D = b^2 - 4ac$ determines whether the parabola crosses the X-axis twice ($D > 0$), touches it tangentially at one point ($D = 0$), or does not intersect it ($D < 0$).',
      },
    ],
    exercises: [
      {
        id: '10-4-1',
        label: 'Ex 4.1',
        title: 'Exercise 4.1',
        topicSummary: 'Checking whether given equations are quadratic',
        questions: [
          {
            id: '10-4-1-1',
            number: '1(i)',
            question: 'Check whether $(x + 1)^2 = 2(x - 3)$ is a quadratic equation.',
            steps: [
              '**Expand both sides**\n$x^2 + 2x + 1 = 2x - 6$.',
              '**Bring all terms to LHS**\n$x^2 + 7 = 0$, which is of the form $ax^2 + bx + c = 0$ with $a = 1 \\neq 0$.',
              'Therefore it is a quadratic equation.',
            ],
            answer: 'Yes, it is a quadratic equation ($x^2 + 7 = 0$).',
          },
        ],
      },
      {
        id: '10-4-2',
        label: 'Ex 4.2',
        title: 'Exercise 4.2',
        topicSummary: 'Solving quadratic equations by factorisation',
        questions: [
          {
            id: '10-4-2-1',
            number: '1(iii)',
            question: 'Find the roots of $\\sqrt{2}x^2 + 7x + 5\\sqrt{2} = 0$.',
            given: '$\\sqrt{2}x^2 + 7x + 5\\sqrt{2} = 0$.',
            formulaUsed: 'Splitting the middle term ($ac = 10 = 2 \\times 5$).',
            steps: [
              'Product $ac = \\sqrt{2} \\times 5\\sqrt{2} = 10$; split $7x = 2x + 5x$.',
              '$$\\sqrt{2}x^2 + 2x + 5x + 5\\sqrt{2} = \\sqrt{2}x(x + \\sqrt{2}) + 5(x + \\sqrt{2}) = 0$$',
              '$$\n\\begin{aligned}\n(\\sqrt{2}x + 5)(x + \\sqrt{2}) &= 0 \\\\\nx &= -\\frac{5}{\\sqrt{2}}, -\\sqrt{2}\n\\end{aligned}\n$$',
            ],
            answer: '$x = -\\frac{5}{\\sqrt{2}}, -\\sqrt{2}$',
            alternateSolution: {
              title: 'Method 2: Quadratic Formula',
              whenToUse: 'No guessing radical factors—works mechanically on surd coefficients.',
              steps: [
                '$$D = b^2 - 4ac = 7^2 - 4(\\sqrt{2})(5\\sqrt{2}) = 49 - 40 = 9$$',
                '$$x = \\frac{-7 \\pm \\sqrt{9}}{2\\sqrt{2}} = \\frac{-7 \\pm 3}{2\\sqrt{2}}$$',
                '**Roots**\n$\\frac{-4}{2\\sqrt{2}} = -\\sqrt{2}$ and:\n$$\\frac{-10}{2\\sqrt{2}} = -\\frac{5}{\\sqrt{2}}$$',
              ],
            },
          },
        ],
      },
      {
        id: '10-4-3',
        label: 'Ex 4.3',
        title: 'Exercise 4.3',
        topicSummary: 'Discriminant nature of roots and finding $k$ for equal roots',
        questions: [
          {
            id: '10-4-3-2',
            number: '2',
            question: 'Find the values of $k$ so that these equations have two equal roots: (i) $2x^2 + kx + 3 = 0$, (ii) $kx(x - 2) + 6 = 0$.',
            given: 'Quadratic equations with equal roots.',
            formulaUsed: 'Equal roots $\\iff$ Discriminant $D = b^2 - 4ac = 0$.',
            steps: [
              '**Part (i)**\n$$\n\\begin{aligned}\nD &= k^2 - 4(2)(3) = 0 \\\\\nk^2 &= 24 \\\\\nk &= \\pm 2\\sqrt{6}\n\\end{aligned}\n$$',
              '**Part (ii)**\nExpand: $kx^2 - 2kx + 6 = 0$.\n$$D = (-2k)^2 - 4(k)(6) = 4k^2 - 24k = 4k(k - 6) = 0$$\nSince $k \\neq 0$ for a quadratic, $k = 6$.',
            ],
            answer: '(i) $k = \\pm 2\\sqrt{6}$, (ii) $k = 6$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find $k$ so that $2x^2 + kx + 3 = 0$ has two equal real roots.',
                given: 'Equation $2x^2 + kx + 3 = 0$ ($a = 2, \\; b = k, \\; c = 3$).',
                formulaUsed: 'For two equal roots, discriminant $D = b^2 - 4ac = 0$.',
                steps: [
                  '**Set discriminant $D = 0$**\n$$b^2 - 4ac = k^2 - 4(2)(3) = 0$$',
                  '**Solve for $k$**\n$$\n\\begin{aligned}\nk^2 - 24 &= 0 \\\\\nk^2 &= 24 \\\\\nk &= \\pm\\sqrt{24} = \\pm 2\\sqrt{6}\n\\end{aligned}\n$$',
                ],
                answer: '$k = \\pm 2\\sqrt{6}$',
              },
              {
                label: '(ii)',
                prompt: 'Find $k$ so that $kx(x - 2) + 6 = 0$ has two equal real roots.',
                given: 'Equation $kx(x - 2) + 6 = 0$ ($k \\neq 0$).',
                formulaUsed: 'Convert to $ax^2 + bx + c = 0$, then set $D = b^2 - 4ac = 0$.',
                steps: [
                  '**Expand into standard quadratic form**\n$$kx^2 - 2kx + 6 = 0$$\nComparing with $ax^2 + bx + c = 0$, we have $a = k, \\; b = -2k, \\; c = 6$.',
                  '**Set discriminant $D = 0$**\n$$D = (-2k)^2 - 4(k)(6) = 4k^2 - 24k = 0$$',
                  '**Factorise and reject $k = 0$**\n$$4k(k - 6) = 0$$\nIf $k = 0$, the equation becomes $6 = 0$ (not quadratic), so $k = 6$.',
                ],
                answer: '$k = 6$',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 5,
    slug: 'arithmetic-progressions',
    title: 'Arithmetic Progressions',
    unit: 'Algebra',
    summary:
      'Common difference $d$, $n$-th term $a_n$, selection of AP terms, and sum of the first $n$ terms $S_n$.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Retained in full (Ex 5.1, Ex 5.2, and Ex 5.3).',
    visualizer: 'ap-sequence',
    formulas: [
      {name: 'General Term', expression: 'a_n = a + (n - 1)d'},
      {name: 'Sum (via d)', expression: 'S_n = \\frac{n}{2}[2a + (n - 1)d]'},
      {name: 'Sum (First & Last)', expression: 'S_n = \\frac{n}{2}(a + l)'},
      {name: 'Term from Sum', expression: 'a_n = S_n - S_{n-1}'},
    ],
    concepts: [
      {
        title: 'Understanding AP: $a_n$ and $S_n$',
        explanation:
          'An Arithmetic Progression is a list in which each term is obtained by adding a fixed number $d$ (positive, zero, or negative) to the preceding term.',
      },
    ],
    exercises: [
      {
        id: '10-5-1',
        label: 'Ex 5.1',
        title: 'Exercise 5.1',
        topicSummary: 'First term $a$, common difference $d$, and generating AP terms',
        questions: [
          {
            id: '10-5-1-2',
            number: '2(i)',
            question: 'Write first four terms of the AP when first term $a = 10$ and common difference $d = 10$.',
            steps: [
              '$a_1 = 10$, $a_2 = 10 + 10 = 20$.',
              '$a_3 = 20 + 10 = 30$, $a_4 = 30 + 10 = 40$.',
            ],
            answer: '$10, 20, 30, 40$',
          },
        ],
      },
      {
        id: '10-5-2',
        label: 'Ex 5.2',
        title: 'Exercise 5.2',
        topicSummary: 'Finding the $n$-th term $a_n$ and number of terms in an AP',
        questions: [
          {
            id: '10-5-2-7',
            number: '7',
            question: 'Find the $31\\text{st}$ term of an AP whose $11\\text{th}$ term is $38$ and the $16\\text{th}$ term is $73$.',
            given: '$a_{11} = 38$ and $a_{16} = 73$.',
            formulaUsed: '$a_n = a + (n - 1)d$',
            steps: [
              '$a + 10d = 38$ and $a + 15d = 73$.',
              '**Subtracting**\n$$\n\\begin{aligned}\n5d &= 35 \\\\\nd &= 7\n\\end{aligned}\n$$\nThen $a = 38 - 70 = -32$.',
              '$a_{31} = -32 + 30(7) = 178$.',
            ],
            answer: '$178$',
            alternateSolution: {
              title: 'Method 2: Direct Step Jump ($a_{31} = a_{16} + 15d$)',
              whenToUse: 'Saves solving for $a$ completely when you only need a higher term!',
              steps: [
                '**Slope of AP**\n$$d = \\frac{a_{16} - a_{11}}{16 - 11} = \\frac{73 - 38}{5} = 7$$',
                '**Jump 15 steps forward from $a_{16}$**\n$$a_{31} = a_{16} + (31 - 16)d = 73 + 15(7) = 178$$',
              ],
            },
          },
        ],
      },
      {
        id: '10-5-3',
        label: 'Ex 5.3',
        title: 'Exercise 5.3',
        topicSummary: 'Sum of the first $n$ terms $S_n$ of an AP',
        questions: [
          {
            id: '10-5-3-9',
            number: '9',
            question: 'If the sum of first $7$ terms of an AP is $49$ and that of $17$ terms is $289$, find the sum of first $n$ terms.',
            given: '$S_7 = 49$ and $S_{17} = 289$.',
            formulaUsed: '$S_n = \\frac{n}{2}[2a + (n - 1)d]$',
            steps: [
              '$$\n\\begin{aligned}\nS_7 &= \\frac{7}{2}(2a + 6d) = 49 \\\\\na + 3d &= 7\n\\end{aligned}\n$$',
              '$$\n\\begin{aligned}\nS_{17} &= \\frac{17}{2}(2a + 16d) = 289 \\\\\na + 8d &= 17\n\\end{aligned}\n$$',
              'Subtracting gives:\n$$\n\\begin{aligned}\n5d &= 10 \\\\\nd &= 2, \\; a = 1\n\\end{aligned}\n$$',
              'Hence:\n$$S_n = \\frac{n}{2}[2(1) + (n - 1)2] = n^2$$',
            ],
            answer: '$S_n = n^2$',
          },
        ],
      },
    ],
  },
  {
    number: 6,
    slug: 'triangles',
    title: 'Triangles',
    unit: 'Geometry',
    summary:
      'Similar figures, Basic Proportionality Theorem (Thales’ Theorem), converse of BPT, and AAA, SSS, SAS similarity criteria.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Areas of Similar Triangles (old Ex 6.4) and Pythagoras Theorem proofs/problems (old Ex 6.5) removed; Ex 6.1–6.3 retained.',
    visualizer: 'triangle-angles',
    formulas: [
      {name: 'BPT (Thales)', expression: 'DE \\parallel BC \\implies \\frac{AD}{DB} = \\frac{AE}{EC}'},
      {name: 'Similarity Criteria', expression: '\\text{AAA (or AA), SSS, SAS}'},
    ],
    concepts: [
      {
        title: 'Basic Proportionality Theorem (Thales’ Theorem)',
        explanation:
          'If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, the other two sides are divided in the same ratio.',
      },
    ],
    exercises: [
      {
        id: '10-6-1',
        label: 'Ex 6.1',
        title: 'Exercise 6.1',
        topicSummary: 'Distinguishing congruent vs similar polygons',
        questions: [
          {
            id: '10-6-1-1',
            number: '1',
            question: 'Fill in the blanks: (i) All circles are ____. (ii) All squares are ____. (iii) All ____ triangles are similar.',
            steps: [
              '**Part (i)**\nAll circles have identical shape regardless of radius $\\implies$ similar.',
              '**Part (ii)**\nAll squares have $90^\\circ$ angles and proportional sides $\\implies$ similar.',
              '**Part (iii)**\nEquilateral triangles always have $60^\\circ$ angles $\\implies$ similar.',
            ],
            answer: '(i) similar, (ii) similar, (iii) equilateral',
            subParts: [
              {
                label: '(i)',
                prompt: 'All circles are ____ (congruent / similar).',
                steps: [
                  '**Compare two circles of different radii $r_1$ and $r_2$**\nTheir radii may differ so they need not be congruent, but they always have the exact same shape.',
                  '**Conclusion**\nAll circles are **similar**.',
                ],
                answer: 'similar',
              },
              {
                label: '(ii)',
                prompt: 'All squares are ____ (congruent / similar).',
                steps: [
                  '**Check angles and side ratios**\nEvery square has all four interior angles equal to $90^\\circ$, and the ratio of corresponding sides between any two squares of sides $a$ and $b$ is constant ($\\frac{a}{b}$).',
                  '**Conclusion**\nAll squares are **similar**.',
                ],
                answer: 'similar',
              },
              {
                label: '(iii)',
                prompt: 'All ____ triangles are similar (isosceles / equilateral).',
                steps: [
                  '**Test isosceles vs equilateral triangles**\nIsosceles triangles can have different vertex angles (not always equal), whereas every equilateral triangle has all angles equal to $60^\\circ$ and sides in constant ratio.',
                  '**Conclusion**\nAll **equilateral** triangles are similar.',
                ],
                answer: 'equilateral',
              },
            ],
          },
        ],
      },
      {
        id: '10-6-2',
        label: 'Ex 6.2',
        title: 'Exercise 6.2',
        topicSummary: 'Basic Proportionality Theorem (Thales’ Theorem) and its converse',
        questions: [
          {
            id: '10-6-2-9',
            number: '9',
            question: '$ABCD$ is a trapezium in which $AB \\parallel DC$ and its diagonals intersect each other at point $O$. Show that $\\frac{AO}{BO} = \\frac{CO}{DO}$.',
            figure: 'bpt-trapezium-diagonals',
            given: 'Trapezium $ABCD$ with $AB \\parallel DC$; diagonals $AC$ and $BD$ intersect at $O$.',
            formulaUsed: 'Basic Proportionality Theorem (Thales’ Theorem)',
            steps: [
              'Draw $OE \\parallel AB \\parallel DC$ meeting $AD$ at $E$.',
              'In $\\triangle DAB$,\n$$\n\\begin{gathered}\nEO \\parallel AB \\\\\n\\frac{AE}{ED} = \\frac{BO}{OD}\n\\end{gathered}\n$$\n(BPT).',
              'In $\\triangle ADC$,\n$$\n\\begin{gathered}\nEO \\parallel DC \\\\\n\\frac{AE}{ED} = \\frac{AO}{OC}\n\\end{gathered}\n$$\n(BPT).',
              '**Equating both**\n$$\n\\begin{aligned}\n\\frac{AO}{OC} &= \\frac{BO}{OD} \\\\\n\\frac{AO}{BO} &= \\frac{CO}{DO}\n\\end{aligned}\n$$',
            ],
            answer: 'Proved via BPT.',
            alternateSolution: {
              title: 'Method 2: AA Triangle Similarity ($\\triangle AOB \\sim \\triangle COD$)',
              whenToUse: 'No construction line $OE$ needed—direct and fast in board exams!',
              steps: [
                '**In $\\triangle AOB$ and $\\triangle COD$**\n$\\angle OAB = \\angle OCD$ (alternate interior angles on $AB \\parallel DC$).',
                '$\\angle OBA = \\angle ODC$ (alternate interior angles).',
                'By AA similarity,\n$$\n\\begin{gathered}\n\\triangle AOB \\sim \\triangle COD \\\\\n\\frac{AO}{CO} = \\frac{BO}{DO} \\\\\n\\frac{AO}{BO} = \\frac{CO}{DO}\n\\end{gathered}\n$$',
              ],
            },
          },
        ],
      },
      {
        id: '10-6-3',
        label: 'Ex 6.3',
        title: 'Exercise 6.3',
        topicSummary: 'AA, SSS, and SAS criteria for triangle similarity',
        questions: [
          {
            id: '10-6-3-4',
            number: '4',
            question: 'In a figure, $\\frac{QR}{QS} = \\frac{QT}{PR}$ and $\\angle 1 = \\angle 2$. Show that $\\triangle PQS \\sim \\triangle TQR$.',
            steps: [
              'In $\\triangle PQR$,\n$$\n\\begin{aligned}\n\\angle 1 &= \\angle 2 \\\\\nPQ &= PR\n\\end{aligned}\n$$\n(sides opposite equal angles).',
              '**Substitute $PR = PQ$ into the given ratio**\n$$\n\\begin{aligned}\n\\frac{QR}{QS} &= \\frac{QT}{PQ} \\\\\n\\frac{QS}{QR} &= \\frac{PQ}{QT}\n\\end{aligned}\n$$',
              'Included angle $\\angle Q$ is common to both $\\triangle PQS$ and $\\triangle TQR$.',
              'By SAS similarity criterion, $\\triangle PQS \\sim \\triangle TQR$.',
            ],
            answer: 'Proved via SAS similarity criterion.',
          },
        ],
      },
    ],
  },
  {
    number: 7,
    slug: 'coordinate-geometry',
    title: 'Coordinate Geometry',
    unit: 'Coordinate Geometry',
    summary:
      'Distance formula between two points, collinearity via distance, and internal Section & Midpoint formulas.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Area of a Triangle formula (old Ex 7.3) removed; Ex 7.1 & Ex 7.2 retained.',
    visualizer: 'straight-line',
    formulas: [
      {name: 'Distance Formula', expression: 'PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'},
      {name: 'Section Formula', expression: 'P = \\left(\\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\\; \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\\right)'},
      {name: 'Midpoint Formula', expression: 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)'},
    ],
    concepts: [
      {
        title: 'Distance & Section Formulas',
        explanation:
          'Distance between $(x_1, y_1)$ and $(x_2, y_2)$ comes from Pythagoras’ theorem. To find the ratio in which a point divides a segment, setting the ratio as $k : 1$ reduces two unknowns to one.',
      },
    ],
    exercises: [
      {
        id: '10-7-1',
        label: 'Ex 7.1',
        title: 'Exercise 7.1',
        topicSummary: 'Distance formula, equidistance, and collinearity',
        questions: [
          {
            id: '10-7-1-7',
            number: '7',
            question: 'Find the point on the $x$-axis which is equidistant from $(2, -5)$ and $(-2, 9)$.',
            given: 'Points $A(2, -5)$ and $B(-2, 9)$; $P(x, 0)$ lies on the $x$-axis with $PA = PB$.',
            formulaUsed: 'Distance Formula: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$',
            steps: [
              'Let the point on the $x$-axis be $P(x, 0)$. Set $PA^2 = PB^2$:',
              '$$\n\\begin{aligned}\n(x - 2)^2 + (0 + 5)^2 &= (x + 2)^2 + (0 - 9)^2 \\\\\nx^2 - 4x + 4 + 25 &= x^2 + 4x + 4 + 81\n\\end{aligned}\n$$',
              '$$\n\\begin{aligned}\n-8x &= 56 \\\\\nx &= -7\n\\end{aligned}\n$$\nPoint is $(-7, 0)$.',
            ],
            answer: '$(-7, 0)$',
          },
        ],
      },
      {
        id: '10-7-2',
        label: 'Ex 7.2',
        title: 'Exercise 7.2',
        topicSummary: 'Section formula, ratio $k:1$, and parallelogram vertices',
        questions: [
          {
            id: '10-7-2-4',
            number: '4',
            question: 'Find the ratio in which the line segment joining points $(-3, 10)$ and $(6, -8)$ is divided by $(-1, 6)$.',
            solutionFigure: 'section-formula-segment',
            given: 'Segment joining $A(-3, 10)$ and $B(6, -8)$ divided by $P(-1, 6)$.',
            formulaUsed: 'Section Formula: $P = \\left(\\frac{kx_2 + x_1}{k + 1}, \\; \\frac{ky_2 + y_1}{k + 1}\\right)$',
            steps: [
              'Let the ratio be $k : 1$. By Section Formula for the $x$-coordinate:',
              '$$\n\\begin{aligned}\n-1 &= \\frac{6k - 3}{k + 1} \\\\\n-k - 1 &= 6k - 3 \\\\\n7k &= 2 \\\\\nk &= \\frac{2}{7}\n\\end{aligned}\n$$',
              '**Check $y$-coordinate**\n$\\frac{2(-8) + 7(10)}{2 + 7} = \\frac{54}{9} = 6$ (matches). Ratio is $2 : 7$.',
            ],
            answer: '$2 : 7$',
            alternateSolution: {
              title: 'Method 2: Two-Unknown $m_1 : m_2$ or Signed Displacement Ratio',
              whenToUse: 'Direct difference ratio along X-axis without setting up $k : 1$ equations.',
              steps: [
                'Horizontal distance from $-3$ to $-1$ is $(-1) - (-3) = 2$.',
                'Horizontal distance from $-1$ to $6$ is $6 - (-1) = 7$.',
                'Since coordinates divide collinear segments identically, ratio $= 2 : 7$.',
              ],
            },
          },
          {
            id: '10-7-2-6',
            number: '6',
            question: 'If $(1, 2), (4, y), (x, 6),$ and $(3, 5)$ are the vertices of a parallelogram taken in order, find $x$ and $y$.',
            given: 'Vertices $A(1, 2), B(4, y), C(x, 6), D(3, 5)$ of parallelogram $ABCD$.',
            formulaUsed: 'Midpoint Formula: $M = \\left(\\frac{x_1 + x_2}{2}, \\; \\frac{y_1 + y_2}{2}\\right)$',
            steps: [
              'Diagonals of a parallelogram bisect each other, so midpoint of $AC =$ midpoint of $BD$:',
              '$$\\left(\\frac{1 + x}{2}, \\frac{2 + 6}{2}\\right) = \\left(\\frac{4 + 3}{2}, \\frac{y + 5}{2}\\right)$$',
              '**Equate $x$- and $y$-coordinates**\n$$\n\\begin{aligned}\n\\frac{1 + x}{2} &= \\frac{7}{2} \\implies x = 6 \\\\\n\\frac{8}{2} &= \\frac{y + 5}{2} \\implies y = 3\n\\end{aligned}\n$$',
            ],
            answer: '$x = 6, \\; y = 3$',
          },
        ],
      },
    ],
  },
];
