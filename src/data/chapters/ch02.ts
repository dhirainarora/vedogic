import type {ChapterData} from '../../types/ncert';

export const CHAPTER_02: ChapterData = {
  number: 2,
  slug: 'relations-and-functions',
  title: 'Relations and Functions',
  unit: 'Sets and Functions',
  summary:
    'Complete NCERT coverage of Cartesian products, ordered pairs, relations, domain, codomain, range, functions as special relations, standard real-valued functions and their graphs, and algebra of real functions.',
  rationalisationNote:
    'Retained completely in the latest rationalised NCERT edition with Exercises 2.1, 2.2, 2.3, and Miscellaneous Exercise.',
  visualizer: 'function-graphs',
  formulas: [
    {name: 'Cartesian Product Size', expression: 'n(A \\times B) = n(A) \\cdot n(B)'},
    {name: 'Total Relations', expression: '\\text{Total relations from } A \\text{ to } B = 2^{n(A)\\cdot n(B)}'},
    {name: 'Modulus Function', expression: '|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}'},
    {name: 'Signum Function', expression: '\\operatorname{sgn}(x) = \\begin{cases} 1, & x > 0 \\\\ 0, & x = 0 \\\\ -1, & x < 0 \\end{cases}'},
    {name: 'Greatest Integer', expression: '[x] = \\text{greatest integer } \\le x'},
    {name: 'Algebra of Functions', expression: '(f \\pm g)(x) = f(x) \\pm g(x), \\; (fg)(x) = f(x)g(x)'},
  ],
  concepts: [
    {
      title: 'Cartesian Products of Sets',
      explanation:
        'Given two non-empty sets $P$ and $Q$, the Cartesian product $P \\times Q$ is the set of all ordered pairs $(p, q)$ where $p \\in P$ and $q \\in Q$. Two ordered pairs $(a, b)$ and $(c, d)$ are equal if and only if $a = c$ and $b = d$.',
      formula: 'A \\times B = \\{(a, b) : a \\in A, \\; b \\in B\\}',
      example: {
        label: 'NCERT Example',
        prompt: 'If $P = \\{a, b, c\\}$ and $Q = \\{r\\}$, form $P \\times Q$ and $Q \\times P$. Are they equal?',
        solution:
          '$P \\times Q = \\{(a, r), (b, r), (c, r)\\}$ and $Q \\times P = \\{(r, a), (r, b), (r, c)\\}$. Not equal because ordered pairs differ.',
      },
    },
    {
      title: 'Relations: Domain, Codomain & Range',
      explanation:
        'A relation $R$ from non-empty set $A$ to non-empty set $B$ is any subset of $A \\times B$. The set of all first elements of ordered pairs in $R$ is the Domain, the set of all second elements is the Range, and the whole set $B$ is the Codomain ($\\text{Range} \\subseteq \\text{Codomain}$).',
      formula: 'R \\subseteq A \\times B, \\quad \\text{Range}(R) \\subseteq B',
    },
    {
      title: 'Functions & Standard Real Functions',
      explanation:
        'A relation $f$ from $A$ to $B$ is a function if every element of $A$ has one and only one image in $B$. No two distinct ordered pairs in $f$ can share the same first element.',
      table: {
        headers: ['Function', 'Formula $f(x)$', 'Domain', 'Range'],
        rows: [
          ['Identity', '$x$', '$\\mathbb{R}$', '$\\mathbb{R}$'],
          ['Constant', '$c$', '$\\mathbb{R}$', '$\\{c\\}$'],
          ['Modulus', '$|x|$', '$\\mathbb{R}$', '$[0, \\infty)$'],
          ['Signum', '$|x|/x \\; (x\\neq 0), \\; 0 \\; (x=0)$', '$\\mathbb{R}$', '$\\{-1, 0, 1\\}$'],
          ['Greatest Integer', '$[x]$', '$\\mathbb{R}$', '$\\mathbb{Z}$'],
          ['Reciprocal', '$1/x$', '$\\mathbb{R} - \\{0\\}$', '$\\mathbb{R} - \\{0\\}$'],
        ],
      },
    },
  ],
  exercises: [
    {
      id: '2-1',
      label: 'Ex 2.1',
      title: 'Exercise 2.1',
      topicSummary: 'Ordered pairs and Cartesian products (All 10 Questions)',
      questions: [
        {
          id: '2-1-1',
          number: '1',
          question: 'If $\\left(\\frac{x}{3} + 1, \\; y - \\frac{2}{3}\\right) = \\left(\\frac{5}{3}, \\; \\frac{1}{3}\\right)$, find the values of $x$ and $y$.',
          steps: [
            'Two ordered pairs are equal if and only if their corresponding components are equal.',
            '**Equate $x$-coordinates**\n$$\n\\begin{aligned}\n\\frac{x}{3} + 1 &= \\frac{5}{3} \\\\\n\\frac{x}{3} &= \\frac{2}{3} \\\\\nx &= 2\n\\end{aligned}\n$$',
            '**Equate $y$-coordinates**\n$$\n\\begin{aligned}\ny - \\frac{2}{3} &= \\frac{1}{3} \\\\\ny &= \\frac{1}{3} + \\frac{2}{3} = 1\n\\end{aligned}\n$$',
          ],
          answer: '$x = 2, \\; y = 1$',
        },
        {
          id: '2-1-2',
          number: '2',
          question: 'If the set $A$ has $3$ elements and the set $B = \\{3, 4, 5\\}$, then find the number of elements in $(A \\times B)$.',
          steps: [
            'Given $n(A) = 3$ and $B = \\{3, 4, 5\\}$, so $n(B) = 3$.',
            '**Use the cardinality rule**\n$n(A \\times B) = n(A) \\times n(B)$.',
            '**Substitute values**\n$n(A \\times B) = 3 \\times 3 = 9$.',
          ],
          answer: '$9$ elements',
        },
        {
          id: '2-1-3',
          number: '3',
          question: 'If $G = \\{7, 8\\}$ and $H = \\{5, 4, 2\\}$, find $G \\times H$ and $H \\times G$.',
          steps: [
            'Pair each element of $G$ as first entry with each element of $H$ as second entry:',
            '$$G \\times H = \\{(7, 5), (7, 4), (7, 2), (8, 5), (8, 4), (8, 2)\\}$$',
            'Pair each element of $H$ as first entry with each element of $G$:',
            '$$H \\times G = \\{(5, 7), (5, 8), (4, 7), (4, 8), (2, 7), (2, 8)\\}$$',
          ],
          answer: '$G \\times H = \\{(7,5),(7,4),(7,2),(8,5),(8,4),(8,2)\\}$; reverse pairs for $H \\times G$.',
        },
        {
          id: '2-1-4',
          number: '4',
          question:
            'State whether each of the following statements are true or false. If the statement is false, rewrite the given statement correctly:\n(i) If $P = \\{m, n\\}$ and $Q = \\{n, m\\}$, then $P \\times Q = \\{(m, n), (n, m)\\}$.\n(ii) If $A$ and $B$ are non-empty sets, then $A \\times B$ is a non-empty set of ordered pairs $(x, y)$ such that $x \\in A$ and $y \\in B$.\n(iii) If $A = \\{1, 2\\}, B = \\{3, 4\\}$, then $A \\times (B \\cap \\emptyset) = \\emptyset$.',
          steps: [
            '**Part (i)**\nFalse: $n(P \\times Q) = 2 \\times 2 = 4$. Corrected:\n$$P \\times Q = \\{(m, n), (m, m), (n, n), (n, m)\\}$$',
            '**(ii) True**\nby definition of Cartesian product of non-empty sets.',
            '**Part (iii)**\nTrue: $B \\cap \\emptyset = \\emptyset$, and Cartesian product of any set with $\\emptyset$ is $\\emptyset$.',
          ],
          answer: '(i) False, (ii) True, (iii) True',
          subParts: [
            {
              label: '(i)',
              prompt: 'If $P = \\{m, n\\}$ and $Q = \\{n, m\\}$, then $P \\times Q = \\{(m, n), (n, m)\\}$.',
              given: '$P = \\{m, n\\}$ ($2$ elements) and $Q = \\{n, m\\}$ ($2$ elements).',
              formulaUsed: '$n(P \\times Q) = n(P) \\cdot n(Q)$',
              steps: [
                '**Check total number of ordered pairs**\n$n(P \\times Q) = 2 \\times 2 = 4$, whereas the given set lists only $2$ pairs.',
                '**Form all ordered pairs $(p, q)$ with $p \\in P, q \\in Q$**\n$P \\times Q = \\{(m, n), (m, m), (n, n), (n, m)\\}$.',
              ],
              answer: 'False. Corrected statement: $P \\times Q = \\{(m, n), (m, m), (n, n), (n, m)\\}$.',
            },
            {
              label: '(ii)',
              prompt: 'If $A$ and $B$ are non-empty sets, then $A \\times B$ is a non-empty set of ordered pairs $(x, y)$ such that $x \\in A$ and $y \\in B$.',
              steps: [
                '**Recall Cartesian product definition**\n$A \\times B = \\{(x, y) : x \\in A \\text{ and } y \\in B\\}$.',
                '**Check non-emptiness**\nSince $A \\neq \\emptyset$ and $B \\neq \\emptyset$, we can choose at least one $x \\in A$ and $y \\in B$, so $(x, y) \\in A \\times B$.',
              ],
              answer: 'True',
            },
            {
              label: '(iii)',
              prompt: 'If $A = \\{1, 2\\}, B = \\{3, 4\\}$, then $A \\times (B \\cap \\emptyset) = \\emptyset$.',
              given: '$A = \\{1, 2\\}$, $B = \\{3, 4\\}$.',
              steps: [
                '**Evaluate inner intersection**\nSince $\\emptyset$ has no elements, $B \\cap \\emptyset = \\emptyset$.',
                '**Take Cartesian product with $\\emptyset$**\nNo element can be chosen from $\\emptyset$ as the second coordinate, so $A \\times \\emptyset = \\emptyset$.',
              ],
              answer: 'True',
            },
          ],
        },
        {
          id: '2-1-5',
          number: '5',
          question: 'If $A = \\{-1, 1\\}$, find $A \\times A \\times A$.',
          steps: [
            'First compute:\n$$A \\times A = \\{(-1, -1), (-1, 1), (1, -1), (1, 1)\\}$$',
            'Now take Cartesian product with $A = \\{-1, 1\\}$ to form all $2^3 = 8$ ordered triplets:',
            '$$A \\times A \\times A = \\{(-1,-1,-1), (-1,-1,1), (-1,1,-1), (-1,1,1), (1,-1,-1), (1,-1,1), (1,1,-1), (1,1,1)\\}$$',
          ],
          answer: 'Set of all $8$ triplets listed above.',
        },
        {
          id: '2-1-6',
          number: '6',
          question: 'If $A \\times B = \\{(a, x), (a, y), (b, x), (b, y)\\}$, find $A$ and $B$.',
          steps: [
            'In $A \\times B$, the set of all first elements is $A$ and the set of all second elements is $B$.',
            '**Distinct first elements**\n$$\n\\begin{gathered}\na, b \\\\\nA = \\{a, b\\}\n\\end{gathered}\n$$',
            '**Distinct second elements**\n$$\n\\begin{gathered}\nx, y \\\\\nB = \\{x, y\\}\n\\end{gathered}\n$$',
          ],
          answer: '$A = \\{a, b\\}, \\; B = \\{x, y\\}$',
        },
        {
          id: '2-1-7',
          number: '7',
          question:
            'Let $A = \\{1, 2\\}, B = \\{1, 2, 3, 4\\}, C = \\{5, 6\\},$ and $D = \\{5, 6, 7, 8\\}$. Verify that:\n(i) $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$\n(ii) $A \\times C$ is a subset of $B \\times D$.',
          steps: [
            '**Part (i)**\nSince $B$ and $C$ share no common elements,\n$$\n\\begin{aligned}\nB \\cap C &= \\emptyset \\\\\n\\text{LHS} &= A \\times \\emptyset = \\emptyset\n\\end{aligned}\n$$',
            'Also $A \\times B$ pairs $\\{1,2\\}$ with $\\{1,2,3,4\\}$ while $A \\times C$ pairs $\\{1,2\\}$ with $\\{5,6\\}$, sharing zero ordered pairs:\n$$\\text{RHS} = \\emptyset$$\nThus LHS $=$ RHS.',
            '**Part (ii)**\nSince $A \\subset B$ and $C \\subset D$, every pair $(x, y) \\in A \\times C$ satisfies $x \\in A \\subset B$ and $y \\in C \\subset D$, so:\n$$\n\\begin{gathered}\n(x, y) \\in B \\times D \\\\\nA \\times C \\subset B \\times D\n\\end{gathered}\n$$',
          ],
          answer: 'Both (i) and (ii) verified.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Verify that $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$.',
              given: '$A = \\{1, 2\\}, \\; B = \\{1, 2, 3, 4\\}, \\; C = \\{5, 6\\}$.',
              steps: [
                '**Compute LHS**\nFirst find $B \\cap C = \\{1, 2, 3, 4\\} \\cap \\{5, 6\\} = \\emptyset$.\nTherefore, $\\text{LHS} = A \\times (B \\cap C) = \\{1, 2\\} \\times \\emptyset = \\emptyset$.',
                '**Compute $A \\times B$ and $A \\times C$**\n$$A \\times B = \\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4)\\}$$\n$$A \\times C = \\{(1,5),(1,6),(2,5),(2,6)\\}$$',
                '**Compute RHS**\nSince $A \\times B$ and $A \\times C$ share no common ordered pair,\n$$\\text{RHS} = (A \\times B) \\cap (A \\times C) = \\emptyset = \\text{LHS}$$',
              ],
              answer: '$\\text{LHS} = \\text{RHS} = \\emptyset$. Verified.',
            },
            {
              label: '(ii)',
              prompt: 'Verify that $A \\times C$ is a subset of $B \\times D$.',
              given: '$A = \\{1, 2\\}, B = \\{1, 2, 3, 4\\}, C = \\{5, 6\\}, D = \\{5, 6, 7, 8\\}$.',
              steps: [
                '**Write $A \\times C$**\n$$A \\times C = \\{(1, 5), (1, 6), (2, 5), (2, 6)\\}$$',
                '**Write $B \\times D$**\n$B \\times D = \\{(1,5), (1,6), (1,7), (1,8), (2,5), (2,6), (2,7), (2,8), (3,5), \\dots, (4,8)\\}$.',
                '**Compare elements**\nEvery ordered pair of $A \\times C$ is contained in $B \\times D$ (because $A \\subset B$ and $C \\subset D$). Hence $A \\times C \\subset B \\times D$.',
              ],
              answer: 'Verified: $A \\times C \\subset B \\times D$.',
            },
          ],
        },
        {
          id: '2-1-8',
          number: '8',
          question: 'Let $A = \\{1, 2\\}$ and $B = \\{3, 4\\}$. Write $A \\times B$. How many subsets will $A \\times B$ have? List them.',
          steps: [
            '$$A \\times B = \\{(1, 3), (1, 4), (2, 3), (2, 4)\\}$$\nWhich has $4$ elements.',
            'Total number of subsets $= 2^4 = 16$.',
            '**Subsets**\n$\\emptyset$; 4 singletons; $\\binom{4}{2}=6$ pairs; $\\binom{4}{3}=4$ triples; and $A \\times B$ itself.',
          ],
          answer: '$A \\times B = \\{(1,3),(1,4),(2,3),(2,4)\\}$; $16$ subsets.',
        },
        {
          id: '2-1-9',
          number: '9',
          question: 'Let $A$ and $B$ be two sets such that $n(A) = 3$ and $n(B) = 2$. If $(x, 1), (y, 2), (z, 1)$ are in $A \\times B$, find $A$ and $B$, where $x, y, z$ are distinct elements.',
          steps: [
            'The first elements $x, y, z$ are $3$ distinct elements belonging to $A$, and $n(A) = 3$, so $A = \\{x, y, z\\}$.',
            'The second elements $1, 2$ are $2$ distinct elements belonging to $B$, and $n(B) = 2$, so $B = \\{1, 2\\}$.',
          ],
          answer: '$A = \\{x, y, z\\}, \\; B = \\{1, 2\\}$',
        },
        {
          id: '2-1-10',
          number: '10',
          question: 'The Cartesian product $A \\times A$ has $9$ elements among which are found $(-1, 0)$ and $(0, 1)$. Find the set $A$ and the remaining elements of $A \\times A$.',
          steps: [
            'Since:\n$$n(A \\times A) = n(A) \\cdot n(A) = 9$$\nWe obtain $n(A) = 3$.',
            'From $(-1, 0) \\in A \\times A$ and $(0, 1) \\in A \\times A$, the distinct coordinates $-1, 0, 1$ all belong to $A$, so $A = \\{-1, 0, 1\\}$.',
            'Form all $9$ pairs of $A \\times A$; removing $(-1, 0)$ and $(0, 1)$ leaves $(-1,-1), (-1,1), (0,-1), (0,0), (1,-1), (1,0), (1,1)$.',
          ],
          answer: '$A = \\{-1, 0, 1\\}$; $7$ remaining pairs listed.',
        },
      ],
    },
    {
      id: '2-2',
      label: 'Ex 2.2',
      title: 'Exercise 2.2',
      topicSummary: 'Relations, roster form, domain, codomain, and range (All 9 Questions)',
      questions: [
        {
          id: '2-2-1',
          number: '1',
          question: 'Let $A = \\{1, 2, \\dots, 14\\}$. Define a relation $R$ from $A$ to $A$ by $R = \\{(x, y) : 3x - y = 0, \\text{ where } x, y \\in A\\}$. Write down its domain, codomain, and range.',
          steps: [
            'Rewrite $3x - y = 0$ as $y = 3x$.',
            '**Test $x \\in \\{1, 2, \\dots, 14\\}$ such that $y = 3x \\le 14$**\n$x = 1 \\to 3$, $x = 2 \\to 6$, $x = 3 \\to 9$, $x = 4 \\to 12$ ($x = 5$ gives $15 \\notin A$).',
            'So:\n$$R = \\{(1, 3), (2, 6), (3, 9), (4, 12)\\}$$',
            'Domain $= \\{1, 2, 3, 4\\}$, Codomain $= A = \\{1, 2, \\dots, 14\\}$, Range $= \\{3, 6, 9, 12\\}$.',
          ],
          answer: 'Domain $\\{1,2,3,4\\}$, Codomain $A$, Range $\\{3,6,9,12\\}$',
        },
        {
          id: '2-2-2',
          number: '2',
          question: 'Define a relation $R$ on the set $\\mathbb{N}$ of natural numbers by $R = \\{(x, y) : y = x + 5, \\; x < 4, \\; x, y \\in \\mathbb{N}\\}$. Depict this relationship using roster form. Write down the domain and range.',
          steps: [
            'Natural numbers $x < 4$ are $x = 1, 2, 3$.',
            '**Compute $y = x + 5$**\nfor $x = 1, y = 6$; for $x = 2, y = 7$; for $x = 3, y = 8$.',
            '**Roster form**\n$R = \\{(1, 6), (2, 7), (3, 8)\\}$.',
            'Domain $= \\{1, 2, 3\\}$, Range $= \\{6, 7, 8\\}$.',
          ],
          answer: '$R = \\{(1,6), (2,7), (3,8)\\}$; Domain $\\{1,2,3\\}$; Range $\\{6,7,8\\}$',
        },
        {
          id: '2-2-3',
          number: '3',
          question: '$A = \\{1, 2, 3, 5\\}$ and $B = \\{4, 6, 9\\}$. Define a relation $R$ from $A$ to $B$ by $R = \\{(x, y) : \\text{the difference between } x \\text{ and } y \\text{ is odd}; \\; x \\in A, y \\in B\\}$. Write $R$ in roster form.',
          steps: [
            'The difference $|x - y|$ is odd when one number is even and the other is odd.',
            '**Test $x = 1, 3, 5$ (odd)**\npair with even elements of $B$, namely $4$ and:\n$$\n\\begin{gathered}\n6 \\\\\n(1,4),(1,6),(3,4),(3,6),(5,4),(5,6)\n\\end{gathered}\n$$',
            '**Test $x = 2$ (even)**\npair with odd element of $B$, namely:\n$$\n\\begin{gathered}\n9 \\\\\n(2,9)\n\\end{gathered}\n$$',
          ],
          answer: '$R = \\{(1,4), (1,6), (2,9), (3,4), (3,6), (5,4), (5,6)\\}$',
        },
        {
          id: '2-2-4',
          number: '4',
          question: 'Given $P = \\{5, 6, 7\\}$ and $Q = \\{3, 4, 5\\}$ where $5 \\mapsto 3$, $6 \\mapsto 4$, $7 \\mapsto 5$, write this relation in (i) set-builder form and (ii) roster form. What is its domain and range?',
          steps: [
            'Notice each second element is $2$ less than the first ($3 = 5-2, \\; 4 = 6-2, \\; 5 = 7-2$).',
            '**Part (i)**\nSet-builder form: $R = \\{(x, y) : y = x - 2, \\; x \\in P\\}$ (or $x - y = 2$).',
            '**Part (ii)**\nRoster form: $R = \\{(5, 3), (6, 4), (7, 5)\\}$.',
            'Domain $= \\{5, 6, 7\\}$, Range $= \\{3, 4, 5\\}$.',
          ],
          answer: '$R = \\{(x,y): y = x-2, x\\in P\\} = \\{(5,3),(6,4),(7,5)\\}$; Domain $\\{5,6,7\\}$, Range $\\{3,4,5\\}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Write the relation from $P = \\{5, 6, 7\\}$ to $Q = \\{3, 4, 5\\}$ in set-builder form.',
              given: 'Arrow correspondence: $5 \\mapsto 3, \\; 6 \\mapsto 4, \\; 7 \\mapsto 5$.',
              steps: [
                '**Identify the algebraic rule connecting $x \\in P$ and $y \\in Q$**\nObserve that $3 = 5 - 2$, $4 = 6 - 2$, and $5 = 7 - 2$, so $y = x - 2$.',
                '**Express in set-builder notation**\n$$R = \\{(x, y) : y = x - 2, \\; x \\in P\\}$$',
              ],
              answer: '$R = \\{(x, y) : y = x - 2, \\; x \\in P\\}$',
            },
            {
              label: '(ii)',
              prompt: 'Write the relation $R$ in roster form.',
              steps: [
                '**List each mapped pair $(x, y)$**\n$(5, 3)$, $(6, 4)$, and $(7, 5)$.',
                '**Enclose in curly braces**\n$$R = \\{(5, 3), (6, 4), (7, 5)\\}$$',
              ],
              answer: '$R = \\{(5, 3), (6, 4), (7, 5)\\}$',
            },
            {
              label: 'Domain & Range',
              prompt: 'Find the domain and range of relation $R$.',
              steps: [
                '**Extract all first elements (Domain)**\n$\\text{Domain}(R) = \\{5, 6, 7\\}$.',
                '**Extract all second elements (Range)**\n$\\text{Range}(R) = \\{3, 4, 5\\}$.',
              ],
              answer: 'Domain $= \\{5, 6, 7\\}$, Range $= \\{3, 4, 5\\}$',
            },
          ],
        },
        {
          id: '2-2-5',
          number: '5',
          question: 'Let $A = \\{1, 2, 3, 4, 6\\}$. Let $R$ be the relation on $A$ defined by $\\{(a, b) : a, b \\in A, \\; b \\text{ is exactly divisible by } a\\}$. Write $R$ in roster form, and find its domain and range.',
          steps: [
            'Check multiples $b \\in A$ for each $a \\in A$:',
            '$1$ divides $1,2,3,4,6$; $2$ divides $2,4,6$; $3$ divides $3,6$; $4$ divides $4$; $6$ divides $6$.',
            '$$R = \\{(1,1),(1,2),(1,3),(1,4),(1,6),(2,2),(2,4),(2,6),(3,3),(3,6),(4,4),(6,6)\\}$$',
            'Every element of $A$ appears both as a first entry and a second entry: Domain $= A$, Range $= A$.',
          ],
          answer: 'Domain $= \\{1,2,3,4,6\\}$, Range $= \\{1,2,3,4,6\\}$',
        },
        {
          id: '2-2-6',
          number: '6',
          question: 'Determine the domain and range of the relation $R$ defined by $R = \\{(x, x + 5) : x \\in \\{0, 1, 2, 3, 4, 5\\}\\}$.',
          steps: [
            'Evaluate $(x, x + 5)$ for each $x \\in \\{0, 1, 2, 3, 4, 5\\}$:',
            '$$R = \\{(0, 5), (1, 6), (2, 7), (3, 8), (4, 9), (5, 10)\\}$$',
            'Domain $= \\{0, 1, 2, 3, 4, 5\\}$; Range $= \\{5, 6, 7, 8, 9, 10\\}$.',
          ],
          answer: 'Domain $= \\{0,1,2,3,4,5\\}$, Range $= \\{5,6,7,8,9,10\\}$',
        },
        {
          id: '2-2-7',
          number: '7',
          question: 'Write the relation $R = \\{(x, x^3) : x \\text{ is a prime number less than } 10\\}$ in roster form.',
          steps: [
            '**Identify all prime numbers less than $10$**\n$x \\in \\{2, 3, 5, 7\\}$.',
            '**Compute $x^3$ for each prime**\n$$2^3 = 8, \\; 3^3 = 27, \\; 5^3 = 125, \\; 7^3 = 343$$',
            '**List as ordered pairs**\n$$R = \\{(2, 8), (3, 27), (5, 125), (7, 343)\\}$$',
          ],
          answer: '$R = \\{(2, 8), (3, 27), (5, 125), (7, 343)\\}$',
        },
        {
          id: '2-2-8',
          number: '8',
          question: 'Let $A = \\{x, y, z\\}$ and $B = \\{1, 2\\}$. Find the number of relations from $A$ to $B$.',
          steps: [
            '**Number of elements**\n$n(A) = 3$ and $n(B) = 2$.',
            '**Total ordered pairs in $A \\times B$**\n$n(A \\times B) = 3 \\times 2 = 6$.',
            'Every relation from $A$ to $B$ is a subset of $A \\times B$, so total relations $= 2^6 = 64$.',
          ],
          answer: '$64$ relations',
        },
        {
          id: '2-2-9',
          number: '9',
          question: 'Let $R$ be the relation on $\\mathbb{Z}$ defined by $R = \\{(a, b) : a, b \\in \\mathbb{Z}, \\; a - b \\text{ is an integer}\\}$. Find the domain and range of $R$.',
          steps: [
            'The difference $a - b$ of any two integers $a, b \\in \\mathbb{Z}$ is always an integer.',
            'Thus for every integer $a$, $(a, b) \\in R$ holds for every integer $b$ (for example $(a, 0) \\in R$ and $(0, b) \\in R$).',
            'Therefore both Domain of $R$ and Range of $R$ equal $\\mathbb{Z}$.',
          ],
          answer: 'Domain $= \\mathbb{Z}$, Range $= \\mathbb{Z}$',
        },
      ],
    },
    {
      id: '2-3',
      label: 'Ex 2.3',
      title: 'Exercise 2.3',
      topicSummary: 'Function identification, domain, and range of real functions (All 5 Questions)',
      questions: [
        {
          id: '2-3-1',
          number: '1',
          question:
            'Which of the following relations are functions? Give reasons. If it is a function, determine its domain and range:\n(i) $\\{(2,1),(5,1),(8,1),(11,1),(14,1),(17,1)\\}$\n(ii) $\\{(2,1),(4,2),(6,3),(8,4),(10,5),(12,6),(14,7)\\}$\n(iii) $\\{(1,3),(1,5),(2,5)\\}$.',
          steps: [
            '**Part (i)**\nEach distinct first element $2,5,8,11,14,17$ has a unique image ($1$). So it IS a function; Domain $\\{2,5,8,11,14,17\\}$, Range $\\{1\\}$.',
            '**Part (ii)**\nEach distinct first element has a single unique image. So it IS a function; Domain $\\{2,4,6,8,10,12,14\\}$, Range $\\{1,2,3,4,5,6,7\\}$.',
            '**Part (iii)**\nElement $1$ has two distinct images ($3$ and $5$), violating the definition of a function. So it is NOT a function.',
          ],
          answer: '(i) Function, (ii) Function, (iii) Not a function',
          subParts: [
            {
              label: '(i)',
              prompt: 'Check if $\\{(2,1),(5,1),(8,1),(11,1),(14,1),(17,1)\\}$ is a function; if so, find domain and range.',
              steps: [
                '**Check uniqueness of images**\nFirst elements are $2, 5, 8, 11, 14, 17$ — all distinct, and each maps to exactly one second element ($1$). Therefore it IS a function.',
                '**Determine domain and range**\nDomain $= \\{2, 5, 8, 11, 14, 17\\}$, Range $= \\{1\\}$.',
              ],
              answer: 'Function; Domain $= \\{2, 5, 8, 11, 14, 17\\}$, Range $= \\{1\\}$.',
            },
            {
              label: '(ii)',
              prompt: 'Check if $\\{(2,1),(4,2),(6,3),(8,4),(10,5),(12,6),(14,7)\\}$ is a function; if so, find domain and range.',
              steps: [
                '**Check uniqueness of images**\nFirst elements are $2, 4, 6, 8, 10, 12, 14$ — no first element repeats. Every input has a single unique image, so it IS a function.',
                '**Determine domain and range**\nDomain $= \\{2, 4, 6, 8, 10, 12, 14\\}$, Range $= \\{1, 2, 3, 4, 5, 6, 7\\}$.',
              ],
              answer: 'Function; Domain $= \\{2, 4, 6, 8, 10, 12, 14\\}$, Range $= \\{1, 2, 3, 4, 5, 6, 7\\}$.',
            },
            {
              label: '(iii)',
              prompt: 'Check if $\\{(1,3),(1,5),(2,5)\\}$ is a function.',
              steps: [
                '**Check first elements for repeats**\nElement $1$ appears as the first coordinate of two distinct pairs: $(1, 3)$ and $(1, 5)$.',
                '**Conclude using definition of a function**\nSince input $1$ has two different images ($3$ and $5$), this relation is NOT a function.',
              ],
              answer: 'Not a function.',
            },
          ],
        },
        {
          id: '2-3-2',
          number: '2',
          question: 'Find the domain and range of the following real functions: (i) $f(x) = -|x|$ and (ii) $f(x) = \\sqrt{9 - x^2}$.',
          steps: [
            '**Part (i)**\n$f(x) = -|x|$ is defined for every real number, so Domain $= \\mathbb{R}$. Since $|x| \\ge 0$ for all $x \\in \\mathbb{R}$, $-|x| \\le 0$, giving Range $= (-\\infty, 0]$.',
            '**Part (ii)**\nFor $\\sqrt{9 - x^2}$ to be real,\n$$\n\\begin{gathered}\n9 - x^2 \\ge 0 \\\\\nx^2 \\le 9 \\\\\n-3 \\le x \\le 3\n\\end{gathered}\n$$\nTherefore, Domain $= [-3, 3]$.',
            'Since $0 \\le 9 - x^2 \\le 9$ on $[-3, 3]$, taking principal square root gives $0 \\le f(x) \\le 3$, so Range $= [0, 3]$.',
          ],
          answer: '(i) $\\mathbb{R}, \\; (-\\infty, 0]$; (ii) $[-3, 3], \\; [0, 3]$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the domain and range of the real function $f(x) = -|x|$.',
              steps: [
                '**Find Domain**\nSince $|x|$ is defined for every real number $x$, $f(x) = -|x|$ is defined for all $x \\in \\mathbb{R}$. Hence $\\text{Domain} = \\mathbb{R}$.',
                '**Find Range**\nWe know $|x| \\ge 0$ for all $x \\in \\mathbb{R}$. Multiplying by $-1$ reverses the inequality: $-|x| \\le 0$. Thus $f(x)$ takes all values $\\le 0$, giving $\\text{Range} = (-\\infty, 0]$.',
              ],
              answer: 'Domain $= \\mathbb{R}$, Range $= (-\\infty, 0]$',
            },
            {
              label: '(ii)',
              prompt: 'Find the domain and range of the real function $f(x) = \\sqrt{9 - x^2}$.',
              steps: [
                '**Condition for real square root (Domain)**\n$$9 - x^2 \\ge 0 \\implies x^2 \\le 9 \\implies -3 \\le x \\le 3$$\nHence $\\text{Domain} = [-3, 3]$.',
                '**Find Range from $x \\in [-3, 3]$**\nLet $y = \\sqrt{9 - x^2} \\ge 0$. Since $0 \\le x^2 \\le 9$, we get $0 \\le 9 - x^2 \\le 9$.',
                '**Take principal square root**\n$$0 \\le \\sqrt{9 - x^2} \\le 3 \\implies \\text{Range} = [0, 3]$$',
              ],
              answer: 'Domain $= [-3, 3]$, Range $= [0, 3]$',
            },
          ],
        },
        {
          id: '2-3-3',
          number: '3',
          question: 'A function $f$ is defined by $f(x) = 2x - 5$. Write down the values of (i) $f(0)$, (ii) $f(7)$, (iii) $f(-3)$.',
          steps: [
            '**Part (i)**\nPut $x = 0$: $f(0) = 2(0) - 5 = -5$.',
            '**Part (ii)**\nPut $x = 7$: $f(7) = 2(7) - 5 = 14 - 5 = 9$.',
            '**Part (iii)**\nPut $x = -3$: $f(-3) = 2(-3) - 5 = -6 - 5 = -11$.',
          ],
          answer: '(i) $-5$, (ii) $9$, (iii) $-11$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $f(0)$ where $f(x) = 2x - 5$.',
              given: '$f(x) = 2x - 5$.',
              steps: [
                '**Substitute $x = 0$**\n$f(0) = 2(0) - 5$.',
                '**Simplify**\n$f(0) = 0 - 5 = -5$.',
              ],
              answer: '$-5$',
            },
            {
              label: '(ii)',
              prompt: 'Find $f(7)$ where $f(x) = 2x - 5$.',
              given: '$f(x) = 2x - 5$.',
              steps: [
                '**Substitute $x = 7$**\n$f(7) = 2(7) - 5$.',
                '**Simplify**\n$f(7) = 14 - 5 = 9$.',
              ],
              answer: '$9$',
            },
            {
              label: '(iii)',
              prompt: 'Find $f(-3)$ where $f(x) = 2x - 5$.',
              given: '$f(x) = 2x - 5$.',
              steps: [
                '**Substitute $x = -3$**\n$f(-3) = 2(-3) - 5$.',
                '**Simplify**\n$f(-3) = -6 - 5 = -11$.',
              ],
              answer: '$-11$',
            },
          ],
        },
        {
          id: '2-3-4',
          number: '4',
          question: 'The function $t$ which maps temperature in degree Celsius into temperature in degree Fahrenheit is defined by $t(C) = \\frac{9C}{5} + 32$. Find: (i) $t(0)$ (ii) $t(28)$ (iii) $t(-10)$ (iv) The value of $C$, when $t(C) = 212$.',
          steps: [
            '**Part (i)**\n$t(0) = \\frac{9(0)}{5} + 32 = 32$.',
            '**Part (ii)**\n$$t(28) = \\frac{9(28)}{5} + 32 = \\frac{252}{5} + 32 = 50.4 + 32 = 82.4$$',
            '**Part (iii)**\n$$t(-10) = \\frac{9(-10)}{5} + 32 = -18 + 32 = 14$$',
            '**Part (iv)**\nSet:\n$$\n\\begin{aligned}\n\\frac{9C}{5} + 32 &= 212 \\\\\n\\frac{9C}{5} &= 180 \\\\\nC &= \\frac{180 \\times 5}{9} = 100\n\\end{aligned}\n$$',
          ],
          answer: '(i) $32$, (ii) $82.4$, (iii) $14$, (iv) $C = 100$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $t(0)$ where $t(C) = \\frac{9C}{5} + 32$.',
              given: '$t(C) = \\frac{9C}{5} + 32$.',
              steps: [
                '**Substitute $C = 0$**\n$$t(0) = \\frac{9(0)}{5} + 32$$',
                '**Evaluate**\n$t(0) = 0 + 32 = 32$.',
              ],
              answer: '$32$',
            },
            {
              label: '(ii)',
              prompt: 'Find $t(28)$ where $t(C) = \\frac{9C}{5} + 32$.',
              given: '$t(C) = \\frac{9C}{5} + 32$.',
              steps: [
                '**Substitute $C = 28$**\n$$t(28) = \\frac{9(28)}{5} + 32 = \\frac{252}{5} + 32$$',
                '**Convert fraction and add**\n$$t(28) = 50.4 + 32 = 82.4$$',
              ],
              answer: '$82.4$',
            },
            {
              label: '(iii)',
              prompt: 'Find $t(-10)$ where $t(C) = \\frac{9C}{5} + 32$.',
              given: '$t(C) = \\frac{9C}{5} + 32$.',
              steps: [
                '**Substitute $C = -10$**\n$$t(-10) = \\frac{9(-10)}{5} + 32 = \\frac{-90}{5} + 32$$',
                '**Evaluate**\n$$t(-10) = -18 + 32 = 14$$',
              ],
              answer: '$14$',
            },
            {
              label: '(iv)',
              prompt: 'Find the value of $C$, when $t(C) = 212$.',
              given: '$t(C) = \\frac{9C}{5} + 32 = 212$.',
              steps: [
                '**Set up the equation**\n$$\\frac{9C}{5} + 32 = 212$$',
                '**Subtract $32$ from both sides**\n$$\\frac{9C}{5} = 212 - 32 = 180$$',
                '**Solve for $C$**\n$$C = \\frac{180 \\times 5}{9} = 20 \\times 5 = 100$$',
              ],
              answer: '$C = 100$',
            },
          ],
        },
        {
          id: '2-3-5',
          number: '5',
          question:
            'Find the range of each of the following functions:\n(i) $f(x) = 2 - 3x, \\; x \\in \\mathbb{R}, \\; x > 0$\n(ii) $f(x) = x^2 + 2, \\; x \\text{ is a real number}$\n(iii) $f(x) = x, \\; x \\text{ is a real number}$.',
          steps: [
            '**Part (i)**\nGiven:\n$$\n\\begin{gathered}\nx > 0 \\\\\n3x > 0 \\\\\n-3x < 0 \\\\\n2 - 3x < 2\n\\end{gathered}\n$$\nHence Range $= (-\\infty, 2)$.',
            '**Part (ii)**\nFor any real $x$,\n$$\n\\begin{gathered}\nx^2 \\ge 0 \\\\\nx^2 + 2 \\ge 2\n\\end{gathered}\n$$\nHence Range $= [2, \\infty)$.',
            '**Part (iii)**\nIdentity function $f(x) = x$ takes every real value, so Range $= \\mathbb{R}$.',
          ],
          answer: '(i) $(-\\infty, 2)$, (ii) $[2, \\infty)$, (iii) $\\mathbb{R}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the range of $f(x) = 2 - 3x, \\; x \\in \\mathbb{R}, \\; x > 0$.',
              steps: [
                '**Start from the domain restriction $x > 0$**\nMultiply both sides by $-3$ (reversing inequality): $-3x < 0$.',
                '**Add $2$ to both sides**\n$$2 - 3x < 2 \\implies f(x) < 2$$\nThus $f(x)$ takes every real value strictly less than $2$.',
              ],
              answer: 'Range $= (-\\infty, 2)$',
            },
            {
              label: '(ii)',
              prompt: 'Find the range of $f(x) = x^2 + 2, \\; x \\text{ is a real number}$.',
              steps: [
                '**Use non-negativity of squares**\nFor every $x \\in \\mathbb{R}$, $x^2 \\ge 0$.',
                '**Add $2$ to both sides**\n$$x^2 + 2 \\ge 2 \\implies f(x) \\ge 2$$\nSince $x^2 + 2$ achieves every value $\\ge 2$ (minimum $2$ at $x=0$), Range $= [2, \\infty)$.',
              ],
              answer: 'Range $= [2, \\infty)$',
            },
            {
              label: '(iii)',
              prompt: 'Find the range of $f(x) = x, \\; x \\text{ is a real number}$.',
              steps: [
                '**Identify the function**\n$f(x) = x$ is the identity function on $\\mathbb{R}$.',
                '**Determine outputs**\nFor any target $y \\in \\mathbb{R}$, choosing $x = y$ gives $f(x) = y$. Hence every real number is in the range.',
              ],
              answer: 'Range $= \\mathbb{R}$',
            },
          ],
        },
      ],
    },
    {
      id: '2-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 2',
      topicSummary: 'Piecewise functions, algebra of functions, and domain/range (All 12 Questions)',
      questions: [
        {
          id: '2-m-1',
          number: '1',
          question:
            'The relation $f$ is defined by $f(x) = \\begin{cases} x^2, & 0 \\le x \\le 3 \\\\ 3x, & 3 \\le x \\le 10 \\end{cases}$ and $g$ is defined by $g(x) = \\begin{cases} x^2, & 0 \\le x \\le 2 \\\\ 3x, & 2 \\le x \\le 10 \\end{cases}$. Show that $f$ is a function and $g$ is not a function.',
          steps: [
            '**Check overlap point $x = 3$ for $f$**\nfrom first rule $f(3) = 3^2 = 9$; from second rule $f(3) = 3(3) = 9$. Every $x \\in [0, 10]$ has a unique image:\n$$f$$\nIS a function.',
            '**Check overlap point $x = 2$ for $g$**\nfrom first rule $g(2) = 2^2 = 4$; from second rule $g(2) = 3(2) = 6$.',
            'Since $2$ has two distinct images ($4$ and $6$), $g$ is NOT a function.',
          ],
          answer: 'Shown: $f$ is single-valued at $x=3$; $g$ fails at $x=2$.',
        },
        {
          id: '2-m-2',
          number: '2',
          question: 'If $f(x) = x^2$, find $\\frac{f(1.1) - f(1)}{1.1 - 1}$.',
          steps: [
            'Evaluate $f(1.1) = (1.1)^2 = 1.21$ and $f(1) = 1^2 = 1$.',
            '**Substitute into the difference quotient**\n$$\\frac{1.21 - 1}{1.1 - 1} = \\frac{0.21}{0.1} = 2.1$$',
          ],
          answer: '$2.1$',
        },
        {
          id: '2-m-3',
          number: '3',
          question: 'Find the domain of the function $f(x) = \\frac{x^2 + 2x + 1}{x^2 - 8x + 12}$.',
          steps: [
            'A rational function is defined for all real $x$ except where the denominator equals $0$.',
            '**Factorise denominator**\n$$\n\\begin{aligned}\nx^2 - 8x + 12 &= (x - 2)(x - 6) = 0 \\\\\nx &= 2, 6\n\\end{aligned}\n$$',
            '**Exclude $x = 2$ and $x = 6$ from $\\mathbb{R}$**\nDomain $= \\mathbb{R} - \\{2, 6\\}$.',
          ],
          answer: '$\\mathbb{R} - \\{2, 6\\}$',
        },
        {
          id: '2-m-4',
          number: '4',
          question: 'Find the domain and the range of the real function $f$ defined by $f(x) = \\sqrt{x - 1}$.',
          steps: [
            'For $\\sqrt{x - 1}$ to be real, we require:\n$$\n\\begin{gathered}\nx - 1 \\ge 0 \\\\\nx \\ge 1\n\\end{gathered}\n$$\nTherefore, Domain $= [1, \\infty)$.',
            'As $x$ varies over $[1, \\infty)$, $(x - 1)$ covers $[0, \\infty)$, and principal square root $\\sqrt{x - 1}$ takes all values $\\ge 0$.',
            'Hence Range $= [0, \\infty)$.',
          ],
          answer: 'Domain $= [1, \\infty)$, Range $= [0, \\infty)$',
        },
        {
          id: '2-m-5',
          number: '5',
          question: 'Find the domain and the range of the real function $f$ defined by $f(x) = |x - 1|$.',
          steps: [
            '$|x - 1|$ is defined for every real number $x$, so Domain $= \\mathbb{R}$.',
            'Since absolute value is always non-negative and equals $0$ at $x = 1$, $f(x) \\ge 0$ for all $x \\in \\mathbb{R}$.',
            'Hence Range $= [0, \\infty)$.',
          ],
          answer: 'Domain $= \\mathbb{R}$, Range $= [0, \\infty)$',
        },
        {
          id: '2-m-6',
          number: '6',
          question: 'Let $f = \\left\\{\\left(x, \\frac{x^2}{1 + x^2}\\right) : x \\in \\mathbb{R}\\right\\}$ be a function from $\\mathbb{R}$ into $\\mathbb{R}$. Determine the range of $f$.',
          steps: [
            'Let $y = \\frac{x^2}{1 + x^2}$. Since $x^2 \\ge 0$ and $1 + x^2 > x^2$, we immediately have $0 \\le y < 1$.',
            '**Solve for $x^2$**\n$$\n\\begin{aligned}\ny + y x^2 &= x^2 \\\\\nx^2(1 - y) &= y \\\\\nx^2 &= \\frac{y}{1 - y}\n\\end{aligned}\n$$',
            'For $x$ to be real,\n$$\n\\begin{gathered}\n\\frac{y}{1 - y} \\ge 0 \\\\\n0 \\le y < 1\n\\end{gathered}\n$$\nHence Range $= [0, 1)$.',
          ],
          answer: '$[0, 1)$',
        },
        {
          id: '2-m-7',
          number: '7',
          question: 'Let $f, g : \\mathbb{R} \\to \\mathbb{R}$ be defined respectively by $f(x) = x + 1$ and $g(x) = 2x - 3$. Find $f + g$, $f - g$, and $\\frac{f}{g}$.',
          steps: [
            '$$(f + g)(x) = f(x) + g(x) = (x + 1) + (2x - 3) = 3x - 2$$',
            '$$(f - g)(x) = f(x) - g(x) = (x + 1) - (2x - 3) = 4 - x$$',
            '$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)} = \\frac{x + 1}{2x - 3}$, valid where $2x - 3 \\neq 0$, i.e. $x \\neq \\frac{3}{2}$.',
          ],
          answer: '$f+g = 3x-2$, $f-g = 4-x$, $f/g = \\frac{x+1}{2x-3}$ ($x \\neq \\frac{3}{2}$)',
          subParts: [
            {
              label: '$f + g$',
              prompt: 'Find $(f + g)(x)$ for $f(x) = x + 1$ and $g(x) = 2x - 3$.',
              formulaUsed: '$(f + g)(x) = f(x) + g(x)$',
              steps: [
                '**Add the two functions**\n$$(f + g)(x) = (x + 1) + (2x - 3)$$',
                '**Combine like terms**\n$$(f + g)(x) = 3x - 2 \\quad (\\text{for all } x \\in \\mathbb{R})$$',
              ],
              answer: '$(f + g)(x) = 3x - 2$',
            },
            {
              label: '$f - g$',
              prompt: 'Find $(f - g)(x)$ for $f(x) = x + 1$ and $g(x) = 2x - 3$.',
              formulaUsed: '$(f - g)(x) = f(x) - g(x)$',
              steps: [
                '**Subtract $g(x)$ from $f(x)$**\n$$(f - g)(x) = (x + 1) - (2x - 3) = x + 1 - 2x + 3$$',
                '**Combine like terms**\n$$(f - g)(x) = 4 - x \\quad (\\text{for all } x \\in \\mathbb{R})$$',
              ],
              answer: '$(f - g)(x) = 4 - x$',
            },
            {
              label: '$f / g$',
              prompt: 'Find $\\left(\\frac{f}{g}\\right)(x)$ for $f(x) = x + 1$ and $g(x) = 2x - 3$.',
              formulaUsed: '$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}, \\; g(x) \\neq 0$',
              steps: [
                '**Form the quotient**\n$$\\left(\\frac{f}{g}\\right)(x) = \\frac{x + 1}{2x - 3}$$',
                '**Exclude zeros of the denominator**\n$$2x - 3 = 0 \\implies x = \\frac{3}{2}$$\nSo the quotient is defined for all $x \\in \\mathbb{R} - \\left\\{\\frac{3}{2}\\right\\}$.',
              ],
              answer: '$\\left(\\frac{f}{g}\\right)(x) = \\frac{x + 1}{2x - 3}, \\; x \\in \\mathbb{R} - \\left\\{\\frac{3}{2}\\right\\}$',
            },
          ],
        },
        {
          id: '2-m-8',
          number: '8',
          question: 'Let $f = \\{(1, 1), (2, 3), (0, -1), (-1, -3)\\}$ be a function from $\\mathbb{Z}$ to $\\mathbb{Z}$ defined by $f(x) = ax + b$ for some integers $a, b$. Determine $a, b$.',
          steps: [
            '**Since $(0, -1) \\in f$, substitute $x = 0$**\n$$\n\\begin{aligned}\nf(0) &= a(0) + b = -1 \\\\\nb &= -1\n\\end{aligned}\n$$',
            '**Since $(1, 1) \\in f$, substitute $x = 1$**\n$$\n\\begin{aligned}\nf(1) &= a(1) + b = 1 \\\\\na - 1 &= 1 \\\\\na &= 2\n\\end{aligned}\n$$',
            '**Verify on remaining points**\n$f(2) = 2(2) - 1 = 3$ and $f(-1) = 2(-1) - 1 = -3$. Both match.',
          ],
          answer: '$a = 2, \\; b = -1$',
        },
        {
          id: '2-m-9',
          number: '9',
          question:
            'Let $R$ be a relation from $\\mathbb{N}$ to $\\mathbb{N}$ defined by $R = \\{(a, b) : a, b \\in \\mathbb{N} \\text{ and } a = b^2\\}$. Are the following true?\n(i) $(a, a) \\in R$ for all $a \\in \\mathbb{N}$\n(ii) $(a, b) \\in R \\implies (b, a) \\in R$\n(iii) $(a, b) \\in R, \\; (b, c) \\in R \\implies (a, c) \\in R$.',
          steps: [
            '**Part (i)**\nFalse: take $a = 2 \\in \\mathbb{N}$; $2 \\neq 2^2 = 4$, so $(2, 2) \\notin R$.',
            '**Part (ii)**\nFalse: $(4, 2) \\in R$ since $4 = 2^2$, but $(2, 4) \\notin R$ since $2 \\neq 4^2 = 16$.',
            '**Part (iii)**\nFalse: $(16, 4) \\in R$ and $(4, 2) \\in R$, yet $16 \\neq 2^2 = 4$, so $(16, 2) \\notin R$.',
          ],
          answer: '(i) False, (ii) False, (iii) False',
          subParts: [
            {
              label: '(i)',
              prompt: 'Is $(a, a) \\in R$ for all $a \\in \\mathbb{N}$ true, where $R = \\{(a, b) : a, b \\in \\mathbb{N}, a = b^2\\}$?',
              steps: [
                '**Check the condition $a = a^2$**\nThis holds only for $a = 1$ in $\\mathbb{N}$, not for all natural numbers.',
                '**Provide a counterexample**\nTake $a = 2 \\in \\mathbb{N}$. Since $2 \\neq 2^2 = 4$, $(2, 2) \\notin R$.',
              ],
              answer: 'False (e.g., $(2, 2) \\notin R$).',
            },
            {
              label: '(ii)',
              prompt: 'Is $(a, b) \\in R \\implies (b, a) \\in R$ true?',
              steps: [
                '**Pick a valid pair in $R$**\nTake $a = 4, b = 2$. Since $4 = 2^2$, $(4, 2) \\in R$.',
                '**Test the reversed pair $(b, a) = (2, 4)$**\nSince $2 \\neq 4^2 = 16$, $(2, 4) \\notin R$.',
              ],
              answer: 'False (e.g., $(4, 2) \\in R$ but $(2, 4) \\notin R$).',
            },
            {
              label: '(iii)',
              prompt: 'Is $(a, b) \\in R, \\; (b, c) \\in R \\implies (a, c) \\in R$ true?',
              steps: [
                '**Pick two chained pairs in $R$**\nTake $a = 16, b = 4, c = 2$. Since $16 = 4^2$ and $4 = 2^2$, both $(16, 4) \\in R$ and $(4, 2) \\in R$.',
                '**Test $(a, c) = (16, 2)$**\nSince $16 \\neq 2^2 = 4$, $(16, 2) \\notin R$.',
              ],
              answer: 'False (e.g., $(16, 4) \\in R$ and $(4, 2) \\in R$, but $(16, 2) \\notin R$).',
            },
          ],
        },
        {
          id: '2-m-10',
          number: '10',
          question:
            'Let $A = \\{1, 2, 3, 4\\}, B = \\{1, 5, 9, 11, 15, 16\\},$ and $f = \\{(1, 5), (2, 9), (3, 1), (4, 5), (2, 11)\\}$. Are the following true? (i) $f$ is a relation from $A$ to $B$ (ii) $f$ is a function from $A$ to $B$.',
          steps: [
            '**Part (i)**\nCheck every pair of $f$: first elements $\\{1, 2, 3, 4\\} \\subseteq A$ and second elements $\\{5, 9, 1, 11\\} \\subseteq B$, so $f \\subseteq A \\times B$. Hence $f$ IS a relation from $A$ to $B$.',
            '**Part (ii)**\nElement $2 \\in A$ appears with two different second elements: $(2, 9) \\in f$ and $(2, 11) \\in f$. Thus $f$ is NOT a function.',
          ],
          answer: '(i) True, (ii) False',
          subParts: [
            {
              label: '(i)',
              prompt: 'Is $f = \\{(1, 5), (2, 9), (3, 1), (4, 5), (2, 11)\\}$ a relation from $A = \\{1, 2, 3, 4\\}$ to $B = \\{1, 5, 9, 11, 15, 16\\}$?',
              steps: [
                '**Check definition of relation from $A$ to $B$**\n$f$ is a relation from $A$ to $B$ iff $f \\subseteq A \\times B$.',
                '**Verify coordinates of all pairs in $f$**\nFirst coordinates $\\{1, 2, 3, 4\\} \\subseteq A$, and second coordinates $\\{5, 9, 1, 11\\} \\subseteq B$. Every pair belongs to $A \\times B$.',
              ],
              answer: 'True: $f$ is a subset of $A \\times B$, so it is a relation from $A$ to $B$.',
            },
            {
              label: '(ii)',
              prompt: 'Is $f = \\{(1, 5), (2, 9), (3, 1), (4, 5), (2, 11)\\}$ a function from $A$ to $B$?',
              steps: [
                '**Check for repeated first elements**\nNotice that $2 \\in A$ appears in two pairs: $(2, 9) \\in f$ and $(2, 11) \\in f$.',
                '**Apply function definition**\nElement $2$ has two distinct images ($9$ and $11$), so $f$ is not a function.',
              ],
              answer: 'False: $2$ has two different images ($9$ and $11$).',
            },
          ],
        },
        {
          id: '2-m-11',
          number: '11',
          question: 'Let $f$ be the subset of $\\mathbb{Z} \\times \\mathbb{Z}$ defined by $f = \\{(ab, a + b) : a, b \\in \\mathbb{Z}\\}$. Is $f$ a function from $\\mathbb{Z}$ to $\\mathbb{Z}$? Justify your answer.',
          steps: [
            'Take two different pairs $(a, b)$ with the same product $ab = 0$:',
            'Put:\n$$\n\\begin{aligned}\na &= 0, b = 1 \\\\\n(0 \\cdot 1, 0 + 1) &= (0, 1) \\in f\n\\end{aligned}\n$$',
            'Put:\n$$\n\\begin{aligned}\na &= 0, b = 2 \\\\\n(0 \\cdot 2, 0 + 2) &= (0, 2) \\in f\n\\end{aligned}\n$$',
            'The input $0$ maps to both $1$ and $2$ (or $4 = 2\\cdot 2 = 1\\cdot 4$ gives images $4$ and $5$). Thus $f$ is NOT a function.',
          ],
          answer: 'No, $f$ is not a function.',
        },
        {
          id: '2-m-12',
          number: '12',
          question:
            'Let $A = \\{9, 10, 11, 12, 13\\}$ and let $f : A \\to \\mathbb{N}$ be defined by $f(n) =$ the highest prime factor of $n$. Find the range of $f$.',
          steps: [
            'Factorise each element of $A$ into primes:',
            '**Factorise $9$, $10$, and $11$ into primes**\n$$\n\\begin{aligned}\n9 &= 3^2 \\implies f(9) = 3 \\\\\n10 &= 2 \\times 5 \\implies f(10) = 5 \\\\\n11 &= 11 \\implies f(11) = 11\n\\end{aligned}\n$$',
            '**Factorise $12$ and $13$ into primes**\n$$\n\\begin{aligned}\n12 &= 2^2 \\times 3 \\implies f(12) = 3 \\\\\n13 &= 13 \\implies f(13) = 13\n\\end{aligned}\n$$',
            '**Collect distinct outputs**\nRange $= \\{3, 5, 11, 13\\}$.',
          ],
          answer: '$\\{3, 5, 11, 13\\}$',
        },
      ],
    },
  ],
};
