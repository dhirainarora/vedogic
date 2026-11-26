import type {ChapterData} from '../../types/ncert';

export const CHAPTER_06: ChapterData = {
  number: 6,
  slug: 'permutations-and-combinations',
  title: 'Permutations and Combinations',
  unit: 'Algebra',
  summary:
    'Complete NCERT coverage of the Fundamental Principle of Counting, Factorials, Permutations of distinct and repeated objects, and Combinations for selection problems.',
  rationalisationNote:
    'Renumbered from Ch. 7 to Ch. 6. All exercises (6.1, 6.2, 6.3, 6.4, and Miscellaneous) are retained completely.',
  visualizer: 'counting-slots',
  formulas: [
    {name: 'Factorial', expression: 'n! = n(n-1)(n-2)\\cdots 1, \\quad 0! = 1'},
    {name: 'Permutations', expression: '^nP_r = \\frac{n!}{(n-r)!} \\quad (0 \\le r \\le n)'},
    {name: 'Repeated Objects', expression: '\\frac{n!}{p_1! \\, p_2! \\cdots p_k!}'},
    {name: 'Combinations', expression: '^nC_r = \\frac{n!}{r!(n-r)!} = \\frac{^nP_r}{r!}'},
    {name: 'Symmetry & Pascal Rule', expression: '^nC_r = {^nC_{n-r}}, \\quad ^nC_r + {^nC_{r-1}} = {^{n+1}C_r}'},
  ],
  concepts: [
    {
      title: 'Fundamental Principle of Counting',
      explanation:
        'If one event can occur in $m$ ways, and following it a second event can occur in $n$ ways, the total number of sequential occurrences is $m \\times n$.',
      formula: '\\text{Total ways} = m \\times n',
    },
    {
      title: 'Permutations vs. Combinations',
      explanation:
        'A permutation is an ordered arrangement ($AB \\neq BA$), whereas a combination is an unordered selection ($\\{A, B\\} = \\{B, A\\}$).',
      table: {
        headers: ['Concept', 'Formula', 'When Used'],
        rows: [
          ['Distinct Permutation', '$^nP_r = \\frac{n!}{(n-r)!}$', 'Order matters, no repetition'],
          ['With Repetition', '$n^r$', 'Order matters, repetition allowed'],
          ['Alike Objects', '$\\frac{n!}{p!q!r!}$', 'Permuting $n$ items with repeats'],
          ['Combination', '$^nC_r = \\frac{n!}{r!(n-r)!}$', 'Selection only, order irrelevant'],
        ],
      },
    },
  ],
  exercises: [
    {
      id: '6-1',
      label: 'Ex 6.1',
      title: 'Exercise 6.1',
      topicSummary: 'Fundamental Principle of Counting (All 6 Questions)',
      questions: [
        {
          id: '6-1-1',
          number: '1',
          question: 'How many $3$-digit numbers can be formed from the digits $1, 2, 3, 4,$ and $5$ assuming that (i) repetition of the digits is allowed? (ii) repetition of the digits is not allowed?',
          steps: [
            '**Part (i)**\nRepetition allowed: each of the $3$ places (hundreds, tens, units) can be filled in $5$ ways:\n$$5 \\times 5 \\times 5 = 125$$',
            '**Part (ii)**\nRepetition not allowed: units place has $5$ choices, tens has $4$, hundreds has:\n$$\n\\begin{gathered}\n3 \\\\\n5 \\times 4 \\times 3 = 60\n\\end{gathered}\n$$',
          ],
          answer: '(i) $125$, (ii) $60$',
          subParts: [
            {
              label: '(i)',
              prompt: 'How many $3$-digit numbers can be formed from the digits $1, 2, 3, 4, 5$ when repetition of digits is allowed?',
              given: 'Available digits $= \\{1, 2, 3, 4, 5\\}$ ($5$ digits); number of places $= 3$; repetition allowed.',
              formulaUsed: 'Fundamental Principle of Counting: $m \\times n \\times p$',
              steps: [
                '**Determine choices for the units place**\nAny of the $5$ digits $\\{1, 2, 3, 4, 5\\}$ can fill the units place ($5$ ways).',
                '**Determine choices for tens and hundreds places**\nBecause repetition is allowed, the tens place also has $5$ choices and the hundreds place has $5$ choices.',
                '**Multiply choices across all $3$ places**\n$$\\text{Total numbers} = 5 \\times 5 \\times 5 = 125$$',
              ],
              answer: '$125$',
            },
            {
              label: '(ii)',
              prompt: 'How many $3$-digit numbers can be formed from the digits $1, 2, 3, 4, 5$ when repetition of digits is not allowed?',
              given: 'Available digits $= \\{1, 2, 3, 4, 5\\}$ ($5$ digits); number of places $= 3$; repetition not allowed.',
              formulaUsed: 'Fundamental Principle of Counting ($^5P_3 = 5 \\times 4 \\times 3$)',
              steps: [
                '**Fill the units place first (or hundreds place first)**\nThe units place can be filled in $5$ ways using any digit from $1$ to $5$.',
                '**Fill the remaining places without reusing used digits**\nThe tens place has $4$ remaining choices, and the hundreds place has $3$ remaining choices.',
                '**Multiply choices**\n$$\\text{Total numbers} = 5 \\times 4 \\times 3 = 60$$',
              ],
              answer: '$60$',
            },
          ],
        },
        {
          id: '6-1-2',
          number: '2',
          question: 'How many $3$-digit even numbers can be formed from the digits $1, 2, 3, 4, 5, 6$ if the digits can be repeated?',
          steps: [
            'To be even, the units digit must be $2, 4,$ or $6$ ($3$ choices).',
            'Since repetition is allowed, tens and hundreds places each have $6$ choices.',
            'Total even numbers $= 6 \\times 6 \\times 3 = 108$.',
          ],
          answer: '$108$',
        },
        {
          id: '6-1-3',
          number: '3',
          question: 'How many $4$-letter codes can be formed using the first $10$ letters of the English alphabet, if no letter can be repeated?',
          steps: [
            'There are $10$ available letters and $4$ positions without repetition.',
            '**Position choices**\n$$10 \\times 9 \\times 8 \\times 7 = 5040$$',
          ],
          answer: '$5040$',
        },
        {
          id: '6-1-4',
          number: '4',
          question: 'How many $5$-digit telephone numbers can be constructed using the digits $0$ to $9$ if each number starts with $67$ and no digit appears more than once?',
          steps: [
            'The first two digits are fixed as $6$ and $7$, leaving $8$ unused digits out of $0$–$9$.',
            'The remaining $3$ places can be filled in $8 \\times 7 \\times 6 = 336$ ways.',
          ],
          answer: '$336$',
        },
        {
          id: '6-1-5',
          number: '5',
          question: 'A coin is tossed $3$ times and the outcomes are recorded. How many possible outcomes are there?',
          steps: [
            '**Each toss has $2$ possible outcomes**\nHead ($H$) or Tail ($T$).',
            '**By Fundamental Principle of Counting over $3$ tosses**\n$2 \\times 2 \\times 2 = 8$ outcomes.',
          ],
          answer: '$8$',
        },
        {
          id: '6-1-6',
          number: '6',
          question: 'Given $5$ flags of different colours, how many different signals can be generated if each signal requires the use of $2$ flags, one below the other?',
          steps: [
            'Upper flag position can be filled in $5$ ways; lower flag position in $4$ remaining ways.',
            'Total signals $= 5 \\times 4 = 20$.',
          ],
          answer: '$20$',
        },
      ],
    },
    {
      id: '6-2',
      label: 'Ex 6.2',
      title: 'Exercise 6.2',
      topicSummary: 'Factorials and Factorial Equations (All 5 Questions)',
      questions: [
        {
          id: '6-2-1',
          number: '1',
          question: 'Evaluate: (i) $8!$ and (ii) $4! - 3!$.',
          steps: [
            '**Part (i)**\n$$8! = 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 40320$$',
            '**Part (ii)**\n$4! - 3! = 24 - 6 = 18$.',
          ],
          answer: '(i) $40320$, (ii) $18$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Evaluate $8!$.',
              given: '$n = 8$.',
              formulaUsed: '$n! = n(n - 1)(n - 2)\\cdots 2 \\cdot 1$',
              steps: [
                '**Expand $8!$ as a product from $8$ down to $1$**\n$$8! = 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$$',
                '**Multiply step by step**\n$$8! = 8 \\times 7 \\times (720) = 56 \\times 720 = 40320$$',
              ],
              answer: '$40320$',
            },
            {
              label: '(ii)',
              prompt: 'Evaluate $4! - 3!$.',
              given: 'Expression $4! - 3!$.',
              formulaUsed: '$n! = n(n - 1)!$',
              steps: [
                '**Evaluate $4!$ and $3!$ individually**\n$$4! = 4 \\times 3 \\times 2 \\times 1 = 24, \\qquad 3! = 3 \\times 2 \\times 1 = 6$$',
                '**Subtract $3!$ from $4!$**\n$$4! - 3! = 24 - 6 = 18$$',
              ],
              answer: '$18$',
            },
          ],
        },
        {
          id: '6-2-2',
          number: '2',
          question: 'Is $3! + 4! = 7!$?',
          steps: [
            '**Evaluate LHS**\n$3! + 4! = 6 + 24 = 30$.',
            '**Evaluate RHS**\n$$7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 5040$$',
            'Since $30 \\neq 5040$, $3! + 4! \\neq 7!$.',
          ],
          answer: 'No, $3! + 4! \\neq 7!$',
        },
        {
          id: '6-2-3',
          number: '3',
          question: 'Compute $\\frac{8!}{6! \\times 2!}$.',
          steps: [
            'Expand $8! = 8 \\times 7 \\times 6!$ to cancel $6!$.',
            '$$\\frac{8 \\times 7 \\times 6!}{6! \\times 2} = \\frac{56}{2} = 28$$',
          ],
          answer: '$28$',
        },
        {
          id: '6-2-4',
          number: '4',
          question: 'If $\\frac{1}{6!} + \\frac{1}{7!} = \\frac{x}{8!}$, find $x$.',
          steps: [
            'Write $7! = 7 \\times 6!$ and $8! = 8 \\times 7 \\times 6!$, then multiply every term by $8!$.',
            '$$\n\\begin{aligned}\n8 \\times 7 + 8 &= x \\\\\n56 + 8 &= x \\\\\nx &= 64\n\\end{aligned}\n$$',
          ],
          answer: '$x = 64$',
        },
        {
          id: '6-2-5',
          number: '5',
          question: 'Evaluate $\\frac{n!}{(n - r)!}$, when (i) $n = 6, r = 2$ and (ii) $n = 9, r = 5$.',
          steps: [
            '**Part (i)**\n$$\\frac{6!}{(6 - 2)!} = \\frac{6 \\times 5 \\times 4!}{4!} = 30$$',
            '**Part (ii)**\n$$\\frac{9!}{(9 - 5)!} = \\frac{9 \\times 8 \\times 7 \\times 6 \\times 5 \\times 4!}{4!} = 15120$$',
          ],
          answer: '(i) $30$, (ii) $15120$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Evaluate $\\frac{n!}{(n - r)!}$ when $n = 6, \\; r = 2$.',
              given: '$n = 6, \\; r = 2$.',
              formulaUsed: '$\\frac{n!}{(n - r)!} = n(n - 1)\\cdots(n - r + 1)$',
              steps: [
                '**Substitute $n = 6$ and $r = 2$**\n$$\\frac{6!}{(6 - 2)!} = \\frac{6!}{4!}$$',
                '**Expand $6! = 6 \\times 5 \\times 4!$ and cancel $4!$**\n$$= \\frac{6 \\times 5 \\times 4!}{4!} = 6 \\times 5 = 30$$',
              ],
              answer: '$30$',
            },
            {
              label: '(ii)',
              prompt: 'Evaluate $\\frac{n!}{(n - r)!}$ when $n = 9, \\; r = 5$.',
              given: '$n = 9, \\; r = 5$.',
              formulaUsed: '$\\frac{n!}{(n - r)!}$',
              steps: [
                '**Substitute $n = 9$ and $r = 5$**\n$$\\frac{9!}{(9 - 5)!} = \\frac{9!}{4!}$$',
                '**Expand $9!$ up to $4!$ and cancel $4!$**\n$$= \\frac{9 \\times 8 \\times 7 \\times 6 \\times 5 \\times 4!}{4!} = 9 \\times 8 \\times 7 \\times 6 \\times 5$$',
                '**Multiply remaining integers**\n$$72 \\times 210 = 15120$$',
              ],
              answer: '$15120$',
            },
          ],
        },
      ],
    },
    {
      id: '6-3',
      label: 'Ex 6.3',
      title: 'Exercise 6.3',
      topicSummary: 'Permutations with distinct and identical objects (All 11 Questions)',
      questions: [
        {
          id: '6-3-1',
          number: '1',
          question: 'How many $3$-digit numbers can be formed by using the digits $1$ to $9$ if no digit is repeated?',
          steps: [
            'We arrange $3$ digits selected from $9$ distinct digits ($1$–$9$) with order important.',
            '$$^9P_3 = \\frac{9!}{(9-3)!} = 9 \\times 8 \\times 7 = 504$$',
          ],
          answer: '$504$',
        },
        {
          id: '6-3-2',
          number: '2',
          question: 'How many $4$-digit numbers are there with no digit repeated?',
          steps: [
            'Thousands digit cannot be $0$, leaving $9$ choices ($1$–$9$).',
            'Remaining $3$ positions can be filled from the remaining $9$ digits (including $0$) in $^9P_3 = 9 \\times 8 \\times 7$ ways.',
            'Total $= 9 \\times 504 = 4536$.',
          ],
          answer: '$4536$',
        },
        {
          id: '6-3-3',
          number: '3',
          question: 'How many $3$-digit even numbers can be made using the digits $1, 2, 3, 4, 6, 7$, if no digit is repeated?',
          steps: [
            '**Units digit must be even**\nchoose from $\\{2, 4, 6\\}$ in $3$ ways.',
            'Remaining $2$ places use $5$ unused digits in $^5P_2 = 5 \\times 4 = 20$ ways.',
            'Total $= 3 \\times 20 = 60$.',
          ],
          answer: '$60$',
        },
        {
          id: '6-3-4',
          number: '4',
          question: 'Find the number of $4$-digit numbers that can be formed using the digits $1, 2, 3, 4, 5$ if no digit is repeated. How many of these will be even?',
          steps: [
            '$$\n\\begin{aligned}\n\\text{Total $4$-digit numbers} &= {^5P_4} \\\\\n&= 5 \\times 4 \\times 3 \\times 2 \\\\\n&= 120\n\\end{aligned}\n$$',
            'For even numbers, units digit is $2$ or $4$ ($2$ ways); remaining $3$ positions from $4$ digits in $^4P_3 = 24$ ways.',
            'Even numbers $= 2 \\times 24 = 48$.',
          ],
          answer: 'Total $120$; Even $48$',
        },
        {
          id: '6-3-5',
          number: '5',
          question: 'From a committee of $8$ persons, in how many ways can we choose a chairman and a vice chairman assuming one person cannot hold more than one position?',
          steps: [
            'Chairman can be chosen in $8$ ways, then vice-chairman from remaining $7$ persons in $7$ ways.',
            'Total ways $= {^8P_2} = 8 \\times 7 = 56$.',
          ],
          answer: '$56$',
        },
        {
          id: '6-3-6',
          number: '6',
          question: 'Find $n$ if $^{n - 1}P_3 : {^nP_4} = 1 : 9$.',
          steps: [
            '**Write permutation formulas**\n$$\\frac{(n - 1)!}{(n - 4)!} \\div \\frac{n!}{(n - 4)!} = \\frac{1}{9}$$',
            'Cancel $(n - 4)!$ and simplify:\n$$\\frac{(n - 1)!}{n(n - 1)!} = \\frac{1}{n}$$',
            'Thus:\n$$\n\\begin{aligned}\n\\frac{1}{n} &= \\frac{1}{9} \\\\\nn &= 9\n\\end{aligned}\n$$',
          ],
          answer: '$n = 9$',
        },
        {
          id: '6-3-7',
          number: '7',
          question: 'Find $r$ if (i) $^5P_r = 2\\cdot{^6P_{r - 1}}$ and (ii) $^5P_r = {^6P_{r - 1}}$.',
          steps: [
            '**Part (i)**\n$$\n\\begin{aligned}\n\\frac{5!}{(5-r)!} &= 2\\cdot\\frac{6!}{(7-r)!} \\\\\n(7-r)(6-r) &= 12\n\\end{aligned}\n$$\nSolving $r^2 - 13r + 30 = 0$ with $r \\le 5$ gives $r = 3$.',
            '**Part (ii)**\n$$\n\\begin{aligned}\n\\frac{5!}{(5-r)!} &= \\frac{6!}{(7-r)!} \\\\\n(7-r)(6-r) &= 6\n\\end{aligned}\n$$\nSolving $r^2 - 13r + 36 = 0$ with $r \\le 5$ gives $r = 4$.',
          ],
          answer: '(i) $r = 3$, (ii) $r = 4$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $r$ if $^5P_r = 2\\cdot{^6P_{r - 1}}$.',
              given: '$^5P_r = 2\\cdot{^6P_{r - 1}}$, with $0 \\le r \\le 5$.',
              formulaUsed: '$^nP_r = \\frac{n!}{(n - r)!}$',
              steps: [
                '**Expand both sides using $^nP_k = \\frac{n!}{(n-k)!}$**\n$$\\frac{5!}{(5 - r)!} = 2 \\cdot \\frac{6!}{(6 - (r - 1))!} = 2 \\cdot \\frac{6 \\times 5!}{(7 - r)!}$$',
                '**Cancel $5!$ and expand $(7 - r)! = (7 - r)(6 - r)(5 - r)!$**\n$$\\frac{1}{(5 - r)!} = \\frac{12}{(7 - r)(6 - r)(5 - r)!} \\implies (7 - r)(6 - r) = 12$$',
                '**Form and solve the quadratic equation**\n$$42 - 13r + r^2 = 12 \\implies r^2 - 13r + 30 = 0 \\implies (r - 3)(r - 10) = 0$$\nSince $r \\le 5$, discard $r = 10$; therefore $r = 3$.',
              ],
              answer: '$r = 3$',
            },
            {
              label: '(ii)',
              prompt: 'Find $r$ if $^5P_r = {^6P_{r - 1}}$.',
              given: '$^5P_r = {^6P_{r - 1}}$, with $0 \\le r \\le 5$.',
              formulaUsed: '$^nP_r = \\frac{n!}{(n - r)!}$',
              steps: [
                '**Expand both sides**\n$$\\frac{5!}{(5 - r)!} = \\frac{6!}{(7 - r)!} = \\frac{6 \\times 5!}{(7 - r)(6 - r)(5 - r)!}$$',
                '**Cancel common factor $\\frac{5!}{(5 - r)!}$ and cross-multiply**\n$$(7 - r)(6 - r) = 6 \\implies r^2 - 13r + 42 = 6 \\implies r^2 - 13r + 36 = 0$$',
                '**Factorise and apply domain constraint $r \\le 5$**\n$$(r - 4)(r - 9) = 0 \\implies r = 4 \\text{ or } r = 9$$\nSince $r \\le 5$, $r = 4$.',
              ],
              answer: '$r = 4$',
            },
          ],
        },
        {
          id: '6-3-8',
          number: '8',
          question: 'How many words, with or without meaning can be formed using all the letters of the word EQUATION, using each letter exactly once?',
          steps: [
            'The word EQUATION contains $8$ distinct letters ($E, Q, U, A, T, I, O, N$).',
            'Total arrangements $= {^8P_8} = 8! = 40320$.',
          ],
          answer: '$40320$',
        },
        {
          id: '6-3-9',
          number: '9',
          question: 'How many words, with or without meaning can be made from the letters of the word MONDAY, assuming that no letter is repeated, if: (i) $4$ letters are used at a time, (ii) all letters are used at a time, (iii) all letters are used but first letter is a vowel?',
          steps: [
            'MONDAY has $6$ distinct letters ($2$ vowels $O, A$ and $4$ consonants).',
            '**Part (i)**\n$$^6P_4 = 6 \\times 5 \\times 4 \\times 3 = 360$$',
            '**Part (ii)**\nAll $6$ letters: $6! = 720$.',
            '**Part (iii)**\nFirst letter is a vowel ($O$ or $A$, $2$ ways); remaining $5$ positions in $5! = 120$ ways:\n$$2 \\times 120 = 240$$',
          ],
          answer: '(i) $360$, (ii) $720$, (iii) $240$',
          subParts: [
            {
              label: '(i)',
              prompt: 'How many words can be made from MONDAY if $4$ letters are used at a time (no repetition)?',
              given: 'MONDAY has $6$ distinct letters; number of letters chosen $r = 4$.',
              formulaUsed: '$^nP_r = \\frac{n!}{(n - r)!}$',
              steps: [
                '**Identify $n = 6$ and $r = 4$**\nWe need ordered $4$-letter arrangements of $6$ distinct letters.',
                '**Compute $^6P_4$**\n$$^6P_4 = \\frac{6!}{(6 - 4)!} = \\frac{6!}{2!} = 6 \\times 5 \\times 4 \\times 3 = 360$$',
              ],
              answer: '$360$',
            },
            {
              label: '(ii)',
              prompt: 'How many words can be made from MONDAY if all letters are used at a time (no repetition)?',
              given: 'MONDAY has $6$ distinct letters; all $6$ letters used.',
              formulaUsed: '$^nP_n = n!$',
              steps: [
                '**Use all $6$ letters in $6$ positions**\n$$\\text{Total words} = {^6P_6} = 6!$$',
                '**Compute $6!$**\n$$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$$',
              ],
              answer: '$720$',
            },
            {
              label: '(iii)',
              prompt: 'How many words can be made if all letters are used, but the first letter is a vowel?',
              given: 'Letters of MONDAY: $2$ vowels ($O, A$) and $4$ consonants ($M, N, D, Y$).',
              formulaUsed: 'Fundamental Principle of Counting',
              steps: [
                '**Fill the first position with a vowel**\nSince there are $2$ vowels ($O$ and $A$), the first position can be filled in $2$ ways.',
                '**Fill the remaining $5$ positions**\nAfter placing one vowel first, $5$ letters remain and can be arranged in $5! = 120$ ways.',
                '**Multiply ways**\n$$\\text{Total words} = 2 \\times 5! = 2 \\times 120 = 240$$',
              ],
              answer: '$240$',
            },
          ],
        },
        {
          id: '6-3-10',
          number: '10',
          question: 'In how many of the distinct permutations of the letters in MISSISSIPPI do the four I’s not come together?',
          steps: [
            '**Letters in MISSISSIPPI ($11$ total)**\nfour $I$’s, four $S$’s, two $P$’s, one $M$.',
            'Total distinct permutations $= \\frac{11!}{4!\\,4!\\,2!} = 34650$.',
            'Treat $(IIII)$ as $1$ block + $7$ other letters ($8$ units with $4S, 2P$): arrangements with all $I$’s together $= \\frac{8!}{4!\\,2!} = 840$.',
            'Permutations where four $I$’s are NOT together $= 34650 - 840 = 33810$.',
          ],
          answer: '$33810$',
        },
        {
          id: '6-3-11',
          number: '11',
          question: 'In how many ways can the letters of the word PERMUTATIONS be arranged if the (i) words start with P and end with S, (ii) vowels are all together, (iii) there are always $4$ letters between P and S?',
          steps: [
            'PERMUTATIONS has $12$ letters with two $T$’s ($5$ vowels $E, U, A, I, O$ and $7$ consonants).',
            '**Part (i)**\nFix $P$ first and $S$ last; permute middle $10$ letters (two $T$’s): $\\frac{10!}{2!} = 1814400$.',
            '**Part (ii)**\nTreat all $5$ vowels as $1$ block:\n$$8$$\nitems (with two $T$’s) $\\times 5!$ internal vowel orders:\n$$= \\frac{8!}{2!} \\times 5! = 2419200$$',
            '**Part (iii)**\nPairs of indices with gap $4$ are $(1,6),(2,7),\\dots,(7,12)$ ($7$ choices) $\\times 2!$ orders of:\n$$P, S \\times \\frac{10!}{2!} = 14 \\times 1814400 = 25401600$$',
          ],
          answer: '(i) $1814400$, (ii) $2419200$, (iii) $25401600$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Arrange PERMUTATIONS so that words start with P and end with S.',
              given: 'PERMUTATIONS has $12$ letters: $T$ appears twice ($2$); $P, E, R, M, U, A, I, O, N, S$ appear once each.',
              formulaUsed: 'Permutations with identical objects: $\\frac{n!}{p!}$',
              steps: [
                '**Fix P at position $1$ and S at position $12$**\nThat leaves $10$ interior positions to fill using the remaining $10$ letters ($E, R, M, U, T, A, T, I, O, N$).',
                '**Arrange the $10$ remaining letters (with two identical $T$’s)**\n$$\\text{Arrangements} = \\frac{10!}{2!} = \\frac{3628800}{2} = 1814400$$',
              ],
              answer: '$1814400$',
            },
            {
              label: '(ii)',
              prompt: 'Arrange PERMUTATIONS so that all vowels are together.',
              given: '$5$ distinct vowels ($E, U, A, I, O$) and $7$ consonants ($P, R, M, T, T, N, S$).',
              formulaUsed: 'Block method + permutations with repeats',
              steps: [
                '**Bind all $5$ vowels into $1$ single block $(EUAIO)$**\nAlong with the $7$ consonants, we now have $7 + 1 = 8$ objects to arrange, in which $T$ repeats twice.',
                '**Count arrangements of the $8$ units**\n$$\\text{Outer arrangements} = \\frac{8!}{2!}$$',
                '**Arrange the $5$ distinct vowels internally and multiply**\n$$\\text{Total words} = \\frac{8!}{2!} \\times 5! = \\frac{40320}{2} \\times 120 = 20160 \\times 120 = 2419200$$',
              ],
              answer: '$2419200$',
            },
            {
              label: '(iii)',
              prompt: 'Arrange PERMUTATIONS so that there are always $4$ letters between P and S.',
              given: '$12$ positions total; $4$ letters strictly between $P$ and $S$; two identical $T$’s among the other $10$ letters.',
              formulaUsed: 'Slot counting + permutations with repeats',
              steps: [
                '**Count valid position pairs for P and S with $4$ letters between them**\nIf the earlier letter is at position $k$, the later letter sits at position $k + 5 \\le 12$. So $(k, k+5)$ can be $(1,6), (2,7), (3,8), (4,9), (5,10), (6,11), (7,12)$ — that is $7$ pairs.',
                '**Account for swapping P and S**\nEither $P$ comes before $S$ or $S$ comes before $P$, giving $7 \\times 2 = 14$ ways to place $P$ and $S$.',
                '**Arrange the remaining $10$ letters (with two $T$’s) in the remaining $10$ slots**\n$$\\text{Total words} = 14 \\times \\frac{10!}{2!} = 14 \\times 1814400 = 25401600$$',
              ],
              answer: '$25401600$',
              alternateSolution: {
                title: 'Method 2: Sliding Block View of $P\\text{ _ _ _ _ }S$',
                whenToUse: 'Intuitive way to remember why there are $7 \\times 2 = 14$ placements for $P$ and $S$.',
                steps: [
                  '**Think of $P\\,(\\text{4 gaps})\\,S$ as a rigid $6$-letter window**\nInside a $12$-letter row, a $6$-slot window can start at slot $1, 2, 3, 4, 5, 6,$ or $7$ ($12 - 6 + 1 = 7$ positions).',
                  '**Account for reversing $P$ and $S$ at the ends of the window**\n$7 \\times 2! = 14$ placements, leaving $10$ slots filled in $\\frac{10!}{2!}$ ways: $14 \\times 1814400 = 25401600$.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: '6-4',
      label: 'Ex 6.4',
      title: 'Exercise 6.4',
      topicSummary: 'Combinations and selection problems (All 9 Questions)',
      questions: [
        {
          id: '6-4-1',
          number: '1',
          question: 'If $^nC_8 = {^nC_2}$, find $^nC_2$.',
          steps: [
            'Use the property:\n$$\n\\begin{aligned}\n^nC_a &= {^nC_b} \\\\\na &= b\n\\end{aligned}\n$$\nor $a + b = n$.',
            'Since $8 \\neq 2$, we have $n = 8 + 2 = 10$.',
            'Evaluate:\n$$^{10}C_2 = \\frac{10 \\times 9}{2} = 45$$',
          ],
          answer: '$45$',
        },
        {
          id: '6-4-2',
          number: '2',
          question: 'Determine $n$ if (i) $^{2n}C_3 : {^nC_3} = 12 : 1$ and (ii) $^{2n}C_3 : {^nC_3} = 11 : 1$.',
          steps: [
            '**Expand ratio**\n$$\\frac{2n(2n-1)(2n-2)/6}{n(n-1)(n-2)/6} = \\frac{4(2n - 1)}{n - 2}$$',
            '**Part (i)**\nSet:\n$$\n\\begin{aligned}\n\\frac{4(2n - 1)}{n - 2} &= 12 \\\\\n2n - 1 &= 3n - 6 \\\\\nn &= 5\n\\end{aligned}\n$$',
            '**Part (ii)**\nSet:\n$$\n\\begin{aligned}\n\\frac{4(2n - 1)}{n - 2} &= 11 \\\\\n8n - 4 &= 11n - 22 \\\\\n3n &= 18 \\\\\nn &= 6\n\\end{aligned}\n$$',
          ],
          answer: '(i) $n = 5$, (ii) $n = 6$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Determine $n$ if $^{2n}C_3 : {^nC_3} = 12 : 1$.',
              given: '$\\frac{^{2n}C_3}{^nC_3} = \\frac{12}{1}$ ($n \\ge 3$).',
              formulaUsed: '$^nC_3 = \\frac{n(n - 1)(n - 2)}{3!}$',
              steps: [
                '**Expand $^{2n}C_3$ and $^nC_3$**\n$$\\frac{^{2n}C_3}{^nC_3} = \\frac{\\frac{2n(2n - 1)(2n - 2)}{6}}{\\frac{n(n - 1)(n - 2)}{6}} = \\frac{2n(2n - 1) \\cdot 2(n - 1)}{n(n - 1)(n - 2)}$$',
                '**Cancel $n(n - 1)$ and equate to $12$**\n$$\\frac{4(2n - 1)}{n - 2} = 12$$',
                '**Divide both sides by $4$ and solve for $n$**\n$$\\frac{2n - 1}{n - 2} = 3 \\implies 2n - 1 = 3n - 6 \\implies n = 5$$',
              ],
              answer: '$n = 5$',
            },
            {
              label: '(ii)',
              prompt: 'Determine $n$ if $^{2n}C_3 : {^nC_3} = 11 : 1$.',
              given: '$\\frac{^{2n}C_3}{^nC_3} = \\frac{11}{1}$ ($n \\ge 3$).',
              formulaUsed: '$^nC_3 = \\frac{n(n - 1)(n - 2)}{6}$',
              steps: [
                '**Simplify the ratio $\\frac{^{2n}C_3}{^nC_3}$**\n$$\\frac{2n(2n - 1) \\cdot 2(n - 1)}{n(n - 1)(n - 2)} = \\frac{4(2n - 1)}{n - 2}$$',
                '**Equate to $11$ and cross-multiply**\n$$\\frac{4(2n - 1)}{n - 2} = 11 \\implies 8n - 4 = 11n - 22$$',
                '**Solve for $n$**\n$$22 - 4 = 11n - 8n \\implies 3n = 18 \\implies n = 6$$',
              ],
              answer: '$n = 6$',
            },
          ],
        },
        {
          id: '6-4-3',
          number: '3',
          question: 'How many chords can be drawn through $21$ points on a circle?',
          steps: [
            'Every chord is uniquely determined by choosing any $2$ distinct points on the circle (order does not matter).',
            '$$\n\\begin{aligned}\n\\text{Total chords} &= {^{21}C_2} \\\\\n&= \\frac{21 \\times 20}{2} \\\\\n&= 210\n\\end{aligned}\n$$',
          ],
          answer: '$210$',
        },
        {
          id: '6-4-4',
          number: '4',
          question: 'In how many ways can a team of $3$ boys and $3$ girls be selected from $5$ boys and $4$ girls?',
          steps: [
            '**Select $3$ boys from $5$**\n$^5C_3 = 10$ ways.',
            '**Select $3$ girls from $4$**\n$^4C_3 = 4$ ways.',
            'Total teams $= 10 \\times 4 = 40$.',
          ],
          answer: '$40$',
        },
        {
          id: '6-4-5',
          number: '5',
          question: 'Find the number of ways of selecting $9$ balls from $6$ red balls, $5$ white balls and $5$ blue balls if each selection consists of $3$ balls of each colour.',
          steps: [
            'Choose $3$ red balls from $6$ in $^6C_3 = 20$ ways.',
            'Choose $3$ white from $5$ in $^5C_3 = 10$ ways; choose $3$ blue from $5$ in $^5C_3 = 10$ ways.',
            'Total selections $= 20 \\times 10 \\times 10 = 2000$.',
          ],
          answer: '$2000$',
        },
        {
          id: '6-4-6',
          number: '6',
          question: 'Determine the number of $5$ card combinations out of a deck of $52$ cards if there is exactly one ace in each combination.',
          steps: [
            'Choose $1$ ace from $4$ aces in $^4C_1 = 4$ ways.',
            'Choose the remaining $4$ cards from the $48$ non-ace cards in $^{48}C_4 = \\frac{48 \\times 47 \\times 46 \\times 45}{24} = 194580$ ways.',
            'Total combinations $= 4 \\times 194580 = 778320$.',
          ],
          answer: '$778320$',
        },
        {
          id: '6-4-7',
          number: '7',
          question: 'In how many ways can one select a cricket team of eleven from $17$ players in which only $5$ players can bowl if each cricket team of $11$ must include exactly $4$ bowlers?',
          steps: [
            'Out of $17$ players, there are $5$ bowlers and $12$ non-bowlers.',
            '**Choose $4$ bowlers from $5$**\n$^5C_4 = 5$ ways.',
            '**Choose remaining $7$ players from $12$**\n$^{12}C_7 = {^{12}C_5} = 792$ ways.',
            'Total teams $= 5 \\times 792 = 3960$.',
          ],
          answer: '$3960$',
        },
        {
          id: '6-4-8',
          number: '8',
          question: 'A bag contains $5$ black and $6$ red balls. Determine the number of ways in which $2$ black and $3$ red balls can be selected.',
          steps: [
            '**Choose $2$ black balls from $5$**\n$^5C_2 = 10$ ways.',
            '**Choose $3$ red balls from $6$**\n$^6C_3 = 20$ ways.',
            'Total selections $= 10 \\times 20 = 200$.',
          ],
          answer: '$200$',
        },
        {
          id: '6-4-9',
          number: '9',
          question: 'In how many ways can a student choose a programme of $5$ courses if $9$ courses are available and $2$ specific courses are compulsory for every student?',
          steps: [
            'The $2$ compulsory courses must be selected ($^2C_2 = 1$ way).',
            '**Choose the remaining $3$ courses from the remaining $7$ courses**\n$$^7C_3 = \\frac{7 \\times 6 \\times 5}{6} = 35$$',
          ],
          answer: '$35$',
        },
      ],
    },
    {
      id: '6-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 6',
      topicSummary: 'Mixed permutation and combination applications (All 11 Questions)',
      questions: [
        {
          id: '6-m-1',
          number: '1',
          question: 'How many words, with or without meaning, each of $2$ vowels and $3$ consonants can be formed from the letters of the word DAUGHTER?',
          steps: [
            'DAUGHTER has $3$ vowels ($A, U, E$) and $5$ consonants ($D, G, H, T, R$).',
            '**Select $2$ vowels and $3$ consonants**\n$^3C_2 \\times {^5C_3} = 3 \\times 10 = 30$ selections.',
            'Arrange the $5$ chosen letters in $5! = 120$ ways: total $= 30 \\times 120 = 3600$.',
          ],
          answer: '$3600$',
        },
        {
          id: '6-m-2',
          number: '2',
          question: 'How many words, with or without meaning, can be formed using all the letters of the word EQUATION at a time so that the vowels and consonants occur together?',
          steps: [
            'Treat all $5$ vowels ($E, U, A, I, O$) as $1$ block and all $3$ consonants ($Q, T, N$) as $1$ block.',
            'Arrange the $2$ blocks in $2! = 2$ ways.',
            'Arrange vowels internally in $5! = 120$ ways and consonants internally in $3! = 6$ ways.',
            'Total words $= 2 \\times 120 \\times 6 = 1440$.',
          ],
          answer: '$1440$',
        },
        {
          id: '6-m-3',
          number: '3',
          question: 'A committee of $7$ has to be formed from $9$ boys and $4$ girls. In how many ways can this be done when the committee consists of: (i) exactly $3$ girls? (ii) at least $3$ girls? (iii) at most $3$ girls?',
          steps: [
            '**Part (i)**\n$3$ girls, $4$ boys:\n$$^4C_3 \\times {^9C_4} = 4 \\times 126 = 504$$',
            '**Part (ii)**\nAt least $3$ girls ($3$ or $4$ girls):\n$$504 + (^4C_4 \\times {^9C_3}) = 504 + 84 = 588$$',
            '**Part (iii)**\nAt most $3$ girls ($0, 1, 2,$ or $3$ girls):\n$$^{13}C_7 - {^4C_4}\\cdot{^9C_3} = 1716 - 84 = 1632$$',
          ],
          answer: '(i) $504$, (ii) $588$, (iii) $1632$',
          subParts: [
            {
              label: '(i)',
              prompt: 'How many committees of $7$ from $9$ boys and $4$ girls have exactly $3$ girls?',
              given: 'Available: $9$ boys, $4$ girls; committee size $= 7$; girls $= 3 \\implies$ boys $= 4$.',
              formulaUsed: '$\\text{Ways} = {^4C_3} \\times {^9C_4}$',
              steps: [
                '**Choose $3$ girls from $4$ and $4$ boys from $9$**\n$$^4C_3 = 4, \\qquad ^9C_4 = \\frac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$$',
                '**Multiply independent choices**\n$$\\text{Total committees} = 4 \\times 126 = 504$$',
              ],
              answer: '$504$',
            },
            {
              label: '(ii)',
              prompt: 'How many committees of $7$ have at least $3$ girls?',
              given: 'Committee size $= 7$, girls $\\ge 3$ (possible counts: $3$ girls or $4$ girls).',
              formulaUsed: 'Sum over mutually exclusive cases',
              steps: [
                '**Case 1: Exactly $3$ girls and $4$ boys**\n$$^4C_3 \\times {^9C_4} = 4 \\times 126 = 504$$',
                '**Case 2: Exactly $4$ girls and $3$ boys**\n$$^4C_4 \\times {^9C_3} = 1 \\times \\frac{9 \\times 8 \\times 7}{6} = 84$$',
                '**Add both cases**\n$$504 + 84 = 588$$',
              ],
              answer: '$588$',
            },
            {
              label: '(iii)',
              prompt: 'How many committees of $7$ have at most $3$ girls?',
              given: 'Committee size $= 7$, girls $\\le 3$ (i.e., $0, 1, 2,$ or $3$ girls).',
              formulaUsed: '$\\text{At most 3 girls} = \\text{Total} - \\text{(All 4 girls)}$',
              steps: [
                '**Count total unrestricted committees of $7$ from $9 + 4 = 13$ students**\n$$^{13}C_7 = {^{13}C_6} = \\frac{13 \\times 12 \\times 11 \\times 10 \\times 9 \\times 8}{720} = 1716$$',
                '**Subtract the only invalid case ($4$ girls and $3$ boys)**\n$$^4C_4 \\times {^9C_3} = 1 \\times 84 = 84$$',
                '**Subtract to get committees with at most $3$ girls**\n$$1716 - 84 = 1632$$',
              ],
              answer: '$1632$',
            },
          ],
        },
        {
          id: '6-m-4',
          number: '4',
          question: 'If the different permutations of all the letter of the word EXAMINATION are listed as in a dictionary, how many words are there in this list before the first word starting with E?',
          steps: [
            'Alphabetically, only words starting with $A$ precede the first word starting with $E$.',
            'Fix $A$ in the first position; remaining $10$ letters contain two $I$’s and two $N$’s (and one remaining $A$).',
            '$$\n\\begin{aligned}\n\\text{Permutations starting with $A$} &= \\frac{10!}{2!\\,2!} \\\\\n&= \\frac{3628800}{4} \\\\\n&= 907200\n\\end{aligned}\n$$',
          ],
          answer: '$907200$',
        },
        {
          id: '6-m-5',
          number: '5',
          question: 'How many $6$-digit numbers can be formed from the digits $0, 1, 3, 5, 7,$ and $9$ which are divisible by $10$ and no digit is repeated?',
          steps: [
            'To be divisible by $10$, the units digit must be $0$ ($1$ choice).',
            'The remaining $5$ positions use the $5$ non-zero digits $\\{1, 3, 5, 7, 9\\}$ in $5! = 120$ ways.',
          ],
          answer: '$120$',
        },
        {
          id: '6-m-6',
          number: '6',
          question: 'The English alphabet has $5$ vowels and $21$ consonants. How many words with two different vowels and $2$ different consonants can be formed from the alphabet?',
          steps: [
            '**Select $2$ vowels from $5$**\n$^5C_2 = 10$ ways.',
            '**Select $2$ consonants from $21$**\n$^{21}C_2 = 210$ ways.',
            'Arrange the $4$ selected letters in $4! = 24$ ways: total $= 10 \\times 210 \\times 24 = 50400$.',
          ],
          answer: '$50400$',
        },
        {
          id: '6-m-7',
          number: '7',
          question: 'In an examination, a question paper consists of $12$ questions divided into two parts i.e., Part I and Part II, containing $5$ and $7$ questions, respectively. A student is required to attempt $8$ questions in all, selecting at least $3$ from each part. In how many ways can a student select the questions?',
          steps: [
            '**Possible splits (Part I, Part II) with at least $3$ each and sum $8$**\n$(3, 5), (4, 4), (5, 3)$.',
            '**Count each case**\n$(^5C_3\\cdot{^7C_5}) + (^5C_4\\cdot{^7C_4}) + (^5C_5\\cdot{^7C_3})$.',
            '**Evaluate**\n$$(10 \\times 21) + (5 \\times 35) + (1 \\times 35) = 210 + 175 + 35 = 420$$',
          ],
          answer: '$420$',
        },
        {
          id: '6-m-8',
          number: '8',
          question: 'Determine the number of $5$-card combinations out of a deck of $52$ cards if each selection of $5$ cards has at least one king.',
          steps: [
            'Total $5$-card hands $= {^{52}C_5} = 2598960$.',
            'Hands with NO kings (all $5$ from $48$ non-kings) $= {^{48}C_5} = 1712304$.',
            'Hands with at least one king $= 2598960 - 1712304 = 886656$.',
          ],
          answer: '$886656$',
        },
        {
          id: '6-m-9',
          number: '9',
          question: 'It is required to seat $5$ men and $4$ women in a row so that the women occupy the even places. How many such arrangements are possible?',
          steps: [
            'In $9$ seats ($1$ to $9$), there are $4$ even seats ($2, 4, 6, 8$) and $5$ odd seats ($1, 3, 5, 7, 9$).',
            'Seat $4$ women in the $4$ even positions in $4! = 24$ ways.',
            'Seat $5$ men in the $5$ odd positions in $5! = 120$ ways:\n$$24 \\times 120 = 2880$$',
          ],
          answer: '$2880$',
        },
        {
          id: '6-m-10',
          number: '10',
          question: 'From a class of $25$ students, $10$ are to be chosen for an excursion party. There are $3$ students who decide that either all of them will join or none of them will join. In how many ways can the excursion party be chosen?',
          steps: [
            '**Case 1 (All $3$ join)**\npick the remaining $7$ students from the other $22$ in $^{22}C_7 = 170544$ ways.',
            '**Case 2 (None of the $3$ join)**\npick all $10$ students from the other $22$ in $^{22}C_{10} = 646646$ ways.',
            'Total ways $= 170544 + 646646 = 817190$.',
          ],
          answer: '$817190$',
        },
        {
          id: '6-m-11',
          number: '11',
          question: 'In how many ways can the letters of the word ASSASSINATION be arranged so that all the S’s are together?',
          steps: [
            '**Letters in ASSASSINATION ($13$ total)**\n$A: 3, \\; S: 4, \\; I: 2, \\; N: 2, \\; T: 1, \\; O: 1$.',
            'Group all four $S$’s into $1$ super-letter $(SSSS)$, leaving $10$ units to arrange (with $A:3, I:2, N:2$).',
            '$$\n\\begin{aligned}\n\\text{Total arrangements} &= \\frac{10!}{3!\\,2!\\,2!} \\\\\n&= \\frac{3628800}{24} \\\\\n&= 151200\n\\end{aligned}\n$$',
          ],
          answer: '$151200$',
        },
      ],
    },
  ],
};
