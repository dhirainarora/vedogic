import type {ChapterData} from '../../types/ncert';

export const CLASS_09_PART_1: ChapterData[] = [
  {
    number: 1,
    slug: 'number-systems',
    title: 'Number Systems',
    unit: 'Number Systems',
    summary:
      'Natural numbers, integers, rationals, irrationals, real-number decimal expansions, geometric square-root representation, rationalising denominators, and laws of exponents.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Section 1.4 (Representing real numbers on the number line via successive magnification) is removed; Ex 1.1 to Ex 1.5 retained.',
    visualizer: 'number-system',
    formulas: [
      {name: 'Rational Form', expression: 'r = \\frac{p}{q}, \\quad p, q \\in \\mathbb{Z}, \\; q \\ne 0'},
      {name: 'Midpoint Rational', expression: '\\text{Between } a \\text{ and } b: \\frac{a+b}{2}'},
      {name: 'Root Product', expression: '\\sqrt{ab} = \\sqrt{a}\\sqrt{b} \\quad (a, b > 0)'},
      {name: 'Rationalisation', expression: '\\frac{1}{\\sqrt{a}+\\sqrt{b}} = \\frac{\\sqrt{a}-\\sqrt{b}}{a-b}'},
      {name: 'Exponent Product', expression: 'a^m \\cdot a^n = a^{m+n}, \\quad (a^m)^n = a^{mn}'},
      {name: 'Fractional Power', expression: 'a^{p/q} = (\\sqrt[q]{a})^p = \\sqrt[q]{a^p}'},
    ],
    concepts: [
      {
        title: 'Rational and Irrational Numbers',
        explanation:
          'A number $r$ is rational if it can be written as $\\frac{p}{q}$ ($p, q \\in \\mathbb{Z}, q \\neq 0$). Its decimal expansion either terminates or is non-terminating recurring. A number $s$ is irrational if it cannot be written as $\\frac{p}{q}$; its decimal expansion is non-terminating non-recurring (e.g., $\\sqrt{2}, \\sqrt{3}, \\pi$).',
        table: {
          headers: ['Number Type', 'Decimal Expansion', 'Examples'],
          rows: [
            ['Rational', 'Terminating', '$\\frac{7}{8} = 0.875$, $\\frac{1}{2} = 0.5$'],
            ['Rational', 'Non-terminating recurring', '$\\frac{1}{3} = 0.\\overline{3}$, $\\frac{1}{7} = 0.\\overline{142857}$'],
            ['Irrational', 'Non-terminating non-recurring', '$\\sqrt{2} = 1.4142\\dots$, $\\pi = 3.14159\\dots$'],
          ],
        },
        example: {
          label: 'NCERT Example 1',
          prompt: 'Find five rational numbers between $1$ and $2$.',
          solution:
            'Rewrite $1 = \\frac{6}{6}$ and $2 = \\frac{12}{6}$. Five rational numbers between them are $\\frac{7}{6}, \\frac{8}{6}, \\frac{9}{6}, \\frac{10}{6}, \\frac{11}{6}$.',
        },
      },
      {
        title: 'Operations on Real Numbers & Laws of Exponents',
        explanation:
          'To rationalise $\\frac{1}{\\sqrt{a} + b}$, multiply numerator and denominator by the conjugate $\\sqrt{a} - b$. Real exponents obey $a^m a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, and $a^{-n} = \\frac{1}{a^n}$ for $a > 0$.',
        formula: '(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b}) = a - b',
      },
    ],
    exercises: [
      {
        id: '9-1-1',
        label: 'Ex 1.1',
        title: 'Exercise 1.1',
        topicSummary: 'Zero as rational, rationals between two numbers, N/W/Z/Q classification',
        questions: [
          {
            id: '9-1-1-1',
            number: '1',
            question: 'Is zero a rational number? Can you write it in the form $\\frac{p}{q}$, where $p$ and $q$ are integers and $q \\neq 0$?',
            steps: [
              'Yes, $0$ is a rational number.',
              'It can be written as $\\frac{0}{1}, \\frac{0}{2}, \\frac{0}{-5}$, where $p = 0 \\in \\mathbb{Z}$ and $q \\in \\mathbb{Z} \\setminus \\{0\\}$.',
            ],
            answer: 'Yes; $0 = \\frac{0}{1}$ ($p=0, q=1 \\neq 0$).',
          },
          {
            id: '9-1-1-2',
            number: '2',
            question: 'Find six rational numbers between $3$ and $4$.',
            hint: 'Multiply numerator and denominator by $(6 + 1) = 7$.',
            steps: [
              'Rewrite $3 = \\frac{3 \\times 7}{7} = \\frac{21}{7}$ and:\n$$4 = \\frac{4 \\times 7}{7} = \\frac{28}{7}$$',
              '**Six rationals strictly between them**\n$\\frac{22}{7}, \\frac{23}{7}, \\frac{24}{7}, \\frac{25}{7}, \\frac{26}{7}, \\frac{27}{7}$.',
            ],
            answer: '$\\frac{22}{7}, \\frac{23}{7}, \\frac{24}{7}, \\frac{25}{7}, \\frac{26}{7}, \\frac{27}{7}$',
            alternateSolution: {
              title: 'Method 2: Midpoint (Average) Method',
              whenToUse: 'Great when you only need a few rational numbers quickly without finding a common denominator.',
              steps: [
                '**First rational between $3$ and $4$**\n$$r_1 = \\frac{3+4}{2} = 3.5 = \\frac{7}{2}$$',
                '**Between $3$ and $3.5$**\n$r_2 = \\frac{3 + 3.5}{2} = 3.25 = \\frac{13}{4}$; between $3.5$ and $4$: $r_3 = 3.75 = \\frac{15}{4}$.',
                '**Or pick terminating decimals**\n$3.1, 3.2, 3.3, 3.4, 3.5, 3.6$.',
              ],
            },
          },
          {
            id: '9-1-1-3',
            number: '3',
            question: 'Find five rational numbers between $\\frac{3}{5}$ and $\\frac{4}{5}$.',
            steps: [
              'Multiply both numerator and denominator by $(5 + 1) = 6$:',
              '$\\frac{3}{5} = \\frac{18}{30}$ and $\\frac{4}{5} = \\frac{24}{30}$.',
              'Five rational numbers between them are $\\frac{19}{30}, \\frac{20}{30}, \\frac{21}{30}, \\frac{22}{30}, \\frac{23}{30}$.',
            ],
            answer: '$\\frac{19}{30}, \\frac{20}{30}, \\frac{21}{30}, \\frac{22}{30}, \\frac{23}{30}$',
          },
          {
            id: '9-1-1-4',
            number: '4',
            question: 'State whether true or false: (i) Every natural number is a whole number. (ii) Every integer is a whole number. (iii) Every rational number is a whole number.',
            steps: [
              '**Part (i)**\nTrue:\n$$\\mathbb{N} = \\{1,2,3,\\dots\\} \\subset \\mathbb{W} = \\{0,1,2,\\dots\\}$$',
              '**Part (ii)**\nFalse: $-2$ is an integer, not a whole number.',
              '**Part (iii)**\nFalse: $\\frac{1}{2}$ is rational, not a whole number.',
            ],
            answer: '(i) True, (ii) False, (iii) False',
            subParts: [
              {
                label: '(i)',
                prompt: 'Every natural number is a whole number.',
                formulaUsed: 'Natural numbers $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ and Whole numbers $\\mathbb{W} = \\{0, 1, 2, 3, \\dots\\}$.',
                steps: [
                  '**Compare the two number sets**\nEvery element $1, 2, 3, \\dots$ in $\\mathbb{N}$ also belongs to $\\mathbb{W}$ (which just adds $0$ to $\\mathbb{N}$).',
                  '**Conclusion**\nSince $\\mathbb{N} \\subset \\mathbb{W}$, the statement is **True**.',
                ],
                answer: 'True',
              },
              {
                label: '(ii)',
                prompt: 'Every integer is a whole number.',
                formulaUsed: 'Integers $\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$; Whole numbers $\\mathbb{W} = \\{0, 1, 2, \\dots\\}$.',
                steps: [
                  '**Check negative integers**\nWhole numbers do not contain negative values.',
                  '**Provide a counterexample**\nTake $-2 \\in \\mathbb{Z}$. Clearly $-2 \\notin \\mathbb{W}$, so the statement is **False**.',
                ],
                answer: 'False (e.g., $-2$ is an integer but not a whole number)',
              },
              {
                label: '(iii)',
                prompt: 'Every rational number is a whole number.',
                formulaUsed: 'Rational numbers $\\mathbb{Q}$ include all fractions $\\frac{p}{q}$ ($q \\neq 0$).',
                steps: [
                  '**Check non-integer fractions**\nA whole number cannot have a fractional part.',
                  '**Provide a counterexample**\n$\\frac{1}{2}$ is rational ($p = 1, q = 2 \\neq 0$), but $\\frac{1}{2} \\notin \\mathbb{W}$. Hence the statement is **False**.',
                ],
                answer: 'False (e.g., $\\frac{1}{2}$ is rational but not a whole number)',
              },
            ],
          },
        ],
      },
      {
        id: '9-1-2',
        label: 'Ex 1.2',
        title: 'Exercise 1.2',
        topicSummary: 'True/false on real numbers & geometric construction of $\\sqrt{5}$ on the number line',
        questions: [
          {
            id: '9-1-2-1',
            number: '1',
            question: 'State whether true or false: (i) Every irrational number is a real number. (ii) Every point on the number line is of the form $\\sqrt{m}$ ($m \\in \\mathbb{N}$). (iii) Every real number is an irrational number.',
            steps: [
              '**Part (i)**\nTrue: Real numbers $\\mathbb{R}$ are the union of rationals and irrationals.',
              '**Part (ii)**\nFalse: Negative numbers cannot be written as $\\sqrt{m}$ for any natural number $m$.',
              '**Part (iii)**\nFalse: $2$ is a real number that is rational, not irrational.',
            ],
            answer: '(i) True, (ii) False, (iii) False',
            subParts: [
              {
                label: '(i)',
                prompt: 'Every irrational number is a real number.',
                formulaUsed: 'Real numbers $\\mathbb{R} = \\text{Rational numbers } (\\mathbb{Q}) \\cup \\text{Irrational numbers}$.',
                steps: [
                  '**Recall the definition of real numbers**\nThe collection of all rational and irrational numbers together forms the set of real numbers $\\mathbb{R}$.',
                  '**Conclusion**\nSince irrationals are a subset of $\\mathbb{R}$, the statement is **True**.',
                ],
                answer: 'True',
              },
              {
                label: '(ii)',
                prompt: 'Every point on the number line is of the form $\\sqrt{m}$, where $m$ is a natural number.',
                formulaUsed: 'For any $m \\in \\mathbb{N}$, the principal square root $\\sqrt{m}$ is strictly positive ($> 0$).',
                steps: [
                  '**Test negative points on the number line**\nThe number line contains infinitely many negative real numbers (such as $-3$) and $0$.',
                  '**Conclusion**\nNo natural number $m$ has $\\sqrt{m}$ negative, so negative numbers cannot be expressed as $\\sqrt{m}$. Hence **False**.',
                ],
                answer: 'False (negative numbers cannot be written as $\\sqrt{m}$)',
              },
              {
                label: '(iii)',
                prompt: 'Every real number is an irrational number.',
                formulaUsed: '$\mathbb{R}$ contains both rational numbers and irrational numbers.',
                steps: [
                  '**Check rational numbers inside $\\mathbb{R}$**\nAll integers and fractions like $2$ or $\\frac{3}{4}$ are real numbers.',
                  '**Counterexample**\n$2$ is a real number, yet $2 = \\frac{2}{1}$ is rational, not irrational. Hence **False**.',
                ],
                answer: 'False (e.g., $2$ is a real number that is rational)',
              },
            ],
          },
          {
            id: '9-1-2-2',
            number: '2',
            question: 'Are the square roots of all positive integers irrational? If not, give an example of the square root of a number that is a rational number.',
            steps: [
              'No, the square roots of perfect squares are rational.',
              'For example, $\\sqrt{4} = 2$ (which is rational, $\\frac{2}{1}$) and $\\sqrt{9} = 3$.',
            ],
            answer: 'No; e.g. $\\sqrt{4} = 2$ is rational.',
          },
          {
            id: '9-1-2-3',
            number: '3',
            question: 'Show how $\\sqrt{5}$ can be represented on the number line.',
            solutionFigure: 'sqrt5-numberline',
            steps: [
              'Draw a number line and mark segment $OA = 2$ units from origin $O(0)$ to $A(2)$.',
              'At $A$, draw $AB = 1$ unit perpendicular to $OA$. Join $OB$.',
              '**By Pythagoras’ theorem**\n$$OB = \\sqrt{OA^2 + AB^2} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$$',
              'With $O$ as centre and radius $OB$, draw an arc cutting the positive number line at $P$. Point $P$ represents $\\sqrt{5}$.',
            ],
            answer: 'Point $P$ cut by arc of radius $OB = \\sqrt{2^2 + 1^2}$ from $O$ represents $\\sqrt{5}$.',
          },
        ],
      },
      {
        id: '9-1-3',
        label: 'Ex 1.3',
        title: 'Exercise 1.3',
        topicSummary: 'Decimal expansions and converting repeating decimals into $p/q$ form',
        questions: [
          {
            id: '9-1-3-1',
            number: '1',
            question: 'Write the following in decimal form and classify the expansion: (i) $\\frac{36}{100}$, (ii) $\\frac{1}{11}$, (iii) $4\\frac{1}{8}$.',
            steps: [
              '**Part (i)**\n$\\frac{36}{100} = 0.36$ — Terminating.',
              '**Part (ii)**\nDividing $1$ by $11$ yields $0.090909\\dots = 0.\\overline{09}$ — Non-terminating recurring.',
              '**Part (iii)**\n$4\\frac{1}{8} = \\frac{33}{8} = 4.125$ — Terminating.',
            ],
            answer: '(i) $0.36$ (terminating), (ii) $0.\\overline{09}$ (non-terminating recurring), (iii) $4.125$ (terminating)',
            subParts: [
              {
                label: '(i)',
                prompt: 'Write $\\frac{36}{100}$ in decimal form and classify its expansion.',
                given: 'Fraction $\\frac{36}{100}$.',
                steps: [
                  '**Divide numerator by $100$**\nMoving the decimal two places left gives:\n$$\\frac{36}{100} = 0.36$$',
                  '**Classify decimal expansion**\nSince the remainder becomes $0$ and the digits end after two places, it is a **terminating** decimal.',
                ],
                answer: '$0.36$ — Terminating',
              },
              {
                label: '(ii)',
                prompt: 'Write $\\frac{1}{11}$ in decimal form and classify its expansion.',
                given: 'Fraction $\\frac{1}{11}$.',
                steps: [
                  '**Perform long division of $1$ by $11$**\nAdding zeroes after decimal: $100 \\div 11 = 9$ with remainder $1$, then $10$ gives quotient $0$, and $100$ repeats remainder $1$.',
                  '**Write recurring block**\n$$\\frac{1}{11} = 0.090909\\dots = 0.\\overline{09}$$',
                  '**Classify decimal expansion**\nBecause the block $09$ repeats endlessly and remainder never becomes $0$, it is **non-terminating recurring**.',
                ],
                answer: '$0.\\overline{09}$ — Non-terminating recurring',
              },
              {
                label: '(iii)',
                prompt: 'Write $4\\frac{1}{8}$ in decimal form and classify its expansion.',
                given: 'Mixed fraction $4\\frac{1}{8}$.',
                steps: [
                  '**Convert mixed fraction to improper fraction**\n$$4\\frac{1}{8} = \\frac{4 \\times 8 + 1}{8} = \\frac{33}{8}$$',
                  '**Divide $33$ by $8$**\n$33 \\div 8 = 4$ remainder $1$; $1.000 \\div 8 = 0.125$, so $\\frac{33}{8} = 4.125$.',
                  '**Classify decimal expansion**\nThe remainder reaches $0$ after $3$ decimal places, so it is **terminating**.',
                ],
                answer: '$4.125$ — Terminating',
              },
            ],
          },
          {
            id: '9-1-3-3',
            number: '3',
            question: 'Express in the form $\\frac{p}{q}$ ($p, q \\in \\mathbb{Z}, q \\neq 0$): (i) $0.\\overline{6}$, (ii) $0.4\\overline{7}$, (iii) $0.\\overline{001}$.',
            steps: [
              '**Part (i)**\nLet:\n$$\n\\begin{aligned}\nx &= 0.666\\dots \\\\\n10x &= 6.666\\dots\n\\end{aligned}\n$$\nSubtracting:\n$$\n\\begin{aligned}\n9x &= 6 \\\\\nx &= \\frac{6}{9} = \\frac{2}{3}\n\\end{aligned}\n$$',
              '**Part (ii)**\nLet:\n$$\n\\begin{aligned}\nx &= 0.4777\\dots \\\\\n10x &= 4.777\\dots\n\\end{aligned}\n$$\nand $100x = 47.777\\dots$. Subtracting:\n$$\n\\begin{aligned}\n90x &= 43 \\\\\nx &= \\frac{43}{90}\n\\end{aligned}\n$$',
              '**Part (iii)**\nLet:\n$$\n\\begin{aligned}\nx &= 0.001001\\dots \\\\\n1000x &= 1.001001\\dots\n\\end{aligned}\n$$\nSubtracting:\n$$\n\\begin{aligned}\n999x &= 1 \\\\\nx &= \\frac{1}{999}\n\\end{aligned}\n$$',
            ],
            answer: '(i) $\\frac{2}{3}$, (ii) $\\frac{43}{90}$, (iii) $\\frac{1}{999}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Express $0.\\overline{6}$ in the form $\\frac{p}{q}$.',
                given: 'Recurring decimal $x = 0.\\overline{6} = 0.6666\\dots$ ($1$ repeating digit).',
                formulaUsed: 'Multiply by $10^1 = 10$ to shift one repeating cycle left of the decimal.',
                steps: [
                  '**Assign variable and multiply by $10$**\nLet $x = 0.6666\\dots \\quad \\text{--- (1)}$. Multiplying both sides by $10$ gives:\n$$10x = 6.6666\\dots \\quad \\text{--- (2)}$$',
                  '**Subtract equation (1) from equation (2)**\n$$\n\\begin{aligned}\n10x - x &= 6.6666\\dots - 0.6666\\dots \\\\\n9x &= 6\n\\end{aligned}\n$$',
                  '**Solve and simplify**\n$$x = \\frac{6}{9} = \\frac{2}{3}$$',
                ],
                answer: '$\\frac{2}{3}$',
              },
              {
                label: '(ii)',
                prompt: 'Express $0.4\\overline{7}$ in the form $\\frac{p}{q}$.',
                given: 'Mixed recurring decimal $x = 0.4\\overline{7} = 0.47777\\dots$.',
                formulaUsed: 'Shift non-repeating part first ($10x$), then shift one repeating digit ($100x$).',
                steps: [
                  '**Move non-repeating digit $4$ left of decimal**\nLet $x = 0.4777\\dots$. Multiplying by $10$ gives:\n$$10x = 4.7777\\dots \\quad \\text{--- (1)}$$',
                  '**Multiply by $10$ again to align the recurring tail**\n$$100x = 47.7777\\dots \\quad \\text{--- (2)}$$',
                  '**Subtract (1) from (2) and solve**\n$$\n\\begin{aligned}\n100x - 10x &= 47.7777\\dots - 4.7777\\dots \\\\\n90x &= 43 \\\\\nx &= \\frac{43}{90}\n\\end{aligned}\n$$',
                ],
                answer: '$\\frac{43}{90}$',
              },
              {
                label: '(iii)',
                prompt: 'Express $0.\\overline{001}$ in the form $\\frac{p}{q}$.',
                given: 'Recurring decimal $x = 0.\\overline{001} = 0.001001\\dots$ ($3$ repeating digits).',
                formulaUsed: 'Multiply by $10^3 = 1000$ to shift one $3$-digit repeating block.',
                steps: [
                  '**Assign variable and multiply by $1000$**\nLet $x = 0.001001\\dots \\quad \\text{--- (1)}$. Multiplying by $1000$ gives:\n$$1000x = 1.001001\\dots \\quad \\text{--- (2)}$$',
                  '**Subtract (1) from (2)**\n$$\n\\begin{aligned}\n1000x - x &= 1.001001\\dots - 0.001001\\dots \\\\\n999x &= 1\n\\end{aligned}\n$$',
                  '**Solve for $x$**\n$$x = \\frac{1}{999}$$',
                ],
                answer: '$\\frac{1}{999}$',
              },
            ],
          },
          {
            id: '9-1-3-4',
            number: '4',
            question: 'Express $0.99999\\dots$ in the form $\\frac{p}{q}$. Are you surprised by your answer?',
            steps: [
              'Let $x = 0.99999\\dots$',
              '**Multiply by $10$**\n$10x = 9.9999\\dots$',
              '**Subtract first equation from second**\n$$\n\\begin{aligned}\n9x &= 9 \\\\\nx &= \\frac{9}{9} = 1\n\\end{aligned}\n$$',
              'Since $0.\\overline{9}$ is arbitrarily close to $1$, both denote the exact same real number.',
            ],
            answer: '$1$ ($\\frac{1}{1}$)',
          },
        ],
      },
      {
        id: '9-1-4',
        label: 'Ex 1.4',
        title: 'Exercise 1.4',
        topicSummary: 'Classifying expressions, simplifying surds & rationalising denominators',
        questions: [
          {
            id: '9-1-4-1',
            number: '1',
            question: 'Classify as rational or irrational: (i) $2 - \\sqrt{5}$, (ii) $(3 + \\sqrt{23}) - \\sqrt{23}$, (iii) $\\frac{2\\sqrt{7}}{7\\sqrt{7}}$, (iv) $\\frac{1}{\\sqrt{2}}$, (v) $2\\pi$.',
            steps: [
              '(i) Difference of rational and irrational is irrational.',
              '**Part (ii)**\n$3 + \\sqrt{23} - \\sqrt{23} = 3$ (rational).',
              '**Part (iii)**\n$\\sqrt{7}$ cancels, leaving $\\frac{2}{7}$ (rational).',
              '(iv) Quotient of non-zero rational and irrational is irrational.',
              '**Part (v)**\nProduct of non-zero rational and irrational $\\pi$ is irrational.',
            ],
            answer: '(i) Irrational, (ii) Rational, (iii) Rational, (iv) Irrational, (v) Irrational',
            subParts: [
              {
                label: '(i)',
                prompt: 'Classify $2 - \\sqrt{5}$ as rational or irrational.',
                steps: [
                  '**Identify the two terms**\nHere $2$ is a rational number and $\\sqrt{5} = 2.23606\\dots$ is irrational.',
                  '**Apply property of difference**\nThe difference of a rational number and an irrational number is always irrational. Hence $2 - \\sqrt{5}$ is **Irrational**.',
                ],
                answer: 'Irrational',
              },
              {
                label: '(ii)',
                prompt: 'Classify $(3 + \\sqrt{23}) - \\sqrt{23}$ as rational or irrational.',
                steps: [
                  '**Remove parentheses and simplify**\n$$(3 + \\sqrt{23}) - \\sqrt{23} = 3 + \\sqrt{23} - \\sqrt{23} = 3$$',
                  '**Check form $\\frac{p}{q}$**\n$3 = \\frac{3}{1}$ ($p, q \\in \\mathbb{Z}, q \\neq 0$), so the expression is **Rational**.',
                ],
                answer: 'Rational (simplifies to $3$)',
              },
              {
                label: '(iii)',
                prompt: 'Classify $\\frac{2\\sqrt{7}}{7\\sqrt{7}}$ as rational or irrational.',
                steps: [
                  '**Cancel the common non-zero radical $\\sqrt{7}$**\n$$\\frac{2\\sqrt{7}}{7\\sqrt{7}} = \\frac{2}{7}$$',
                  '**Check form $\\frac{p}{q}$**\nSince $2, 7 \\in \\mathbb{Z}$ and $7 \\neq 0$, $\\frac{2}{7}$ is **Rational**.',
                ],
                answer: 'Rational (simplifies to $\\frac{2}{7}$)',
              },
              {
                label: '(iv)',
                prompt: 'Classify $\\frac{1}{\\sqrt{2}}$ as rational or irrational.',
                steps: [
                  '**Rationalise or test quotient property**\n$$\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$\nHere $1$ (or $2$) is non-zero rational and $\\sqrt{2}$ is irrational.',
                  '**Conclusion**\nThe quotient of a non-zero rational number and an irrational number is always **Irrational**.',
                ],
                answer: 'Irrational',
              },
              {
                label: '(v)',
                prompt: 'Classify $2\\pi$ as rational or irrational.',
                steps: [
                  '**Identify each factor**\nHere $2$ is a non-zero rational number and $\\pi = 3.14159\\dots$ is irrational.',
                  '**Apply product property**\nThe product of a non-zero rational number and an irrational number is always **Irrational**.',
                ],
                answer: 'Irrational',
              },
            ],
          },
          {
            id: '9-1-4-5',
            number: '5',
            question: 'Rationalise the denominators of: (i) $\\frac{1}{\\sqrt{7}}$, (ii) $\\frac{1}{\\sqrt{7}-\\sqrt{6}}$, (iii) $\\frac{1}{\\sqrt{5}+\\sqrt{2}}$, (iv) $\\frac{1}{\\sqrt{7}-2}$.',
            steps: [
              '**Part (i)**\n$$\\frac{1}{\\sqrt{7}} \\cdot \\frac{\\sqrt{7}}{\\sqrt{7}} = \\frac{\\sqrt{7}}{7}$$',
              '**Part (ii)**\nMultiply top and bottom by conjugate $\\sqrt{7}+\\sqrt{6}$:\n$$\\frac{\\sqrt{7}+\\sqrt{6}}{7-6} = \\sqrt{7}+\\sqrt{6}$$',
              '**Part (iii)**\nMultiply by $\\sqrt{5}-\\sqrt{2}$:\n$$\\frac{\\sqrt{5}-\\sqrt{2}}{5-2} = \\frac{\\sqrt{5}-\\sqrt{2}}{3}$$',
              '**Part (iv)**\nMultiply by $\\sqrt{7}+2$:\n$$\\frac{\\sqrt{7}+2}{7-4} = \\frac{\\sqrt{7}+2}{3}$$',
            ],
            answer: '(i) $\\frac{\\sqrt{7}}{7}$, (ii) $\\sqrt{7}+\\sqrt{6}$, (iii) $\\frac{\\sqrt{5}-\\sqrt{2}}{3}$, (iv) $\\frac{\\sqrt{7}+2}{3}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Rationalise the denominator of $\\frac{1}{\\sqrt{7}}$.',
                formulaUsed: '$\\sqrt{a} \\cdot \\sqrt{a} = a$',
                steps: [
                  '**Multiply numerator and denominator by $\\sqrt{7}$**\n$$\\frac{1}{\\sqrt{7}} \\times \\frac{\\sqrt{7}}{\\sqrt{7}}$$',
                  '**Simplify denominator**\n$$= \\frac{\\sqrt{7}}{(\\sqrt{7})^2} = \\frac{\\sqrt{7}}{7}$$',
                ],
                answer: '$\\frac{\\sqrt{7}}{7}$',
              },
              {
                label: '(ii)',
                prompt: 'Rationalise the denominator of $\\frac{1}{\\sqrt{7}-\\sqrt{6}}$.',
                formulaUsed: '$(a - b)(a + b) = a^2 - b^2$ (conjugate of $\\sqrt{7} - \\sqrt{6}$ is $\\sqrt{7} + \\sqrt{6}$).',
                steps: [
                  '**Multiply top and bottom by conjugate $\\sqrt{7} + \\sqrt{6}$**\n$$\\frac{1}{\\sqrt{7} - \\sqrt{6}} \\times \\frac{\\sqrt{7} + \\sqrt{6}}{\\sqrt{7} + \\sqrt{6}}$$',
                  '**Apply $(a - b)(a + b) = a^2 - b^2$ in denominator**\n$$= \\frac{\\sqrt{7} + \\sqrt{6}}{(\\sqrt{7})^2 - (\\sqrt{6})^2} = \\frac{\\sqrt{7} + \\sqrt{6}}{7 - 6} = \\sqrt{7} + \\sqrt{6}$$',
                ],
                answer: '$\\sqrt{7} + \\sqrt{6}$',
              },
              {
                label: '(iii)',
                prompt: 'Rationalise the denominator of $\\frac{1}{\\sqrt{5}+\\sqrt{2}}$.',
                formulaUsed: '$(a + b)(a - b) = a^2 - b^2$ (conjugate of $\\sqrt{5} + \\sqrt{2}$ is $\\sqrt{5} - \\sqrt{2}$).',
                steps: [
                  '**Multiply top and bottom by conjugate $\\sqrt{5} - \\sqrt{2}$**\n$$\\frac{1}{\\sqrt{5} + \\sqrt{2}} \\times \\frac{\\sqrt{5} - \\sqrt{2}}{\\sqrt{5} - \\sqrt{2}}$$',
                  '**Simplify denominator**\n$$= \\frac{\\sqrt{5} - \\sqrt{2}}{(\\sqrt{5})^2 - (\\sqrt{2})^2} = \\frac{\\sqrt{5} - \\sqrt{2}}{5 - 2} = \\frac{\\sqrt{5} - \\sqrt{2}}{3}$$',
                ],
                answer: '$\\frac{\\sqrt{5} - \\sqrt{2}}{3}$',
              },
              {
                label: '(iv)',
                prompt: 'Rationalise the denominator of $\\frac{1}{\\sqrt{7}-2}$.',
                formulaUsed: '$(a - b)(a + b) = a^2 - b^2$ (conjugate of $\\sqrt{7} - 2$ is $\\sqrt{7} + 2$).',
                steps: [
                  '**Multiply top and bottom by conjugate $\\sqrt{7} + 2$**\n$$\\frac{1}{\\sqrt{7} - 2} \\times \\frac{\\sqrt{7} + 2}{\\sqrt{7} + 2}$$',
                  '**Simplify denominator**\n$$= \\frac{\\sqrt{7} + 2}{(\\sqrt{7})^2 - 2^2} = \\frac{\\sqrt{7} + 2}{7 - 4} = \\frac{\\sqrt{7} + 2}{3}$$',
                ],
                answer: '$\\frac{\\sqrt{7} + 2}{3}$',
              },
            ],
          },
        ],
      },
      {
        id: '9-1-5',
        label: 'Ex 1.5',
        title: 'Exercise 1.5',
        topicSummary: 'Simplifying rational and negative exponents',
        questions: [
          {
            id: '9-1-5-1',
            number: '1',
            question: 'Find: (i) $64^{1/2}$, (ii) $32^{1/5}$, (iii) $125^{1/3}$.',
            steps: [
              '**Part (i)**\n$$64^{1/2} = (8^2)^{1/2} = 8^{2 \\times 1/2} = 8$$',
              '**Part (ii)**\n$32^{1/5} = (2^5)^{1/5} = 2$.',
              '**Part (iii)**\n$125^{1/3} = (5^3)^{1/3} = 5$.',
            ],
            answer: '(i) $8$, (ii) $2$, (iii) $5$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Evaluate $64^{1/2}$.',
                formulaUsed: '$(a^m)^n = a^{m \\times n}$',
                steps: [
                  '**Write $64$ as a square**\n$64 = 8^2$.',
                  '**Apply the power-of-a-power law**\n$$64^{1/2} = (8^2)^{1/2} = 8^{2 \\times \\frac{1}{2}} = 8^1 = 8$$',
                ],
                answer: '$8$',
              },
              {
                label: '(ii)',
                prompt: 'Evaluate $32^{1/5}$.',
                formulaUsed: '$(a^m)^n = a^{m \\times n}$',
                steps: [
                  '**Prime factorise $32$**\n$32 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 2^5$.',
                  '**Apply the power-of-a-power law**\n$$32^{1/5} = (2^5)^{1/5} = 2^{5 \\times \\frac{1}{5}} = 2^1 = 2$$',
                ],
                answer: '$2$',
              },
              {
                label: '(iii)',
                prompt: 'Evaluate $125^{1/3}$.',
                formulaUsed: '$(a^m)^n = a^{m \\times n}$',
                steps: [
                  '**Prime factorise $125$**\n$125 = 5 \\times 5 \\times 5 = 5^3$.',
                  '**Apply the power-of-a-power law**\n$$125^{1/3} = (5^3)^{1/3} = 5^{3 \\times \\frac{1}{3}} = 5^1 = 5$$',
                ],
                answer: '$5$',
              },
            ],
          },
          {
            id: '9-1-5-2',
            number: '2',
            question: 'Find: (i) $9^{3/2}$, (ii) $32^{2/5}$, (iii) $16^{3/4}$, (iv) $125^{-1/3}$.',
            steps: [
              '**Part (i)**\n$(3^2)^{3/2} = 3^3 = 27$.',
              '**Part (ii)**\n$(2^5)^{2/5} = 2^2 = 4$.',
              '**Part (iii)**\n$(2^4)^{3/4} = 2^3 = 8$.',
              '**Part (iv)**\n$$(5^3)^{-1/3} = 5^{-1} = \\frac{1}{5}$$',
            ],
            answer: '(i) $27$, (ii) $4$, (iii) $8$, (iv) $\\frac{1}{5}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Evaluate $9^{3/2}$.',
                formulaUsed: '$(a^m)^n = a^{m \\cdot n}$',
                steps: [
                  '**Express base $9$ as a power**\n$9 = 3^2$.',
                  '**Multiply exponents and evaluate**\n$$9^{3/2} = (3^2)^{3/2} = 3^{2 \\times \\frac{3}{2}} = 3^3 = 27$$',
                ],
                answer: '$27$',
              },
              {
                label: '(ii)',
                prompt: 'Evaluate $32^{2/5}$.',
                formulaUsed: '$(a^m)^n = a^{m \\cdot n}$',
                steps: [
                  '**Express $32$ in prime base $2$**\n$32 = 2^5$.',
                  '**Multiply exponents and evaluate**\n$$32^{2/5} = (2^5)^{2/5} = 2^{5 \\times \\frac{2}{5}} = 2^2 = 4$$',
                ],
                answer: '$4$',
              },
              {
                label: '(iii)',
                prompt: 'Evaluate $16^{3/4}$.',
                formulaUsed: '$(a^m)^n = a^{m \\cdot n}$',
                steps: [
                  '**Express $16$ in prime base $2$**\n$16 = 2^4$.',
                  '**Multiply exponents and evaluate**\n$$16^{3/4} = (2^4)^{3/4} = 2^{4 \\times \\frac{3}{4}} = 2^3 = 8$$',
                ],
                answer: '$8$',
              },
              {
                label: '(iv)',
                prompt: 'Evaluate $125^{-1/3}$.',
                formulaUsed: '$(a^m)^n = a^{m \\cdot n}$ and $a^{-1} = \\frac{1}{a}$',
                steps: [
                  '**Express $125$ in prime base $5$**\n$125 = 5^3$.',
                  '**Multiply exponents and convert negative power**\n$$125^{-1/3} = (5^3)^{-1/3} = 5^{3 \\times (-\\frac{1}{3})} = 5^{-1} = \\frac{1}{5}$$',
                ],
                answer: '$\\frac{1}{5}$',
              },
            ],
          },
          {
            id: '9-1-5-3',
            number: '3',
            question: 'Simplify: (i) $2^{2/3} \\cdot 2^{1/5}$, (ii) $\\left(\\frac{1}{3^3}\\right)^7$, (iii) $\\frac{11^{1/2}}{11^{1/4}}$, (iv) $7^{1/2} \\cdot 8^{1/2}$.',
            steps: [
              '**Part (i)**\nAdd exponents: $2^{2/3 + 1/5} = 2^{13/15}$.',
              '**Part (ii)**\nPower of reciprocal:\n$$(3^{-3})^7 = 3^{-21} = \\frac{1}{3^{21}}$$',
              '**Part (iii)**\nSubtract exponents: $11^{1/2 - 1/4} = 11^{1/4}$.',
              '**Part (iv)**\nCommon exponent: $(7 \\times 8)^{1/2} = 56^{1/2}$.',
            ],
            answer: '(i) $2^{13/15}$, (ii) $3^{-21}$, (iii) $11^{1/4}$, (iv) $56^{1/2}$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Simplify $2^{2/3} \\cdot 2^{1/5}$.',
                formulaUsed: '$a^m \\cdot a^n = a^{m + n}$',
                steps: [
                  '**Add the exponents (common base $2$)**\n$$2^{2/3} \\cdot 2^{1/5} = 2^{\\frac{2}{3} + \\frac{1}{5}}$$',
                  '**Combine fractions**\n$$\\frac{2}{3} + \\frac{1}{5} = \\frac{10 + 3}{15} = \\frac{13}{15} \\implies 2^{13/15}$$',
                ],
                answer: '$2^{13/15}$',
              },
              {
                label: '(ii)',
                prompt: 'Simplify $\\left(\\frac{1}{3^3}\\right)^7$.',
                formulaUsed: '$\\frac{1}{a^m} = a^{-m}$ and $(a^m)^n = a^{mn}$',
                steps: [
                  '**Rewrite $\\frac{1}{3^3}$ using a negative exponent**\n$$\\left(\\frac{1}{3^3}\\right)^7 = (3^{-3})^7$$',
                  '**Multiply exponents**\n$$= 3^{-3 \\times 7} = 3^{-21} = \\frac{1}{3^{21}}$$',
                ],
                answer: '$3^{-21}$ (or $\\frac{1}{3^{21}}$)',
              },
              {
                label: '(iii)',
                prompt: 'Simplify $\\frac{11^{1/2}}{11^{1/4}}$.',
                formulaUsed: '$\\frac{a^m}{a^n} = a^{m - n}$',
                steps: [
                  '**Subtract denominator exponent from numerator exponent**\n$$\\frac{11^{1/2}}{11^{1/4}} = 11^{\\frac{1}{2} - \\frac{1}{4}}$$',
                  '**Simplify exponent**\n$$\\frac{1}{2} - \\frac{1}{4} = \\frac{2 - 1}{4} = \\frac{1}{4} \\implies 11^{1/4}$$',
                ],
                answer: '$11^{1/4}$',
              },
              {
                label: '(iv)',
                prompt: 'Simplify $7^{1/2} \\cdot 8^{1/2}$.',
                formulaUsed: '$a^m \\cdot b^m = (a \\cdot b)^m$',
                steps: [
                  '**Factor out the common exponent $\\frac{1}{2}$**\n$$7^{1/2} \\cdot 8^{1/2} = (7 \\times 8)^{1/2}$$',
                  '**Multiply the bases**\n$$= 56^{1/2}$$',
                ],
                answer: '$56^{1/2}$',
              },
            ],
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
      'Degree of polynomials, zeroes, Factor Theorem, splitting the middle term, and all eight algebraic identities.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Section 2.4 (Remainder Theorem) and old Ex 2.3 removed; Factor Theorem and Algebraic Identities are Ex 2.3 and Ex 2.4.',
    visualizer: 'polynomial-zeros',
    formulas: [
      {name: 'Factor Theorem', expression: '(x - a) \\text{ divides } p(x) \\iff p(a) = 0'},
      {name: 'Difference of Squares', expression: 'x^2 - y^2 = (x + y)(x - y)'},
      {name: 'Trinomial Square', expression: '(x + y + z)^2 = x^2 + y^2 + z^2 + 2xy + 2yz + 2zx'},
      {name: 'Sum of Cubes', expression: 'x^3 + y^3 = (x + y)(x^2 - xy + y^2)'},
      {name: 'Difference of Cubes', expression: 'x^3 - y^3 = (x - y)(x^2 + xy + y^2)'},
      {name: 'Conditional Cube Identity', expression: 'x + y + z = 0 \\implies x^3 + y^3 + z^3 = 3xyz'},
    ],
    concepts: [
      {
        title: 'Polynomials, Degree & Zeroes',
        explanation:
          'An algebraic expression $p(x) = a_n x^n + \\dots + a_1 x + a_0$ where exponents of $x$ are whole numbers is a polynomial. The highest power with non-zero coefficient is its degree. A number $c$ is a zero of $p(x)$ if $p(c) = 0$.',
        example: {
          label: 'NCERT Example',
          prompt: 'Find the zero of $p(x) = 2x + 1$.',
          solution: 'Set $2x + 1 = 0 \\implies x = -\\frac{1}{2}$.',
        },
      },
      {
        title: 'Factor Theorem & Algebraic Identities',
        explanation:
          'For a polynomial $p(x)$ of degree $\\ge 1$, $(x - a)$ is a factor of $p(x)$ iff $p(a) = 0$. Identities allow rapid expansion, factorisation, and mental arithmetic (e.g. $103 \\times 107$).',
        formula: 'x^3 + y^3 + z^3 - 3xyz = (x+y+z)(x^2+y^2+z^2-xy-yz-zx)',
      },
    ],
    exercises: [
      {
        id: '9-2-1',
        label: 'Ex 2.1',
        title: 'Exercise 2.1',
        topicSummary: 'Identifying polynomials in one variable, coefficients, and degree classification',
        questions: [
          {
            id: '9-2-1-1',
            number: '1',
            question: 'Check which of these are polynomials in one variable: (i) $4x^2 - 3x + 7$, (ii) $y^2 + \\sqrt{2}$, (iii) $3\\sqrt{t} + t\\sqrt{2}$, (iv) $y + \\frac{2}{y}$.',
            steps: [
              '**Part (i)**\nAll exponents of $x$ ($2, 1, 0$) are whole numbers $\\implies$ Yes.',
              '**Part (ii)**\nExponent of $y$ is $2$ (whole number) $\\implies$ Yes.',
              '**Part (iii)**\n$3\\sqrt{t} = 3t^{1/2}$ has fractional exponent $\\frac{1}{2} \\notin \\mathbb{W} \\implies$ No.',
              '**Part (iv)**\n$y + 2y^{-1}$ has negative exponent $-1 \\notin \\mathbb{W} \\implies$ No.',
            ],
            answer: '(i) Yes, (ii) Yes, (iii) No, (iv) No',
            subParts: [
              {
                label: '(i)',
                prompt: 'Is $4x^2 - 3x + 7$ a polynomial in one variable?',
                formulaUsed: 'A polynomial in one variable $x$ must have only one variable and all exponents as whole numbers $\\{0, 1, 2, \\dots\\}$.',
                steps: [
                  '**List variables and exponents**\nThe only variable is $x$. Its exponents in $4x^2 - 3x^1 + 7x^0$ are $2, 1, 0$.',
                  '**Verify whole-number condition**\nAll exponents are whole numbers, so **Yes**, it is a polynomial in one variable.',
                ],
                answer: 'Yes',
              },
              {
                label: '(ii)',
                prompt: 'Is $y^2 + \\sqrt{2}$ a polynomial in one variable?',
                formulaUsed: 'Constants can be irrational ($\\sqrt{2}$), as long as variable exponents are whole numbers.',
                steps: [
                  '**List variable and exponents**\nThe only variable is $y$, appearing as $y^2 + \\sqrt{2}y^0$ with exponents $2$ and $0$.',
                  '**Verify whole-number condition**\nBoth exponents are whole numbers (the constant $\\sqrt{2}$ does not affect polynomial status). Hence **Yes**.',
                ],
                answer: 'Yes',
              },
              {
                label: '(iii)',
                prompt: 'Is $3\\sqrt{t} + t\\sqrt{2}$ a polynomial in one variable?',
                steps: [
                  '**Rewrite radicals as fractional exponents**\n$$3\\sqrt{t} + t\\sqrt{2} = 3t^{1/2} + \\sqrt{2}\\,t^1$$',
                  '**Check exponents**\nThe exponent of $t$ in the first term is $\\frac{1}{2}$, which is not a whole number. Hence **No**.',
                ],
                answer: 'No (exponent $\\frac{1}{2}$ is not a whole number)',
              },
              {
                label: '(iv)',
                prompt: 'Is $y + \\frac{2}{y}$ a polynomial in one variable?',
                steps: [
                  '**Rewrite reciprocal power**\n$$y + \\frac{2}{y} = y^1 + 2y^{-1}$$',
                  '**Check exponents**\nThe exponent of $y$ in the second term is $-1$, which is negative and not a whole number. Hence **No**.',
                ],
                answer: 'No (exponent $-1$ is not a whole number)',
              },
            ],
          },
          {
            id: '9-2-1-5',
            number: '5',
            question: 'Classify as linear, quadratic, or cubic polynomials: (i) $x^2 + x$, (ii) $x - x^3$, (iii) $y + y^2 + 4$, (iv) $1 + x$, (v) $3t$.',
            steps: [
              'Degree $1 \\to$ linear; Degree $2 \\to$ quadratic; Degree $3 \\to$ cubic.',
              '**Part (i)**\nDegree $2$ (Quadratic), (ii) Degree $3$ (Cubic), (iii) Degree $2$ (Quadratic), (iv) Degree $1$ (Linear), (v) Degree $1$ (Linear).',
            ],
            answer: '(i) Quadratic, (ii) Cubic, (iii) Quadratic, (iv) Linear, (v) Linear',
            subParts: [
              {
                label: '(i)',
                prompt: 'Classify $x^2 + x$.',
                steps: [
                  '**Find the highest power (degree)**\nExponents are $2$ and $1$; the highest power is $2$.',
                  '**Classify**\nA degree-$2$ polynomial is **Quadratic**.',
                ],
                answer: 'Quadratic polynomial',
              },
              {
                label: '(ii)',
                prompt: 'Classify $x - x^3$.',
                steps: [
                  '**Find the highest power (degree)**\nExponents are $1$ and $3$; the highest power is $3$.',
                  '**Classify**\nA degree-$3$ polynomial is **Cubic**.',
                ],
                answer: 'Cubic polynomial',
              },
              {
                label: '(iii)',
                prompt: 'Classify $y + y^2 + 4$.',
                steps: [
                  '**Find the highest power (degree)**\nExponents are $1, 2, 0$; the highest power is $2$.',
                  '**Classify**\nA degree-$2$ polynomial is **Quadratic**.',
                ],
                answer: 'Quadratic polynomial',
              },
              {
                label: '(iv)',
                prompt: 'Classify $1 + x$.',
                steps: [
                  '**Find the highest power (degree)**\nWritten as $x^1 + 1$, the highest power of $x$ is $1$.',
                  '**Classify**\nA degree-$1$ polynomial is **Linear**.',
                ],
                answer: 'Linear polynomial',
              },
              {
                label: '(v)',
                prompt: 'Classify $3t$.',
                steps: [
                  '**Find the highest power (degree)**\nWritten as $3t^1$, the highest power of $t$ is $1$.',
                  '**Classify**\nA degree-$1$ polynomial is **Linear**.',
                ],
                answer: 'Linear polynomial',
              },
            ],
          },
        ],
      },
      {
        id: '9-2-2',
        label: 'Ex 2.2',
        title: 'Exercise 2.2',
        topicSummary: 'Evaluating polynomials at given points and finding zeroes of linear polynomials',
        questions: [
          {
            id: '9-2-2-1',
            number: '1',
            question: 'Find the value of the polynomial $5x - 4x^2 + 3$ at (i) $x = 0$, (ii) $x = -1$, (iii) $x = 2$.',
            steps: [
              'Let $p(x) = 5x - 4x^2 + 3$.',
              '**Part (i)**\n$p(0) = 5(0) - 4(0)^2 + 3 = 3$.',
              '**Part (ii)**\n$$p(-1) = 5(-1) - 4(-1)^2 + 3 = -5 - 4 + 3 = -6$$',
              '**Part (iii)**\n$$p(2) = 5(2) - 4(2)^2 + 3 = 10 - 16 + 3 = -3$$',
            ],
            answer: '(i) $3$, (ii) $-6$, (iii) $-3$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Find the value of $p(x) = 5x - 4x^2 + 3$ at $x = 0$.',
                given: '$p(x) = 5x - 4x^2 + 3$, $x = 0$.',
                steps: [
                  '**Substitute $x = 0$ into $p(x)$**\n$$p(0) = 5(0) - 4(0)^2 + 3$$',
                  '**Simplify**\n$$p(0) = 0 - 0 + 3 = 3$$',
                ],
                answer: '$3$',
              },
              {
                label: '(ii)',
                prompt: 'Find the value of $p(x) = 5x - 4x^2 + 3$ at $x = -1$.',
                given: '$p(x) = 5x - 4x^2 + 3$, $x = -1$.',
                steps: [
                  '**Substitute $x = -1$ into $p(x)$**\n$$p(-1) = 5(-1) - 4(-1)^2 + 3$$',
                  '**Evaluate power and multiply**\n$$p(-1) = -5 - 4(1) + 3 = -9 + 3 = -6$$',
                ],
                answer: '$-6$',
              },
              {
                label: '(iii)',
                prompt: 'Find the value of $p(x) = 5x - 4x^2 + 3$ at $x = 2$.',
                given: '$p(x) = 5x - 4x^2 + 3$, $x = 2$.',
                steps: [
                  '**Substitute $x = 2$ into $p(x)$**\n$$p(2) = 5(2) - 4(2)^2 + 3$$',
                  '**Evaluate power and simplify**\n$$p(2) = 10 - 4(4) + 3 = 10 - 16 + 3 = -3$$',
                ],
                answer: '$-3$',
              },
            ],
          },
          {
            id: '9-2-2-4',
            number: '4',
            question: 'Find the zero of the polynomial $p(x) = cx + d$, where $c \\neq 0$ and $c, d$ are real numbers.',
            steps: [
              'A zero is a value of $x$ making $p(x) = 0$.',
              'Solve:\n$$\n\\begin{aligned}\ncx + d &= 0 \\\\\ncx &= -d \\\\\nx &= -\\frac{d}{c}\n\\end{aligned}\n$$',
            ],
            answer: '$-\\frac{d}{c}$',
          },
        ],
      },
      {
        id: '9-2-3',
        label: 'Ex 2.3',
        title: 'Exercise 2.3',
        topicSummary: 'Factor Theorem, quadratic splitting & cubic factorisation',
        questions: [
          {
            id: '9-2-3-4',
            number: '4(i)',
            question: 'Factorise $12x^2 - 7x + 1$.',
            steps: [
              '**Need two numbers with product $12 \\times 1 = 12$ and sum $-7$**\nthey are $-4$ and $-3$.',
              '**Split middle term**\n$$12x^2 - 4x - 3x + 1 = 4x(3x - 1) - 1(3x - 1) = (3x - 1)(4x - 1)$$',
            ],
            answer: '$(3x - 1)(4x - 1)$',
          },
          {
            id: '9-2-3-5',
            number: '5(i)',
            question: 'Factorise $x^3 - 2x^2 - x + 2$.',
            steps: [
              '**Test $x = 1$**\n$$\n\\begin{gathered}\np(1) = 1 - 2 - 1 + 2 = 0 \\\\\n(x - 1)\n\\end{gathered}\n$$\nis a factor.',
              '**Group pairs**\n$$x^2(x - 2) - 1(x - 2) = (x^2 - 1)(x - 2)$$',
              '**Factor difference of squares**\n$(x - 1)(x + 1)(x - 2)$.',
            ],
            answer: '$(x - 1)(x + 1)(x - 2)$',
            alternateSolution: {
              title: 'Method 2: Polynomial Long Division + Quadratic Splitting',
              whenToUse: 'Works reliably for ANY cubic even when terms do not group cleanly by pairs.',
              steps: [
                'Since $p(1) = 0$, divide $x^3 - 2x^2 - x + 2$ by $(x - 1)$ to get quotient $x^2 - x - 2$.',
                '**Split the middle term of $x^2 - x - 2$**\n$x^2 - 2x + x - 2 = (x - 2)(x + 1)$.',
                '**Combine all three linear factors**\n$(x - 1)(x - 2)(x + 1)$.',
              ],
            },
          },
        ],
      },
      {
        id: '9-2-4',
        label: 'Ex 2.4',
        title: 'Exercise 2.4',
        topicSummary: 'Evaluating products and factorising cubes via algebraic identities',
        questions: [
          {
            id: '9-2-4-2',
            number: '2(i)',
            question: 'Evaluate $103 \\times 107$ without multiplying directly.',
            steps: [
              'Rewrite as $(100 + 3)(100 + 7)$.',
              'Apply $(x + a)(x + b) = x^2 + (a + b)x + ab$ with $x = 100, a = 3, b = 7$:',
              '$$100^2 + (3 + 7)(100) + 3(7) = 10000 + 1000 + 21 = 11021$$',
            ],
            answer: '$11021$',
          },
          {
            id: '9-2-4-14',
            number: '14(i)',
            question: 'Without actually calculating the cubes, find the value of $(-12)^3 + (7)^3 + (5)^3$.',
            steps: [
              '**Let $x = -12, y = 7, z = 5$. Check sum**\n$x + y + z = -12 + 7 + 5 = 0$.',
              'Since $x + y + z = 0$, we use $x^3 + y^3 + z^3 = 3xyz$.',
              'Thus:\n$$(-12)^3 + 7^3 + 5^3 = 3(-12)(7)(5) = -1260$$',
            ],
            answer: '$-1260$',
          },
        ],
      },
    ],
  },
  {
    number: 3,
    slug: 'coordinate-geometry',
    title: 'Coordinate Geometry',
    unit: 'Coordinate Geometry',
    summary:
      'Cartesian axes, origin, four quadrants, abscissa, ordinate, and reading coordinates of points in a plane.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Section 3.3 (Plotting a point if its coordinates are given) and old Ex 3.3 removed; Ex 3.1 & Ex 3.2 retained.',
    visualizer: 'linear-pair',
    formulas: [
      {name: 'Point Notation', expression: 'P(x, y) = (\\text{abscissa}, \\text{ordinate})'},
      {name: 'Point on X-axis', expression: '(x, 0)'},
      {name: 'Point on Y-axis', expression: '(0, y)'},
      {name: 'Origin', expression: 'O(0, 0)'},
    ],
    concepts: [
      {
        title: 'Cartesian System & Quadrants',
        explanation:
          'Two perpendicular number lines intersecting at Origin $O(0,0)$ divide the plane into 4 quadrants: Q I $(+,+)$, Q II $(-,+)$, Q III $(-,-)$, Q IV $(+,-)$.',
        table: {
          headers: ['Quadrant', 'Sign of $x$ (Abscissa)', 'Sign of $y$ (Ordinate)'],
          rows: [
            ['Quadrant I', '$+$', '$+$'],
            ['Quadrant II', '$-$', '$+$'],
            ['Quadrant III', '$-$', '$-$'],
            ['Quadrant IV', '$+$', '$-$'],
          ],
        },
      },
    ],
    exercises: [
      {
        id: '9-3-1',
        label: 'Ex 3.1',
        title: 'Exercise 3.1',
        topicSummary: 'Describing the position of an object on a plane using two perpendicular references',
        questions: [
          {
            id: '9-3-1-1',
            number: '1',
            question: 'How will you describe the position of a table lamp on your study table to another person?',
            steps: [
              'Choose two perpendicular edges of the table as reference axes (front edge as X-axis, left edge as Y-axis).',
              'Measure the perpendicular distance of the lamp from the left edge ($x\\text{ cm}$) and from the front edge ($y\\text{ cm}$).',
              'Specify its position uniquely as the ordered pair $(x, y)$.',
            ],
            answer: 'By giving distances $(x, y)$ from two perpendicular edges of the table.',
          },
        ],
      },
      {
        id: '9-3-2',
        label: 'Ex 3.2',
        title: 'Exercise 3.2',
        topicSummary: 'Cartesian axes, quadrant names, origin, and reading coordinates',
        questions: [
          {
            id: '9-3-2-1',
            number: '1',
            question: 'Write the answer to: (i) What is the name of horizontal and vertical lines drawn to determine position in the Cartesian plane? (ii) What is the name of each part of the plane formed by these two lines? (iii) Where do they intersect?',
            solutionFigure: 'cartesian-plane',
            steps: [
              '(i) Horizontal line is the X-axis and vertical line is the Y-axis.',
              '(ii) Each of the four regions formed is called a Quadrant.',
              '**Part (iii)**\nThe point where the two axes intersect is called the Origin $O(0, 0)$.',
            ],
            answer: '(i) X-axis & Y-axis, (ii) Quadrant, (iii) Origin $(0, 0)$',
            subParts: [
              {
                label: '(i)',
                prompt: 'Name the horizontal and vertical lines drawn to determine the position of a point in the Cartesian plane.',
                steps: [
                  '**Identify the horizontal reference line**\nIt is called the **$x$-axis** (X-axis).',
                  '**Identify the vertical reference line**\nIt is called the **$y$-axis** (Y-axis).',
                ],
                answer: '$x$-axis (horizontal) and $y$-axis (vertical)',
              },
              {
                label: '(ii)',
                prompt: 'Name each part of the plane formed by these two perpendicular lines.',
                steps: [
                  '**Examine the division of the plane**\nThe $x$-axis and $y$-axis divide the Cartesian plane into four equal unbounded regions.',
                  '**State the mathematical term**\nEach of these four parts is called a **Quadrant** (Quadrants I, II, III, and IV).',
                ],
                answer: 'Quadrant',
              },
              {
                label: '(iii)',
                prompt: 'Write the name of the point where these two lines intersect.',
                steps: [
                  '**Locate the intersection point**\nBoth $x = 0$ and $y = 0$ at the intersection of the two axes.',
                  '**State the name and coordinates**\nThis point is called the **Origin**, denoted $O(0, 0)$.',
                ],
                answer: 'Origin $O(0, 0)$',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 4,
    slug: 'linear-equations-in-two-variables',
    title: 'Linear Equations in Two Variables',
    unit: 'Algebra',
    summary:
      'Standard form $ax + by + c = 0$ and finding infinitely many ordered-pair solutions $(x, y)$.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Graphical representation (old Ex 4.3) and Equations of lines parallel to axes (old Ex 4.4) dropped; Ex 4.1 & Ex 4.2 retained.',
    visualizer: 'linear-pair',
    formulas: [
      {name: 'Standard Form', expression: 'ax + by + c = 0 \\quad (a, b \\text{ not both } 0)'},
      {name: 'Intercept Solutions', expression: '(0, -c/b) \\text{ and } (-c/a, 0)'},
    ],
    concepts: [
      {
        title: 'Solutions of $ax + by + c = 0$',
        explanation:
          'Unlike a linear equation in one variable (unique solution), a linear equation in two variables has infinitely many solutions because for every chosen $x$, a matching $y$ exists.',
      },
    ],
    exercises: [
      {
        id: '9-4-1',
        label: 'Ex 4.1',
        title: 'Exercise 4.1',
        topicSummary: 'Forming $ax + by + c = 0$ and identifying constants $a, b, c$',
        questions: [
          {
            id: '9-4-1-1',
            number: '1',
            question: 'The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables to represent this statement.',
            steps: [
              'Let the cost of a notebook be ₹$x$ and the cost of a pen be ₹$y$.',
              '**Given**\nCost of notebook $= 2 \\times$ Cost of pen:\n$$x = 2y$$',
              '**In standard form $ax + by + c = 0$**\n$x - 2y = 0$.',
            ],
            answer: '$x - 2y = 0$',
          },
          {
            id: '9-4-1-2',
            number: '2(i)',
            question: 'Express $2x + 3y = 9.3\\overline{5}$ in the form $ax + by + c = 0$ and indicate the values of $a, b,$ and $c$.',
            steps: [
              '**Subtract $9.3\\overline{5}$ from both sides**\n$2x + 3y - 9.3\\overline{5} = 0$.',
              '**Compare with $ax + by + c = 0$**\n$$a = 2, \\; b = 3, \\; c = -9.3\\overline{5}$$',
            ],
            answer: '$a = 2, \\; b = 3, \\; c = -9.3\\overline{5}$',
          },
        ],
      },
      {
        id: '9-4-2',
        label: 'Ex 4.2',
        title: 'Exercise 4.2',
        topicSummary: 'Finding ordered-pair solutions $(x, y)$ and solving for unknown $k$',
        questions: [
          {
            id: '9-4-2-2',
            number: '2(i)',
            question: 'Write four solutions for the equation $2x + y = 7$.',
            steps: [
              'Express $y = 7 - 2x$ and pick four values of $x$:',
              '**For $x = 0$**\n$y = 7 \\to (0, 7)$. For $x = 1$: $y = 5 \\to (1, 5)$.',
              '**For $x = 2$**\n$y = 3 \\to (2, 3)$. For $x = 3$: $y = 1 \\to (3, 1)$.',
            ],
            answer: '$(0, 7), (1, 5), (2, 3), (3, 1)$',
          },
          {
            id: '9-4-2-4',
            number: '4',
            question: 'Find the value of $k$, if $x = 2, y = 1$ is a solution of the equation $2x + 3y = k$.',
            steps: [
              'Substitute $x = 2$ and $y = 1$ into $2x + 3y = k$.',
              '$$\n\\begin{aligned}\n2(2) + 3(1) &= k \\\\\n4 + 3 &= k \\\\\nk &= 7\n\\end{aligned}\n$$',
            ],
            answer: '$k = 7$',
          },
        ],
      },
    ],
  },
  {
    number: 5,
    slug: 'introduction-to-euclids-geometry',
    title: 'Introduction to Euclid’s Geometry',
    unit: 'Geometry',
    summary:
      'Euclid’s definitions, common notions (axioms), and five geometric postulates.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Section 5.3 (Equivalent versions of Euclid’s Fifth Postulate) and Ex 5.2 removed; Ex 5.1 retained.',
    visualizer: 'triangle-angles',
    formulas: [
      {name: 'Axiom 1', expression: 'a = c,\\; b = c \\implies a = b'},
      {name: 'Axiom 2', expression: 'a = b \\implies a + c = b + c'},
      {name: 'Axiom 4', expression: '\\text{Things which coincide are equal to one another}'},
    ],
    concepts: [
      {
        title: 'Euclid’s Axioms & Postulates',
        explanation:
          'Axioms are universal mathematical truths (e.g., the whole is greater than the part), whereas postulates are assumptions specific to geometry (e.g., a straight line may be drawn from any point to any other point; all right angles are equal).',
      },
    ],
    exercises: [
      {
        id: '9-5-1',
        label: 'Ex 5.1',
        title: 'Exercise 5.1',
        topicSummary: 'Applying Euclid’s axioms to line segments and midpoint proofs',
        questions: [
          {
            id: '9-5-1-4',
            number: '4',
            question: 'If a point $C$ lies between two points $A$ and $B$ such that $AC = BC$, then prove that $AC = \\frac{1}{2}AB$.',
            steps: [
              '**Given $AC = BC$. Add $AC$ to both sides (Euclid’s Axiom 2)**\n$AC + AC = BC + AC$.',
              'Since $BC + AC$ coincides with $AB$ (Axiom 4), $2AC = AB$.',
              '**Halving both sides (Axiom 7)**\n$AC = \\frac{1}{2}AB$.',
            ],
            answer: 'Proved using Euclid’s Axioms 2, 4, and 7.',
          },
          {
            id: '9-5-1-6',
            number: '6',
            question: 'If points $A, B, C, D$ lie on a line in order and $AC = BD$, then prove that $AB = CD$.',
            steps: [
              'From the collinear order, $AC = AB + BC$ and $BD = BC + CD$.',
              'Given:\n$$\n\\begin{aligned}\nAC &= BD \\\\\nAB + BC &= BC + CD\n\\end{aligned}\n$$',
              '**Subtracting $BC$ from both sides (Euclid’s Axiom 3)**\n$AB = CD$.',
            ],
            answer: 'Proved using Euclid’s Axiom 3.',
          },
        ],
      },
    ],
  },
  {
    number: 6,
    slug: 'lines-and-angles',
    title: 'Lines and Angles',
    unit: 'Geometry',
    summary:
      'Linear pair axiom, vertically opposite angles, and parallel lines cut by a transversal.',
    rationalisationNote:
      'Latest Rationalised NCERT Edition: Angle Sum Property theorem section (old Ex 6.3) removed; Ex 6.1 & Ex 6.2 retained.',
    visualizer: 'triangle-angles',
    formulas: [
      {name: 'Linear Pair', expression: '\\angle AOC + \\angle BOC = 180^\\circ'},
      {name: 'Vertically Opposite', expression: '\\angle AOC = \\angle BOD'},
      {name: 'Co-interior Angles', expression: '\\text{Parallel lines } \\implies \\text{sum} = 180^\\circ'},
    ],
    concepts: [
      {
        title: 'Intersecting Lines & Parallel Transversals',
        explanation:
          'When a transversal cuts two parallel lines: corresponding angles are equal, alternate interior angles are equal, and interior angles on the same side of the transversal are supplementary ($180^\\circ$).',
      },
    ],
    exercises: [
      {
        id: '9-6-1',
        label: 'Ex 6.1',
        title: 'Exercise 6.1',
        topicSummary: 'Linear pair axiom and vertically opposite angles',
        questions: [
          {
            id: '9-6-1-1',
            number: '1',
            question: 'Lines $AB$ and $CD$ intersect at $O$. If $\\angle AOC + \\angle BOE = 70^\\circ$ and $\\angle BOD = 40^\\circ$, find $\\angle BOE$ and reflex $\\angle COE$.',
            steps: [
              '$\\angle AOC = \\angle BOD = 40^\\circ$ (vertically opposite angles).',
              'Given:\n$$\n\\begin{aligned}\n\\angle AOC + \\angle BOE &= 70^\\circ \\\\\n40^\\circ + \\angle BOE &= 70^\\circ \\\\\n\\angle BOE &= 30^\\circ\n\\end{aligned}\n$$',
              '**Along straight line $AOB$**\n$$\n\\begin{aligned}\n\\angle AOC + \\angle COE + \\angle BOE &= 180^\\circ \\\\\n\\angle COE &= 180^\\circ - 70^\\circ = 110^\\circ\n\\end{aligned}\n$$',
              'Reflex:\n$$\\angle COE = 360^\\circ - 110^\\circ = 250^\\circ$$',
            ],
            answer: '$\\angle BOE = 30^\\circ$, Reflex $\\angle COE = 250^\\circ$',
          },
        ],
      },
      {
        id: '9-6-2',
        label: 'Ex 6.2',
        title: 'Exercise 6.2',
        topicSummary: 'Parallel lines cut by a transversal',
        questions: [
          {
            id: '9-6-2-2',
            number: '2',
            question: 'If $AB \\parallel CD$, $CD \\parallel EF$, and $y : z = 3 : 7$, find $x$ (where $x, y$ are co-interior angles on $AB \\parallel CD$ and $x, z$ are alternate interior angles on $AB \\parallel EF$).',
            figure: 'parallel-transversal-angles',
            steps: [
              'Let $y = 3k$ and $z = 7k$. Since $AB \\parallel CD \\parallel EF$, $x = z$ (alternate interior angles).',
              'Also $x + y = 180^\\circ$ (co-interior angles on $AB \\parallel CD$).',
              '**Substitute $x = z$**\n$$\n\\begin{aligned}\n7k + 3k &= 180^\\circ \\\\\n10k &= 180^\\circ \\\\\nk &= 18^\\circ\n\\end{aligned}\n$$',
              'Thus $x = 7(18^\\circ) = 126^\\circ$.',
            ],
            answer: '$x = 126^\\circ$',
          },
        ],
      },
    ],
  },
];
