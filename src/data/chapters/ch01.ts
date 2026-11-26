import type {ChapterData} from '../../types/ncert';

export const CHAPTER_01: ChapterData = {
  number: 1,
  slug: 'sets',
  title: 'Sets',
  unit: 'Sets and Functions',
  summary:
    'Complete NCERT coverage of Sets: roster and set-builder representations, empty, finite, infinite, and equal sets, subsets, intervals on the real line, universal set, Venn diagrams, set operations (union, intersection, difference), and complement laws.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Section 1.7 (Power Set), old Ex 1.3 Q5, Section 1.12 (Practical problems on union & intersection), and old Ex 1.6 are excluded.',
  visualizer: 'venn',
  formulas: [
    {name: 'Set-Builder Form', expression: 'A = \\{x : x \\text{ satisfies } P(x)\\}'},
    {name: 'Subset Condition', expression: 'A \\subseteq B \\iff (a \\in A \\implies a \\in B)'},
    {name: 'Open Interval', expression: '(a, b) = \\{x \\in \\mathbb{R} : a < x < b\\}'},
    {name: 'Closed Interval', expression: '[a, b] = \\{x \\in \\mathbb{R} : a \\le x \\le b\\}'},
    {name: 'Union', expression: 'A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}'},
    {name: 'Intersection', expression: 'A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}'},
    {name: 'Difference', expression: 'A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}'},
    {name: 'Complement', expression: "A' = U - A = \\{x \\in U : x \\notin A\\}"},
    {name: 'De Morgan’s Laws', expression: "(A \\cup B)' = A' \\cap B', \\quad (A \\cap B)' = A' \\cup B'"},
    {name: 'Distributive Laws', expression: 'A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)'},
  ],
  concepts: [
    {
      title: 'Sets and Their Representations',
      explanation:
        'A set is a well-defined collection of objects. Objects in a set are called its elements or members. Standard number sets used throughout NCERT are $\\mathbb{N}$ (natural numbers), $\\mathbb{Z}$ (integers), $\\mathbb{Q}$ (rational numbers), $\\mathbb{R}$ (real numbers), $\\mathbb{Z}^+$ (positive integers), $\\mathbb{Q}^+$ (positive rationals), and $\\mathbb{R}^+$ (positive reals). Sets are written in two forms: (1) Roster or Tabular form, listing distinct elements inside $\\{\\}$ separated by commas; (2) Set-builder form, stating the unique characterizing property.',
      formula: 'x \\in A \\text{ (belongs to)}, \\quad x \\notin A \\text{ (does not belong to)}',
      examples: [
        {
          label: 'NCERT Example 1',
          prompt: 'Write the solution set of the equation $x^2 + x - 2 = 0$ in roster form.',
          solution: 'Factorise: $(x - 1)(x + 2) = 0 \\implies x = 1, -2$. Roster form: $\\{1, -2\\}$.',
        },
        {
          label: 'NCERT Example 2',
          prompt: 'Write the set $A = \\{1, 4, 9, 16, 25, \\dots\\}$ in set-builder form.',
          solution: 'Each element is the square of a natural number: $A = \\{x : x = n^2, \\text{ where } n \\in \\mathbb{N}\\}$.',
        },
      ],
    },
    {
      title: 'The Empty Set, Finite & Infinite Sets, and Equal Sets',
      explanation:
        'A set containing no elements is the empty set (null or void set), denoted $\\emptyset$ or $\\{\\}$. A set is finite if it is empty or its elements can be counted to a definite number $n$; otherwise it is infinite. Two sets $A$ and $B$ are equal ($A = B$) if they contain the exact same elements regardless of order or repetition.',
      table: {
        headers: ['Set Type', 'Definition', 'Example'],
        rows: [
          ['Empty Set ($\\emptyset$)', 'Contains zero elements', '$\\{x \\in \\mathbb{N} : 1 < x < 2\\} = \\emptyset$'],
          ['Finite Set', 'Number of elements is countable & finite', 'Days of the week ($n = 7$)'],
          ['Infinite Set', 'Elements cannot be exhaustively listed', '$\\{x \\in \\mathbb{R} : 0 < x < 1\\}$'],
          ['Equal Sets ($A=B$)', 'Every element of $A$ is in $B$ and vice versa', '$\\{1, 2, 3\\} = \\{3, 1, 2, 2\\}$'],
        ],
      },
    },
    {
      title: 'Subsets and Intervals as Subsets of $\\mathbb{R}$',
      explanation:
        'Set $A$ is a subset of $B$ ($A \\subseteq B$) if every element of $A$ is also in $B$. If $A \\subseteq B$ and $A \\neq B$, $A$ is a proper subset of $B$ and $B$ is a superset. Intervals provide compact notation for infinite subsets of real numbers between $a$ and $b$ ($a < b$).',
      table: {
        headers: ['Interval', 'Set-Builder Form', 'Endpoints Included'],
        rows: [
          ['$(a, b)$', '$\\{x \\in \\mathbb{R} : a < x < b\\}$', 'Neither $a$ nor $b$'],
          ['$[a, b]$', '$\\{x \\in \\mathbb{R} : a \\le x \\le b\\}$', 'Both $a$ and $b$'],
          ['$[a, b)$', '$\\{x \\in \\mathbb{R} : a \\le x < b\\}$', 'Only $a$'],
          ['$(a, b]$', '$\\{x \\in \\mathbb{R} : a < x \\le b\\}$', 'Only $b$'],
        ],
      },
    },
    {
      title: 'Venn Diagrams & Operations on Sets',
      explanation:
        'Venn diagrams represent the universal set $U$ as a rectangle and subsets as circles inside it. Fundamental operations obey commutative, associative, identity, idempotent, distributive, and De Morgan’s laws.',
      formula:
        "A \\cup B = B \\cup A, \\quad A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C), \\quad (A \\cup B)' = A' \\cap B'",
      example: {
        label: 'NCERT Example',
        prompt: "If $U = \\{1, 2, 3, 4, 5, 6\\}$, $A = \\{2, 3\\}$ and $B = \\{3, 4, 5\\}$, verify $(A \\cup B)' = A' \\cap B'$.",
        solution:
          "$A \\cup B = \\{2, 3, 4, 5\\} \\implies (A \\cup B)' = \\{1, 6\\}$. Also $A' = \\{1, 4, 5, 6\\}$ and $B' = \\{1, 2, 6\\}$, so $A' \\cap B' = \\{1, 6\\}$. Verified.",
      },
    },
  ],
  exercises: [
    {
      id: '1-1',
      label: 'Ex 1.1',
      title: 'Exercise 1.1',
      topicSummary: 'Well-defined collections, membership symbols, roster & set-builder conversions (All 6 Questions)',
      questions: [
        {
          id: '1-1-1',
          number: '1',
          question:
            'Which of the following are sets? Justify your answer:\n(i) The collection of all the months of a year beginning with the letter J.\n(ii) The collection of ten most talented writers of India.\n(iii) A team of eleven best-cricket batsmen of the world.\n(iv) The collection of all boys in your class.\n(v) The collection of all natural numbers less than $100$.\n(vi) A collection of novels written by the writer Munshi Prem Chand.\n(vii) The collection of all even integers.\n(viii) The collection of questions in this Chapter.\n(ix) A collection of most dangerous animals of the world.',
          hint: 'A collection is a set only when there is an objective rule with zero personal opinion.',
          steps: [
            '**Part (i)**\nWell-defined: $\\{\\text{January, June, July}\\}$ is unambiguous $\\implies$ Set.',
            '**Part (ii)**\nSubjective: "most talented" varies by person $\\implies$ Not a set.',
            '**Part (iii)**\nSubjective: "best-cricket batsmen" has no fixed standard $\\implies$ Not a set.',
            '**Part (iv)**\nWell-defined: boys enrolled in a given class are fixed $\\implies$ Set.',
            '**Part (v)**\nWell-defined: $\\{1, 2, \\dots, 99\\}$ is exact $\\implies$ Set.',
            '**Part (vi)**\nWell-defined: authored works of Munshi Prem Chand are definite $\\implies$ Set.',
            '**Part (vii)**\nWell-defined: $\\{\\dots, -4, -2, 0, 2, 4, \\dots\\}$ $\\implies$ Set.',
            '**Part (viii)**\nWell-defined: questions printed in Chapter 1 are definite $\\implies$ Set.',
            '**Part (ix)**\nSubjective: "most dangerous" lacks a universal criterion $\\implies$ Not a set.',
          ],
          answer: '(i), (iv), (v), (vi), (vii), (viii) are sets; (ii), (iii), (ix) are not sets.',
          subParts: [
            {
              label: '(i)',
              prompt: 'The collection of all the months of a year beginning with the letter J.',
              steps: [
                '**Check if criterion is objective**\nWhether a month starts with the letter J is completely definite and does not depend on personal opinion.',
                '**List elements**\n$\\{\\text{January, June, July}\\}$ is well-defined, so this collection is a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(ii)',
              prompt: 'The collection of ten most talented writers of India.',
              steps: [
                '**Check if criterion is objective**\n"Most talented" is subjective and varies from person to person.',
                '**Conclude**\nBecause there is no universal rule to decide membership, this collection is not a set.',
              ],
              answer: 'Not a set (subjective criterion)',
            },
            {
              label: '(iii)',
              prompt: 'A team of eleven best-cricket batsmen of the world.',
              steps: [
                '**Check if criterion is objective**\nThe term "best-cricket batsmen" depends on individual judgement with no fixed standard.',
                '**Conclude**\nHence this collection is not well-defined and is not a set.',
              ],
              answer: 'Not a set (subjective criterion)',
            },
            {
              label: '(iv)',
              prompt: 'The collection of all boys in your class.',
              steps: [
                '**Check if criterion is objective**\nYou can unambiguously check whether any student is a boy enrolled in your class.',
                '**Conclude**\nSince membership is fixed and well-defined, this collection is a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(v)',
              prompt: 'The collection of all natural numbers less than $100$.',
              steps: [
                '**Check if criterion is objective**\nNatural numbers $< 100$ are uniquely determined: $\\{1, 2, 3, \\dots, 99\\}$.',
                '**Conclude**\nWell-defined collection, therefore a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(vi)',
              prompt: 'A collection of novels written by the writer Munshi Prem Chand.',
              steps: [
                '**Check if criterion is objective**\nAuthorship of any novel by Munshi Prem Chand (e.g., Godaan, Nirmala) is an objective historical fact.',
                '**Conclude**\nHence it is a well-defined collection and forms a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(vii)',
              prompt: 'The collection of all even integers.',
              steps: [
                '**Check if criterion is objective**\nAn integer is even iff it is divisible by $2$, yielding $\\{\\dots, -4, -2, 0, 2, 4, \\dots\\}$.',
                '**Conclude**\nMembership is unambiguous, so it is a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(viii)',
              prompt: 'The collection of questions in this Chapter.',
              steps: [
                '**Check if criterion is objective**\nThe questions printed in Chapter 1 are fixed and clearly identifiable.',
                '**Conclude**\nWell-defined collection, therefore a set.',
              ],
              answer: 'Set (well-defined)',
            },
            {
              label: '(ix)',
              prompt: 'A collection of most dangerous animals of the world.',
              steps: [
                '**Check if criterion is objective**\n"Most dangerous" lacks a universal objective criterion and varies by person.',
                '**Conclude**\nNot well-defined, hence not a set.',
              ],
              answer: 'Not a set (subjective criterion)',
            },
          ],
        },
        {
          id: '1-1-2',
          number: '2',
          question:
            'Let $A = \\{1, 2, 3, 4, 5, 6\\}$. Insert the appropriate symbol $\\in$ or $\\notin$ in the blank spaces:\n(i) $5 \\dots A$  (ii) $8 \\dots A$  (iii) $0 \\dots A$  (iv) $4 \\dots A$  (v) $2 \\dots A$  (vi) $10 \\dots A$.',
          steps: [
            'Compare each given number against $A = \\{1, 2, 3, 4, 5, 6\\}$.',
            'Since $5, 4, 2$ are listed in $A$, write $\\in$ for (i), (iv), (v).',
            'Since $8, 0, 10$ do not appear in $A$, write $\\notin$ for (ii), (iii), (vi).',
          ],
          answer: '(i) $\\in$, (ii) $\\notin$, (iii) $\\notin$, (iv) $\\in$, (v) $\\in$, (vi) $\\notin$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Insert $\\in$ or $\\notin$: $5 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for the element $5$.',
                '**Write symbol**\nSince $5$ is an element of $A$, we write $5 \\in A$.',
              ],
              answer: '$5 \\in A$',
            },
            {
              label: '(ii)',
              prompt: 'Insert $\\in$ or $\\notin$: $8 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for the element $8$.',
                '**Write symbol**\nSince $8$ does not appear in $A$, we write $8 \\notin A$.',
              ],
              answer: '$8 \\notin A$',
            },
            {
              label: '(iii)',
              prompt: 'Insert $\\in$ or $\\notin$: $0 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for $0$.',
                '**Write symbol**\nSince $0$ is not in $A$, we write $0 \\notin A$.',
              ],
              answer: '$0 \\notin A$',
            },
            {
              label: '(iv)',
              prompt: 'Insert $\\in$ or $\\notin$: $4 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for $4$.',
                '**Write symbol**\nSince $4$ is listed in $A$, we write $4 \\in A$.',
              ],
              answer: '$4 \\in A$',
            },
            {
              label: '(v)',
              prompt: 'Insert $\\in$ or $\\notin$: $2 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for $2$.',
                '**Write symbol**\nSince $2$ is listed in $A$, we write $2 \\in A$.',
              ],
              answer: '$2 \\in A$',
            },
            {
              label: '(vi)',
              prompt: 'Insert $\\in$ or $\\notin$: $10 \\dots A$, where $A = \\{1, 2, 3, 4, 5, 6\\}$.',
              steps: [
                '**Check membership in $A$**\nScan $A = \\{1, 2, 3, 4, 5, 6\\}$ for $10$.',
                '**Write symbol**\nSince $10$ is not in $A$, we write $10 \\notin A$.',
              ],
              answer: '$10 \\notin A$',
            },
          ],
        },
        {
          id: '1-1-3',
          number: '3',
          question:
            'Write the following sets in roster form:\n(i) $A = \\{x : x \\text{ is an integer and } -3 \\le x < 7\\}$\n(ii) $B = \\{x : x \\text{ is a natural number less than } 6\\}$\n(iii) $C = \\{x : x \\text{ is a two-digit natural number such that the sum of its digits is } 8\\}$\n(iv) $D = \\{x : x \\text{ is a prime number which is divisor of } 60\\}$\n(v) $E =$ The set of all letters in the word TRIGONOMETRY\n(vi) $F =$ The set of all letters in the word BETTER.',
          steps: [
            '**Part (i)**\nIntegers $\\ge -3$ and $< 7$:\n$$A = \\{-3, -2, -1, 0, 1, 2, 3, 4, 5, 6\\}$$',
            '**Part (ii)**\nNatural numbers start at $1$: $B = \\{1, 2, 3, 4, 5\\}$.',
            '**Part (iii)**\nTwo-digit numbers whose digits sum to $8$:\n$$C = \\{17, 26, 35, 44, 53, 62, 71, 80\\}$$',
            '**Part (iv)**\nFactorise $60 = 2^2 \\times 3 \\times 5$, so its prime divisors are $D = \\{2, 3, 5\\}$.',
            '**Part (v)**\nList each unique letter once:\n$$E = \\{\\text{T, R, I, G, O, N, M, E, Y}\\}$$',
            '**Part (vi)**\nList each unique letter once: $F = \\{\\text{B, E, T, R}\\}$.',
          ],
          answer: '(i) $\\{-3,\\dots,6\\}$, (ii) $\\{1,2,3,4,5\\}$, (iii) $\\{17,26,35,44,53,62,71,80\\}$, (iv) $\\{2,3,5\\}$, (v) $\\{\\text{T,R,I,G,O,N,M,E,Y}\\}$, (vi) $\\{\\text{B,E,T,R}\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write $A = \\{x : x \\text{ is an integer and } -3 \\le x < 7\\}$ in roster form.',
              steps: [
                '**Read inequalities**\n$-3$ is included ($\\le$), while $7$ is excluded ($<$).',
                '**List all integers in $[-3, 7)$**\n$A = \\{-3, -2, -1, 0, 1, 2, 3, 4, 5, 6\\}$.',
              ],
              answer: '$A = \\{-3, -2, -1, 0, 1, 2, 3, 4, 5, 6\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Write $B = \\{x : x \\text{ is a natural number less than } 6\\}$ in roster form.',
              steps: [
                '**Recall natural numbers**\nNatural numbers begin from $1$: $1, 2, 3, \\dots$',
                '**Select those strictly less than $6$**\n$B = \\{1, 2, 3, 4, 5\\}$.',
              ],
              answer: '$B = \\{1, 2, 3, 4, 5\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Write $C = \\{x : x \\text{ is a two-digit natural number such that the sum of its digits is } 8\\}$ in roster form.',
              steps: [
                '**Test tens digit $a \\in \\{1, \\dots, 8\\}$ with units digit $b = 8 - a$**\n$1 \\to 17, \\; 2 \\to 26, \\; 3 \\to 35, \\; 4 \\to 44, \\; 5 \\to 53, \\; 6 \\to 62, \\; 7 \\to 71, \\; 8 \\to 80$. (Note $08$ is one-digit.)',
                '**Write in roster form**\n$C = \\{17, 26, 35, 44, 53, 62, 71, 80\\}$.',
              ],
              answer: '$C = \\{17, 26, 35, 44, 53, 62, 71, 80\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Write $D = \\{x : x \\text{ is a prime number which is divisor of } 60\\}$ in roster form.',
              steps: [
                '**Prime factorise $60$**\n$$60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$$',
                '**Pick distinct prime factors**\n$D = \\{2, 3, 5\\}$.',
              ],
              answer: '$D = \\{2, 3, 5\\}$',
            },
            {
              label: '(v)',
              prompt: 'Write $E =$ The set of all letters in the word TRIGONOMETRY in roster form.',
              steps: [
                '**Read letters and remove duplicates**\nTRIGONOMETRY has $12$ letters; repeated letters T, R, O appear only once in a set.',
                '**Write unique letters**\n$E = \\{\\text{T, R, I, G, O, N, M, E, Y}\\}$.',
              ],
              answer: '$E = \\{\\text{T, R, I, G, O, N, M, E, Y}\\}$',
            },
            {
              label: '(vi)',
              prompt: 'Write $F =$ The set of all letters in the word BETTER in roster form.',
              steps: [
                '**Identify distinct letters**\nBETTER contains B, E, T, R (dropping duplicate E and T).',
                '**Write roster form**\n$F = \\{\\text{B, E, T, R}\\}$.',
              ],
              answer: '$F = \\{\\text{B, E, T, R}\\}$',
            },
          ],
        },
        {
          id: '1-1-4',
          number: '4',
          question:
            'Write the following sets in the set-builder form:\n(i) $\\{3, 6, 9, 12\\}$  (ii) $\\{2, 4, 8, 16, 32\\}$  (iii) $\\{5, 25, 125, 625\\}$  (iv) $\\{2, 4, 6, \\dots\\}$  (v) $\\{1, 4, 9, \\dots, 100\\}$.',
          steps: [
            '**Part (i)**\nConsecutive multiples of $3$:\n$$\\{x : x = 3n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$$',
            '**Part (ii)**\nPowers of $2$:\n$$\\{x : x = 2^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 5\\}$$',
            '**Part (iii)**\nPowers of $5$:\n$$\\{x : x = 5^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$$',
            '**Part (iv)**\nAll positive even integers: $\\{x : x \\text{ is an even natural number}\\}$.',
            '**Part (v)**\nSquares $1^2$ through $10^2$:\n$$\\{x : x = n^2, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 10\\}$$',
          ],
          answer: '(i) $\\{x:x=3n, 1\\le n\\le 4\\}$, (ii) $\\{x:x=2^n, 1\\le n\\le 5\\}$, (iii) $\\{x:x=5^n, 1\\le n\\le 4\\}$, (iv) Even natural numbers, (v) $\\{x:x=n^2, 1\\le n\\le 10\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write $\\{3, 6, 9, 12\\}$ in set-builder form.',
              steps: [
                '**Spot the pattern**\n$3 = 3(1), \\; 6 = 3(2), \\; 9 = 3(3), \\; 12 = 3(4)$.',
                '**Write set-builder rule**\n$\\{x : x = 3n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$.',
              ],
              answer: '$\\{x : x = 3n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Write $\\{2, 4, 8, 16, 32\\}$ in set-builder form.',
              steps: [
                '**Spot the pattern**\n$2 = 2^1, \\; 4 = 2^2, \\; 8 = 2^3, \\; 16 = 2^4, \\; 32 = 2^5$.',
                '**Write set-builder rule**\n$\\{x : x = 2^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 5\\}$.',
              ],
              answer: '$\\{x : x = 2^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 5\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Write $\\{5, 25, 125, 625\\}$ in set-builder form.',
              steps: [
                '**Spot the pattern**\n$5 = 5^1, \\; 25 = 5^2, \\; 125 = 5^3, \\; 625 = 5^4$.',
                '**Write set-builder rule**\n$\\{x : x = 5^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$.',
              ],
              answer: '$\\{x : x = 5^n, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 4\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Write $\\{2, 4, 6, \\dots\\}$ in set-builder form.',
              steps: [
                '**Spot the pattern**\nThese are all positive multiples of $2$ without upper limit.',
                '**Write set-builder rule**\n$\\{x : x \\text{ is an even natural number}\\}$ (or $\\{x : x = 2n, \\; n \\in \\mathbb{N}\\}$).',
              ],
              answer: '$\\{x : x \\text{ is an even natural number}\\}$',
            },
            {
              label: '(v)',
              prompt: 'Write $\\{1, 4, 9, \\dots, 100\\}$ in set-builder form.',
              steps: [
                '**Spot the pattern**\n$1 = 1^2, \\; 4 = 2^2, \\; 9 = 3^2, \\dots, 100 = 10^2$.',
                '**Write set-builder rule**\n$\\{x : x = n^2, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 10\\}$.',
              ],
              answer: '$\\{x : x = n^2, \\; n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 10\\}$',
            },
          ],
        },
        {
          id: '1-1-5',
          number: '5',
          question:
            'List all the elements of the following sets:\n(i) $A = \\{x : x \\text{ is an odd natural number}\\}$\n(ii) $B = \\{x : x \\text{ is an integer}, -\\frac{1}{2} < x < \\frac{9}{2}\\}$\n(iii) $C = \\{x : x \\text{ is an integer}, x^2 \\le 4\\}$\n(iv) $D = \\{x : x \\text{ is a letter in the word } \\text{LOYAL}\\}$\n(v) $E = \\{x : x \\text{ is a month of a year not having } 31 \\text{ days}\\}$\n(vi) $F = \\{x : x \\text{ is a consonant in the English alphabet which precedes } k\\}$.',
          steps: [
            '**Part (i)**\n$A = \\{1, 3, 5, 7, 9, \\dots\\}$.',
            '**Part (ii)**\nSince $-0.5 < x < 4.5$ and $x \\in \\mathbb{Z}$, $B = \\{0, 1, 2, 3, 4\\}$.',
            '**Part (iii)**\n$$\n\\begin{gathered}\nx^2 \\le 4 \\\\\n-2 \\le x \\le 2\n\\end{gathered}\n$$\nTherefore, $C = \\{-2, -1, 0, 1, 2\\}$.',
            '**Part (iv)**\nUnique letters of LOYAL: $D = \\{\\text{L, O, Y, A}\\}$.',
            '**Part (v)**\nMonths with $28/29$ or $30$ days:\n$$E = \\{\\text{February, April, June, September, November}\\}$$',
            '**Part (vi)**\nAlphabet before $k$ excluding vowels $a, e, i$:\n$$F = \\{\\text{b, c, d, f, g, h, j}\\}$$',
          ],
          answer: '(i) $\\{1,3,5,\\dots\\}$, (ii) $\\{0,1,2,3,4\\}$, (iii) $\\{-2,-1,0,1,2\\}$, (iv) $\\{\\text{L,O,Y,A}\\}$, (v) $\\{\\text{Feb,Apr,Jun,Sep,Nov}\\}$, (vi) $\\{\\text{b,c,d,f,g,h,j}\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'List all elements of $A = \\{x : x \\text{ is an odd natural number}\\}$.',
              steps: [
                '**Identify odd positive integers**\nNatural numbers not divisible by $2$ are $1, 3, 5, 7, 9, \\dots$',
                '**Write in roster form**\n$A = \\{1, 3, 5, 7, 9, \\dots\\}$.',
              ],
              answer: '$A = \\{1, 3, 5, 7, 9, \\dots\\}$',
            },
            {
              label: '(ii)',
              prompt: 'List all elements of $B = \\{x : x \\text{ is an integer}, -\\frac{1}{2} < x < \\frac{9}{2}\\}$.',
              steps: [
                '**Convert bounds to decimals**\n$-\\frac{1}{2} = -0.5$ and $\\frac{9}{2} = 4.5$.',
                '**Pick all integers satisfying $-0.5 < x < 4.5$**\n$B = \\{0, 1, 2, 3, 4\\}$.',
              ],
              answer: '$B = \\{0, 1, 2, 3, 4\\}$',
            },
            {
              label: '(iii)',
              prompt: 'List all elements of $C = \\{x : x \\text{ is an integer}, x^2 \\le 4\\}$.',
              steps: [
                '**Solve $x^2 \\le 4$**\nTaking square roots gives $-2 \\le x \\le 2$.',
                '**List integers in $[-2, 2]$**\n$C = \\{-2, -1, 0, 1, 2\\}$.',
              ],
              answer: '$C = \\{-2, -1, 0, 1, 2\\}$',
            },
            {
              label: '(iv)',
              prompt: 'List all elements of $D = \\{x : x \\text{ is a letter in the word } \\text{LOYAL}\\}$.',
              steps: [
                '**Extract distinct letters**\nLetters in LOYAL are L, O, Y, A, L; drop duplicate L.',
                '**Write roster form**\n$D = \\{\\text{L, O, Y, A}\\}$.',
              ],
              answer: '$D = \\{\\text{L, O, Y, A}\\}$',
            },
            {
              label: '(v)',
              prompt: 'List all elements of $E = \\{x : x \\text{ is a month of a year not having } 31 \\text{ days}\\}$.',
              steps: [
                '**Check days in each month**\nMonths with $31$ days are Jan, Mar, May, Jul, Aug, Oct, Dec.',
                '**Collect the remaining months ($28/29$ or $30$ days)**\n$E = \\{\\text{February, April, June, September, November}\\}$.',
              ],
              answer: '$E = \\{\\text{February, April, June, September, November}\\}$',
            },
            {
              label: '(vi)',
              prompt: 'List all elements of $F = \\{x : x \\text{ is a consonant in the English alphabet which precedes } k\\}$.',
              steps: [
                '**List letters before $k$**\n$a, b, c, d, e, f, g, h, i, j$.',
                '**Remove vowels $a, e, i$**\n$F = \\{\\text{b, c, d, f, g, h, j}\\}$.',
              ],
              answer: '$F = \\{\\text{b, c, d, f, g, h, j}\\}$',
            },
          ],
        },
        {
          id: '1-1-6',
          number: '6',
          question:
            'Match each of the set on the left in the roster form with the same set on the right described in set-builder form:\n(i) $\\{1, 2, 3, 6\\}$ — (a) $\\{x : x \\text{ is a prime number and a divisor of } 6\\}$\n(ii) $\\{2, 3\\}$ — (b) $\\{x : x \\text{ is an odd natural number less than } 10\\}$\n(iii) $\\{\\text{M, A, T, H, E, I, C, S}\\}$ — (c) $\\{x : x \\text{ is a natural number and divisor of } 6\\}$\n(iv) $\\{1, 3, 5, 7, 9\\}$ — (d) $\\{x : x \\text{ is a letter of the word MATHEMATICS}\\}$.',
          steps: [
            'All natural divisors of $6$ are $1, 2, 3, 6 \\implies$ (i) matches (c).',
            'Among divisors of $6$, only $2$ and $3$ are prime $\\implies$ (ii) matches (a).',
            'Unique letters of MATHEMATICS $\\implies$ (iii) matches (d).',
            'Odd natural numbers less than $10$ are $1, 3, 5, 7, 9 \\implies$ (iv) matches (b).',
          ],
          answer: '(i) $\\leftrightarrow$ (c), (ii) $\\leftrightarrow$ (a), (iii) $\\leftrightarrow$ (d), (iv) $\\leftrightarrow$ (b)',
          subParts: [
            {
              label: '(i)',
              prompt: 'Match $\\{1, 2, 3, 6\\}$ with its set-builder description.',
              steps: [
                '**Inspect properties of $1, 2, 3, 6$**\nAll four numbers are natural numbers that divide $6$ ($6/1=6, 6/2=3, 6/3=2, 6/6=1$), and $1$ and $6$ are not prime.',
                '**Match with right-hand column**\nMatches (c): $\\{x : x \\text{ is a natural number and divisor of } 6\\}$.',
              ],
              answer: '(i) $\\leftrightarrow$ (c)',
            },
            {
              label: '(ii)',
              prompt: 'Match $\\{2, 3\\}$ with its set-builder description.',
              steps: [
                '**Inspect properties of $2, 3$**\nBoth $2$ and $3$ are prime numbers that divide $6$ ($6 = 2 \\times 3$).',
                '**Match with right-hand column**\nMatches (a): $\\{x : x \\text{ is a prime number and a divisor of } 6\\}$.',
              ],
              answer: '(ii) $\\leftrightarrow$ (a)',
            },
            {
              label: '(iii)',
              prompt: 'Match $\\{\\text{M, A, T, H, E, I, C, S}\\}$ with its set-builder description.',
              steps: [
                '**Inspect elements**\nThese are the $8$ distinct letters of the word MATHEMATICS.',
                '**Match with right-hand column**\nMatches (d): $\\{x : x \\text{ is a letter of the word MATHEMATICS}\\}$.',
              ],
              answer: '(iii) $\\leftrightarrow$ (d)',
            },
            {
              label: '(iv)',
              prompt: 'Match $\\{1, 3, 5, 7, 9\\}$ with its set-builder description.',
              steps: [
                '**Inspect elements**\n$1, 3, 5, 7, 9$ are all the positive odd numbers strictly less than $10$.',
                '**Match with right-hand column**\nMatches (b): $\\{x : x \\text{ is an odd natural number less than } 10\\}$.',
              ],
              answer: '(iv) $\\leftrightarrow$ (b)',
            },
          ],
        },
      ],
    },
    {
      id: '1-2',
      label: 'Ex 1.2',
      title: 'Exercise 1.2',
      topicSummary: 'Null sets, finite vs infinite sets, and equality of sets (All 6 Questions)',
      questions: [
        {
          id: '1-2-1',
          number: '1',
          question:
            'Which of the following are examples of the null set?\n(i) Set of odd natural numbers divisible by $2$.\n(ii) Set of even prime numbers.\n(iii) $\\{x : x \\text{ is a natural number}, x < 5 \\text{ and } x > 7\\}$.\n(iv) $\\{y : y \\text{ is a point common to any two parallel lines}\\}$.',
          steps: [
            '**Part (i)**\nEvery odd number leaves remainder $1$ when divided by $2$, so none is divisible by $2 \\implies$ Null set.',
            '**Part (ii)**\n$2$ is both even and prime, so the set is $\\{2\\} \\implies$ Not a null set.',
            '**Part (iii)**\nNo real number can simultaneously satisfy $x < 5$ and $x > 7 \\implies$ Null set.',
            '**Part (iv)**\nParallel lines in a plane never intersect, so they share no point $\\implies$ Null set.',
          ],
          answer: '(i), (iii), and (iv) are null sets.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Set of odd natural numbers divisible by $2$.',
              steps: [
                '**Test divisibility by $2$**\nAn odd natural number leaves remainder $1$ when divided by $2$, so no odd number is divisible by $2$.',
                '**Conclude**\nThe set contains zero elements, so it is a null set.',
              ],
              answer: 'Null set',
            },
            {
              label: '(ii)',
              prompt: 'Set of even prime numbers.',
              steps: [
                '**Search for an even prime**\n$2$ is divisible by $2$ (even) and has exactly two divisors ($1$ and $2$, so prime).',
                '**Conclude**\nThe set is $\\{2\\}$, which has $1$ element, so it is NOT a null set.',
              ],
              answer: 'Not a null set (contains $2$)',
            },
            {
              label: '(iii)',
              prompt: '$\\{x : x \\text{ is a natural number}, x < 5 \\text{ and } x > 7\\}$.',
              steps: [
                '**Check both inequalities simultaneously**\nNo number can be strictly less than $5$ and simultaneously strictly greater than $7$.',
                '**Conclude**\nNo such $x$ exists, so the set is a null set.',
              ],
              answer: 'Null set',
            },
            {
              label: '(iv)',
              prompt: '$\\{y : y \\text{ is a point common to any two parallel lines}\\}$.',
              steps: [
                '**Recall property of parallel lines**\nTwo distinct parallel lines in a plane maintain constant perpendicular distance and never intersect.',
                '**Conclude**\nThere is no common point, so the set is a null set.',
              ],
              answer: 'Null set',
            },
          ],
        },
        {
          id: '1-2-2',
          number: '2',
          question:
            'Which of the following sets are finite or infinite?\n(i) The set of months of a year.\n(ii) $\\{1, 2, 3, \\dots\\}$\n(iii) $\\{1, 2, 3, \\dots, 99, 100\\}$\n(iv) The set of positive integers greater than $100$.\n(v) The set of prime numbers less than $99$.',
          steps: [
            '**Part (i)**\nContains $12$ months $\\implies$ Finite.',
            '**Part (ii)**\nContinues endlessly without upper bound $\\implies$ Infinite.',
            '**Part (iii)**\nContains $100$ natural numbers $\\implies$ Finite.',
            '**Part (iv)**\n$\\{101, 102, 103, \\dots\\}$ has infinitely many integers $\\implies$ Infinite.',
            '**Part (v)**\nPrimes less than $99$ ($2, 3, 5, \\dots, 97$) form a bounded set of $25$ primes $\\implies$ Finite.',
          ],
          answer: '(i) Finite, (ii) Infinite, (iii) Finite, (iv) Infinite, (v) Finite',
          subParts: [
            {
              label: '(i)',
              prompt: 'The set of months of a year.',
              steps: [
                '**Count elements**\nThere are exactly $12$ months in a year (January to December).',
                '**Classify**\nSince the element count is finite ($12$), it is a finite set.',
              ],
              answer: 'Finite set',
            },
            {
              label: '(ii)',
              prompt: '$\\{1, 2, 3, \\dots\\}$.',
              steps: [
                '**Examine upper bound**\nThe ellipsis ($\\dots$) indicates natural numbers continuing endlessly without a largest element.',
                '**Classify**\nBecause elements cannot be exhaustively counted, it is an infinite set.',
              ],
              answer: 'Infinite set',
            },
            {
              label: '(iii)',
              prompt: '$\\{1, 2, 3, \\dots, 99, 100\\}$.',
              steps: [
                '**Count elements**\nThe set starts at $1$ and terminates at $100$, containing $100$ elements.',
                '**Classify**\nSince the count stops at $100$, it is a finite set.',
              ],
              answer: 'Finite set',
            },
            {
              label: '(iv)',
              prompt: 'The set of positive integers greater than $100$.',
              steps: [
                '**List elements**\n$\\{101, 102, 103, \\dots\\}$ has no upper limit.',
                '**Classify**\nUncountably endless list $\\implies$ Infinite set.',
              ],
              answer: 'Infinite set',
            },
            {
              label: '(v)',
              prompt: 'The set of prime numbers less than $99$.',
              steps: [
                '**Check bounds**\nAll primes in this set lie between $2$ and $97$ inclusive (there are $25$ such primes).',
                '**Classify**\nBounded list with fixed count $\\implies$ Finite set.',
              ],
              answer: 'Finite set',
            },
          ],
        },
        {
          id: '1-2-3',
          number: '3',
          question:
            'State whether each of the following set is finite or infinite:\n(i) The set of lines which are parallel to the $x$-axis.\n(ii) The set of letters in the English alphabet.\n(iii) The set of numbers which are multiples of $5$.\n(iv) The set of animals living on the earth.\n(v) The set of circles passing through the origin $(0,0)$.',
          steps: [
            '**Part (i)**\nFor every real $c$, $y = c$ is a line parallel to the $x$-axis $\\implies$ Infinite.',
            '**Part (ii)**\nThere are exactly $26$ letters $\\implies$ Finite.',
            '**Part (iii)**\nMultiples $\\{\\dots, -5, 0, 5, 10, \\dots\\}$ never terminate $\\implies$ Infinite.',
            '**Part (iv)**\nThough huge, the living animal population is countable and bounded $\\implies$ Finite.',
            '**Part (v)**\nAny centre $(h, k) \\neq (0, 0)$ yields a circle through $(0, 0)$ with $r = \\sqrt{h^2 + k^2}$ $\\implies$ Infinite.',
          ],
          answer: '(i) Infinite, (ii) Finite, (iii) Infinite, (iv) Finite, (v) Infinite',
          subParts: [
            {
              label: '(i)',
              prompt: 'The set of lines which are parallel to the $x$-axis.',
              steps: [
                '**Form equation of lines parallel to $x$-axis**\nEvery line $y = c$ for any real number $c \\in \\mathbb{R}$ is parallel to the $x$-axis.',
                '**Classify**\nSince $c$ can take infinitely many real values, the set is infinite.',
              ],
              answer: 'Infinite set',
            },
            {
              label: '(ii)',
              prompt: 'The set of letters in the English alphabet.',
              steps: [
                '**Count letters**\nThere are exactly $26$ letters from A to Z.',
                '**Classify**\nExact countable size ($26$) $\\implies$ Finite set.',
              ],
              answer: 'Finite set',
            },
            {
              label: '(iii)',
              prompt: 'The set of numbers which are multiples of $5$.',
              steps: [
                '**Write multiples of $5$**\n$\\{\\dots, -10, -5, 0, 5, 10, 15, \\dots\\}$ continues indefinitely.',
                '**Classify**\nNo largest or smallest multiple exists $\\implies$ Infinite set.',
              ],
              answer: 'Infinite set',
            },
            {
              label: '(iv)',
              prompt: 'The set of animals living on the earth.',
              steps: [
                '**Consider physical population**\nAlthough very large, the number of animals living on Earth at a given time is a definite finite number.',
                '**Classify**\nFinite set.',
              ],
              answer: 'Finite set',
            },
            {
              label: '(v)',
              prompt: 'The set of circles passing through the origin $(0, 0)$.',
              steps: [
                '**Construct circles through $(0, 0)$**\nFor any centre $(h, k) \\neq (0, 0)$, the circle $(x - h)^2 + (y - k)^2 = h^2 + k^2$ passes through $(0, 0)$.',
                '**Classify**\nSince there are infinitely many centres $(h, k)$, the set is infinite.',
              ],
              answer: 'Infinite set',
            },
          ],
        },
        {
          id: '1-2-4',
          number: '4',
          question:
            'In the following, state whether $A = B$ or not:\n(i) $A = \\{a, b, c, d\\}, \\; B = \\{d, c, b, a\\}$\n(ii) $A = \\{4, 8, 12, 16\\}, \\; B = \\{8, 4, 16, 18\\}$\n(iii) $A = \\{2, 4, 6, 8, 10\\}, \\; B = \\{x : x \\text{ is positive even integer and } x \\le 10\\}$\n(iv) $A = \\{x : x \\text{ is a multiple of } 10\\}, \\; B = \\{10, 15, 20, 25, 30, \\dots\\}$.',
          steps: [
            '**Part (i)**\nOrder of elements does not affect set equality: $A = B$.',
            '**Part (ii)**\n$12 \\in A$ while $12 \\notin B$, so $A \\neq B$.',
            '**Part (iii)**\nRoster form of $B$ is $\\{2, 4, 6, 8, 10\\}$, which matches $A$ identically: $A = B$.',
            '**Part (iv)**\n$15 \\in B$ is not a multiple of $10$, so:\n$$\n\\begin{gathered}\n15 \\notin A \\\\\nA \\neq B\n\\end{gathered}\n$$',
          ],
          answer: '(i) $A = B$, (ii) $A \\neq B$, (iii) $A = B$, (iv) $A \\neq B$',
          subParts: [
            {
              label: '(i)',
              prompt: 'State whether $A = B$: $A = \\{a, b, c, d\\}, \\; B = \\{d, c, b, a\\}$.',
              steps: [
                '**Compare elements ignoring order**\n$A$ contains $a, b, c, d$ and $B$ contains $d, c, b, a$. Every element of $A$ is in $B$ and vice versa.',
                '**Conclude**\nOrder does not matter in a set, so $A = B$.',
              ],
              answer: '$A = B$',
            },
            {
              label: '(ii)',
              prompt: 'State whether $A = B$: $A = \\{4, 8, 12, 16\\}, \\; B = \\{8, 4, 16, 18\\}$.',
              steps: [
                '**Compare elements**\nLook for an element belonging to one set but not the other: $12 \\in A$, whereas $12 \\notin B$.',
                '**Conclude**\nSince the two sets do not contain identical elements, $A \\neq B$.',
              ],
              answer: '$A \\neq B$',
            },
            {
              label: '(iii)',
              prompt: 'State whether $A = B$: $A = \\{2, 4, 6, 8, 10\\}, \\; B = \\{x : x \\text{ is positive even integer and } x \\le 10\\}$.',
              steps: [
                '**Convert $B$ to roster form**\nPositive even integers $\\le 10$ are $2, 4, 6, 8, 10$, so $B = \\{2, 4, 6, 8, 10\\}$.',
                '**Compare with $A$**\nBoth sets have the exact same elements, so $A = B$.',
              ],
              answer: '$A = B$',
            },
            {
              label: '(iv)',
              prompt: 'State whether $A = B$: $A = \\{x : x \\text{ is a multiple of } 10\\}, \\; B = \\{10, 15, 20, 25, 30, \\dots\\}$.',
              steps: [
                '**Check an element of $B$ against $A$**\n$A = \\{10, 20, 30, 40, \\dots\\}$. Notice $15 \\in B$ is NOT a multiple of $10$, so $15 \\notin A$.',
                '**Conclude**\nTherefore $A \\neq B$.',
              ],
              answer: '$A \\neq B$',
            },
          ],
        },
        {
          id: '1-2-5',
          number: '5',
          question:
            'Are the following pair of sets equal? Give reasons.\n(i) $A = \\{2, 3\\}, \\; B = \\{x : x \\text{ is solution of } x^2 + 5x + 6 = 0\\}$\n(ii) $A = \\{x : x \\text{ is a letter in the word FOLLOW}\\}, \\; B = \\{y : y \\text{ is a letter in the word WOLF}\\}$.',
          steps: [
            '**Part (i)**\nSolve:\n$$\n\\begin{aligned}\nx^2 + 5x + 6 &= 0 \\\\\n(x + 2)(x + 3) &= 0 \\\\\nB &= \\{-2, -3\\}\n\\end{aligned}\n$$\nSince $2 \\in A$ and $2 \\notin B$, $A \\neq B$.',
            '**Part (ii)**\nDistinct letters in FOLLOW give $A = \\{\\text{F, O, L, W}\\}$; distinct letters in WOLF give $B = \\{\\text{W, O, L, F}\\}$. Exact same elements, so $A = B$.',
          ],
          answer: '(i) Not equal, (ii) Equal',
          subParts: [
            {
              label: '(i)',
              prompt: 'Are $A = \\{2, 3\\}$ and $B = \\{x : x \\text{ is solution of } x^2 + 5x + 6 = 0\\}$ equal?',
              steps: [
                '**Solve quadratic equation for $B$**\n$$x^2 + 5x + 6 = 0 \\implies (x + 2)(x + 3) = 0 \\implies x = -2, -3$$\nSo $B = \\{-2, -3\\}$.',
                '**Compare with $A = \\{2, 3\\}$**\nSince $2 \\in A$ and $2 \\notin B$, $A \\neq B$.',
              ],
              answer: 'Not equal ($A \\neq B$)',
            },
            {
              label: '(ii)',
              prompt: 'Are $A = \\{x : x \\text{ is a letter in the word FOLLOW}\\}$ and $B = \\{y : y \\text{ is a letter in the word WOLF}\\}$ equal?',
              steps: [
                '**Write both sets in roster form**\nRemoving duplicate letters: $A = \\{\\text{F, O, L, W}\\}$ and $B = \\{\\text{W, O, L, F}\\}$.',
                '**Compare elements**\nEvery letter in $A$ is in $B$ and vice versa, so $A = B$.',
              ],
              answer: 'Equal ($A = B$)',
            },
          ],
        },
        {
          id: '1-2-6',
          number: '6',
          question:
            'From the sets given below, select equal sets: $A = \\{2, 4, 8, 12\\}, B = \\{1, 2, 3, 4\\}, C = \\{4, 8, 12, 14\\}, D = \\{3, 1, 4, 2\\}, E = \\{-1, 1\\}, F = \\{0, a\\}, G = \\{1, -1\\}, H = \\{0, 1\\}$.',
          steps: [
            '**Check cardinalities and elements**\n$B = \\{1, 2, 3, 4\\}$ and $D = \\{3, 1, 4, 2\\}$ contain the exact same four numbers.',
            'Similarly, $E = \\{-1, 1\\}$ and $G = \\{1, -1\\}$ contain the exact same two elements.',
            'No other pair shares identical elements ($2 \\in A$ is absent in $C$; $a \\in F$ vs $1 \\in H$).',
          ],
          answer: '$B = D$ and $E = G$',
        },
      ],
    },
    {
      id: '1-3',
      label: 'Ex 1.3',
      title: 'Exercise 1.3',
      topicSummary: 'Subsets, universal sets, and intervals (All 8 Rationalised Questions)',
      questions: [
        {
          id: '1-3-1',
          number: '1',
          question:
            'Make correct statements by filling in the symbols $\\subset$ or $\\not\\subset$:\n(i) $\\{2, 3, 4\\} \\dots \\{1, 2, 3, 4, 5\\}$\n(ii) $\\{a, b, c\\} \\dots \\{b, c, d\\}$\n(iii) $\\{x : x \\text{ is a student of Class XI of your school}\\} \\dots \\{x : x \\text{ is student of your school}\\}$\n(iv) $\\{x : x \\text{ is a circle in the plane}\\} \\dots \\{x : x \\text{ is a circle in the same plane with radius } 1 \\text{ unit}\\}$\n(v) $\\{x : x \\text{ is a triangle in a plane}\\} \\dots \\{x : x \\text{ is a rectangle in the plane}\\}$\n(vi) $\\{x : x \\text{ is an equilateral triangle in a plane}\\} \\dots \\{x : x \\text{ is a triangle in the same plane}\\}$\n(vii) $\\{x : x \\text{ is an even natural number}\\} \\dots \\{x : x \\text{ is an integer}\\}$.',
          steps: [
            '**Part (i)**\nEvery element $2, 3, 4$ belongs to:\n$$\n\\begin{gathered}\n\\{1, 2, 3, 4, 5\\} \\\\\n\\subset\n\\end{gathered}\n$$',
            '**Part (ii)**\nElement $a$ is not in:\n$$\n\\begin{gathered}\n\\{b, c, d\\} \\\\\n\\not\\subset\n\\end{gathered}\n$$',
            '**Part (iii)**\nEvery Class XI student is a student of the school:\n$$\\subset$$',
            '**Part (iv)**\nA circle of radius $2$ is in the first set, not in the radius-$1$ set:\n$$\\not\\subset$$',
            '**Part (v)**\nTriangles ($3$ sides) are not rectangles ($4$ sides):\n$$\\not\\subset$$',
            '**Part (vi)**\nEvery equilateral triangle is a triangle:\n$$\\subset$$',
            '**Part (vii)**\nEven natural numbers $\\{2, 4, 6, \\dots\\}$ are integers:\n$$\\subset$$',
          ],
          answer: '(i) $\\subset$, (ii) $\\not\\subset$, (iii) $\\subset$, (iv) $\\not\\subset$, (v) $\\not\\subset$, (vi) $\\subset$, (vii) $\\subset$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{2, 3, 4\\} \\dots \\{1, 2, 3, 4, 5\\}$.',
              steps: [
                '**Check each element of left set**\n$2, 3, 4$ are all present in $\\{1, 2, 3, 4, 5\\}$.',
                '**Insert symbol**\n$\\{2, 3, 4\\} \\subset \\{1, 2, 3, 4, 5\\}$.',
              ],
              answer: '$\\subset$',
            },
            {
              label: '(ii)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{a, b, c\\} \\dots \\{b, c, d\\}$.',
              steps: [
                '**Check each element of left set**\nElement $a \\in \\{a, b, c\\}$, but $a \\notin \\{b, c, d\\}$.',
                '**Insert symbol**\n$\\{a, b, c\\} \\not\\subset \\{b, c, d\\}$.',
              ],
              answer: '$\\not\\subset$',
            },
            {
              label: '(iii)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{x : x \\text{ is a student of Class XI of your school}\\} \\dots \\{x : x \\text{ is student of your school}\\}$.',
              steps: [
                '**Check containment**\nEvery student of Class XI in your school is automatically a student of your school.',
                '**Insert symbol**\n$\\subset$',
              ],
              answer: '$\\subset$',
            },
            {
              label: '(iv)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{x : x \\text{ is a circle in the plane}\\} \\dots \\{x : x \\text{ is a circle in the same plane with radius } 1 \\text{ unit}\\}$.',
              steps: [
                '**Look for a counterexample**\nA circle of radius $2$ units belongs to the left set, but does NOT have radius $1$ unit.',
                '**Insert symbol**\n$\\not\\subset$',
              ],
              answer: '$\\not\\subset$',
            },
            {
              label: '(v)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{x : x \\text{ is a triangle in a plane}\\} \\dots \\{x : x \\text{ is a rectangle in the plane}\\}$.',
              steps: [
                '**Compare geometric shapes**\nTriangles have $3$ sides whereas rectangles have $4$ sides, so no triangle is a rectangle.',
                '**Insert symbol**\n$\\not\\subset$',
              ],
              answer: '$\\not\\subset$',
            },
            {
              label: '(vi)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{x : x \\text{ is an equilateral triangle in a plane}\\} \\dots \\{x : x \\text{ is a triangle in the same plane}\\}$.',
              steps: [
                '**Check containment**\nEvery equilateral triangle is a $3$-sided polygon, i.e., a triangle in the same plane.',
                '**Insert symbol**\n$\\subset$',
              ],
              answer: '$\\subset$',
            },
            {
              label: '(vii)',
              prompt: 'Fill $\\subset$ or $\\not\\subset$: $\\{x : x \\text{ is an even natural number}\\} \\dots \\{x : x \\text{ is an integer}\\}$.',
              steps: [
                '**Check containment**\nEven natural numbers $\\{2, 4, 6, \\dots\\}$ are all integers.',
                '**Insert symbol**\n$\\subset$',
              ],
              answer: '$\\subset$',
            },
          ],
        },
        {
          id: '1-3-2',
          number: '2',
          question:
            'Examine whether the following statements are true or false:\n(i) $\\{a, b\\} \\not\\subset \\{b, c, a\\}$\n(ii) $\\{a, e\\} \\subset \\{x : x \\text{ is a vowel in the English alphabet}\\}$\n(iii) $\\{1, 2, 3\\} \\subset \\{1, 3, 5\\}$\n(iv) $\\{a\\} \\subset \\{a, b, c\\}$\n(v) $\\{a\\} \\in \\{a, b, c\\}$\n(vi) $\\{x : x \\text{ is an even natural number less than } 6\\} \\subset \\{x : x \\text{ is a natural number which divides } 36\\}$.',
          steps: [
            '**Part (i)**\nFalse: both $a, b$ are in $\\{b, c, a\\}$, so $\\{a, b\\} \\subset \\{b, c, a\\}$.',
            '**Part (ii)**\nTrue: both $a$ and $e$ are vowels.',
            '**Part (iii)**\nFalse: $2 \\in \\{1, 2, 3\\}$ but $2 \\notin \\{1, 3, 5\\}$.',
            '**Part (iv)**\nTrue: $a \\in \\{a, b, c\\}$.',
            '**Part (v)**\nFalse: $a \\in \\{a, b, c\\}$, whereas $\\{a\\}$ is a subset, not an element.',
            '**Part (vi)**\nTrue: $\\{2, 4\\} \\subset \\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$.',
          ],
          answer: '(i) False, (ii) True, (iii) False, (iv) True, (v) False, (vi) True',
          subParts: [
            {
              label: '(i)',
              prompt: 'True or False: $\\{a, b\\} \\not\\subset \\{b, c, a\\}$.',
              steps: [
                '**Check each element of $\\{a, b\\}$**\nBoth $a$ and $b$ belong to $\\{b, c, a\\}$.',
                '**Conclude**\nHence $\\{a, b\\} \\subset \\{b, c, a\\}$, so the statement $\\not\\subset$ is False.',
              ],
              answer: 'False',
            },
            {
              label: '(ii)',
              prompt: 'True or False: $\\{a, e\\} \\subset \\{x : x \\text{ is a vowel in the English alphabet}\\}$.',
              steps: [
                '**List vowels**\nEnglish vowels are $\\{a, e, i, o, u\\}$.',
                '**Check containment**\nBoth $a$ and $e$ are in $\\{a, e, i, o, u\\}$, so the statement is True.',
              ],
              answer: 'True',
            },
            {
              label: '(iii)',
              prompt: 'True or False: $\\{1, 2, 3\\} \\subset \\{1, 3, 5\\}$.',
              steps: [
                '**Check elements**\nElement $2 \\in \\{1, 2, 3\\}$, whereas $2 \\notin \\{1, 3, 5\\}$.',
                '**Conclude**\nTherefore $\\{1, 2, 3\\} \\not\\subset \\{1, 3, 5\\}$, so the statement is False.',
              ],
              answer: 'False',
            },
            {
              label: '(iv)',
              prompt: 'True or False: $\\{a\\} \\subset \\{a, b, c\\}$.',
              steps: [
                '**Check element of $\\{a\\}$**\nThe sole element of $\\{a\\}$ is $a$, and $a \\in \\{a, b, c\\}$.',
                '**Conclude**\nHence $\\{a\\}$ is a subset of $\\{a, b, c\\}$: True.',
              ],
              answer: 'True',
            },
            {
              label: '(v)',
              prompt: 'True or False: $\\{a\\} \\in \\{a, b, c\\}$.',
              steps: [
                '**List elements of $\\{a, b, c\\}$**\nThe elements are $a, b, c$ — none of them is the set $\\{a\\}$.',
                '**Conclude**\nRemember $\\{a\\} \\subset \\{a, b, c\\}$, not $\\in$. So False.',
              ],
              answer: 'False',
            },
            {
              label: '(vi)',
              prompt: 'True or False: $\\{x : x \\text{ is an even natural number less than } 6\\} \\subset \\{x : x \\text{ is a natural number which divides } 36\\}$.',
              steps: [
                '**Write both sets in roster form**\nLeft set $= \\{2, 4\\}$; Right set (divisors of $36$) $= \\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$.',
                '**Check containment**\nBoth $2$ and $4$ belong to the right set, so the statement is True.',
              ],
              answer: 'True',
            },
          ],
        },
        {
          id: '1-3-3',
          number: '3',
          question:
            'Let $A = \\{1, 2, \\{3, 4\\}, 5\\}$. Which of the following statements are incorrect and why?\n(i) $\\{3, 4\\} \\subset A$  (ii) $\\{3, 4\\} \\in A$  (iii) $\\{\\{3, 4\\}\\} \\subset A$  (iv) $1 \\in A$  (v) $1 \\subset A$  (vi) $\\{1, 2, 5\\} \\subset A$  (vii) $\\{1, 2, 5\\} \\in A$  (viii) $\\{1, 2, 3\\} \\subset A$  (ix) $\\emptyset \\in A$  (x) $\\emptyset \\subset A$  (xi) $\\{\\emptyset\\} \\subset A$.',
          steps: [
            '**List the four elements of $A$**\n$1$, $2$, $\\{3, 4\\}$, and $5$. Note $3 \\notin A$ and $4 \\notin A$.',
            '**Incorrect**\n(i) $\\{3, 4\\}$ is an element of $A$, not a subset; (v) $1$ is an element, not a set; (vii) $\\{1, 2, 5\\}$ is a subset, not an element; (viii) $3 \\notin A$; (ix) $\\emptyset$ is not listed inside $A$; (xi) since $\\emptyset \\notin A$, $\\{\\emptyset\\} \\not\\subset A$.',
            '**Correct**\n(ii), (iii), (iv), (vi), and (x).',
          ],
          answer: 'Correct: (ii), (iii), (iv), (vi), (x); Incorrect: (i), (v), (vii), (viii), (ix), (xi)',
          subParts: [
            {
              label: '(i)',
              prompt: 'Is $\\{3, 4\\} \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              given: 'Elements of $A$ are $1$, $2$, $\\{3, 4\\}$, and $5$. Note $3 \\notin A$ and $4 \\notin A$.',
              steps: [
                '**Check elements of $\\{3, 4\\}$**\nFor $\\{3, 4\\} \\subset A$ to hold, both $3$ and $4$ must individually be elements of $A$.',
                '**Verify in $A$**\nHere $\\{3, 4\\}$ is a single element of $A$, not $3$ and $4$ separately. So this is incorrect.',
              ],
              answer: 'Incorrect (since $3, 4 \\notin A$; $\\{3, 4\\}$ is an element of $A$).',
            },
            {
              label: '(ii)',
              prompt: 'Is $\\{3, 4\\} \\in A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check elements listed in $A$**\n$A$ explicitly contains the set $\\{3, 4\\}$ as its third element.',
                '**Conclude**\nTherefore $\\{3, 4\\} \\in A$ is correct.',
              ],
              answer: 'Correct',
            },
            {
              label: '(iii)',
              prompt: 'Is $\\{\\{3, 4\\}\\} \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check the element of $\\{\\{3, 4\\}\\}$**\nIts sole element is $\\{3, 4\\}$.',
                '**Verify in $A$**\nSince $\\{3, 4\\} \\in A$, wrapping it in braces gives a valid subset $\\{\\{3, 4\\}\\} \\subset A$.',
              ],
              answer: 'Correct',
            },
            {
              label: '(iv)',
              prompt: 'Is $1 \\in A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check elements of $A$**\n$1$ is listed directly as an element of $A$.',
                '**Conclude**\n$1 \\in A$ is correct.',
              ],
              answer: 'Correct',
            },
            {
              label: '(v)',
              prompt: 'Is $1 \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Compare element vs subset notation**\n$1$ is a number (element of $A$), whereas $\\subset$ is only defined between two sets.',
                '**Conclude**\nAn element cannot be a subset of a set, so $1 \\subset A$ is incorrect.',
              ],
              answer: 'Incorrect ($1$ is an element, not a set; $\\{1\\} \\subset A$ would be correct).',
            },
            {
              label: '(vi)',
              prompt: 'Is $\\{1, 2, 5\\} \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check every element of $\\{1, 2, 5\\}$**\n$1 \\in A$, $2 \\in A$, and $5 \\in A$.',
                '**Conclude**\nEvery element belongs to $A$, so $\\{1, 2, 5\\} \\subset A$ is correct.',
              ],
              answer: 'Correct',
            },
            {
              label: '(vii)',
              prompt: 'Is $\\{1, 2, 5\\} \\in A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check if the set $\\{1, 2, 5\\}$ is listed inside $A$**\nThe four elements of $A$ are $1, 2, \\{3, 4\\}, 5$; the set $\\{1, 2, 5\\}$ is not an element of $A$.',
                '**Conclude**\n$\\{1, 2, 5\\} \\in A$ is incorrect.',
              ],
              answer: 'Incorrect ($\\{1, 2, 5\\}$ is a subset of $A$, not an element).',
            },
            {
              label: '(viii)',
              prompt: 'Is $\\{1, 2, 3\\} \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check element $3$**\n$1 \\in A$ and $2 \\in A$, but $3$ by itself is NOT an element of $A$ (only $\\{3, 4\\}$ is).',
                '**Conclude**\nSince $3 \\notin A$, $\\{1, 2, 3\\} \\subset A$ is incorrect.',
              ],
              answer: 'Incorrect ($3 \\notin A$).',
            },
            {
              label: '(ix)',
              prompt: 'Is $\\emptyset \\in A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check elements of $A$**\n$\emptyset$ is not one of the four elements $1, 2, \\{3, 4\\}, 5$ in $A$.',
                '**Conclude**\n$\\emptyset \\in A$ is incorrect.',
              ],
              answer: 'Incorrect ($\\emptyset$ is not an element of $A$).',
            },
            {
              label: '(x)',
              prompt: 'Is $\\emptyset \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Recall empty set subset theorem**\nThe empty set $\\emptyset$ is a subset of every set.',
                '**Conclude**\nTherefore $\\emptyset \\subset A$ is correct.',
              ],
              answer: 'Correct',
            },
            {
              label: '(xi)',
              prompt: 'Is $\\{\\emptyset\\} \\subset A$ correct for $A = \\{1, 2, \\{3, 4\\}, 5\\}$?',
              steps: [
                '**Check element of $\\{\\emptyset\\}$**\nFor $\\{\\emptyset\\} \\subset A$ to hold, we need $\\emptyset \\in A$.',
                '**Verify in $A$**\nSince $\\emptyset \\notin A$, $\\{\\emptyset\\} \\subset A$ is incorrect.',
              ],
              answer: 'Incorrect ($\\emptyset \\notin A$).',
            },
          ],
        },
        {
          id: '1-3-4',
          number: '4',
          question: 'Write down all the subsets of the following sets: (i) $\\{a\\}$ (ii) $\\{a, b\\}$ (iii) $\\{1, 2, 3\\}$ (iv) $\\emptyset$.',
          steps: [
            'A finite set with $n$ elements has $2^n$ subsets, always starting with $\\emptyset$ and ending with the set itself.',
            '**Part (i)**\n$n=1$: $\\emptyset, \\{a\\}$.',
            '**Part (ii)**\n$n=2$: $\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}$.',
            '**Part (iii)**\n$n=3$: $\\emptyset, \\{1\\}, \\{2\\}, \\{3\\}, \\{1,2\\}, \\{1,3\\}, \\{2,3\\}, \\{1,2,3\\}$.',
            '**Part (iv)**\n$n=0$: $\\emptyset$.',
          ],
          answer: '$2, 4, 8,$ and $1$ subsets respectively as listed.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write down all subsets of $\\{a\\}$.',
              steps: [
                '**Count subsets**\nSince $n = 1$, there are $2^1 = 2$ subsets.',
                '**List subsets**\n$\\emptyset, \\; \\{a\\}$.',
              ],
              answer: '$\\emptyset, \\; \\{a\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Write down all subsets of $\\{a, b\\}$.',
              steps: [
                '**Count subsets**\nSince $n = 2$, there are $2^2 = 4$ subsets.',
                '**List by size ($0, 1, 2$ elements)**\n$\\emptyset, \\; \\{a\\}, \\; \\{b\\}, \\; \\{a, b\\}$.',
              ],
              answer: '$\\emptyset, \\; \\{a\\}, \\; \\{b\\}, \\; \\{a, b\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Write down all subsets of $\\{1, 2, 3\\}$.',
              steps: [
                '**Count subsets**\nSince $n = 3$, there are $2^3 = 8$ subsets.',
                '**List by size ($0, 1, 2, 3$ elements)**\n$\\emptyset, \\; \\{1\\}, \\; \\{2\\}, \\; \\{3\\}, \\; \\{1, 2\\}, \\; \\{1, 3\\}, \\; \\{2, 3\\}, \\; \\{1, 2, 3\\}$.',
              ],
              answer: '$\\emptyset, \\{1\\}, \\{2\\}, \\{3\\}, \\{1,2\\}, \\{1,3\\}, \\{2,3\\}, \\{1,2,3\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Write down all subsets of $\\emptyset$.',
              steps: [
                '**Count subsets**\nSince $n = 0$, there is $2^0 = 1$ subset.',
                '**Identify the only subset**\nThe empty set is its own sole subset: $\\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
          ],
        },
        {
          id: '1-3-6',
          number: '5',
          question:
            'Write the following as intervals (Old Ex 1.3 Q6):\n(i) $\\{x : x \\in \\mathbb{R}, -4 < x \\le 6\\}$  (ii) $\\{x : x \\in \\mathbb{R}, -12 < x < -10\\}$  (iii) $\\{x : x \\in \\mathbb{R}, 0 \\le x < 7\\}$  (iv) $\\{x : x \\in \\mathbb{R}, 3 \\le x \\le 4\\}$.',
          steps: [
            'Strict inequalities ($<$) exclude the endpoint and use parentheses $($ or $)$. Non-strict inequalities ($\\le$) include the endpoint and use brackets $[$ or $]$.',
            '**Part (i)**\n$-4$ excluded, $6$ included:\n$$(-4, 6]$$',
            '**Part (ii)**\nBoth endpoints excluded:\n$$(-12, -10)$$',
            '**Part (iii)**\n$0$ included, $7$ excluded:\n$$[0, 7)$$',
            '**Part (iv)**\nBoth endpoints included:\n$$[3, 4]$$',
          ],
          answer: '(i) $(-4, 6]$, (ii) $(-12, -10)$, (iii) $[0, 7)$, (iv) $[3, 4]$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write $\\{x : x \\in \\mathbb{R}, -4 < x \\le 6\\}$ as an interval.',
              steps: [
                '**Inspect endpoints**\n$-4 < x$ is strict (open bracket `(`), while $x \\le 6$ is inclusive (closed bracket `]`).',
                '**Write interval**\n$(-4, 6]$.',
              ],
              answer: '$(-4, 6]$',
            },
            {
              label: '(ii)',
              prompt: 'Write $\\{x : x \\in \\mathbb{R}, -12 < x < -10\\}$ as an interval.',
              steps: [
                '**Inspect endpoints**\nBoth inequalities are strict ($<$), so both endpoints $-12$ and $-10$ are excluded.',
                '**Write open interval**\n$(-12, -10)$.',
              ],
              answer: '$(-12, -10)$',
            },
            {
              label: '(iii)',
              prompt: 'Write $\\{x : x \\in \\mathbb{R}, 0 \\le x < 7\\}$ as an interval.',
              steps: [
                '**Inspect endpoints**\n$0$ is included ($\\le \\implies [$), while $7$ is excluded ($< \\implies )$).',
                '**Write half-open interval**\n$[0, 7)$.',
              ],
              answer: '$[0, 7)$',
            },
            {
              label: '(iv)',
              prompt: 'Write $\\{x : x \\in \\mathbb{R}, 3 \\le x \\le 4\\}$ as an interval.',
              steps: [
                '**Inspect endpoints**\nBoth inequalities are inclusive ($\\le$), so both $3$ and $4$ are included.',
                '**Write closed interval**\n$[3, 4]$.',
              ],
              answer: '$[3, 4]$',
            },
          ],
        },
        {
          id: '1-3-7',
          number: '6',
          question:
            'Write the following intervals in set-builder form (Old Ex 1.3 Q7):\n(i) $(-3, 0)$  (ii) $[6, 12]$  (iii) $(6, 12]$  (iv) $[-23, 5)$.',
          steps: [
            'Convert parentheses to strict $<$ and square brackets to inclusive $\\le$ over $x \\in \\mathbb{R}$.',
            '**Part (i)**\n$$(-3, 0) = \\{x : x \\in \\mathbb{R}, -3 < x < 0\\}$$',
            '**Part (ii)**\n$$[6, 12] = \\{x : x \\in \\mathbb{R}, 6 \\le x \\le 12\\}$$',
            '**Part (iii)**\n$(6, 12] = \\{x : x \\in \\mathbb{R}, 6 < x \\le 12\\}$ and (iv):\n$$[-23, 5) = \\{x : x \\in \\mathbb{R}, -23 \\le x < 5\\}$$',
          ],
          answer: '(i) $\\{x:-3<x<0\\}$, (ii) $\\{x:6\\le x\\le 12\\}$, (iii) $\\{x:6<x\\le 12\\}$, (iv) $\\{x:-23\\le x<5\\}$ ($x \\in \\mathbb{R}$)',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write $(-3, 0)$ in set-builder form.',
              steps: [
                '**Interpret brackets**\nParentheses `(` and `)` mean both $-3$ and $0$ are excluded ($<$).',
                '**Write set-builder form**\n$\\{x : x \\in \\mathbb{R}, -3 < x < 0\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{R}, -3 < x < 0\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Write $[6, 12]$ in set-builder form.',
              steps: [
                '**Interpret brackets**\nSquare brackets `[` and `]` mean both $6$ and $12$ are included ($\\le$).',
                '**Write set-builder form**\n$\\{x : x \\in \\mathbb{R}, 6 \\le x \\le 12\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{R}, 6 \\le x \\le 12\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Write $(6, 12]$ in set-builder form.',
              steps: [
                '**Interpret brackets**\n`(` excludes $6$ ($6 < x$), while `]` includes $12$ ($x \\le 12$).',
                '**Write set-builder form**\n$\\{x : x \\in \\mathbb{R}, 6 < x \\le 12\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{R}, 6 < x \\le 12\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Write $[-23, 5)$ in set-builder form.',
              steps: [
                '**Interpret brackets**\n`[` includes $-23$ ($-23 \\le x$), while `)` excludes $5$ ($x < 5$).',
                '**Write set-builder form**\n$\\{x : x \\in \\mathbb{R}, -23 \\le x < 5\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{R}, -23 \\le x < 5\\}$',
            },
          ],
        },
        {
          id: '1-3-8',
          number: '7',
          question:
            'What universal set(s) would you propose for each of the following (Old Ex 1.3 Q8): (i) The set of right triangles, (ii) The set of isosceles triangles.',
          steps: [
            'A universal set $U$ must contain every object of the given set as a subset.',
            'Since every right triangle and every isosceles triangle is a triangle in a plane, $U = \\text{set of all triangles in a plane}$ works for both.',
            'More generally, $U = \\text{set of all polygons}$ also serves as a valid universal set.',
          ],
          answer: 'The set of all triangles in a plane (or all polygons).',
          subParts: [
            {
              label: '(i)',
              prompt: 'Propose universal set(s) for the set of right triangles.',
              steps: [
                '**Identify broader geometric family**\nEvery right triangle is a triangle in a plane (and also a polygon in a plane).',
                '**State universal set**\n$U =$ the set of all triangles in a plane (or the set of all polygons in a plane).',
              ],
              answer: 'Set of all triangles in a plane (or all polygons).',
            },
            {
              label: '(ii)',
              prompt: 'Propose universal set(s) for the set of isosceles triangles.',
              steps: [
                '**Identify broader geometric family**\nEvery isosceles triangle belongs to the family of all triangles in a plane.',
                '**State universal set**\n$U =$ the set of all triangles in a plane (or the set of all polygons in a plane).',
              ],
              answer: 'Set of all triangles in a plane (or all polygons).',
            },
          ],
        },
        {
          id: '1-3-9',
          number: '8',
          question:
            'Given the sets $A = \\{1, 3, 5\\}, B = \\{2, 4, 6\\}$ and $C = \\{0, 2, 4, 6, 8\\}$, which of the following may be considered as universal set(s) for all the three sets $A, B$ and $C$ (Old Ex 1.3 Q9)?\n(i) $\\{0, 1, 2, 3, 4, 5, 6\\}$ (ii) $\\emptyset$ (iii) $\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$ (iv) $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$.',
          steps: [
            'A universal set for $A, B, C$ must contain every element of:\n$$A \\cup B \\cup C = \\{0, 1, 2, 3, 4, 5, 6, 8\\}$$',
            'Option (i) misses $8$, option (ii) is empty, and option (iv) misses $0 \\in C$.',
            'Option (iii) contains all elements $0, 1, 2, 3, 4, 5, 6, 8$, so only (iii) is valid.',
          ],
          answer: '(iii) $\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$',
        },
      ],
    },
    {
      id: '1-4',
      label: 'Ex 1.4',
      title: 'Exercise 1.4',
      topicSummary: 'Union, intersection, disjoint sets, and difference of sets (All 12 Questions)',
      questions: [
        {
          id: '1-4-1',
          number: '1',
          question:
            'Find the union of each of the following pairs of sets:\n(i) $X = \\{1, 3, 5\\}, \\; Y = \\{1, 2, 3\\}$\n(ii) $A = \\{a, e, i, o, u\\}, \\; B = \\{a, b, c\\}$\n(iii) $A = \\{x : x \\text{ is a natural number and multiple of } 3\\}, \\; B = \\{x : x \\text{ is a natural number less than } 6\\}$\n(iv) $A = \\{x : x \\text{ is a natural number and } 1 < x \\le 6\\}, \\; B = \\{x : x \\text{ is a natural number and } 6 < x < 10\\}$\n(v) $A = \\{1, 2, 3\\}, \\; B = \\emptyset$.',
          solutionFigure: 'venn-sets-ab',
          steps: [
            '**Part (i)**\nCombine elements of $X$ and $Y$ without repeating: $X \\cup Y = \\{1, 2, 3, 5\\}$.',
            '**Part (ii)**\n$$A \\cup B = \\{a, b, c, e, i, o, u\\}$$',
            '**Part (iii)**\n$A = \\{3, 6, 9, \\dots\\}$ and:\n$$\n\\begin{aligned}\nB &= \\{1, 2, 3, 4, 5\\} \\\\\nA \\cup B &= \\{1, 2, 3, 4, 5, 6, 9, 12, \\dots\\}\n\\end{aligned}\n$$',
            '**Part (iv)**\n$A = \\{2, 3, 4, 5, 6\\}$ and:\n$$\n\\begin{aligned}\nB &= \\{7, 8, 9\\} \\\\\nA \\cup B &= \\{2, 3, 4, 5, 6, 7, 8, 9\\}\n\\end{aligned}\n$$',
            '**Part (v)**\n$$A \\cup \\emptyset = A = \\{1, 2, 3\\}$$',
          ],
          answer: '(i) $\\{1,2,3,5\\}$, (ii) $\\{a,b,c,e,i,o,u\\}$, (iii) $\\{1,2,3,4,5,6,9,\\dots\\}$, (iv) $\\{2,3,4,5,6,7,8,9\\}$, (v) $\\{1,2,3\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $X \\cup Y$ for $X = \\{1, 3, 5\\}$ and $Y = \\{1, 2, 3\\}$.',
              steps: [
                '**Collect all elements of $X$ and $Y$**\nElements in $X$: $1, 3, 5$. Elements in $Y$: $1, 2, 3$.',
                '**Write unique elements in set braces**\n$$X \\cup Y = \\{1, 2, 3, 5\\}$$',
              ],
              answer: '$X \\cup Y = \\{1, 2, 3, 5\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $A \\cup B$ for $A = \\{a, e, i, o, u\\}$ and $B = \\{a, b, c\\}$.',
              steps: [
                '**Combine elements without repeating $a$**\n$a, b, c, e, i, o, u$.',
                '**Write union**\n$$A \\cup B = \\{a, b, c, e, i, o, u\\}$$',
              ],
              answer: '$A \\cup B = \\{a, b, c, e, i, o, u\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $A \\cup B$ for $A = \\{x : x \\text{ is a natural number and multiple of } 3\\}$ and $B = \\{x : x \\text{ is a natural number less than } 6\\}$.',
              steps: [
                '**Write both sets in roster form**\n$A = \\{3, 6, 9, 12, 15, \\dots\\}$ and $B = \\{1, 2, 3, 4, 5\\}$.',
                '**Form the union**\n$$A \\cup B = \\{1, 2, 3, 4, 5, 6, 9, 12, \\dots\\} = \\{x : x = 1, 2, 4, 5 \\text{ or a multiple of } 3\\}$$',
              ],
              answer: '$A \\cup B = \\{1, 2, 3, 4, 5, 6, 9, 12, \\dots\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Find $A \\cup B$ for $A = \\{x : x \\in \\mathbb{N}, \\; 1 < x \\le 6\\}$ and $B = \\{x : x \\in \\mathbb{N}, \\; 6 < x < 10\\}$.',
              steps: [
                '**Write both sets in roster form**\n$A = \\{2, 3, 4, 5, 6\\}$ and $B = \\{7, 8, 9\\}$.',
                '**Form the union**\n$$A \\cup B = \\{2, 3, 4, 5, 6, 7, 8, 9\\} = \\{x : x \\in \\mathbb{N}, \\; 1 < x < 10\\}$$',
              ],
              answer: '$A \\cup B = \\{2, 3, 4, 5, 6, 7, 8, 9\\}$',
            },
            {
              label: '(v)',
              prompt: 'Find $A \\cup B$ for $A = \\{1, 2, 3\\}$ and $B = \\emptyset$.',
              steps: [
                '**Use identity law for union**\nSince $\\emptyset$ contributes no new elements, $A \\cup \\emptyset = A$.',
                '**Write result**\n$$A \\cup B = \\{1, 2, 3\\}$$',
              ],
              answer: '$A \\cup B = \\{1, 2, 3\\}$',
            },
          ],
        },
        {
          id: '1-4-2',
          number: '2',
          question: 'Let $A = \\{a, b\\}$ and $B = \\{a, b, c\\}$. Is $A \\subset B$? What is $A \\cup B$?',
          steps: [
            '**Check every element of $A$**\n$a \\in B$ and $b \\in B$, so $A \\subset B$ (Yes).',
            '**Form the union of $A$ and $B$**\n$$A \\cup B = \\{a, b\\} \\cup \\{a, b, c\\} = \\{a, b, c\\} = B$$',
          ],
          answer: 'Yes, $A \\subset B$; $A \\cup B = \\{a, b, c\\} = B$.',
        },
        {
          id: '1-4-3',
          number: '3',
          question: 'If $A$ and $B$ are two sets such that $A \\subset B$, then what is $A \\cup B$?',
          steps: [
            'By definition of union,\n$$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$',
            'Since $A \\subset B$, every $x \\in A$ automatically satisfies $x \\in B$.',
            'Therefore, $x \\in A \\text{ or } x \\in B \\iff x \\in B$, giving $A \\cup B = B$.',
          ],
          answer: '$A \\cup B = B$',
        },
        {
          id: '1-4-4',
          number: '4',
          question:
            'If $A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5, 6\\}$, $C = \\{5, 6, 7, 8\\}$, and $D = \\{7, 8, 9, 10\\}$, find:\n(i) $A \\cup B$  (ii) $A \\cup C$  (iii) $B \\cup C$  (iv) $B \\cup D$  (v) $A \\cup B \\cup C$  (vi) $A \\cup B \\cup D$  (vii) $B \\cup C \\cup D$.',
          steps: [
            '**Part (i)**\n$A \\cup B = \\{1, 2, 3, 4, 5, 6\\}$; (ii):\n$$A \\cup C = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$$',
            '**Part (iii)**\n$B \\cup C = \\{3, 4, 5, 6, 7, 8\\}$; (iv):\n$$B \\cup D = \\{3, 4, 5, 6, 7, 8, 9, 10\\}$$',
            '**Part (v)**\n$A \\cup B \\cup C = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$; (vi):\n$$A \\cup B \\cup D = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$$',
            '**Part (vii)**\n$$B \\cup C \\cup D = \\{3, 4, 5, 6, 7, 8, 9, 10\\}$$',
          ],
          answer: 'Unions listed above for (i)–(vii).',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $A \\cup B$.',
              given: '$A = \\{1, 2, 3, 4\\}, \\; B = \\{3, 4, 5, 6\\}$.',
              steps: [
                '**Combine distinct elements of $A$ and $B$**\nTake $1, 2, 3, 4$ from $A$ and add $5, 6$ from $B$.',
                '**Write union**\n$$A \\cup B = \\{1, 2, 3, 4, 5, 6\\}$$',
              ],
              answer: '$\\{1, 2, 3, 4, 5, 6\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $A \\cup C$.',
              given: '$A = \\{1, 2, 3, 4\\}, \\; C = \\{5, 6, 7, 8\\}$.',
              steps: [
                '**Combine elements of $A$ and $C$**\n$A$ and $C$ have no common elements.',
                '**Write union**\n$$A \\cup C = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$$',
              ],
              answer: '$\\{1, 2, 3, 4, 5, 6, 7, 8\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $B \\cup C$.',
              given: '$B = \\{3, 4, 5, 6\\}, \\; C = \\{5, 6, 7, 8\\}$.',
              steps: [
                '**Combine elements without repeating $5, 6$**\nCollect $3, 4, 5, 6$ and $7, 8$.',
                '**Write union**\n$$B \\cup C = \\{3, 4, 5, 6, 7, 8\\}$$',
              ],
              answer: '$\\{3, 4, 5, 6, 7, 8\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Find $B \\cup D$.',
              given: '$B = \\{3, 4, 5, 6\\}, \\; D = \\{7, 8, 9, 10\\}$.',
              steps: [
                '**Combine elements of $B$ and $D$**\nCollect $3, 4, 5, 6$ and $7, 8, 9, 10$.',
                '**Write union**\n$$B \\cup D = \\{3, 4, 5, 6, 7, 8, 9, 10\\}$$',
              ],
              answer: '$\\{3, 4, 5, 6, 7, 8, 9, 10\\}$',
            },
            {
              label: '(v)',
              prompt: 'Find $A \\cup B \\cup C$.',
              given: '$A = \\{1, 2, 3, 4\\}, \\; B = \\{3, 4, 5, 6\\}, \\; C = \\{5, 6, 7, 8\\}$.',
              steps: [
                '**Find $A \\cup B$ first**\n$A \\cup B = \\{1, 2, 3, 4, 5, 6\\}$.',
                '**Take union with $C = \\{5, 6, 7, 8\\}$**\n$$A \\cup B \\cup C = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$$',
              ],
              answer: '$\\{1, 2, 3, 4, 5, 6, 7, 8\\}$',
            },
            {
              label: '(vi)',
              prompt: 'Find $A \\cup B \\cup D$.',
              given: '$A = \\{1, 2, 3, 4\\}, \\; B = \\{3, 4, 5, 6\\}, \\; D = \\{7, 8, 9, 10\\}$.',
              steps: [
                '**Take $A \\cup B$**\n$A \\cup B = \\{1, 2, 3, 4, 5, 6\\}$.',
                '**Take union with $D = \\{7, 8, 9, 10\\}$**\n$$A \\cup B \\cup D = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$$',
              ],
              answer: '$\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$',
            },
            {
              label: '(vii)',
              prompt: 'Find $B \\cup C \\cup D$.',
              given: '$B = \\{3, 4, 5, 6\\}, \\; C = \\{5, 6, 7, 8\\}, \\; D = \\{7, 8, 9, 10\\}$.',
              steps: [
                '**Take $B \\cup C$**\n$B \\cup C = \\{3, 4, 5, 6, 7, 8\\}$.',
                '**Take union with $D = \\{7, 8, 9, 10\\}$**\n$$B \\cup C \\cup D = \\{3, 4, 5, 6, 7, 8, 9, 10\\}$$',
              ],
              answer: '$\\{3, 4, 5, 6, 7, 8, 9, 10\\}$',
            },
          ],
        },
        {
          id: '1-4-5',
          number: '5',
          question:
            'Find the intersection of each pair of sets of Question 1 above (i.e., Question 1 of Ex 1.4).',
          steps: [
            '**Part (i)**\nCommon in $\\{1,3,5\\}$ and $\\{1,2,3\\}$: $X \\cap Y = \\{1, 3\\}$.',
            '**Part (ii)**\nCommon in $\\{a,e,i,o,u\\}$ and $\\{a,b,c\\}$: $A \\cap B = \\{a\\}$.',
            '**Part (iii)**\nMultiples of $3$ that are natural numbers $< 6$: $A \\cap B = \\{3\\}$.',
            '**Part (iv)**\n$\\{2,3,4,5,6\\}$ and $\\{7,8,9\\}$ share no element: $A \\cap B = \\emptyset$.',
            '**Part (v)**\nIntersection with empty set is empty: $A \\cap \\emptyset = \\emptyset$.',
          ],
          answer: '(i) $\\{1, 3\\}$, (ii) $\\{a\\}$, (iii) $\\{3\\}$, (iv) $\\emptyset$, (v) $\\emptyset$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $X \\cap Y$ for $X = \\{1, 3, 5\\}$ and $Y = \\{1, 2, 3\\}$ (from Q1).',
              steps: [
                '**Compare elements of $X$ and $Y$**\nIdentify elements present in both sets: $1$ and $3$.',
                '**Write intersection**\n$$X \\cap Y = \\{1, 3\\}$$',
              ],
              answer: '$\\{1, 3\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $A \\cap B$ for $A = \\{a, e, i, o, u\\}$ and $B = \\{a, b, c\\}$ (from Q1).',
              steps: [
                '**Compare elements of $A$ and $B$**\nOnly $a$ appears in both sets.',
                '**Write intersection**\n$$A \\cap B = \\{a\\}$$',
              ],
              answer: '$\\{a\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $A \\cap B$ for $A = \\{3, 6, 9, \\dots\\}$ and $B = \\{1, 2, 3, 4, 5\\}$ (from Q1).',
              steps: [
                '**Find multiples of $3$ that are natural numbers $< 6$**\nAmong $\\{1, 2, 3, 4, 5\\}$, only $3$ is a multiple of $3$.',
                '**Write intersection**\n$$A \\cap B = \\{3\\}$$',
              ],
              answer: '$\\{3\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Find $A \\cap B$ for $A = \\{2, 3, 4, 5, 6\\}$ and $B = \\{7, 8, 9\\}$ (from Q1).',
              steps: [
                '**Check for common elements**\nEvery element of $A$ is $\\le 6$, while every element of $B$ is $\\ge 7$.',
                '**Write intersection**\n$$A \\cap B = \\emptyset$$',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(v)',
              prompt: 'Find $A \\cap B$ for $A = \\{1, 2, 3\\}$ and $B = \\emptyset$ (from Q1).',
              steps: [
                '**Apply empty intersection property**\n$\emptyset$ has no elements to share with $A$.',
                '**Write intersection**\n$$A \\cap \\emptyset = \\emptyset$$',
              ],
              answer: '$\\emptyset$',
            },
          ],
        },
        {
          id: '1-4-6',
          number: '6',
          question:
            'If $A = \\{3, 5, 7, 9, 11\\}, B = \\{7, 9, 11, 13\\}, C = \\{11, 13, 15\\}, D = \\{15, 17\\}$, find:\n(i) $A \\cap B$ (ii) $B \\cap C$ (iii) $A \\cap C \\cap D$ (iv) $A \\cap C$ (v) $B \\cap D$ (vi) $A \\cap (B \\cup C)$ (vii) $A \\cap D$ (viii) $A \\cap (B \\cup D)$ (ix) $(A \\cap B) \\cap (B \\cup C)$ (x) $(A \\cup D) \\cap (B \\cup C)$.',
          steps: [
            '**Part (i)**\n$A \\cap B = \\{7, 9, 11\\}$, (ii) $B \\cap C = \\{11, 13\\}$, (iii) $A \\cap C = \\{11\\} \\implies A \\cap C \\cap D = \\emptyset$, (iv) $\\{11\\}$, (v) $\\emptyset$.',
            '**Part (vi)**\n$$\n\\begin{aligned}\nB \\cup C &= \\{7, 9, 11, 13, 15\\} \\\\\nA \\cap (B \\cup C) &= \\{7, 9, 11\\}\n\\end{aligned}\n$$',
            '**Part (vii)**\n$A \\cap D = \\emptyset$; (viii):\n$$\n\\begin{aligned}\nB \\cup D &= \\{7, 9, 11, 13, 15, 17\\} \\\\\nA \\cap (B \\cup D) &= \\{7, 9, 11\\}\n\\end{aligned}\n$$',
            '**Part (ix)**\n$$(A \\cap B) \\cap (B \\cup C) = \\{7, 9, 11\\} \\cap \\{7, 9, 11, 13, 15\\} = \\{7, 9, 11\\}$$',
            '**Part (x)**\n$$\n\\begin{aligned}\nA \\cup D &= \\{3, 5, 7, 9, 11, 15, 17\\} \\\\\n(A \\cup D) \\cap (B \\cup C) &= \\{7, 9, 11, 15\\}\n\\end{aligned}\n$$',
          ],
          answer: '(i) $\\{7,9,11\\}$, (ii) $\\{11,13\\}$, (iii) $\\emptyset$, (iv) $\\{11\\}$, (v) $\\emptyset$, (vi) $\\{7,9,11\\}$, (vii) $\\emptyset$, (viii) $\\{7,9,11\\}$, (ix) $\\{7,9,11\\}$, (x) $\\{7,9,11,15\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $A \\cap B$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; B = \\{7, 9, 11, 13\\}$.',
              steps: [
                '**Identify common elements**\nElements present in both $A$ and $B$ are $7, 9, 11$.',
                '**Write result**\n$A \\cap B = \\{7, 9, 11\\}$.',
              ],
              answer: '$\\{7, 9, 11\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $B \\cap C$.',
              given: '$B = \\{7, 9, 11, 13\\}, \\; C = \\{11, 13, 15\\}$.',
              steps: [
                '**Identify common elements**\nBoth $B$ and $C$ contain $11$ and $13$.',
                '**Write result**\n$B \\cap C = \\{11, 13\\}$.',
              ],
              answer: '$\\{11, 13\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $A \\cap C \\cap D$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; C = \\{11, 13, 15\\}, \\; D = \\{15, 17\\}$.',
              steps: [
                '**First find $A \\cap C$**\n$A \\cap C = \\{11\\}$.',
                '**Intersect with $D = \\{15, 17\\}$**\nSince $11 \\notin D$, $A \\cap C \\cap D = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(iv)',
              prompt: 'Find $A \\cap C$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; C = \\{11, 13, 15\\}$.',
              steps: [
                '**Identify common elements**\nOnly $11$ appears in both $A$ and $C$.',
                '**Write result**\n$A \\cap C = \\{11\\}$.',
              ],
              answer: '$\\{11\\}$',
            },
            {
              label: '(v)',
              prompt: 'Find $B \\cap D$.',
              given: '$B = \\{7, 9, 11, 13\\}, \\; D = \\{15, 17\\}$.',
              steps: [
                '**Check for overlap**\nNo element of $B$ belongs to $D$.',
                '**Write result**\n$B \\cap D = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(vi)',
              prompt: 'Find $A \\cap (B \\cup C)$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; B = \\{7, 9, 11, 13\\}, \\; C = \\{11, 13, 15\\}$.',
              steps: [
                '**Evaluate parentheses $B \\cup C$**\n$B \\cup C = \\{7, 9, 11, 13, 15\\}$.',
                '**Intersect with $A$**\n$$A \\cap (B \\cup C) = \\{3, 5, 7, 9, 11\\} \\cap \\{7, 9, 11, 13, 15\\} = \\{7, 9, 11\\}$$',
              ],
              answer: '$\\{7, 9, 11\\}$',
            },
            {
              label: '(vii)',
              prompt: 'Find $A \\cap D$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; D = \\{15, 17\\}$.',
              steps: [
                '**Check common elements**\n$A$ and $D$ share no common elements.',
                '**Write result**\n$A \\cap D = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(viii)',
              prompt: 'Find $A \\cap (B \\cup D)$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; B = \\{7, 9, 11, 13\\}, \\; D = \\{15, 17\\}$.',
              steps: [
                '**Evaluate parentheses $B \\cup D$**\n$B \\cup D = \\{7, 9, 11, 13, 15, 17\\}$.',
                '**Intersect with $A$**\n$$A \\cap (B \\cup D) = \\{7, 9, 11\\}$$',
              ],
              answer: '$\\{7, 9, 11\\}$',
            },
            {
              label: '(ix)',
              prompt: 'Find $(A \\cap B) \\cap (B \\cup C)$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; B = \\{7, 9, 11, 13\\}, \\; C = \\{11, 13, 15\\}$.',
              steps: [
                '**Find both brackets**\n$A \\cap B = \\{7, 9, 11\\}$ and $B \\cup C = \\{7, 9, 11, 13, 15\\}$.',
                '**Take their intersection**\n$$\\{7, 9, 11\\} \\cap \\{7, 9, 11, 13, 15\\} = \\{7, 9, 11\\}$$',
              ],
              answer: '$\\{7, 9, 11\\}$',
            },
            {
              label: '(x)',
              prompt: 'Find $(A \\cup D) \\cap (B \\cup C)$.',
              given: '$A = \\{3, 5, 7, 9, 11\\}, \\; B = \\{7, 9, 11, 13\\}, \\; C = \\{11, 13, 15\\}, \\; D = \\{15, 17\\}$.',
              steps: [
                '**Find $A \\cup D$ and $B \\cup C$**\n$A \\cup D = \\{3, 5, 7, 9, 11, 15, 17\\}$ and $B \\cup C = \\{7, 9, 11, 13, 15\\}$.',
                '**Take their intersection**\nCommon elements are $7, 9, 11, 15$:\n$$(A \\cup D) \\cap (B \\cup C) = \\{7, 9, 11, 15\\}$$',
              ],
              answer: '$\\{7, 9, 11, 15\\}$',
            },
          ],
        },
        {
          id: '1-4-7',
          number: '7',
          question:
            'If $A = \\{x : x \\text{ is a natural number}\\}, B = \\{x : x \\text{ is an even natural number}\\}, C = \\{x : x \\text{ is an odd natural number}\\}, D = \\{x : x \\text{ is a prime number}\\}$, find:\n(i) $A \\cap B$ (ii) $A \\cap C$ (iii) $A \\cap D$ (iv) $B \\cap C$ (v) $B \\cap D$ (vi) $C \\cap D$.',
          steps: [
            '**Since $B, C, D$ are all subsets of $A = \\mathbb{N}$**\n(i) $A \\cap B = B$, (ii) $A \\cap C = C$, (iii) $A \\cap D = D$.',
            '**Part (iv)**\nNo number is both even and odd, so $B \\cap C = \\emptyset$.',
            '**Part (v)**\nThe only even prime number is $2$, so $B \\cap D = \\{2\\}$.',
            '**Part (vi)**\nCommon elements of odd naturals and primes are all odd primes:\n$$C \\cap D = \\{x : x \\text{ is an odd prime number}\\}$$',
          ],
          answer: '(i) $B$, (ii) $C$, (iii) $D$, (iv) $\\emptyset$, (v) $\\{2\\}$, (vi) Odd prime numbers',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $A \\cap B$.',
              given: '$A = \\mathbb{N}$, $B =$ even natural numbers.',
              steps: [
                '**Check subset relation**\nEvery even natural number is a natural number ($B \\subset A$).',
                '**Write intersection**\n$A \\cap B = B = \\{x : x \\text{ is an even natural number}\\}$.',
              ],
              answer: '$B$ (even natural numbers)',
            },
            {
              label: '(ii)',
              prompt: 'Find $A \\cap C$.',
              given: '$A = \\mathbb{N}$, $C =$ odd natural numbers.',
              steps: [
                '**Check subset relation**\nEvery odd natural number is a natural number ($C \\subset A$).',
                '**Write intersection**\n$A \\cap C = C = \\{x : x \\text{ is an odd natural number}\\}$.',
              ],
              answer: '$C$ (odd natural numbers)',
            },
            {
              label: '(iii)',
              prompt: 'Find $A \\cap D$.',
              given: '$A = \\mathbb{N}$, $D =$ prime numbers.',
              steps: [
                '**Check subset relation**\nEvery prime number is a natural number ($D \\subset A$).',
                '**Write intersection**\n$A \\cap D = D = \\{x : x \\text{ is a prime number}\\}$.',
              ],
              answer: '$D$ (prime numbers)',
            },
            {
              label: '(iv)',
              prompt: 'Find $B \\cap C$.',
              given: '$B =$ even natural numbers, $C =$ odd natural numbers.',
              steps: [
                '**Check for common elements**\nNo natural number can be both even and odd simultaneously.',
                '**Write intersection**\n$B \\cap C = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(v)',
              prompt: 'Find $B \\cap D$.',
              given: '$B = \\{2, 4, 6, \\dots\\}$, $D = \\{2, 3, 5, 7, 11, \\dots\\}$.',
              steps: [
                '**Find numbers that are both even and prime**\nEvery even number $> 2$ is divisible by $2$ and composite; only $2$ is even and prime.',
                '**Write intersection**\n$B \\cap D = \\{2\\}$.',
              ],
              answer: '$\\{2\\}$',
            },
            {
              label: '(vi)',
              prompt: 'Find $C \\cap D$.',
              given: '$C =$ odd natural numbers, $D =$ prime numbers.',
              steps: [
                '**Find numbers that are both odd and prime**\nEvery prime except $2$ is odd ($3, 5, 7, 11, \\dots$).',
                '**Write intersection**\n$C \\cap D = \\{x : x \\text{ is an odd prime number}\\}$.',
              ],
              answer: '$\\{x : x \\text{ is an odd prime number}\\}$',
            },
          ],
        },
        {
          id: '1-4-8',
          number: '8',
          question:
            'Which of the following pairs of sets are disjoint?\n(i) $\\{1, 2, 3, 4\\}$ and $\\{x : x \\in \\mathbb{N} \\text{ and } 4 \\le x \\le 6\\}$\n(ii) $\\{a, e, i, o, u\\}$ and $\\{c, d, e, f\\}$\n(iii) $\\{x : x \\text{ is an even integer}\\}$ and $\\{x : x \\text{ is an odd integer}\\}$.',
          steps: [
            'Two sets are disjoint if their intersection is $\\emptyset$.',
            '**Part (i)**\nSecond set is $\\{4, 5, 6\\}$; intersection is $\\{4\\} \\neq \\emptyset \\implies$ Not disjoint.',
            '**Part (ii)**\nCommon element $e \\implies$ Not disjoint.',
            '**Part (iii)**\nEven integers and odd integers share no common integer $\\implies$ Intersection is $\\emptyset \\implies$ Disjoint.',
          ],
          answer: 'Only pair (iii) is disjoint.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Are $\\{1, 2, 3, 4\\}$ and $\\{x : x \\in \\mathbb{N} \\text{ and } 4 \\le x \\le 6\\}$ disjoint?',
              steps: [
                '**Convert second set to roster form**\n$\\{x : x \\in \\mathbb{N}, \\; 4 \\le x \\le 6\\} = \\{4, 5, 6\\}$.',
                '**Check intersection**\n$\\{1, 2, 3, 4\\} \\cap \\{4, 5, 6\\} = \\{4\\} \\neq \\emptyset$, so NOT disjoint.',
              ],
              answer: 'Not disjoint',
            },
            {
              label: '(ii)',
              prompt: 'Are $\\{a, e, i, o, u\\}$ and $\\{c, d, e, f\\}$ disjoint?',
              steps: [
                '**Find common elements**\nLetter $e$ belongs to both sets.',
                '**Check intersection**\n$\\{a, e, i, o, u\\} \\cap \\{c, d, e, f\\} = \\{e\\} \\neq \\emptyset$, so NOT disjoint.',
              ],
              answer: 'Not disjoint',
            },
            {
              label: '(iii)',
              prompt: 'Are $\\{x : x \\text{ is an even integer}\\}$ and $\\{x : x \\text{ is an odd integer}\\}$ disjoint?',
              steps: [
                '**Find common elements**\nNo integer is simultaneously divisible by $2$ and not divisible by $2$.',
                '**Check intersection**\nTheir intersection is $\\emptyset$, so they ARE disjoint.',
              ],
              answer: 'Disjoint sets',
            },
          ],
        },
        {
          id: '1-4-9',
          number: '9',
          question:
            'If $A = \\{3, 6, 9, 12, 15, 18, 21\\}, B = \\{4, 8, 12, 16, 20\\}, C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}, D = \\{5, 10, 15, 20\\}$, find $A - B, A - C, A - D, B - A, C - A, D - A, B - C, B - D, C - B, D - B, C - D, D - C$.',
          steps: [
            'Remove elements of the second set from the first set in each difference:',
            '$A - B = \\{3, 6, 9, 15, 18, 21\\}$; $A - C = \\{3, 9, 15, 18, 21\\}$; $A - D = \\{3, 6, 9, 12, 18, 21\\}$.',
            '$B - A = \\{4, 8, 16, 20\\}$; $C - A = \\{2, 4, 8, 10, 14, 16\\}$; $D - A = \\{5, 10, 20\\}$.',
            '$B - C = \\{20\\}$; $B - D = \\{4, 8, 12, 16\\}$; $C - B = \\{2, 6, 10, 14\\}$; $D - B = \\{5, 10, 15\\}$.',
            '$C - D = \\{2, 4, 6, 8, 12, 14, 16\\}$; $D - C = \\{5, 15, 20\\}$.',
          ],
          answer: 'All 12 set differences computed as listed.',
          subParts: [
            {
              label: '(i) $A-B$',
              prompt: 'Find $A - B$ for $A = \\{3, 6, 9, 12, 15, 18, 21\\}$ and $B = \\{4, 8, 12, 16, 20\\}$.',
              steps: [
                '**Identify common elements in $A$ and $B$**\n$A \\cap B = \\{12\\}$.',
                '**Remove $12$ from $A$**\n$A - B = \\{3, 6, 9, 15, 18, 21\\}$.',
              ],
              answer: '$\\{3, 6, 9, 15, 18, 21\\}$',
            },
            {
              label: '(ii) $A-C$',
              prompt: 'Find $A - C$ for $A = \\{3, 6, 9, 12, 15, 18, 21\\}$ and $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$.',
              steps: [
                '**Identify common elements in $A$ and $C$**\n$A \\cap C = \\{6, 12\\}$.',
                '**Remove $6, 12$ from $A$**\n$A - C = \\{3, 9, 15, 18, 21\\}$.',
              ],
              answer: '$\\{3, 9, 15, 18, 21\\}$',
            },
            {
              label: '(iii) $A-D$',
              prompt: 'Find $A - D$ for $A = \\{3, 6, 9, 12, 15, 18, 21\\}$ and $D = \\{5, 10, 15, 20\\}$.',
              steps: [
                '**Identify common elements in $A$ and $D$**\n$A \\cap D = \\{15\\}$.',
                '**Remove $15$ from $A$**\n$A - D = \\{3, 6, 9, 12, 18, 21\\}$.',
              ],
              answer: '$\\{3, 6, 9, 12, 18, 21\\}$',
            },
            {
              label: '(iv) $B-A$',
              prompt: 'Find $B - A$ for $B = \\{4, 8, 12, 16, 20\\}$ and $A = \\{3, 6, 9, 12, 15, 18, 21\\}$.',
              steps: [
                '**Identify common element**\n$B \\cap A = \\{12\\}$.',
                '**Remove $12$ from $B$**\n$B - A = \\{4, 8, 16, 20\\}$.',
              ],
              answer: '$\\{4, 8, 16, 20\\}$',
            },
            {
              label: '(v) $C-A$',
              prompt: 'Find $C - A$ for $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$ and $A = \\{3, 6, 9, 12, 15, 18, 21\\}$.',
              steps: [
                '**Identify common elements**\n$C \\cap A = \\{6, 12\\}$.',
                '**Remove $6, 12$ from $C$**\n$C - A = \\{2, 4, 8, 10, 14, 16\\}$.',
              ],
              answer: '$\\{2, 4, 8, 10, 14, 16\\}$',
            },
            {
              label: '(vi) $D-A$',
              prompt: 'Find $D - A$ for $D = \\{5, 10, 15, 20\\}$ and $A = \\{3, 6, 9, 12, 15, 18, 21\\}$.',
              steps: [
                '**Identify common element**\n$D \\cap A = \\{15\\}$.',
                '**Remove $15$ from $D$**\n$D - A = \\{5, 10, 20\\}$.',
              ],
              answer: '$\\{5, 10, 20\\}$',
            },
            {
              label: '(vii) $B-C$',
              prompt: 'Find $B - C$ for $B = \\{4, 8, 12, 16, 20\\}$ and $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$.',
              steps: [
                '**Identify common elements**\n$B \\cap C = \\{4, 8, 12, 16\\}$.',
                '**Remove common elements from $B$**\n$B - C = \\{20\\}$.',
              ],
              answer: '$\\{20\\}$',
            },
            {
              label: '(viii) $B-D$',
              prompt: 'Find $B - D$ for $B = \\{4, 8, 12, 16, 20\\}$ and $D = \\{5, 10, 15, 20\\}$.',
              steps: [
                '**Identify common element**\n$B \\cap D = \\{20\\}$.',
                '**Remove $20$ from $B$**\n$B - D = \\{4, 8, 12, 16\\}$.',
              ],
              answer: '$\\{4, 8, 12, 16\\}$',
            },
            {
              label: '(ix) $C-B$',
              prompt: 'Find $C - B$ for $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$ and $B = \\{4, 8, 12, 16, 20\\}$.',
              steps: [
                '**Identify common elements**\n$C \\cap B = \\{4, 8, 12, 16\\}$.',
                '**Remove common elements from $C$**\n$C - B = \\{2, 6, 10, 14\\}$.',
              ],
              answer: '$\\{2, 6, 10, 14\\}$',
            },
            {
              label: '(x) $D-B$',
              prompt: 'Find $D - B$ for $D = \\{5, 10, 15, 20\\}$ and $B = \\{4, 8, 12, 16, 20\\}$.',
              steps: [
                '**Identify common element**\n$D \\cap B = \\{20\\}$.',
                '**Remove $20$ from $D$**\n$D - B = \\{5, 10, 15\\}$.',
              ],
              answer: '$\\{5, 10, 15\\}$',
            },
            {
              label: '(xi) $C-D$',
              prompt: 'Find $C - D$ for $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$ and $D = \\{5, 10, 15, 20\\}$.',
              steps: [
                '**Identify common element**\n$C \\cap D = \\{10\\}$.',
                '**Remove $10$ from $C$**\n$C - D = \\{2, 4, 6, 8, 12, 14, 16\\}$.',
              ],
              answer: '$\\{2, 4, 6, 8, 12, 14, 16\\}$',
            },
            {
              label: '(xii) $D-C$',
              prompt: 'Find $D - C$ for $D = \\{5, 10, 15, 20\\}$ and $C = \\{2, 4, 6, 8, 10, 12, 14, 16\\}$.',
              steps: [
                '**Identify common element**\n$D \\cap C = \\{10\\}$.',
                '**Remove $10$ from $D$**\n$D - C = \\{5, 15, 20\\}$.',
              ],
              answer: '$\\{5, 15, 20\\}$',
            },
          ],
        },
        {
          id: '1-4-10',
          number: '10',
          question: 'If $X = \\{a, b, c, d\\}$ and $Y = \\{f, b, d, g\\}$, find (i) $X - Y$ (ii) $Y - X$ (iii) $X \\cap Y$.',
          steps: [
            '**Part (i)**\nRemove elements of $Y$ ($b, d$) from $X$: $X - Y = \\{a, c\\}$.',
            '**Part (ii)**\nRemove elements of $X$ ($b, d$) from $Y$: $Y - X = \\{f, g\\}$.',
            '**Part (iii)**\nElements common to both $X$ and $Y$: $X \\cap Y = \\{b, d\\}$.',
          ],
          answer: '(i) $\\{a, c\\}$, (ii) $\\{f, g\\}$, (iii) $\\{b, d\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $X - Y$ for $X = \\{a, b, c, d\\}$ and $Y = \\{f, b, d, g\\}$.',
              steps: [
                '**Identify elements of $X$ that also lie in $Y$**\nCommon elements are $b, d$.',
                '**Remove $b, d$ from $X$**\n$X - Y = \\{a, c\\}$.',
              ],
              answer: '$\\{a, c\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $Y - X$ for $X = \\{a, b, c, d\\}$ and $Y = \\{f, b, d, g\\}$.',
              steps: [
                '**Identify elements of $Y$ that also lie in $X$**\nCommon elements are $b, d$.',
                '**Remove $b, d$ from $Y$**\n$Y - X = \\{f, g\\}$.',
              ],
              answer: '$\\{f, g\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $X \\cap Y$ for $X = \\{a, b, c, d\\}$ and $Y = \\{f, b, d, g\\}$.',
              steps: [
                '**Pick elements present in both $X$ and $Y$**\n$b$ and $d$ belong to both sets.',
                '**Write intersection**\n$X \\cap Y = \\{b, d\\}$.',
              ],
              answer: '$\\{b, d\\}$',
            },
          ],
        },
        {
          id: '1-4-11',
          number: '11',
          question: 'If $\\mathbb{R}$ is the set of real numbers and $\\mathbb{Q}$ is the set of rational numbers, then what is $\\mathbb{R} - \\mathbb{Q}$?',
          steps: [
            'Real numbers $\\mathbb{R}$ consist of all rational numbers $\\mathbb{Q}$ together with all irrational numbers.',
            'Removing all rational numbers $\\mathbb{Q}$ from $\\mathbb{R}$ leaves only the numbers that cannot be written as $p/q$.',
          ],
          answer: '$\\mathbb{R} - \\mathbb{Q}$ is the set of irrational numbers.',
        },
        {
          id: '1-4-12',
          number: '12',
          question:
            'State whether each of the following statement is true or false. Justify your answer:\n(i) $\\{2, 3, 4, 5\\}$ and $\\{3, 6\\}$ are disjoint sets.\n(ii) $\\{a, e, i, o, u\\}$ and $\\{a, b, c, d\\}$ are disjoint sets.\n(iii) $\\{2, 6, 10, 14\\}$ and $\\{3, 7, 11, 15\\}$ are disjoint sets.\n(iv) $\\{2, 6, 10\\}$ and $\\{3, 7, 11\\}$ are disjoint sets.',
          steps: [
            '**Part (i)**\nFalse:\n$$\\{2, 3, 4, 5\\} \\cap \\{3, 6\\} = \\{3\\} \\neq \\emptyset$$',
            '**Part (ii)**\nFalse:\n$$\\{a, e, i, o, u\\} \\cap \\{a, b, c, d\\} = \\{a\\} \\neq \\emptyset$$',
            '**Part (iii)**\nTrue:\n$$\\{2, 6, 10, 14\\} \\cap \\{3, 7, 11, 15\\} = \\emptyset$$',
            '**Part (iv)**\nTrue:\n$$\\{2, 6, 10\\} \\cap \\{3, 7, 11\\} = \\emptyset$$',
          ],
          answer: '(i) False, (ii) False, (iii) True, (iv) True',
          subParts: [
            {
              label: '(i)',
              prompt: 'True or False: $\\{2, 3, 4, 5\\}$ and $\\{3, 6\\}$ are disjoint sets.',
              steps: [
                '**Compute intersection**\n$\\{2, 3, 4, 5\\} \\cap \\{3, 6\\} = \\{3\\}$.',
                '**Conclude**\nSince intersection $\\neq \\emptyset$, they are NOT disjoint. Statement is False.',
              ],
              answer: 'False',
            },
            {
              label: '(ii)',
              prompt: 'True or False: $\\{a, e, i, o, u\\}$ and $\\{a, b, c, d\\}$ are disjoint sets.',
              steps: [
                '**Compute intersection**\n$\\{a, e, i, o, u\\} \\cap \\{a, b, c, d\\} = \\{a\\}$.',
                '**Conclude**\nSince $a$ is common, intersection $\\neq \\emptyset$. Statement is False.',
              ],
              answer: 'False',
            },
            {
              label: '(iii)',
              prompt: 'True or False: $\\{2, 6, 10, 14\\}$ and $\\{3, 7, 11, 15\\}$ are disjoint sets.',
              steps: [
                '**Compute intersection**\nFirst set has only even numbers while second has only odd numbers: intersection $= \\emptyset$.',
                '**Conclude**\nEmpty intersection means they ARE disjoint. Statement is True.',
              ],
              answer: 'True',
            },
            {
              label: '(iv)',
              prompt: 'True or False: $\\{2, 6, 10\\}$ and $\\{3, 7, 11\\}$ are disjoint sets.',
              steps: [
                '**Compute intersection**\n$\\{2, 6, 10\\} \\cap \\{3, 7, 11\\} = \\emptyset$.',
                '**Conclude**\nEmpty intersection means they ARE disjoint. Statement is True.',
              ],
              answer: 'True',
            },
          ],
        },
      ],
    },
    {
      id: '1-5',
      label: 'Ex 1.5',
      title: 'Exercise 1.5',
      topicSummary: 'Complements, De Morgan’s laws, and Venn diagrams (All 7 Questions)',
      questions: [
        {
          id: '1-5-1',
          number: '1',
          question:
            "Let $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$, $A = \\{1, 2, 3, 4\\}$, $B = \\{2, 4, 6, 8\\}$, and $C = \\{3, 4, 5, 6\\}$. Find: (i) $A'$ (ii) $B'$ (iii) $(A \\cup C)'$ (iv) $(A \\cup B)'$ (v) $(A')'$ (vi) $(B - C)'$.",
          steps: [
            '**Part (i)**\n$A\' = U - A = \\{5, 6, 7, 8, 9\\}$; (ii) $B\' = U - B = \\{1, 3, 5, 7, 9\\}$.',
            '**Part (iii)**\n$$\n\\begin{aligned}\nA \\cup C &= \\{1, 2, 3, 4, 5, 6\\} \\\\\n(A \\cup C)\' &= U - (A \\cup C) = \\{7, 8, 9\\}\n\\end{aligned}\n$$',
            '**Part (iv)**\n$$\n\\begin{aligned}\nA \\cup B &= \\{1, 2, 3, 4, 6, 8\\} \\\\\n(A \\cup B)\' &= \\{5, 7, 9\\}\n\\end{aligned}\n$$',
            '**Part (v)**\nComplement of complement gives back original set: $(A\')\' = A = \\{1, 2, 3, 4\\}$.',
            '**Part (vi)**\n$$\n\\begin{aligned}\nB - C &= \\{2, 8\\} \\\\\n(B - C)\' &= U - \\{2, 8\\} = \\{1, 3, 4, 5, 6, 7, 9\\}\n\\end{aligned}\n$$',
          ],
          answer: '(i) $\\{5,6,7,8,9\\}$, (ii) $\\{1,3,5,7,9\\}$, (iii) $\\{7,8,9\\}$, (iv) $\\{5,7,9\\}$, (v) $\\{1,2,3,4\\}$, (vi) $\\{1,3,4,5,6,7,9\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: "Find $A'$.",
              given: '$U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}, \\; A = \\{1, 2, 3, 4\\}$.',
              formulaUsed: "$A' = U - A$",
              steps: [
                '**Remove elements of $A$ ($1, 2, 3, 4$) from $U$**\nRemaining elements are $5, 6, 7, 8, 9$.',
                '**Write complement**\n$A\' = \\{5, 6, 7, 8, 9\\}$.',
              ],
              answer: '$\\{5, 6, 7, 8, 9\\}$',
            },
            {
              label: '(ii)',
              prompt: "Find $B'$.",
              given: '$U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}, \\; B = \\{2, 4, 6, 8\\}$.',
              steps: [
                '**Remove elements of $B$ ($2, 4, 6, 8$) from $U$**\nRemaining elements are $1, 3, 5, 7, 9$.',
                '**Write complement**\n$B\' = \\{1, 3, 5, 7, 9\\}$.',
              ],
              answer: '$\\{1, 3, 5, 7, 9\\}$',
            },
            {
              label: '(iii)',
              prompt: "Find $(A \\cup C)'$.",
              given: '$U = \\{1..9\\}, \\; A = \\{1, 2, 3, 4\\}, \\; C = \\{3, 4, 5, 6\\}$.',
              steps: [
                '**First compute $A \\cup C$**\n$A \\cup C = \\{1, 2, 3, 4, 5, 6\\}$.',
                '**Subtract from $U$**\n$(A \\cup C)\' = U - \\{1, 2, 3, 4, 5, 6\\} = \\{7, 8, 9\\}$.',
              ],
              answer: '$\\{7, 8, 9\\}$',
            },
            {
              label: '(iv)',
              prompt: "Find $(A \\cup B)'$.",
              given: '$U = \\{1..9\\}, \\; A = \\{1, 2, 3, 4\\}, \\; B = \\{2, 4, 6, 8\\}$.',
              steps: [
                '**First compute $A \\cup B$**\n$A \\cup B = \\{1, 2, 3, 4, 6, 8\\}$.',
                '**Subtract from $U$**\n$(A \\cup B)\' = \\{5, 7, 9\\}$.',
              ],
              answer: '$\\{5, 7, 9\\}$',
            },
            {
              label: '(v)',
              prompt: "Find $(A')'$.",
              given: '$U = \\{1..9\\}, \\; A = \\{1, 2, 3, 4\\}$.',
              steps: [
                '**Compute $A\'$**\n$A\' = \\{5, 6, 7, 8, 9\\}$.',
                '**Take complement again (Law of Double Complementation)**\n$(A\')\' = U - A\' = \\{1, 2, 3, 4\\} = A$.',
              ],
              answer: '$\\{1, 2, 3, 4\\}$',
            },
            {
              label: '(vi)',
              prompt: "Find $(B - C)'$.",
              given: '$U = \\{1..9\\}, \\; B = \\{2, 4, 6, 8\\}, \\; C = \\{3, 4, 5, 6\\}$.',
              steps: [
                '**First compute $B - C$**\nRemove $4, 6$ (which are in $C$) from $B$: $B - C = \\{2, 8\\}$.',
                '**Take complement in $U$**\n$(B - C)\' = U - \\{2, 8\\} = \\{1, 3, 4, 5, 6, 7, 9\\}$.',
              ],
              answer: '$\\{1, 3, 4, 5, 6, 7, 9\\}$',
            },
          ],
        },
        {
          id: '1-5-2',
          number: '2',
          question:
            'If $U = \\{a, b, c, d, e, f, g, h\\}$, find the complements of the following sets:\n(i) $A = \\{a, b, c\\}$ (ii) $B = \\{d, e, f, g\\}$ (iii) $C = \\{a, c, e, g\\}$ (iv) $D = \\{f, g, h, a\\}$.',
          steps: [
            "Using $S' = U - S$:",
            '**Part (i)**\n$A\' = \\{d, e, f, g, h\\}$; (ii) $B\' = \\{a, b, c, h\\}$.',
            '**Part (iii)**\n$C\' = \\{b, d, f, h\\}$; (iv) $D\' = \\{b, c, d, e\\}$.',
          ],
          answer: "(i) $\\{d,e,f,g,h\\}$, (ii) $\\{a,b,c,h\\}$, (iii) $\\{b,d,f,h\\}$, (iv) $\\{b,c,d,e\\}$",
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the complement of $A = \\{a, b, c\\}$ in $U = \\{a, b, c, d, e, f, g, h\\}$.',
              steps: [
                '**Remove $a, b, c$ from $U$**\nRemaining elements are $d, e, f, g, h$.',
                '**Write complement**\n$A\' = \\{d, e, f, g, h\\}$.',
              ],
              answer: '$\\{d, e, f, g, h\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the complement of $B = \\{d, e, f, g\\}$ in $U = \\{a, b, c, d, e, f, g, h\\}$.',
              steps: [
                '**Remove $d, e, f, g$ from $U$**\nRemaining elements are $a, b, c, h$.',
                '**Write complement**\n$B\' = \\{a, b, c, h\\}$.',
              ],
              answer: '$\\{a, b, c, h\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the complement of $C = \\{a, c, e, g\\}$ in $U = \\{a, b, c, d, e, f, g, h\\}$.',
              steps: [
                '**Remove $a, c, e, g$ from $U$**\nRemaining elements are $b, d, f, h$.',
                '**Write complement**\n$C\' = \\{b, d, f, h\\}$.',
              ],
              answer: '$\\{b, d, f, h\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Find the complement of $D = \\{f, g, h, a\\}$ in $U = \\{a, b, c, d, e, f, g, h\\}$.',
              steps: [
                '**Remove $f, g, h, a$ from $U$**\nRemaining elements are $b, c, d, e$.',
                '**Write complement**\n$D\' = \\{b, c, d, e\\}$.',
              ],
              answer: '$\\{b, c, d, e\\}$',
            },
          ],
        },
        {
          id: '1-5-3',
          number: '3',
          question:
            'Taking the set of natural numbers as the universal set $U = \\mathbb{N}$, write down the complements of the following sets:\n(i) $\\{x : x \\text{ is an even natural number}\\}$\n(ii) $\\{x : x \\text{ is an odd natural number}\\}$\n(iii) $\\{x : x \\text{ is a positive multiple of } 3\\}$\n(iv) $\\{x : x \\text{ is a prime number}\\}$\n(v) $\\{x : x \\text{ is a natural number divisible by } 3 \\text{ and } 5\\}$\n(vi) $\\{x : x \\text{ is a perfect square}\\}$\n(vii) $\\{x : x \\text{ is a perfect cube}\\}$\n(viii) $\\{x : x + 5 = 8\\}$\n(ix) $\\{x : 2x + 5 = 9\\}$\n(x) $\\{x : x \\ge 7\\}$\n(xi) $\\{x : x \\in \\mathbb{N} \\text{ and } 2x + 1 > 10\\}$.',
          steps: [
            '**Part (i)**\n$\\{x : x \\text{ is an odd natural number}\\}$; (ii) $\\{x : x \\text{ is an even natural number}\\}$.',
            '**Part (iii)**\n$\\{x \\in \\mathbb{N} : x \\text{ is not a multiple of } 3\\}$; (iv):\n$$\\{x \\in \\mathbb{N} : x \\text{ is composite or } x = 1\\}$$',
            '**Part (v)**\n$\\{x \\in \\mathbb{N} : x \\text{ is not divisible by } 15\\}$; (vi) $\\{x \\in \\mathbb{N} : x \\text{ is not a perfect square}\\}$; (vii) $\\{x \\in \\mathbb{N} : x \\text{ is not a perfect cube}\\}$.',
            '**Parts (viii) to (xi)**\n- (viii) Solving $x + 5 = 8$ gives $x = 3$, so complement is $\\{x \\in \\mathbb{N} : x \\neq 3\\}$.\n- (ix) Solving $2x + 5 = 9$ gives $x = 2$, so complement is $\\{x \\in \\mathbb{N} : x \\neq 2\\}$.\n- (x) For $x \\ge 7$, complement is $\\{1, 2, 3, 4, 5, 6\\}$.\n- (xi) Solving $2x + 1 > 10$ gives $x > 4.5$, so complement in $\\mathbb{N}$ is $\\{1, 2, 3, 4\\}$.',
          ],
          answer: 'Complements obtained as $\\mathbb{N} - S$ for all 11 parts.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Complement of $\\{x : x \\text{ is an even natural number}\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate the defining property inside $\\mathbb{N}$**\nNatural numbers that are NOT even are odd.',
                '**Write complement**\n$\\{x : x \\text{ is an odd natural number}\\}$.',
              ],
              answer: '$\\{x : x \\text{ is an odd natural number}\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Complement of $\\{x : x \\text{ is an odd natural number}\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate the defining property inside $\\mathbb{N}$**\nNatural numbers that are NOT odd are even.',
                '**Write complement**\n$\\{x : x \\text{ is an even natural number}\\}$.',
              ],
              answer: '$\\{x : x \\text{ is an even natural number}\\}$',
            },
            {
              label: '(iii)',
              prompt: 'Complement of $\\{x : x \\text{ is a positive multiple of } 3\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate the condition**\nAll natural numbers that are not divisible by $3$.',
                '**Write complement**\n$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a multiple of } 3\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a multiple of } 3\\}$',
            },
            {
              label: '(iv)',
              prompt: 'Complement of $\\{x : x \\text{ is a prime number}\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Partition $\\mathbb{N}$ relative to primes**\nEvery natural number is either $1$, a prime number, or a positive composite number.',
                '**Write complement**\n$\\{x : x \\text{ is a positive composite number or } x = 1\\}$.',
              ],
              answer: '$\\{x : x \\text{ is a positive composite number and } x = 1\\}$ (i.e., composite or $1$)',
            },
            {
              label: '(v)',
              prompt: 'Complement of $\\{x : x \\text{ is a natural number divisible by } 3 \\text{ and } 5\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Simplify condition**\nDivisible by both $3$ and $5$ means divisible by $\\operatorname{LCM}(3, 5) = 15$.',
                '**Write complement**\n$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not divisible by } 15\\}$ (or not divisible by $3$ and $5$).',
              ],
              answer: '$\\{x : x \\text{ is a natural number not divisible by } 3 \\text{ or } 5\\}$',
            },
            {
              label: '(vi)',
              prompt: 'Complement of $\\{x : x \\text{ is a perfect square}\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate the condition inside $\\mathbb{N}$**\nNatural numbers excluding $1, 4, 9, 16, \\dots$',
                '**Write complement**\n$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a perfect square}\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a perfect square}\\}$',
            },
            {
              label: '(vii)',
              prompt: 'Complement of $\\{x : x \\text{ is a perfect cube}\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate the condition inside $\\mathbb{N}$**\nNatural numbers excluding $1, 8, 27, 64, \\dots$',
                '**Write complement**\n$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a perfect cube}\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ is not a perfect cube}\\}$',
            },
            {
              label: '(viii)',
              prompt: 'Complement of $\\{x : x + 5 = 8\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Solve the equation**\n$x + 5 = 8 \\implies x = 3$, so the given set is $\\{3\\}$.',
                '**Exclude $3$ from $\\mathbb{N}$**\nComplement $= \\{x : x \\in \\mathbb{N} \\text{ and } x \\neq 3\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{N} \\text{ and } x \\neq 3\\}$',
            },
            {
              label: '(ix)',
              prompt: 'Complement of $\\{x : 2x + 5 = 9\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Solve the equation**\n$2x + 5 = 9 \\implies 2x = 4 \\implies x = 2$, so the given set is $\\{2\\}$.',
                '**Exclude $2$ from $\\mathbb{N}$**\nComplement $= \\{x : x \\in \\mathbb{N} \\text{ and } x \\neq 2\\}$.',
              ],
              answer: '$\\{x : x \\in \\mathbb{N} \\text{ and } x \\neq 2\\}$',
            },
            {
              label: '(x)',
              prompt: 'Complement of $\\{x : x \\ge 7\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Negate $x \\ge 7$ in $\\mathbb{N}$**\nNatural numbers not $\\ge 7$ satisfy $x < 7$.',
                '**List elements**\n$\\{1, 2, 3, 4, 5, 6\\}$ (or $\\{x : x \\in \\mathbb{N} \\text{ and } x < 7\\}$).',
              ],
              answer: '$\\{1, 2, 3, 4, 5, 6\\}$',
            },
            {
              label: '(xi)',
              prompt: 'Complement of $\\{x : x \\in \\mathbb{N} \\text{ and } 2x + 1 > 10\\}$ in $U = \\mathbb{N}$.',
              steps: [
                '**Solve inequality $2x + 1 > 10$**\n$2x > 9 \\implies x > 4.5$. So the given set is $\\{5, 6, 7, \\dots\\}$.',
                '**Take complement in $\\mathbb{N}$**\n$\\{x : x \\in \\mathbb{N} \\text{ and } x \\le \\frac{9}{2}\\} = \\{1, 2, 3, 4\\}$.',
              ],
              answer: '$\\{1, 2, 3, 4\\}$',
            },
          ],
        },
        {
          id: '1-5-4',
          number: '4',
          question:
            "If $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$, $A = \\{2, 4, 6, 8\\}$, and $B = \\{2, 3, 5, 7\\}$, verify that: (i) $(A \\cup B)' = A' \\cap B'$ and (ii) $(A \\cap B)' = A' \\cup B'$.",
          steps: [
            '**Find complements**\n$A\' = \\{1, 3, 5, 7, 9\\}$ and $B\' = \\{1, 4, 6, 8, 9\\}$.',
            '**Part (i)**\n$$\n\\begin{aligned}\nA \\cup B &= \\{2, 3, 4, 5, 6, 7, 8\\} \\\\\n(A \\cup B)\' &= \\{1, 9\\}\n\\end{aligned}\n$$\nMeanwhile $A\' \\cap B\' = \\{1, 9\\}$. Verified.',
            '**Part (ii)**\n$$\n\\begin{aligned}\nA \\cap B &= \\{2\\} \\\\\n(A \\cap B)\' &= \\{1, 3, 4, 5, 6, 7, 8, 9\\}\n\\end{aligned}\n$$\nMeanwhile:\n$$A\' \\cup B\' = \\{1, 3, 4, 5, 6, 7, 8, 9\\}$$\nVerified.',
          ],
          answer: 'Both De Morgan identities verified.',
          subParts: [
            {
              label: '(i)',
              prompt: "Verify $(A \\cup B)' = A' \\cap B'$.",
              given: '$U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}, \\; A = \\{2, 4, 6, 8\\}, \\; B = \\{2, 3, 5, 7\\}$.',
              steps: [
                '**Compute LHS**\n$A \\cup B = \\{2, 3, 4, 5, 6, 7, 8\\}$, so $(A \\cup B)\' = U - (A \\cup B) = \\{1, 9\\}$.',
                '**Compute $A\'$ and $B\'$**\n$A\' = \\{1, 3, 5, 7, 9\\}$ and $B\' = \\{1, 4, 6, 8, 9\\}$.',
                '**Compute RHS**\n$A\' \\cap B\' = \\{1, 9\\} = \\text{LHS}$. Verified.',
              ],
              answer: "$\\text{LHS} = \\text{RHS} = \\{1, 9\\}$. Verified.",
            },
            {
              label: '(ii)',
              prompt: "Verify $(A \\cap B)' = A' \\cup B'$.",
              given: '$U = \\{1..9\\}, \\; A\' = \\{1, 3, 5, 7, 9\\}, \\; B\' = \\{1, 4, 6, 8, 9\\}$.',
              steps: [
                '**Compute LHS**\n$A \\cap B = \\{2\\}$, so $(A \\cap B)\' = U - \\{2\\} = \\{1, 3, 4, 5, 6, 7, 8, 9\\}$.',
                '**Compute RHS**\n$A\' \\cup B\' = \\{1, 3, 4, 5, 6, 7, 8, 9\\} = \\text{LHS}$. Verified.',
              ],
              answer: "$\\text{LHS} = \\text{RHS} = \\{1, 3, 4, 5, 6, 7, 8, 9\\}$. Verified.",
            },
          ],
        },
        {
          id: '1-5-5',
          number: '5',
          question:
            "Draw appropriate Venn diagram for each of the following: (i) $(A \\cup B)'$ (ii) $A' \\cap B'$ (iii) $(A \\cap B)'$ (iv) $A' \\cup B'$.",
          solutionFigure: 'venn-sets-ab',
          steps: [
            '**Part (i)**\n$(A \\cup B)\'$: shade the entire region inside universal box $U$ that lies strictly OUTSIDE both circles $A$ and $B$.',
            '**Part (ii)**\n$A\' \\cap B\'$: overlap of outside-$A$ and outside-$B$, which is identically the region outside both circles ($= (A \\cup B)\'$).',
            '**Part (iii)**\n$(A \\cap B)\'$: shade everything inside $U$ EXCEPT the lens-shaped intersection $A \\cap B$.',
            '**Part (iv)**\n$A\' \\cup B\'$: union of outside-$A$ and outside-$B$, which shades everything except $A \\cap B$ ($= (A \\cap B)\'$).',
          ],
          answer: '(i) & (ii) shade outside both sets; (iii) & (iv) shade everything except overlap $A \\cap B$.',
          subParts: [
            {
              label: '(i)',
              prompt: "Draw Venn diagram description for $(A \\cup B)'$.",
              steps: [
                '**Identify region $A \\cup B$**\n$A \\cup B$ consists of everything inside circle $A$ or circle $B$ (or both).',
                '**Shade complement outside $A \\cup B$**\nShade the entire region inside universal rectangle $U$ that lies strictly OUTSIDE both circles $A$ and $B$.',
              ],
              answer: 'Region inside $U$ outside both circles $A$ and $B$.',
            },
            {
              label: '(ii)',
              prompt: "Draw Venn diagram description for $A' \\cap B'$.",
              steps: [
                '**Locate $A\'$ and $B\'$**\n$A\'$ is outside circle $A$; $B\'$ is outside circle $B$.',
                '**Take intersection of shaded regions**\nPoints simultaneously outside $A$ and outside $B$ form the region outside both circles (same as $(A \\cup B)\'$ by De Morgan’s law).',
              ],
              answer: 'Region inside $U$ outside both circles $A$ and $B$.',
            },
            {
              label: '(iii)',
              prompt: "Draw Venn diagram description for $(A \\cap B)'$.",
              steps: [
                '**Identify $A \\cap B$**\n$A \\cap B$ is the central lens-shaped overlap between circles $A$ and $B$.',
                '**Shade complement**\nShade the entire rectangle $U$ (including non-overlapping parts of $A$ and $B$) EXCEPT the central overlap $A \\cap B$.',
              ],
              answer: 'Everything in $U$ except the common overlap $A \\cap B$.',
            },
            {
              label: '(iv)',
              prompt: "Draw Venn diagram description for $A' \\cup B'$.",
              steps: [
                '**Combine $A\'$ (outside $A$) and $B\'$ (outside $B$)**\nEvery region except points inside BOTH $A$ and $B$ lies either outside $A$ or outside $B$.',
                '**Shade region**\nShade everything in $U$ except the common intersection $A \\cap B$ (same as $(A \\cap B)\'$).',
              ],
              answer: 'Everything in $U$ except the common overlap $A \\cap B$.',
            },
          ],
        },
        {
          id: '1-5-6',
          number: '6',
          question:
            "Let $U$ be the set of all triangles in a plane. If $A$ is the set of all triangles with at least one angle different from $60^\\circ$, what is $A'$?",
          steps: [
            "Every triangle in $U$ is either in $A$ (has at least one angle $\\neq 60^\\circ$) or in $A'$ (has NO angle different from $60^\\circ$).",
            "Having no angle different from $60^\\circ$ means all three angles equal $60^\\circ$.",
            "Triangles with all angles $60^\\circ$ are precisely equilateral triangles.",
          ],
          answer: "$A'$ is the set of all equilateral triangles.",
        },
        {
          id: '1-5-7',
          number: '7',
          question:
            "Fill in the blanks to make each of the following a true statement:\n(i) $A \\cup A' = \\dots$  (ii) $\\emptyset' \\cap A = \\dots$  (iii) $A \\cap A' = \\dots$  (iv) $U' \\cap A = \\dots$",
          steps: [
            '**Part (i)**\nA set together with everything outside it forms the universal set: $A \\cup A\' = U$.',
            '**Part (ii)**\n$\\emptyset\' = U$, so $\\emptyset\' \\cap A = U \\cap A = A$.',
            '**Part (iii)**\nNo element can simultaneously be in $A$ and outside $A$: $A \\cap A\' = \\emptyset$.',
            '**Part (iv)**\n$U\' = \\emptyset$, so:\n$$U\' \\cap A = \\emptyset \\cap A = \\emptyset$$',
          ],
          answer: '(i) $U$, (ii) $A$, (iii) $\\emptyset$, (iv) $\\emptyset$',
          subParts: [
            {
              label: '(i)',
              prompt: "Fill in the blank: $A \\cup A' = \\dots$",
              steps: [
                '**Combine $A$ and its complement $A\'$**\nEvery element of $U$ is either in $A$ or not in $A$ ($\\in A\'$).',
                '**Write result**\n$A \\cup A\' = U$ (Complement Law).',
              ],
              answer: '$U$',
            },
            {
              label: '(ii)',
              prompt: "Fill in the blank: $\\emptyset' \\cap A = \\dots$",
              steps: [
                '**Evaluate $\\emptyset\'$**\nSince $\\emptyset$ has no elements, its complement in $U$ is $\\emptyset\' = U$.',
                '**Intersect with $A$**\n$U \\cap A = A$.',
              ],
              answer: '$A$',
            },
            {
              label: '(iii)',
              prompt: "Fill in the blank: $A \\cap A' = \\dots$",
              steps: [
                '**Look for common elements of $A$ and $A\'$**\nBy definition, $A\'$ contains elements NOT in $A$, so no element can lie in both.',
                '**Write result**\n$A \\cap A\' = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
            {
              label: '(iv)',
              prompt: "Fill in the blank: $U' \\cap A = \\dots$",
              steps: [
                '**Evaluate $U\'$**\nSince $U$ contains all elements, $U\' = U - U = \\emptyset$.',
                '**Intersect with $A$**\n$\\emptyset \\cap A = \\emptyset$.',
              ],
              answer: '$\\emptyset$',
            },
          ],
        },
      ],
    },
    {
      id: '1-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 1 (Rationalised)',
      topicSummary: 'Set identities, inclusion proofs, and algebraic conditions (All 10 Rationalised Questions)',
      questions: [
        {
          id: '1-m-1',
          number: '1',
          question:
            'Decide among the following sets, which sets are subsets of one and another: $A = \\{x : x \\in \\mathbb{R}, \\; x^2 - 8x + 12 = 0\\}, \\; B = \\{2, 4, 6\\}, \\; C = \\{2, 4, 6, 8, \\dots\\}, \\; D = \\{6\\}$.',
          steps: [
            '**Solve the quadratic equation for $A$**\n$$\n\\begin{aligned}\nx^2 - 8x + 12 &= 0 \\\\\n(x - 2)(x - 6) &= 0 \\\\\nA &= \\{2, 6\\}\n\\end{aligned}\n$$',
            '**Compare sets**\n- Since $6 \\in A$, we have $D \\subset A$.\n- Since $2, 6 \\in B$, we have $A \\subset B$.\n- Since $2, 4, 6 \\in C$, we have $B \\subset C$.',
            'By transitivity of subset inclusion, $D \\subset A \\subset B \\subset C$ (so $D \\subset B, D \\subset C, A \\subset C$ as well).',
          ],
          answer: '$D \\subset A \\subset B \\subset C$',
        },
        {
          id: '1-m-2',
          number: '2',
          question:
            'In each of the following, determine whether the statement is true or false. If it is true, prove it. If it is false, give an example:\n(i) If $x \\in A$ and $A \\in B$, then $x \\in B$.\n(ii) If $A \\subset B$ and $B \\in C$, then $A \\in C$.\n(iii) If $A \\subset B$ and $B \\subset C$, then $A \\subset C$.\n(iv) If $A \\not\\subset B$ and $B \\not\\subset C$, then $A \\not\\subset C$.\n(v) If $x \\in A$ and $A \\not\\subset B$, then $x \\in B$.\n(vi) If $A \\subset B$ and $x \\notin B$, then $x \\notin A$.',
          steps: [
            '**Part (i)**\nFalse: take $A = \\{1\\}, B = \\{\\{1\\}, 2\\}$; $1 \\in A, A \\in B$, yet $1 \\notin B$.',
            '**Part (ii)**\nFalse: take $A = \\{1\\}, B = \\{1, 2\\}, C = \\{\\{1, 2\\}, 3\\}$; $A \\subset B, B \\in C$, yet $A \\notin C$.',
            '**Part (iii)**\nTrue: any:\n$$\n\\begin{gathered}\nx \\in A \\\\\nx \\in B\n\\end{gathered}\n$$\n(since $A \\subset B$):\n$$x \\in C$$\n(since $B \\subset C$).',
            '**Part (iv)**\nFalse: $A = \\{1\\}, B = \\{2\\}, C = \\{1, 3\\}$; $A \\not\\subset B$ and $B \\not\\subset C$, yet $A \\subset C$.',
            '**Part (v)**\nFalse: $A = \\{1, 2\\}, B = \\{2, 3\\}$, $1 \\in A$ and $A \\not\\subset B$, yet $1 \\notin B$.',
            '**Part (vi)**\nTrue (contrapositive): if $x \\in A$, then $A \\subset B$ forces $x \\in B$, contradicting $x \\notin B$.',
          ],
          answer: '(i) F, (ii) F, (iii) T, (iv) F, (v) F, (vi) T',
          subParts: [
            {
              label: '(i)',
              prompt: 'True or False: If $x \\in A$ and $A \\in B$, then $x \\in B$.',
              steps: [
                '**Distinguish membership ($\\in$) from subset ($\\subset$)**\n$A \\in B$ means $A$ itself is a single element of $B$, not that elements of $A$ lie inside $B$.',
                '**Construct a counterexample**\nLet $A = \\{1\\}$ and $B = \\{\\{1\\}, 2\\}$. Here $1 \\in A$ and $A \\in B$, yet $1 \\notin B$.',
              ],
              answer: 'False (counterexample: $A = \\{1\\}, B = \\{\\{1\\}, 2\\}$).',
            },
            {
              label: '(ii)',
              prompt: 'True or False: If $A \\subset B$ and $B \\in C$, then $A \\in C$.',
              steps: [
                '**Test with a concrete example**\nLet $A = \\{1\\}, \\; B = \\{1, 2\\}, \\; C = \\{\\{1, 2\\}, 3\\}$.',
                '**Verify hypothesis and conclusion**\n$A \\subset B$ and $B \\in C$ both hold, but the elements of $C$ are $\\{1, 2\\}$ and $3$, so $\\{1\\} = A \\notin C$.',
              ],
              answer: 'False (counterexample: $A = \\{1\\}, B = \\{1, 2\\}, C = \\{\\{1, 2\\}, 3\\}$).',
            },
            {
              label: '(iii)',
              prompt: 'True or False: If $A \\subset B$ and $B \\subset C$, then $A \\subset C$.',
              steps: [
                '**Take an arbitrary element $x \\in A$**\nSince $A \\subset B$, every element of $A$ is in $B$, so $x \\in B$.',
                '**Use $B \\subset C$**\nSince $B \\subset C$, $x \\in B \\implies x \\in C$. Therefore $A \\subset C$.',
              ],
              answer: 'True (proved above).',
            },
            {
              label: '(iv)',
              prompt: 'True or False: If $A \\not\\subset B$ and $B \\not\\subset C$, then $A \\not\\subset C$.',
              steps: [
                '**Construct a counterexample where $A \\subset C$ still holds**\nLet $A = \\{1\\}, \\; B = \\{2\\}, \\; C = \\{1, 3\\}$.',
                '**Check conditions**\n$A \\not\\subset B$ ($1 \\notin B$) and $B \\not\\subset C$ ($2 \\notin C$), yet $A = \\{1\\} \\subset \\{1, 3\\} = C$.',
              ],
              answer: 'False (counterexample: $A = \\{1\\}, B = \\{2\\}, C = \\{1, 3\\}$).',
            },
            {
              label: '(v)',
              prompt: 'True or False: If $x \\in A$ and $A \\not\\subset B$, then $x \\in B$.',
              steps: [
                '**Construct a counterexample**\nLet $A = \\{1, 2\\}$ and $B = \\{2, 3\\}$.',
                '**Check conditions**\nTake $x = 1 \\in A$. Since $1 \\notin B$, $A \\not\\subset B$ holds, yet $1 \\notin B$.',
              ],
              answer: 'False (counterexample: $A = \\{1, 2\\}, B = \\{2, 3\\}, x = 1$).',
            },
            {
              label: '(vi)',
              prompt: 'True or False: If $A \\subset B$ and $x \\notin B$, then $x \\notin A$.',
              steps: [
                '**Prove by contradiction**\nSuppose $x \\in A$. Since $A \\subset B$, this would force $x \\in B$.',
                '**Spot contradiction**\nThis contradicts the given fact that $x \\notin B$. Hence $x \\notin A$.',
              ],
              answer: 'True (proved above).',
            },
          ],
        },
        {
          id: '1-m-3',
          number: '3',
          question: 'Let $A, B,$ and $C$ be the sets such that $A \\cup B = A \\cup C$ and $A \\cap B = A \\cap C$. Show that $B = C$.',
          steps: [
            'Start with $B = B \\cap (A \\cup B)$ (absorption law).',
            '**Replace $A \\cup B$ with $A \\cup C$ and apply distributive law**\n$$B = B \\cap (A \\cup C) = (B \\cap A) \\cup (B \\cap C)$$',
            '**Since $B \\cap A = A \\cap B = A \\cap C$**\n$$B = (A \\cap C) \\cup (B \\cap C) = (A \\cup B) \\cap C = (A \\cup C) \\cap C = C$$',
          ],
          answer: 'Proved $B = C$.',
        },
        {
          id: '1-m-4',
          number: '4',
          question:
            'Show that the following four conditions are equivalent: (i) $A \\subset B$ (ii) $A - B = \\emptyset$ (iii) $A \\cup B = B$ (iv) $A \\cap B = A$.',
          steps: [
            '**Part (i)**\n$\\implies$ (ii): If $A \\subset B$, every element of $A$ is in $B$, so no element belongs to $A$ without belonging to $B$, i.e. $A - B = \\emptyset$.',
            '**Part (ii)**\n$\\implies$ (iii): If $A - B = \\emptyset$, every $x \\in A$ lies in $B$, so $A \\cup B = B$.',
            '**Part (iii)**\n$\\implies$ (iv): If $A \\cup B = B$, then $A \\subseteq B$, so elements common to $A$ and $B$ are all of $A$: $A \\cap B = A$.',
            '**Part (iv)**\n$\\implies$ (i): If $A \\cap B = A$, any $x \\in A$ lies in $A \\cap B$, hence $x \\in B$, proving $A \\subset B$.',
          ],
          answer: 'Cyclic equivalence (i) $\\implies$ (ii) $\\implies$ (iii) $\\implies$ (iv) $\\implies$ (i) proved.',
          subParts: [
            {
              label: '(i) ⇒ (ii)',
              prompt: 'Prove that if $A \\subset B$, then $A - B = \\emptyset$.',
              steps: [
                '**Recall definition of $A - B$**\n$A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}$.',
                '**Apply $A \\subset B$**\nSince every $x \\in A$ also satisfies $x \\in B$, no element can satisfy both $x \\in A$ and $x \\notin B$. Hence $A - B = \\emptyset$.',
              ],
              answer: 'Proved: $A \\subset B \\implies A - B = \\emptyset$.',
            },
            {
              label: '(ii) ⇒ (iii)',
              prompt: 'Prove that if $A - B = \\emptyset$, then $A \\cup B = B$.',
              steps: [
                '**Show $B \\subset A \\cup B$**\nBy definition of union, every element of $B$ is in $A \\cup B$.',
                '**Show $A \\cup B \\subset B$**\nSince $A - B = \\emptyset$, every $x \\in A$ must also belong to $B$. Thus $x \\in A \\cup B \\implies x \\in B$, giving $A \\cup B = B$.',
              ],
              answer: 'Proved: $A - B = \\emptyset \\implies A \\cup B = B$.',
            },
            {
              label: '(iii) ⇒ (iv)',
              prompt: 'Prove that if $A \\cup B = B$, then $A \\cap B = A$.',
              steps: [
                '**Use distributive / subset consequence**\nSince $A \\subset A \\cup B = B$, every element $x \\in A$ also belongs to $B$.',
                '**Verify $A \\cap B = A$**\n$A \\cap B \\subset A$ is always true, and for any $x \\in A$ we have $x \\in A$ and $x \\in B$, so $x \\in A \\cap B$. Hence $A \\cap B = A$.',
              ],
              answer: 'Proved: $A \\cup B = B \\implies A \\cap B = A$.',
            },
            {
              label: '(iv) ⇒ (i)',
              prompt: 'Prove that if $A \\cap B = A$, then $A \\subset B$.',
              steps: [
                '**Take an arbitrary element $x \\in A$**\nSince $A = A \\cap B$, $x \\in A \\cap B$.',
                '**Conclude $x \\in B$**\nBy definition of intersection, $x \\in B$. Thus $A \\subset B$, completing the cycle.',
              ],
              answer: 'Proved: $A \\cap B = A \\implies A \\subset B$.',
            },
          ],
        },
        {
          id: '1-m-5',
          number: '5',
          question: 'Show that if $A \\subset B$, then $C - B \\subset C - A$.',
          steps: [
            'Let $x$ be an arbitrary element of $C - B$.',
            'By definition of set difference, $x \\in C$ and $x \\notin B$.',
            'Since $A \\subset B$, if $x$ were in $A$, it would have to be in $B$. Hence $x \\notin A$.',
            'Thus $x \\in C$ and $x \\notin A$, meaning $x \\in C - A$. Therefore $C - B \\subset C - A$.',
          ],
          answer: 'Proved $C - B \\subset C - A$.',
        },
        {
          id: '1-m-6',
          number: '6',
          question: 'Show that for any sets $A$ and $B$, $A = (A \\cap B) \\cup (A - B)$ and $A \\cup (B - A) = (A \\cup B)$ (Rationalised Misc Q6).',
          steps: [
            '**Part 1**\nWrite $A - B = A \\cap B\'$. Then $(A \\cap B) \\cup (A \\cap B\') = A \\cap (B \\cup B\')$ by distributive law.',
            "Since $B \\cup B' = U$, we get $A \\cap U = A$.",
            '**Part 2**\n$$A \\cup (B - A) = A \\cup (B \\cap A\') = (A \\cup B) \\cap (A \\cup A\') = (A \\cup B) \\cap U = A \\cup B$$',
          ],
          answer: 'Both set identities proved.',
          subParts: [
            {
              label: 'Part 1',
              prompt: 'Show that $A = (A \\cap B) \\cup (A - B)$.',
              formulaUsed: "Set difference law $A - B = A \\cap B'$ and Distributive Law",
              steps: [
                '**Rewrite $A - B$ using complement**\n$$(A \\cap B) \\cup (A - B) = (A \\cap B) \\cup (A \\cap B\')$$',
                '**Factor out $A$ using distributive law**\n$$= A \\cap (B \\cup B\')$$',
                '**Use complement law $B \\cup B\' = U$**\n$$= A \\cap U = A$$',
              ],
              answer: 'Proved $A = (A \\cap B) \\cup (A - B)$.',
            },
            {
              label: 'Part 2',
              prompt: 'Show that $A \\cup (B - A) = A \\cup B$.',
              formulaUsed: "Set difference law $B - A = B \\cap A'$ and Distributive Law",
              steps: [
                '**Rewrite $B - A$ using complement**\n$$A \\cup (B - A) = A \\cup (B \\cap A\')$$',
                '**Apply distributive law**\n$$= (A \\cup B) \\cap (A \\cup A\')$$',
                '**Simplify using $A \\cup A\' = U$**\n$$= (A \\cup B) \\cap U = A \\cup B$$',
              ],
              answer: 'Proved $A \\cup (B - A) = A \\cup B$.',
            },
          ],
        },
        {
          id: '1-m-7',
          number: '7',
          question: 'Using properties of sets, show that (i) $A \\cup (A \\cap B) = A$ and (ii) $A \\cap (A \\cup B) = A$ (Rationalised Misc Q7).',
          steps: [
            '**Part (i)**\nSince $A \\subset A$ and $(A \\cap B) \\subset A$, their union cannot add any element outside $A$: alternatively,\n$$A \\cup (A \\cap B) = (A \\cap U) \\cup (A \\cap B) = A \\cap (U \\cup B) = A \\cap U = A$$',
            '**Part (ii)**\nBy distributive law, $A \\cap (A \\cup B) = (A \\cap A) \\cup (A \\cap B) = A \\cup (A \\cap B) = A$ (using part (i)).',
          ],
          answer: 'Both absorption laws proved.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Using properties of sets, show that $A \\cup (A \\cap B) = A$.',
              steps: [
                '**Replace $A$ with $A \\cap U$**\n$$A \\cup (A \\cap B) = (A \\cap U) \\cup (A \\cap B)$$',
                '**Apply distributive law**\n$$= A \\cap (U \\cup B)$$',
                '**Simplify since $U \\cup B = U$**\n$$= A \\cap U = A$$',
              ],
              answer: 'Proved $A \\cup (A \\cap B) = A$.',
            },
            {
              label: '(ii)',
              prompt: 'Using properties of sets, show that $A \\cap (A \\cup B) = A$.',
              steps: [
                '**Apply distributive law**\n$$A \\cap (A \\cup B) = (A \\cap A) \\cup (A \\cap B)$$',
                '**Apply idempotent law $A \\cap A = A$**\n$$= A \\cup (A \\cap B)$$',
                '**Use result from Part (i)**\n$$= A$$',
              ],
              answer: 'Proved $A \\cap (A \\cup B) = A$.',
            },
          ],
        },
        {
          id: '1-m-8',
          number: '8',
          question: 'Show that $A \\cap B = A \\cap C$ need not imply $B = C$ (Rationalised Misc Q8).',
          steps: [
            'To disprove a universal statement, provide a concrete counterexample.',
            'Let:\n$$A = \\{1\\}, \\; B = \\{1, 2\\}, \\; C = \\{1, 3\\}$$',
            'Compute $A \\cap B = \\{1\\}$ and $A \\cap C = \\{1\\}$, so $A \\cap B = A \\cap C$, yet $B \\neq C$.',
          ],
          answer: 'Counterexample: $A = \\{1\\}, B = \\{1, 2\\}, C = \\{1, 3\\}$.',
        },
        {
          id: '1-m-9',
          number: '9',
          question:
            'Let $A$ and $B$ be sets. If $A \\cap X = B \\cap X = \\emptyset$ and $A \\cup X = B \\cup X$ for some set $X$, show that $A = B$ (Rationalised Misc Q9).',
          steps: [
            'Start with:\n$$A = A \\cap (A \\cup X) = A \\cap (B \\cup X)$$',
            '**Distribute**\n$$A = (A \\cap B) \\cup (A \\cap X) = (A \\cap B) \\cup \\emptyset = A \\cap B$$',
            'Similarly,\n$$B = B \\cap (B \\cup X) = B \\cap (A \\cup X) = (B \\cap A) \\cup (B \\cap X) = A \\cap B$$',
            'Since both equal $A \\cap B$, $A = B$.',
          ],
          answer: 'Proved $A = B$.',
        },
        {
          id: '1-m-10',
          number: '10',
          question:
            'Find sets $A, B,$ and $C$ such that $A \\cap B, B \\cap C,$ and $A \\cap C$ are non-empty sets and $A \\cap B \\cap C = \\emptyset$ (Rationalised Misc Q10).',
          steps: [
            'Construct pairwise overlapping sets that share no common element across all three.',
            'Choose:\n$$A = \\{1, 2\\}, \\; B = \\{2, 3\\}, \\; C = \\{1, 3\\}$$',
            '**Verify**\n$A \\cap B = \\{2\\} \\neq \\emptyset$, $B \\cap C = \\{3\\} \\neq \\emptyset$, $A \\cap C = \\{1\\} \\neq \\emptyset$, and $A \\cap B \\cap C = \\emptyset$.',
          ],
          answer: '$A = \\{1, 2\\}, \\; B = \\{2, 3\\}, \\; C = \\{1, 3\\}$ (example)',
        },
      ],
    },
  ],
};
