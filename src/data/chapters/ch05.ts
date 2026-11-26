import type {ChapterData} from '../../types/ncert';

export const CHAPTER_05: ChapterData = {
  number: 5,
  slug: 'linear-inequalities',
  title: 'Linear Inequalities',
  unit: 'Algebra',
  summary:
    'Complete rationalised NCERT coverage of linear inequalities in one variable, algebraic solution rules, number-line ray graphs, interval notation, and real-world applied problems.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Renumbered from Ch. 6 to Ch. 5. Graphical solutions of linear inequalities in two variables (old Ex 6.2 & Ex 6.3) have been dropped.',
  visualizer: 'number-line',
  formulas: [
    {name: 'Sign Preservation', expression: 'a < b \\implies a \\pm c < b \\pm c'},
    {name: 'Positive Scaling', expression: 'a < b, \\; c > 0 \\implies ac < bc'},
    {name: 'Negative Reversal', expression: 'a < b, \\; c < 0 \\implies ac > bc'},
    {name: 'Absolute Inequality', expression: '|x| \\le a \\iff -a \\le x \\le a \\; (a > 0)'},
    {name: 'Outer Interval', expression: '|x| \\ge a \\iff x \\le -a \\text{ or } x \\ge a'},
  ],
  concepts: [
    {
      title: 'Inequalities & Algebraic Rules',
      explanation:
        'Two real numbers or algebraic expressions related by $<, >, \\le, \\ge$ form an inequality. Equal numbers may be added or subtracted from both sides without affecting the sign; multiplying or dividing by a negative number reverses the inequality.',
      table: {
        headers: ['Inequality', 'Interval Notation', 'Number Line Endpoint'],
        rows: [
          ['$x > a$', '$(a, \\infty)$', 'Open circle at $a$, ray right'],
          ['$x \\ge a$', '$[a, \\infty)$', 'Filled circle at $a$, ray right'],
          ['$x < a$', '$(-\\infty, a)$', 'Open circle at $a$, ray left'],
          ['$x \\le a$', '$(-\\infty, a]$', 'Filled circle at $a$, ray left'],
        ],
      },
    },
    {
      title: 'System of One-Variable Inequalities',
      explanation:
        'To solve simultaneous inequalities in one variable, solve each inequality individually and take the intersection of their solution intervals on the number line.',
      example: {
        label: 'NCERT Example',
        prompt: 'Solve $30x < 200$ when (i) $x$ is a natural number, (ii) $x$ is an integer.',
        solution:
          '$x < \\frac{20}{3} = 6\\frac{2}{3}$. (i) Natural numbers: $\\{1, 2, 3, 4, 5, 6\\}$; (ii) Integers: $\\{\\dots, -2, -1, 0, 1, 2, 3, 4, 5, 6\\}$.',
      },
    },
  ],
  exercises: [
    {
      id: '5-1',
      label: 'Ex 5.1',
      title: 'Exercise 5.1',
      topicSummary: 'All 26 Questions: Algebraic linear inequalities, number line graphs & word problems',
      questions: [
        {
          id: '5-1-1',
          number: '1',
          question: 'Solve $24x < 100$, when (i) $x$ is a natural number, (ii) $x$ is an integer.',
          steps: [
            '**Divide both sides by positive number $24$**\n$$x < \\frac{100}{24} = \\frac{25}{6} = 4\\frac{1}{6}$$',
            '**Part (i)**\nNatural numbers strictly less than $4\\frac{1}{6}$ are $\\{1, 2, 3, 4\\}$.',
            '**Part (ii)**\nIntegers strictly less than $4\\frac{1}{6}$ are $\\{\\dots, -2, -1, 0, 1, 2, 3, 4\\}$.',
          ],
          answer: '(i) $\\{1, 2, 3, 4\\}$, (ii) $\\{\\dots, -1, 0, 1, 2, 3, 4\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Solve $24x < 100$ when $x$ is a natural number.',
              given: '$24x < 100$, $x \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$.',
              formulaUsed: 'Dividing an inequality by a positive number preserves the inequality sign.',
              steps: [
                '**Divide both sides by $24 > 0$**\n$$\\frac{24x}{24} < \\frac{100}{24} \\implies x < \\frac{25}{6} = 4\\frac{1}{6} \\approx 4.167$$',
                '**List all natural numbers strictly less than $4\\frac{1}{6}$**\nSince $x \\in \\mathbb{N}$, the valid natural numbers are $1, 2, 3, 4$.',
              ],
              answer: '$\\{1, 2, 3, 4\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Solve $24x < 100$ when $x$ is an integer.',
              given: '$24x < 100$, $x \\in \\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$.',
              formulaUsed: 'Dividing an inequality by a positive number preserves the inequality sign.',
              steps: [
                '**Divide both sides by $24 > 0$**\n$$x < \\frac{100}{24} = \\frac{25}{6} = 4\\frac{1}{6}$$',
                '**List all integers strictly less than $4\\frac{1}{6}$**\nAll negative integers, $0$, and $1, 2, 3, 4$ satisfy $x < 4\\frac{1}{6}$, giving $\\{\\dots, -3, -2, -1, 0, 1, 2, 3, 4\\}$.',
              ],
              answer: '$\\{\\dots, -3, -2, -1, 0, 1, 2, 3, 4\\}$',
            },
          ],
        },
        {
          id: '5-1-2',
          number: '2',
          question: 'Solve $-12x > 30$, when (i) $x$ is a natural number, (ii) $x$ is an integer.',
          steps: [
            'Divide both sides by negative number $-12$ and reverse the inequality sign:\n$$x < -\\frac{30}{12} = -\\frac{5}{2} = -2.5$$',
            '**Part (i)**\nNo natural number ($1, 2, 3, \\dots$) is less than $-2.5$, so the solution set is $\\emptyset$ (no solution).',
            '**Part (ii)**\nIntegers less than $-2.5$ are $\\{\\dots, -5, -4, -3\\}$.',
          ],
          answer: '(i) No solution ($\\emptyset$), (ii) $\\{\\dots, -5, -4, -3\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Solve $-12x > 30$ when $x$ is a natural number.',
              given: '$-12x > 30$, $x \\in \\mathbb{N}$.',
              formulaUsed: 'Dividing both sides by a negative number reverses the inequality sign.',
              steps: [
                '**Divide both sides by $-12 < 0$ and reverse the sign**\n$$\\frac{-12x}{-12} < \\frac{30}{-12} \\implies x < -\\frac{5}{2} = -2.5$$',
                '**Check against natural numbers $\\{1, 2, 3, \\dots\\}$**\nEvery natural number is positive ($\\ge 1$), so no natural number is strictly less than $-2.5$. Hence there is no solution.',
              ],
              answer: 'No solution ($\\emptyset$)',
            },
            {
              label: '(ii)',
              prompt: 'Solve $-12x > 30$ when $x$ is an integer.',
              given: '$-12x > 30$, $x \\in \\mathbb{Z}$.',
              formulaUsed: 'Dividing both sides by a negative number reverses the inequality sign.',
              steps: [
                '**Divide both sides by $-12 < 0$ and reverse the sign**\n$$x < -\\frac{30}{12} = -\\frac{5}{2} = -2.5$$',
                '**List all integers strictly less than $-2.5$**\nThe largest integer below $-2.5$ is $-3$, so the solution set is $\\{\\dots, -5, -4, -3\\}$.',
              ],
              answer: '$\\{\\dots, -5, -4, -3\\}$',
            },
          ],
        },
        {
          id: '5-1-3',
          number: '3',
          question: 'Solve $5x - 3 < 7$, when (i) $x$ is an integer, (ii) $x$ is a real number.',
          steps: [
            '**Add $3$ to both sides**\n$5x < 10$.',
            '**Divide by $5$**\n$x < 2$.',
            '**Part (i)**\nFor integers: $\\{\\dots, -2, -1, 0, 1\\}$.',
            '**Part (ii)**\nFor real numbers: $(-\\infty, 2)$.',
          ],
          answer: '(i) $\\{\\dots, -1, 0, 1\\}$, (ii) $(-\\infty, 2)$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Solve $5x - 3 < 7$ when $x$ is an integer.',
              given: '$5x - 3 < 7$, $x \\in \\mathbb{Z}$.',
              steps: [
                '**Add $3$ to both sides**\n$$5x - 3 + 3 < 7 + 3 \\implies 5x < 10$$',
                '**Divide both sides by $5 > 0$**\n$$x < 2$$',
                '**Filter to integers $\\mathbb{Z}$**\nIntegers strictly less than $2$ form the set $\\{\\dots, -2, -1, 0, 1\\}$.',
              ],
              answer: '$\\{\\dots, -2, -1, 0, 1\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Solve $5x - 3 < 7$ when $x$ is a real number.',
              given: '$5x - 3 < 7$, $x \\in \\mathbb{R}$.',
              steps: [
                '**Add $3$ to both sides**\n$$5x < 10$$',
                '**Divide both sides by $5 > 0$**\n$$x < 2$$',
                '**Express in real interval notation**\nAll real numbers strictly smaller than $2$ belong to the open interval $(-\\infty, 2)$.',
              ],
              answer: '$(-\\infty, 2)$',
            },
          ],
        },
        {
          id: '5-1-4',
          number: '4',
          question: 'Solve $3x + 8 > 2$, when (i) $x$ is an integer, (ii) $x$ is a real number.',
          steps: [
            '**Subtract $8$ from both sides**\n$3x > -6$.',
            '**Divide by $3$**\n$x > -2$.',
            '**Part (i)**\nIntegers strictly greater than $-2$: $\\{-1, 0, 1, 2, \\dots\\}$.',
            '**Part (ii)**\nReal numbers strictly greater than $-2$: $(-2, \\infty)$.',
          ],
          answer: '(i) $\\{-1, 0, 1, 2, \\dots\\}$, (ii) $(-2, \\infty)$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Solve $3x + 8 > 2$ when $x$ is an integer.',
              given: '$3x + 8 > 2$, $x \\in \\mathbb{Z}$.',
              steps: [
                '**Subtract $8$ from both sides**\n$$3x + 8 - 8 > 2 - 8 \\implies 3x > -6$$',
                '**Divide both sides by $3 > 0$**\n$$x > -2$$',
                '**Filter to integers $\\mathbb{Z}$**\nIntegers strictly greater than $-2$ begin at $-1$, giving $\\{-1, 0, 1, 2, \\dots\\}$.',
              ],
              answer: '$\\{-1, 0, 1, 2, \\dots\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Solve $3x + 8 > 2$ when $x$ is a real number.',
              given: '$3x + 8 > 2$, $x \\in \\mathbb{R}$.',
              steps: [
                '**Subtract $8$ from both sides and divide by $3 > 0$**\n$$3x > -6 \\implies x > -2$$',
                '**Write in real interval notation**\nAll real numbers strictly greater than $-2$ lie in $(-2, \\infty)$.',
              ],
              answer: '$(-2, \\infty)$',
            },
          ],
        },
        {
          id: '5-1-5',
          number: '5',
          question: 'Solve the inequality $4x + 3 < 5x + 7$ for real $x$.',
          steps: [
            '**Subtract $5x$ from both sides**\n$-x + 3 < 7$.',
            '**Subtract $3$**\n$-x < 4$.',
            '**Multiply both sides by $-1$ (reverse sign)**\n$x > -4$.',
          ],
          answer: '$(-4, \\infty)$',
        },
        {
          id: '5-1-6',
          number: '6',
          question: 'Solve the inequality $3x - 7 > 5x - 1$ for real $x$.',
          steps: [
            '**Subtract $5x$ from both sides**\n$-2x - 7 > -1$.',
            '**Add $7$**\n$-2x > 6$.',
            '**Divide by $-2$ (reverse sign)**\n$x < -3$.',
          ],
          answer: '$(-\\infty, -3)$',
        },
        {
          id: '5-1-7',
          number: '7',
          question: 'Solve the inequality $3(x - 1) \\le 2(x - 3)$ for real $x$.',
          steps: [
            '**Expand both sides**\n$3x - 3 \\le 2x - 6$.',
            '**Subtract $2x$**\n$x - 3 \\le -6$.',
            '**Add $3$**\n$x \\le -3$.',
          ],
          answer: '$(-\\infty, -3]$',
        },
        {
          id: '5-1-8',
          number: '8',
          question: 'Solve the inequality $3(2 - x) \\ge 2(1 - x)$ for real $x$.',
          steps: [
            '**Expand parentheses**\n$6 - 3x \\ge 2 - 2x$.',
            '**Add $2x$ and subtract $6$**\n$-x \\ge -4$.',
            '**Multiply by $-1$ (reverse sign)**\n$x \\le 4$.',
          ],
          answer: '$(-\\infty, 4]$',
        },
        {
          id: '5-1-9',
          number: '9',
          question: 'Solve the inequality $x + \\frac{x}{2} + \\frac{x}{3} < 11$ for real $x$.',
          steps: [
            '**Take LCM of denominators ($6$)**\n$\\frac{6x + 3x + 2x}{6} < 11$.',
            '**Simplify**\n$\\frac{11x}{6} < 11$.',
            '**Multiply both sides by $\\frac{6}{11} > 0$**\n$x < 6$.',
          ],
          answer: '$(-\\infty, 6)$',
        },
        {
          id: '5-1-10',
          number: '10',
          question: 'Solve the inequality $\\frac{x}{3} > \\frac{x}{2} + 1$ for real $x$.',
          steps: [
            '**Subtract $\\frac{x}{2}$ from both sides**\n$\\frac{x}{3} - \\frac{x}{2} > 1$.',
            '**Combine with common denominator $6$**\n$$\n\\begin{gathered}\n\\frac{2x - 3x}{6} > 1 \\\\\n-\\frac{x}{6} > 1\n\\end{gathered}\n$$',
            '**Multiply by $-6$ (reverse inequality)**\n$x < -6$.',
          ],
          answer: '$(-\\infty, -6)$',
        },
        {
          id: '5-1-11',
          number: '11',
          question: 'Solve the inequality $\\frac{3(x - 2)}{5} \\le \\frac{5(2 - x)}{3}$ for real $x$.',
          steps: [
            '**Multiply both sides by $15 > 0$**\n$9(x - 2) \\le 25(2 - x)$.',
            '**Expand**\n$9x - 18 \\le 50 - 25x$.',
            '**Collect terms**\n$$\n\\begin{gathered}\n34x \\le 68 \\\\\nx \\le 2\n\\end{gathered}\n$$',
          ],
          answer: '$(-\\infty, 2]$',
        },
        {
          id: '5-1-12',
          number: '12',
          question: 'Solve the inequality $\\frac{1}{2}\\left(\\frac{3x}{5} + 4\\right) \\ge \\frac{1}{3}(x - 6)$ for real $x$.',
          steps: [
            '**Multiply both sides by $6 > 0$**\n$3\\left(\\frac{3x + 20}{5}\\right) \\ge 2(x - 6)$.',
            '**Multiply both sides by $5 > 0$**\n$9x + 60 \\ge 10x - 60$.',
            '**Rearrange**\n$$\n\\begin{gathered}\n-x \\ge -120 \\\\\nx \\le 120\n\\end{gathered}\n$$',
          ],
          answer: '$(-\\infty, 120]$',
        },
        {
          id: '5-1-13',
          number: '13',
          question: 'Solve the inequality $2(2x + 3) - 10 < 6(x - 2)$ for real $x$.',
          steps: [
            '**Expand both sides**\n$$\n\\begin{gathered}\n4x + 6 - 10 < 6x - 12 \\\\\n4x - 4 < 6x - 12\n\\end{gathered}\n$$',
            '**Subtract $6x$ and add $4$**\n$-2x < -8$.',
            '**Divide by $-2$ (reverse sign)**\n$x > 4$.',
          ],
          answer: '$(4, \\infty)$',
        },
        {
          id: '5-1-14',
          number: '14',
          question: 'Solve the inequality $37 - (3x + 5) \\ge 9x - 8(x - 3)$ for real $x$.',
          steps: [
            '**Simplify LHS**\n$37 - 3x - 5 = 32 - 3x$.',
            '**Simplify RHS**\n$9x - 8x + 24 = x + 24$.',
            'Solve:\n$$\n\\begin{gathered}\n32 - 3x \\ge x + 24 \\\\\n-4x \\ge -8 \\\\\nx \\le 2\n\\end{gathered}\n$$',
          ],
          answer: '$(-\\infty, 2]$',
        },
        {
          id: '5-1-15',
          number: '15',
          question: 'Solve the inequality $\\frac{x}{4} < \\frac{(5x - 2)}{3} - \\frac{(7x - 3)}{5}$ for real $x$.',
          steps: [
            '**Combine RHS with denominator $15$**\n$$\\frac{x}{4} < \\frac{5(5x - 2) - 3(7x - 3)}{15} = \\frac{25x - 10 - 21x + 9}{15} = \\frac{4x - 1}{15}$$',
            '**Multiply both sides by $60 > 0$**\n$15x < 4(4x - 1) = 16x - 4$.',
            '**Subtract $16x$**\n$$\n\\begin{gathered}\n-x < -4 \\\\\nx > 4\n\\end{gathered}\n$$',
          ],
          answer: '$(4, \\infty)$',
        },
        {
          id: '5-1-16',
          number: '16',
          question: 'Solve the inequality $\\frac{(2x - 1)}{3} \\ge \\frac{(3x - 2)}{4} - \\frac{(2 - x)}{5}$ for real $x$.',
          steps: [
            '**Combine RHS with denominator $20$**\n$$\\frac{2x - 1}{3} \\ge \\frac{5(3x - 2) - 4(2 - x)}{20} = \\frac{15x - 10 - 8 + 4x}{20} = \\frac{19x - 18}{20}$$',
            '**Multiply both sides by $60 > 0$**\n$$\n\\begin{gathered}\n20(2x - 1) \\ge 3(19x - 18) \\\\\n40x - 20 \\ge 57x - 54\n\\end{gathered}\n$$',
            '**Rearrange**\n$$\n\\begin{gathered}\n-17x \\ge -34 \\\\\nx \\le 2\n\\end{gathered}\n$$',
          ],
          answer: '$(-\\infty, 2]$',
        },
        {
          id: '5-1-17',
          number: '17',
          question: 'Solve the inequality $3x - 2 < 2x + 1$ and show the graph of the solution on number line.',
          steps: [
            '**Subtract $2x$ and add $2$**\n$$\n\\begin{gathered}\n3x - 2x < 1 + 2 \\\\\nx < 3\n\\end{gathered}\n$$',
            '**Interval form**\n$(-\\infty, 3)$.',
            '**Graph on number line**\ndraw an open (hollow) circle at $3$ and darken the ray extending infinitely to the left.',
          ],
          answer: '$x < 3$, i.e. $(-\\infty, 3)$',
        },
        {
          id: '5-1-18',
          number: '18',
          question: 'Solve the inequality $5x - 3 \\ge 3x - 5$ and show the graph of the solution on number line.',
          steps: [
            '**Subtract $3x$ and add $3$**\n$$\n\\begin{gathered}\n2x \\ge -2 \\\\\nx \\ge -1\n\\end{gathered}\n$$',
            '**Interval form**\n$[-1, \\infty)$.',
            '**Graph on number line**\ndraw a filled (solid) circle at $-1$ and darken the ray extending infinitely to the right.',
          ],
          answer: '$x \\ge -1$, i.e. $[-1, \\infty)$',
        },
        {
          id: '5-1-19',
          number: '19',
          question: 'Solve the inequality $3(1 - x) < 2(x + 4)$ and show the graph of the solution on number line.',
          steps: [
            '**Expand**\n$3 - 3x < 2x + 8$.',
            '**Collect $x$-terms**\n$$\n\\begin{gathered}\n-5x < 5 \\\\\nx > -1\n\\end{gathered}\n$$',
            '**Graph on number line**\nopen circle at $-1$ with shaded ray pointing right.',
          ],
          answer: '$x > -1$, i.e. $(-1, \\infty)$',
        },
        {
          id: '5-1-20',
          number: '20',
          question: 'Solve the inequality $\\frac{x}{2} \\ge \\frac{(5x - 2)}{3} - \\frac{(7x - 3)}{5}$ and show the graph of the solution on number line.',
          steps: [
            '**Combine RHS with common denominator $15$**\n$$\\frac{x}{2} \\ge \\frac{25x - 10 - 21x + 9}{15} = \\frac{4x - 1}{15}$$',
            '**Multiply both sides by $30 > 0$**\n$$\n\\begin{gathered}\n15x \\ge 8x - 2 \\\\\n7x \\ge -2 \\\\\nx \\ge -\\frac{2}{7}\n\\end{gathered}\n$$',
            '**Graph**\nfilled dot at $-\\frac{2}{7}$ and ray to the right.',
          ],
          answer: '$x \\ge -\\frac{2}{7}$, i.e. $[-\\frac{2}{7}, \\infty)$',
        },
        {
          id: '5-1-21',
          number: '21',
          question: 'Ravi obtained $70$ and $75$ marks in first two unit tests. Find the minimum marks he should get in the third test to have an average of at least $60$ marks.',
          steps: [
            'Let marks in the third test be $x$.',
            '**Condition on average**\n$\\frac{70 + 75 + x}{3} \\ge 60$.',
            '**Multiply by $3$**\n$$\n\\begin{gathered}\n145 + x \\ge 180 \\\\\nx \\ge 35\n\\end{gathered}\n$$',
          ],
          answer: 'Minimum $35$ marks',
        },
        {
          id: '5-1-22',
          number: '22',
          question: 'To receive Grade A in a course, one must obtain an average of $90$ marks or more in five examinations (each of $100$ marks). If Sunita’s marks in first four examinations are $87, 92, 94,$ and $95$, find minimum marks that Sunita must obtain in fifth examination to get grade A.',
          steps: [
            'Let Sunita’s fifth score be $x$.',
            '**Average condition**\n$\\frac{87 + 92 + 94 + 95 + x}{5} \\ge 90$.',
            '**Simplify**\n$$\n\\begin{gathered}\n\\frac{368 + x}{5} \\ge 90 \\\\\n368 + x \\ge 450 \\\\\nx \\ge 82\n\\end{gathered}\n$$',
          ],
          answer: 'Minimum $82$ marks',
        },
        {
          id: '5-1-23',
          number: '23',
          question: 'Find all pairs of consecutive odd positive integers both of which are smaller than $10$ such that their sum is more than $11$.',
          steps: [
            'Let the consecutive odd positive integers be $x$ and $x + 2$.',
            '**Upper limit condition**\n$$\n\\begin{gathered}\nx + 2 < 10 \\\\\nx < 8\n\\end{gathered}\n$$',
            '**Sum condition**\n$$\n\\begin{gathered}\nx + (x + 2) > 11 \\\\\n2x > 9 \\\\\nx > 4.5\n\\end{gathered}\n$$',
            'Odd integers satisfying $4.5 < x < 8$ are $x = 5$ and $x = 7$, giving pairs $(5, 7)$ and $(7, 9)$.',
          ],
          answer: '$(5, 7)$ and $(7, 9)$',
        },
        {
          id: '5-1-24',
          number: '24',
          question: 'Find all pairs of consecutive even positive integers, both of which are larger than $5$ such that their sum is less than $23$.',
          steps: [
            'Let the consecutive even positive integers be $x$ and $x + 2$.',
            '**Lower limit**\n$x > 5$. Sum condition:\n$$\n\\begin{gathered}\nx + (x + 2) < 23 \\\\\n2x < 21 \\\\\nx < 10.5\n\\end{gathered}\n$$',
            'Even integers satisfying $5 < x < 10.5$ are $x = 6, 8, 10$, giving pairs $(6, 8), (8, 10),$ and $(10, 12)$.',
          ],
          answer: '$(6, 8), (8, 10), (10, 12)$',
        },
        {
          id: '5-1-25',
          number: '25',
          question: 'The longest side of a triangle is $3$ times the shortest side and the third side is $2\\text{ cm}$ shorter than the longest side. If the perimeter of the triangle is at least $61\\text{ cm}$, find the minimum length of the shortest side.',
          steps: [
            'Let shortest side $= x\\text{ cm}$. Then longest side $= 3x\\text{ cm}$ and third side $= (3x - 2)\\text{ cm}$.',
            '**Perimeter inequality**\n$x + 3x + (3x - 2) \\ge 61$.',
            '**Simplify**\n$$\n\\begin{gathered}\n7x - 2 \\ge 61 \\\\\n7x \\ge 63 \\\\\nx \\ge 9\\text{ cm}\n\\end{gathered}\n$$',
          ],
          answer: '$9\\text{ cm}$',
        },
        {
          id: '5-1-26',
          number: '26',
          question: 'A man wants to cut three lengths from a single piece of board of length $91\\text{ cm}$. The second length is to be $3\\text{ cm}$ longer than the shortest and the third length is to be twice as long as the shortest. What are the possible lengths of the shortest board if the third piece is to be at least $5\\text{ cm}$ longer than the second?',
          steps: [
            'Let shortest piece $= x\\text{ cm}$, second $= (x + 3)\\text{ cm}$, third $= 2x\\text{ cm}$.',
            '**Total board length condition**\n$$\n\\begin{gathered}\nx + (x + 3) + 2x \\le 91 \\\\\n4x + 3 \\le 91 \\\\\n4x \\le 88 \\\\\nx \\le 22\n\\end{gathered}\n$$',
            '**Comparison condition**\n$$\n\\begin{gathered}\n2x \\ge (x + 3) + 5 \\\\\nx \\ge 8\n\\end{gathered}\n$$',
            'Combining both constraints gives $8 \\le x \\le 22\\text{ cm}$.',
          ],
          answer: 'Between $8\\text{ cm}$ and $22\\text{ cm}$ inclusive ($[8, 22]$)',
        },
      ],
    },
    {
      id: '5-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 5 (Rationalised)',
      topicSummary: 'All 14 Questions: Compound inequalities, solution dilution, and IQ formula',
      questions: [
        {
          id: '5-m-1',
          number: '1',
          question: 'Solve the inequality $2 \\le 3x - 4 \\le 5$.',
          steps: [
            '**Add $4$ to all three parts**\n$$\n\\begin{gathered}\n2 + 4 \\le 3x \\le 5 + 4 \\\\\n6 \\le 3x \\le 9\n\\end{gathered}\n$$',
            '**Divide by $3$**\n$2 \\le x \\le 3$.',
          ],
          answer: '$[2, 3]$',
        },
        {
          id: '5-m-2',
          number: '2',
          question: 'Solve the inequality $6 \\le -3(2x - 4) < 12$.',
          steps: [
            '**Divide all three parts by $-3$ and reverse both inequality signs**\n$-2 \\ge 2x - 4 > -4$, i.e. $-4 < 2x - 4 \\le -2$.',
            '**Add $4$ everywhere**\n$0 < 2x \\le 2$.',
            '**Divide by $2$**\n$0 < x \\le 1$.',
          ],
          answer: '$(0, 1]$',
        },
        {
          id: '5-m-3',
          number: '3',
          question: 'Solve the inequality $-3 \\le 4 - \\frac{7x}{2} \\le 18$.',
          steps: [
            '**Subtract $4$ throughout**\n$-7 \\le -\\frac{7x}{2} \\le 14$.',
            '**Multiply throughout by $-\\frac{2}{7}$ and reverse inequalities**\n$2 \\ge x \\ge -4$, i.e. $-4 \\le x \\le 2$.',
          ],
          answer: '$[-4, 2]$',
        },
        {
          id: '5-m-4',
          number: '4',
          question: 'Solve the inequality $-15 < \\frac{3(x - 2)}{5} \\le 0$.',
          steps: [
            '**Multiply throughout by $\\frac{5}{3} > 0$**\n$-25 < x - 2 \\le 0$.',
            '**Add $2$ throughout**\n$-23 < x \\le 2$.',
          ],
          answer: '$(-23, 2]$',
        },
        {
          id: '5-m-5',
          number: '5',
          question: 'Solve the inequality $-12 < 4 - \\frac{3x}{-5} \\le 2$.',
          steps: [
            'Simplify $-\\frac{3x}{-5} = +\\frac{3x}{5}$, so $-12 < 4 + \\frac{3x}{5} \\le 2$.',
            '**Subtract $4$ throughout**\n$-16 < \\frac{3x}{5} \\le -2$.',
            '**Multiply by $\\frac{5}{3} > 0$**\n$-\\frac{80}{3} < x \\le -\\frac{10}{3}$.',
          ],
          answer: '$\\left(-\\frac{80}{3}, -\\frac{10}{3}\\right]$',
        },
        {
          id: '5-m-6',
          number: '6',
          question: 'Solve the inequality $7 \\le \\frac{(3x + 11)}{2} \\le 11$.',
          steps: [
            '**Multiply throughout by $2$**\n$14 \\le 3x + 11 \\le 22$.',
            '**Subtract $11$**\n$3 \\le 3x \\le 11$.',
            '**Divide by $3$**\n$1 \\le x \\le \\frac{11}{3}$.',
          ],
          answer: '$\\left[1, \\frac{11}{3}\\right]$',
        },
        {
          id: '5-m-7',
          number: '7',
          question: 'Solve $5x + 1 > -24, \\; 5x - 1 < 24$ and represent the solution graphically on number line.',
          steps: [
            '**First inequality**\n$$\n\\begin{gathered}\n5x > -25 \\\\\nx > -5\n\\end{gathered}\n$$',
            '**Second inequality**\n$$\n\\begin{gathered}\n5x < 25 \\\\\nx < 5\n\\end{gathered}\n$$',
            'Intersection of $(-5, \\infty)$ and $(-\\infty, 5)$ gives $-5 < x < 5$, i.e. $(-5, 5)$.',
          ],
          answer: '$(-5, 5)$',
        },
        {
          id: '5-m-8',
          number: '8',
          question: 'Solve $2(x - 1) < x + 5, \\; 3(x + 2) > 2 - x$ and represent graphically.',
          steps: [
            '**First**\n$$\n\\begin{gathered}\n2x - 2 < x + 5 \\\\\nx < 7\n\\end{gathered}\n$$',
            '**Second**\n$$\n\\begin{gathered}\n3x + 6 > 2 - x \\\\\n4x > -4 \\\\\nx > -1\n\\end{gathered}\n$$',
            '**Common region**\n$-1 < x < 7$, i.e. $(-1, 7)$.',
          ],
          answer: '$(-1, 7)$',
        },
        {
          id: '5-m-9',
          number: '9',
          question: 'Solve $3x - 7 > 2(x - 6), \\; 6 - x > 11 - 2x$ and represent graphically.',
          steps: [
            '**First**\n$$\n\\begin{gathered}\n3x - 7 > 2x - 12 \\\\\nx > -5\n\\end{gathered}\n$$',
            '**Second**\n$$\n\\begin{gathered}\n2x - x > 11 - 6 \\\\\nx > 5\n\\end{gathered}\n$$',
            'Intersection of $(-5, \\infty)$ and $(5, \\infty)$ is the stricter bound $x > 5$, i.e. $(5, \\infty)$.',
          ],
          answer: '$(5, \\infty)$',
        },
        {
          id: '5-m-10',
          number: '10',
          question: 'Solve $5(2x - 7) - 3(2x + 3) \\le 0, \\; 2x + 19 \\le 6x + 47$ and represent graphically.',
          steps: [
            '**First**\n$$\n\\begin{gathered}\n10x - 35 - 6x - 9 \\le 0 \\\\\n4x \\le 44 \\\\\nx \\le 11\n\\end{gathered}\n$$',
            '**Second**\n$$\n\\begin{gathered}\n-4x \\le 28 \\\\\nx \\ge -7\n\\end{gathered}\n$$',
            'Intersection of $[-7, \\infty)$ and $(-\\infty, 11]$ gives $[-7, 11]$.',
          ],
          answer: '$[-7, 11]$',
        },
        {
          id: '5-m-11',
          number: '11',
          question: 'A solution is to be kept between $68^\\circ\\text{F}$ and $77^\\circ\\text{F}$. What is the range in temperature in degree Celsius (C) if $F = \\frac{9}{5}C + 32$?',
          steps: [
            '**Set up compound inequality**\n$68 < \\frac{9}{5}C + 32 < 77$.',
            '**Subtract $32$**\n$36 < \\frac{9}{5}C < 45$.',
            '**Multiply by $\\frac{5}{9}$**\n$20 < C < 25$.',
          ],
          answer: 'Between $20^\\circ\\text{C}$ and $25^\\circ\\text{C}$',
        },
        {
          id: '5-m-12',
          number: '12',
          question: 'A solution of $8\\%$ boric acid is to be diluted by adding a $2\\%$ boric acid solution to it. The resulting mixture is to be more than $4\\%$ but less than $6\\%$ boric acid. If we have $640$ litres of the $8\\%$ solution, how many litres of the $2\\%$ solution will have to be added?',
          steps: [
            'Let $x$ litres of $2\\%$ solution be added; total volume $= (640 + x)$ litres.',
            '**Acid content inequality**\n$0.04(640 + x) < 0.08(640) + 0.02x < 0.06(640 + x)$.',
            '**Multiply by $100$**\n$4(640 + x) < 5120 + 2x < 6(640 + x)$.',
            '**Left part**\n$$\n\\begin{gathered}\n2560 + 4x < 5120 + 2x \\\\\n2x < 2560 \\\\\nx < 1280\n\\end{gathered}\n$$\nRight part:\n$$\n\\begin{gathered}\n5120 + 2x < 3840 + 6x \\\\\n4x > 1280 \\\\\nx > 320\n\\end{gathered}\n$$',
          ],
          answer: 'More than $320$ litres and less than $1280$ litres',
        },
        {
          id: '5-m-13',
          number: '13',
          question: 'How many litres of water will have to be added to $1125$ litres of the $45\\%$ solution of acid so that the resulting mixture will contain more than $25\\%$ but less than $30\\%$ acid content?',
          steps: [
            'Let $x$ litres of water ($0\\%$ acid) be added; total volume $= 1125 + x$.',
            '**Pure acid remains $0.45 \\times 1125$. Condition**\n$0.25(1125 + x) < 0.45(1125) < 0.30(1125 + x)$.',
            '**Left part**\n$$\n\\begin{gathered}\n25(1125 + x) < 45(1125) \\\\\n25x < 20(1125) \\\\\nx < 900\n\\end{gathered}\n$$',
            '**Right part**\n$$\n\\begin{gathered}\n45(1125) < 30(1125 + x) \\\\\n15(1125) < 30x \\\\\nx > 562.5\n\\end{gathered}\n$$',
          ],
          answer: 'More than $562.5$ litres and less than $900$ litres',
        },
        {
          id: '5-m-14',
          number: '14',
          question: 'IQ of a person is given by $\\text{IQ} = \\frac{\\text{MA}}{\\text{CA}} \\times 100$, where MA is mental age and CA is chronological age. If $80 \\le \\text{IQ} \\le 140$ for a group of $12$ years old children, find the range of their mental age.',
          steps: [
            '**Substitute $\\text{CA} = 12$ into the inequality**\n$80 \\le \\frac{\\text{MA}}{12} \\times 100 \\le 140$.',
            '**Multiply throughout by $\\frac{12}{100} = 0.12$**\n$80 \\times 0.12 \\le \\text{MA} \\le 140 \\times 0.12$.',
            '**Calculate bounds**\n$9.6 \\le \\text{MA} \\le 16.8$ years.',
          ],
          answer: '$9.6 \\le \\text{MA} \\le 16.8$ years',
        },
      ],
    },
  ],
};
