import type {ChapterData} from '../../types/ncert';

export const CHAPTER_14: ChapterData = {
  number: 14,
  slug: 'probability',
  title: 'Probability',
  unit: 'Statistics and Probability',
  summary:
    'Complete rationalised NCERT coverage of random experiments, sample spaces, algebra of events, mutually exclusive and exhaustive events, axiomatic probability, and addition theorem.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Renumbered from Ch. 16 to Ch. 14. Old Ex 16.1 (Sample Space) has been streamlined into Ex 14.1, Ex 14.2, and Miscellaneous Exercise.',
  visualizer: 'probability',
  formulas: [
    {name: 'Axiomatic Bounds', expression: '0 \\le P(E) \\le 1, \\quad P(S) = 1, \\quad P(\\emptyset) = 0'},
    {name: 'Equally Likely', expression: 'P(E) = \\frac{n(E)}{n(S)}'},
    {name: 'Complement Rule', expression: 'P(A\') = 1 - P(A)'},
    {name: 'Addition Theorem', expression: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'},
    {name: 'Mutually Exclusive', expression: 'A \\cap B = \\emptyset \\implies P(A \\cup B) = P(A) + P(B)'},
  ],
  concepts: [
    {
      title: 'Events & Algebra of Events',
      explanation:
        'Every subset $E$ of the sample space $S$ is an event. Key compound events: "$A$ or $B$" is $A \\cup B$, "$A$ and $B$" is $A \\cap B$, "$A$ but not $B$" is $A - B = A \\cap B\'$, and "neither $A$ nor $B$" is $(A \\cup B)\' = A\' \\cap B\'$.',
      formula: 'P(A \\text{ and not } B) = P(A) - P(A \\cap B)',
    },
  ],
  exercises: [
    {
      id: '14-1',
      label: 'Ex 14.1',
      title: 'Exercise 14.1',
      topicSummary: 'All 7 Questions: Events, event algebra, mutually exclusive & exhaustive sets',
      questions: [
        {
          id: '14-1-1',
          number: '1',
          question: 'A die is rolled. Let $E$ be the event "die shows $4$" and $F$ be the event "die shows even number". Are $E$ and $F$ mutually exclusive?',
          steps: [
            'Sample space $S = \\{1, 2, 3, 4, 5, 6\\}$, $E = \\{4\\}$, $F = \\{2, 4, 6\\}$.',
            'Compute $E \\cap F = \\{4\\} \\neq \\emptyset$.',
            'Since the intersection is non-empty, $E$ and $F$ are NOT mutually exclusive.',
          ],
          answer: 'No, $E \\cap F = \\{4\\} \\neq \\emptyset$.',
        },
        {
          id: '14-1-2',
          number: '2',
          question: 'A die is thrown. Describe $A$ ($< 7$), $B$ ($> 7$), $C$ (multiple of $3$), $D$ ($< 4$), $E$ (even $> 4$), $F$ (not $< 3$), and find $A\\cup B, A\\cap B, B\\cup C, E\\cap F, D\\cap E, A - C, D - E, E\\cap F\', F\'$.',
          steps: [
            '**Sets**\n$A = \\{1,2,3,4,5,6\\}$, $B = \\emptyset$, $C = \\{3,6\\}$, $D = \\{1,2,3\\}$, $E = \\{6\\}$, $F = \\{3,4,5,6\\}$.',
            '$A \\cup B = A$, $A \\cap B = \\emptyset$, $B \\cup C = \\{3, 6\\}$, $E \\cap F = \\{6\\}$, $D \\cap E = \\emptyset$.',
            '$A - C = \\{1, 2, 4, 5\\}$, $D - E = \\{1, 2, 3\\}$, $F\' = \\{1, 2\\}$, $E \\cap F\' = \\emptyset$.',
          ],
          answer: 'All events and set operations verified on $S = \\{1..6\\}$.',
        },
        {
          id: '14-1-3',
          number: '3',
          question: 'An experiment involves rolling a pair of dice. $A$: sum $> 8$; $B$: $2$ occurs on either die; $C$: sum is at least $7$ and a multiple of $3$. Which pairs are mutually exclusive?',
          steps: [
            '$$A = \\{(3,6),(6,3),(4,5),(5,4),(4,6),(6,4),(5,5),(5,6),(6,5),(6,6)\\}$$',
            '$$B = \\{(1,2),(2,1),(2,2),(2,3),(3,2),(2,4),(4,2),(2,5),(5,2),(2,6),(6,2)\\}$$',
            '$$C = \\{(3,6),(6,3),(4,5),(5,4),(6,6)\\}$$',
            '$A \\cap B = \\emptyset$ and $B \\cap C = \\emptyset$ (mutually exclusive), while $A \\cap C = C \\neq \\emptyset$.',
          ],
          answer: '$(A, B)$ and $(B, C)$ are mutually exclusive.',
        },
        {
          id: '14-1-4',
          number: '4',
          question: 'Three coins are tossed once. $A$: three heads; $B$: two heads and one tail; $C$: three tails; $D$: a head on first coin. Which events are (i) mutually exclusive, (ii) simple, (iii) compound?',
          steps: [
            '$A = \\{HHH\\}$, $B = \\{HHT, HTH, THH\\}$, $C = \\{TTT\\}$, $D = \\{HHH, HHT, HTH, HTT\\}$.',
            '**Part (i)**\nMutually exclusive pairs: $(A, B), (A, C), (B, C), (C, D)$.',
            '**Part (ii)**\nSimple events ($1$ outcome): $A, C$. (iii) Compound events ($> 1$ outcome): $B, D$.',
          ],
          answer: '(i) $(A,B),(A,C),(B,C),(C,D)$; (ii) $A, C$; (iii) $B, D$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Which pairs among $A, B, C, D$ are mutually exclusive?',
              given: 'Sample space of $3$ coins has $8$ outcomes. $A = \\{HHH\\}$, $B = \\{HHT, HTH, THH\\}$, $C = \\{TTT\\}$, $D = \\{HHH, HHT, HTH, HTT\\}$.',
              steps: [
                '**Check pairwise intersections**\n$A \\cap B = \\emptyset$, $A \\cap C = \\emptyset$, $B \\cap C = \\emptyset$, $C \\cap D = \\emptyset$.',
                '**Check non-disjoint pairs**\n$A \\cap D = \\{HHH\\} \\neq \\emptyset$ and $B \\cap D = \\{HHT, HTH\\} \\neq \\emptyset$.',
              ],
              answer: 'Mutually exclusive pairs: $(A, B), \\; (A, C), \\; (B, C), \\; (C, D)$.',
            },
            {
              label: '(ii)',
              prompt: 'Which of the events $A, B, C, D$ are simple events?',
              given: '$A = \\{HHH\\}$, $B = \\{HHT, HTH, THH\\}$, $C = \\{TTT\\}$, $D = \\{HHH, HHT, HTH, HTT\\}$.',
              steps: [
                '**Recall definition of simple event**\nAn event with exactly $1$ sample point is a simple (elementary) event.',
                '**Count elements in each event**\n$n(A) = 1$ and $n(C) = 1$, while $n(B) = 3$ and $n(D) = 4$.',
              ],
              answer: '$A$ and $C$ are simple events.',
            },
            {
              label: '(iii)',
              prompt: 'Which of the events $A, B, C, D$ are compound events?',
              given: '$A = \\{HHH\\}$, $B = \\{HHT, HTH, THH\\}$, $C = \\{TTT\\}$, $D = \\{HHH, HHT, HTH, HTT\\}$.',
              steps: [
                '**Recall definition of compound event**\nAn event containing more than $1$ sample point is a compound event.',
                '**Identify events with $n(\\cdot) > 1$**\n$B$ has $3$ outcomes and $D$ has $4$ outcomes.',
              ],
              answer: '$B$ and $D$ are compound events.',
            },
          ],
        },
        {
          id: '14-1-5',
          number: '5',
          question: 'Three coins are tossed. Describe (i) two mutually exclusive events, (ii) three mutually exclusive & exhaustive events, (iii) two non-mutually-exclusive events, (iv) two mutually exclusive but not exhaustive events.',
          steps: [
            '**Part (i)**\n$A = \\text{no head } \\{TTT\\}$,\n$$B = \\text{at least } 1 \\text{ head}$$',
            '**Part (ii)**\n$E_1 = \\{HHH, TTT\\}$, $E_2 = \\text{exact } 2 \\text{ heads}$, $E_3 = \\text{exact } 1 \\text{ head}$ (disjoint & union is $S$).',
            '**Part (iii)**\n$P = \\text{head on 1st coin}$, $Q = \\text{head on 2nd coin}$ ($HHH$ is common).',
            '**Part (iv)**\n$X = \\{HHH\\}$, $Y = \\{TTT\\}$ ($X \\cap Y = \\emptyset$ and $X \\cup Y \\neq S$).',
          ],
          answer: 'Standard examples verified over $8$-outcome sample space.',
          subParts: [
            {
              label: '(i)',
              prompt: 'Describe two events that are mutually exclusive when three coins are tossed.',
              given: '$S = \\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\\}$.',
              steps: [
                '**Construct disjoint events**\nLet $A$: "getting no head" $= \\{TTT\\}$ and $B$: "getting at least one head".',
                '**Verify mutual exclusivity**\nSince $A \\cap B = \\emptyset$, $A$ and $B$ are mutually exclusive.',
              ],
              answer: '$A = \\{TTT\\}$ and $B = \\text{at least one head}$.',
            },
            {
              label: '(ii)',
              prompt: 'Describe three events that are mutually exclusive and exhaustive.',
              given: '$S = \\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\\}$.',
              steps: [
                '**Partition $S$ into $3$ disjoint subsets**\nLet $E_1 = \\{HHH, TTT\\}$ (all same), $E_2 = \\{HHT, HTH, THH\\}$ (exact $2$ heads), and $E_3 = \\{HTT, THT, TTH\\}$ (exact $1$ head).',
                '**Verify both conditions**\nPairwise intersections are $\\emptyset$ (mutually exclusive), and $E_1 \\cup E_2 \\cup E_3 = S$ (exhaustive).',
              ],
              answer: '$E_1 = \\{HHH, TTT\\}$, $E_2 = \\text{exact } 2 \\text{ heads}$, $E_3 = \\text{exact } 1 \\text{ head}$.',
            },
            {
              label: '(iii)',
              prompt: 'Describe two events that are not mutually exclusive.',
              steps: [
                '**Construct overlapping events**\nLet $P$: "getting head on 1st coin" and $Q$: "getting head on 2nd coin".',
                '**Verify overlap**\nBoth $HHH$ and $HHT$ belong to $P \\cap Q$, so $P \\cap Q \\neq \\emptyset$.',
              ],
              answer: '$P =$ head on 1st coin, $Q =$ head on 2nd coin.',
            },
            {
              label: '(iv)',
              prompt: 'Describe two events that are mutually exclusive but not exhaustive.',
              steps: [
                '**Construct disjoint events whose union is strictly smaller than $S$**\nLet $X = \\{HHH\\}$ (three heads) and $Y = \\{TTT\\}$ (three tails).',
                '**Verify both conditions**\n$X \\cap Y = \\emptyset$ (mutually exclusive), and $X \\cup Y = \\{HHH, TTT\\} \\neq S$ (not exhaustive).',
              ],
              answer: '$X = \\{HHH\\}$ and $Y = \\{TTT\\}$.',
            },
          ],
        },
        {
          id: '14-1-6',
          number: '6',
          question: 'Two dice are thrown. $A$: even on first die; $B$: odd on first die; $C$: sum $\\le 5$. Describe $A\', \\text{not } B, A \\text{ or } B, A \\text{ and } B, A \\text{ but not } C, B \\text{ or } C, B \\text{ and } C, A \\cap B\' \\cap C\'$.',
          steps: [
            'Note $A$ and $B$ are complements ($A\' = B, B\' = A$).',
            'So $A\' = B$; $\\text{not } B = A$; $A \\cup B = S$; $A \\cap B = \\emptyset$.',
            '$$C = \\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(3,1),(3,2),(4,1)\\}$$',
            '$$A \\cap B\' \\cap C\' = A \\cap A \\cap C\' = A - C$$',
          ],
          answer: '$A\'=B, \\; A\\cup B=S, \\; A\\cap B=\\emptyset, \\; A\\cap B\'\\cap C\' = A - C$',
        },
        {
          id: '14-1-7',
          number: '7',
          question: 'Using the events in Q6, state True or False: (i) $A, B$ mutually exclusive; (ii) $A, B$ mutually exclusive & exhaustive; (iii) $A = B\'$; (iv) $A, C$ mutually exclusive; (v) $A, B\'$ mutually exclusive; (vi) $A\', B\', C$ mutually exclusive.',
          steps: [
            '**Part (i)**\nTrue ($A \\cap B = \\emptyset$); (ii) True ($A \\cup B = S$); (iii) True.',
            '**Part (iv)**\nFalse ($(2, 1) \\in A \\cap C$); (v) False ($A = B\'$ so $A \\cap B\' = A \\neq \\emptyset$).',
            '**Part (vi)**\nFalse ($A\' = B$ intersects $C$ at $(1, 1)$).',
          ],
          answer: '(i) T, (ii) T, (iii) T, (iv) F, (v) F, (vi) F',
          subParts: [
            {
              label: '(i)',
              prompt: 'True or False: $A$ and $B$ are mutually exclusive.',
              given: 'From Q6 (two dice thrown): $A$: even number on first die; $B$: odd number on first die; $C$: sum $\\le 5$.',
              steps: [
                '**Check if $A$ and $B$ can happen together**\nA number on the first die cannot be both even and odd, so $A \\cap B = \\emptyset$.',
                '**Conclude**\nHence $A$ and $B$ are mutually exclusive.',
              ],
              answer: 'True',
            },
            {
              label: '(ii)',
              prompt: 'True or False: $A$ and $B$ are mutually exclusive and exhaustive.',
              given: 'From Q6 (two dice thrown): $A$: even on first die; $B$: odd on first die.',
              steps: [
                '**Check mutual exclusivity**\n$A \\cap B = \\emptyset$.',
                '**Check exhaustiveness**\nEvery first-die outcome is either even ($2,4,6$) or odd ($1,3,5$), so $A \\cup B = S$.',
              ],
              answer: 'True',
            },
            {
              label: '(iii)',
              prompt: "True or False: $A = B'$.",
              given: 'From Q6 (two dice thrown): $A$: even on first die; $B$: odd on first die.',
              steps: [
                "**Find $B' = S - B$**\nOutcomes where first die is NOT odd are precisely outcomes where first die is even.",
                '**Compare with $A$**\nThus $B\' = A$.',
              ],
              answer: 'True',
            },
            {
              label: '(iv)',
              prompt: 'True or False: $A$ and $C$ are mutually exclusive.',
              given: 'From Q6: $A$: even on first die; $C$: sum of numbers $\\le 5$.',
              steps: [
                '**Test for a common outcome**\nConsider $(2, 1)$: first die is $2$ (even $\\implies \\in A$) and sum is $2 + 1 = 3 \\le 5$ ($\\implies \\in C$).',
                '**Check intersection**\nSince $A \\cap C \\supseteq \\{(2,1), (2,2), (2,3), (4,1)\\} \\neq \\emptyset$, they are not mutually exclusive.',
              ],
              answer: 'False',
            },
            {
              label: '(v)',
              prompt: "True or False: $A$ and $B'$ are mutually exclusive.",
              given: 'From Q6: $A$: even on first die; $B$: odd on first die, so $B\' = A$.',
              steps: [
                '**Compute $A \\cap B\'$**\nSince $B\' = A$, $A \\cap B\' = A \\cap A = A \\neq \\emptyset$.',
                '**Conclude**\nNon-empty intersection means they are NOT mutually exclusive.',
              ],
              answer: 'False',
            },
            {
              label: '(vi)',
              prompt: "True or False: $A'$, $B'$, $C$ are mutually exclusive.",
              given: 'From Q6: $A\' = B$ (odd on first die), $B\' = A$ (even on first die), $C$: sum $\\le 5$.',
              steps: [
                '**Check pairwise intersections with $C$**\nTake $(1, 1) \\in C$: first die is $1$ (odd), so $(1, 1) \\in A\'$ as well. Hence $A\' \\cap C \\neq \\emptyset$.',
                '**Check $B\' \\cap C$ too**\nSimilarly $(2, 1) \\in B\' \\cap C \\neq \\emptyset$. Thus the three events are not pairwise mutually exclusive.',
              ],
              answer: 'False',
            },
          ],
        },
      ],
    },
    {
      id: '14-2',
      label: 'Ex 14.2',
      title: 'Exercise 14.2',
      topicSummary: 'All 21 Questions: Axiomatic probability, coins, dice, cards, combinations & addition theorem',
      questions: [
        {
          id: '14-2-1',
          number: '1',
          question: 'Check which probability assignments for sample space $S = \\{\\omega_1, \\dots, \\omega_7\\}$ are valid under Kolmogorov axioms.',
          steps: [
            '**For validity, two axioms must hold**\n$0 \\le P(\\omega_i) \\le 1$ for all $i$, and $\\sum_{i=1}^7 P(\\omega_i) = 1$.',
            'Any table with negative probabilities (e.g. $-0.1$), values $> 1$, or total sum $\\neq 1$ (e.g. $0.9$ or $1.05$) is invalid; non-negative entries summing to $1$ are valid.',
          ],
          answer: 'Valid iff every $P(\\omega_i) \\in [0, 1]$ and $\\sum P(\\omega_i) = 1$.',
        },
        {
          id: '14-2-2',
          number: '2',
          question: 'A coin is tossed twice. What is the probability that at least one tail occurs?',
          steps: [
            'Sample space $S = \\{HH, HT, TH, TT\\}$, so $n(S) = 4$.',
            'Event $E$ (at least one tail):\n$$\n\\begin{aligned}\nE &= \\{HT, TH, TT\\} \\\\\nn(E) &= 3\n\\end{aligned}\n$$',
            '$$P(E) = \\frac{n(E)}{n(S)} = \\frac{3}{4}$$',
          ],
          answer: '$\\frac{3}{4}$',
        },
        {
          id: '14-2-3',
          number: '3',
          question: 'A die is thrown. Find probability of getting: (i) a prime number, (ii) a number $\\ge 3$, (iii) a number $\\le 1$, (iv) a number $> 6$, (v) a number $< 6$.',
          steps: [
            '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
            '**Part (i)**\nPrimes:\n$$\n\\begin{gathered}\n\\{2, 3, 5\\} \\\\\n\\frac{3}{6} = \\frac{1}{2}\n\\end{gathered}\n$$\n(ii):\n$$\n\\begin{gathered}\n\\{3, 4, 5, 6\\} \\\\\n\\frac{4}{6} = \\frac{2}{3}\n\\end{gathered}\n$$',
            '**Part (iii)**\n$$\n\\begin{gathered}\n\\{1\\} \\\\\n\\frac{1}{6}\n\\end{gathered}\n$$\n(iv):\n$$\n\\begin{gathered}\n\\emptyset \\\\\n0\n\\end{gathered}\n$$\n(v):\n$$\n\\begin{gathered}\n\\{1, 2, 3, 4, 5\\} \\\\\n\\frac{5}{6}\n\\end{gathered}\n$$',
          ],
          answer: '(i) $\\frac{1}{2}$, (ii) $\\frac{2}{3}$, (iii) $\\frac{1}{6}$, (iv) $0$, (v) $\\frac{5}{6}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability of getting a prime number when a die is thrown.',
              given: '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
              formulaUsed: '$P(E) = \\frac{n(E)}{n(S)}$',
              steps: [
                '**List prime numbers on a die**\n$E = \\{2, 3, 5\\}$, so $n(E) = 3$.',
                '**Calculate probability**\n$$P(E) = \\frac{3}{6} = \\frac{1}{2}$$',
              ],
              answer: '$\\frac{1}{2}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability of getting a number $\\ge 3$ when a die is thrown.',
              given: '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
              steps: [
                '**List favourable outcomes**\n$E = \\{3, 4, 5, 6\\}$, so $n(E) = 4$.',
                '**Calculate probability**\n$$P(E) = \\frac{4}{6} = \\frac{2}{3}$$',
              ],
              answer: '$\\frac{2}{3}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the probability of getting a number $\\le 1$ when a die is thrown.',
              given: '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
              steps: [
                '**List favourable outcomes**\n$E = \\{1\\}$, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(E) = \\frac{1}{6}$$',
              ],
              answer: '$\\frac{1}{6}$',
            },
            {
              label: '(iv)',
              prompt: 'Find the probability of getting a number $> 6$ when a die is thrown.',
              given: '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
              steps: [
                '**List favourable outcomes**\nNo face on a standard die is greater than $6$, so $E = \\emptyset$ and $n(E) = 0$.',
                '**Calculate probability**\n$$P(E) = \\frac{0}{6} = 0$$',
              ],
              answer: '$0$',
            },
            {
              label: '(v)',
              prompt: 'Find the probability of getting a number $< 6$ when a die is thrown.',
              given: '$S = \\{1, 2, 3, 4, 5, 6\\}$, $n(S) = 6$.',
              steps: [
                '**List favourable outcomes**\n$E = \\{1, 2, 3, 4, 5\\}$, so $n(E) = 5$.',
                '**Calculate probability**\n$$P(E) = \\frac{5}{6}$$',
              ],
              answer: '$\\frac{5}{6}$',
            },
          ],
        },
        {
          id: '14-2-4',
          number: '4',
          question: 'A card is selected from a pack of $52$ cards. (a) How many points are in the sample space? Find probabilities of drawing: (i) ace of spades, (ii) an ace, (iii) a black card.',
          steps: [
            '**Part (a)**\n$$\n\\begin{aligned}\n\\text{Total cards} &= 52 \\\\\nn(S) &= 52\n\\end{aligned}\n$$',
            '**Part (i)**\n$1$ ace of spades:\n$$\\frac{1}{52}$$\n(ii) $4$ aces:\n$$\\frac{4}{52} = \\frac{1}{13}$$',
            '**Part (iii)**\n$26$ black cards ($13$ spades $+ 13$ clubs):\n$$\\frac{26}{52} = \\frac{1}{2}$$',
          ],
          answer: '$n(S)=52$; (i) $\\frac{1}{52}$, (ii) $\\frac{1}{13}$, (iii) $\\frac{1}{2}$',
          subParts: [
            {
              label: '(a)',
              prompt: 'How many points are there in the sample space?',
              steps: [
                '**Count total cards in a standard deck**\nA standard pack has $4$ suits ($13$ cards each): spades, clubs, hearts, and diamonds.',
                '**Determine $n(S)$**\n$$n(S) = 4 \\times 13 = 52$$',
              ],
              answer: '$52$ sample points',
            },
            {
              label: '(i)',
              prompt: 'Find the probability that the selected card is the ace of spades.',
              given: '$n(S) = 52$.',
              steps: [
                '**Count favourable cards**\nThere is only $1$ ace of spades in the deck, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(\\text{ace of spades}) = \\frac{1}{52}$$',
              ],
              answer: '$\\frac{1}{52}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that the selected card is an ace.',
              given: '$n(S) = 52$.',
              steps: [
                '**Count favourable cards**\nThere are $4$ aces (one in each suit), so $n(E) = 4$.',
                '**Calculate probability**\n$$P(\\text{ace}) = \\frac{4}{52} = \\frac{1}{13}$$',
              ],
              answer: '$\\frac{1}{13}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the probability that the selected card is a black card.',
              given: '$n(S) = 52$.',
              steps: [
                '**Count black cards**\nSpades ($13$) and clubs ($13$) are black, so $n(E) = 13 + 13 = 26$.',
                '**Calculate probability**\n$$P(\\text{black card}) = \\frac{26}{52} = \\frac{1}{2}$$',
              ],
              answer: '$\\frac{1}{2}$',
            },
          ],
        },
        {
          id: '14-2-5',
          number: '5',
          question: 'A fair coin with $1$ on one face and $6$ on the other, and a fair die are both tossed. Find the probability that the sum of numbers is (i) $3$, (ii) $12$.',
          steps: [
            '**Total outcomes**\n$2 \\times 6 = 12$: $(1, 1)..(1, 6)$ and $(6, 1)..(6, 6)$.',
            '**Part (i)**\nSum $3$ occurs only for:\n$$\n\\begin{gathered}\n(1, 2) \\\\\nP(\\text{sum } 3) = \\frac{1}{12}\n\\end{gathered}\n$$',
            '**Part (ii)**\nSum $12$ occurs only for:\n$$\n\\begin{gathered}\n(6, 6) \\\\\nP(\\text{sum } 12) = \\frac{1}{12}\n\\end{gathered}\n$$',
          ],
          answer: '(i) $\\frac{1}{12}$, (ii) $\\frac{1}{12}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability that the sum of numbers that turn up is $3$.',
              given: 'Coin faces: $\\{1, 6\\}$; Die faces: $\\{1, 2, 3, 4, 5, 6\\}$. $n(S) = 2 \\times 6 = 12$.',
              steps: [
                '**Find pairs $(c, d)$ with $c + d = 3$**\nIf $c = 1$, $d = 2$ works. If $c = 6$, $c + d \\ge 7$. So $E = \\{(1, 2)\\}$, $n(E) = 1$.',
                '**Compute probability**\n$$P(\\text{sum} = 3) = \\frac{1}{12}$$',
              ],
              answer: '$\\frac{1}{12}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that the sum of numbers that turn up is $12$.',
              given: 'Coin faces: $\\{1, 6\\}$; Die faces: $\\{1, 2, 3, 4, 5, 6\\}$. $n(S) = 12$.',
              steps: [
                '**Find pairs $(c, d)$ with $c + d = 12$**\nIf $c = 1$, max sum is $7$. If $c = 6$, we need $d = 6$. So $E = \\{(6, 6)\\}$, $n(E) = 1$.',
                '**Compute probability**\n$$P(\\text{sum} = 12) = \\frac{1}{12}$$',
              ],
              answer: '$\\frac{1}{12}$',
            },
          ],
        },
        {
          id: '14-2-6',
          number: '6',
          question: 'There are $4$ men and $6$ women on a city council. If one council member is selected at random, how likely is it that it is a woman?',
          steps: [
            'Total council members $= 4 + 6 = 10$; number of women $= 6$.',
            '$$P(\\text{woman}) = \\frac{6}{10} = \\frac{3}{5}$$',
          ],
          answer: '$\\frac{3}{5}$',
        },
        {
          id: '14-2-7',
          number: '7',
          question: 'A fair coin is tossed four times, and a person wins Re $1$ for each head and loses Rs $1.50$ for each tail. Find the distinct net amounts possible and their probabilities.',
          steps: [
            'For $4$ tosses ($2^4 = 16$ outcomes), counts of $(H, T)$ can be $(4,0), (3,1), (2,2), (1,3), (0,4)$.',
            '**Amounts**\n$4H \\to +4$ ($P = \\frac{1}{16}$); $3H1T \\to 3 - 1.5 = +1.50$ ($P = \\frac{4}{16} = \\frac{1}{4}$).',
            '$2H2T \\to 2 - 3 = -1$ ($P = \\frac{6}{16} = \\frac{3}{8}$); $1H3T \\to 1 - 4.5 = -3.50$ ($P = \\frac{4}{16} = \\frac{1}{4}$); $4T \\to -6$ ($P = \\frac{1}{16}$).',
          ],
          answer: 'Amounts $4, 1.5, -1, -3.5, -6$ with probabilities $\\frac{1}{16}, \\frac{1}{4}, \\frac{3}{8}, \\frac{1}{4}, \\frac{1}{16}$',
        },
        {
          id: '14-2-8',
          number: '8',
          question: 'Three coins are tossed once. Find probability of getting: (i) $3$ heads, (ii) $2$ heads, (iii) at least $2$ heads, (iv) at most $2$ heads, (v) no head, (vi) $3$ tails, (vii) exactly $2$ tails, (viii) no tail, (ix) at most $2$ tails.',
          steps: [
            '**Sample space has $8$ outcomes**\n$1$ with $3H$, $3$ with $2H$, $3$ with $1H$, $1$ with $0H$.',
            '**Part (i)**\n$\\frac{1}{8}$, (ii) $\\frac{3}{8}$, (iii) $\\frac{1+3}{8} = \\frac{1}{2}$, (iv) $1 - \\frac{1}{8} = \\frac{7}{8}$, (v) $\\frac{1}{8}$.',
            '**Part (vi)**\n$\\frac{1}{8}$, (vii) $\\frac{3}{8}$, (viii) $\\frac{1}{8}$, (ix) $1 - \\frac{1}{8} = \\frac{7}{8}$.',
          ],
          answer: '$\\frac{1}{8}, \\frac{3}{8}, \\frac{1}{2}, \\frac{7}{8}, \\frac{1}{8}, \\frac{1}{8}, \\frac{3}{8}, \\frac{1}{8}, \\frac{7}{8}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Probability of getting $3$ heads.',
              given: '$S = \\{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\\}$, $n(S) = 8$.',
              steps: [
                '**List outcomes with $3$ heads**\n$E = \\{HHH\\}$, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(E) = \\frac{1}{8}$$',
              ],
              answer: '$\\frac{1}{8}$',
            },
            {
              label: '(ii)',
              prompt: 'Probability of getting $2$ heads.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with exact $2$ heads**\n$E = \\{HHT, HTH, THH\\}$, so $n(E) = 3$.',
                '**Calculate probability**\n$$P(E) = \\frac{3}{8}$$',
              ],
              answer: '$\\frac{3}{8}$',
            },
            {
              label: '(iii)',
              prompt: 'Probability of getting at least $2$ heads.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with $2$ or $3$ heads**\n$E = \\{HHH, HHT, HTH, THH\\}$, so $n(E) = 4$.',
                '**Calculate probability**\n$$P(E) = \\frac{4}{8} = \\frac{1}{2}$$',
              ],
              answer: '$\\frac{1}{2}$',
            },
            {
              label: '(iv)',
              prompt: 'Probability of getting at most $2$ heads.',
              given: '$n(S) = 8$.',
              steps: [
                '**Count outcomes with $0, 1,$ or $2$ heads**\nEvery outcome except $HHH$ works, so $n(E) = 8 - 1 = 7$.',
                '**Calculate probability**\n$$P(E) = \\frac{7}{8}$$',
              ],
              answer: '$\\frac{7}{8}$',
            },
            {
              label: '(v)',
              prompt: 'Probability of getting no head.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with $0$ heads**\n$E = \\{TTT\\}$, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(E) = \\frac{1}{8}$$',
              ],
              answer: '$\\frac{1}{8}$',
            },
            {
              label: '(vi)',
              prompt: 'Probability of getting $3$ tails.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with $3$ tails**\n$E = \\{TTT\\}$, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(E) = \\frac{1}{8}$$',
              ],
              answer: '$\\frac{1}{8}$',
            },
            {
              label: '(vii)',
              prompt: 'Probability of getting exactly $2$ tails.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with exact $2$ tails**\n$E = \\{HTT, THT, TTH\\}$, so $n(E) = 3$.',
                '**Calculate probability**\n$$P(E) = \\frac{3}{8}$$',
              ],
              answer: '$\\frac{3}{8}$',
            },
            {
              label: '(viii)',
              prompt: 'Probability of getting no tail.',
              given: '$n(S) = 8$.',
              steps: [
                '**List outcomes with $0$ tails**\n$E = \\{HHH\\}$, so $n(E) = 1$.',
                '**Calculate probability**\n$$P(E) = \\frac{1}{8}$$',
              ],
              answer: '$\\frac{1}{8}$',
            },
            {
              label: '(ix)',
              prompt: 'Probability of getting at most $2$ tails.',
              given: '$n(S) = 8$.',
              steps: [
                '**Count outcomes with $0, 1,$ or $2$ tails**\nEvery outcome except $TTT$ works, so $n(E) = 8 - 1 = 7$.',
                '**Calculate probability**\n$$P(E) = \\frac{7}{8}$$',
              ],
              answer: '$\\frac{7}{8}$',
            },
          ],
        },
        {
          id: '14-2-9',
          number: '9',
          question: 'If $\\frac{2}{11}$ is the probability of an event $A$, what is the probability of the event "not $A$"?',
          steps: [
            'Using complement rule $P(A\') = 1 - P(A)$:',
            '$$P(\\text{not } A) = 1 - \\frac{2}{11} = \\frac{9}{11}$$',
          ],
          answer: '$\\frac{9}{11}$',
        },
        {
          id: '14-2-10',
          number: '10',
          question: 'A letter is chosen at random from the word ASSASSINATION. Find probability that the letter is (i) a vowel, (ii) a consonant.',
          steps: [
            '**Total letters $= 13$**\nVowels $= \\{A, A, A, I, I, O\\}$ ($6$), Consonants $= \\{S, S, S, S, N, N, T\\}$ ($7$).',
            '**Part (i)**\n$P(\\text{vowel}) = \\frac{6}{13}$. (ii):\n$$P(\\text{consonant}) = \\frac{7}{13}$$',
          ],
          answer: '(i) $\\frac{6}{13}$, (ii) $\\frac{7}{13}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability that the letter chosen from ASSASSINATION is a vowel.',
              given: 'Total letters in ASSASSINATION $= 13$.',
              steps: [
                '**Count all vowels (with multiplicity)**\nThe vowels are $A, A, A, I, I, O$, so $n(V) = 6$.',
                '**Compute probability**\n$$P(\\text{vowel}) = \\frac{6}{13}$$',
              ],
              answer: '$\\frac{6}{13}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that the letter chosen from ASSASSINATION is a consonant.',
              given: 'Total letters in ASSASSINATION $= 13$.',
              steps: [
                '**Count all consonants**\nThe consonants are $S, S, S, S, N, N, T$, so $n(C) = 7$ (or $13 - 6 = 7$).',
                '**Compute probability**\n$$P(\\text{consonant}) = \\frac{7}{13}$$',
              ],
              answer: '$\\frac{7}{13}$',
            },
          ],
        },
        {
          id: '14-2-11',
          number: '11',
          question: 'In a lottery, a person chooses six different natural numbers from $1$ to $20$. If these six numbers match the six drawn by the committee, he wins. What is the probability of winning?',
          steps: [
            'Total ways to select $6$ numbers from $20$ is:\n$$^{20}C_6 = \\frac{20 \\times 19 \\times 18 \\times 17 \\times 16 \\times 15}{720} = 38760$$',
            'Only $1$ combination matches the winning $6$ numbers.',
            'Probability $= \\frac{1}{38760}$.',
          ],
          answer: '$\\frac{1}{38760}$',
        },
        {
          id: '14-2-12',
          number: '12',
          question: 'Check consistency of: (i) $P(A)=0.5, P(B)=0.7, P(A\\cap B)=0.6$; (ii) $P(A)=0.5, P(B)=0.4, P(A\\cup B)=0.8$.',
          steps: [
            '**Part (i)**\nSince $A \\cap B \\subseteq A$, we must have $P(A \\cap B) \\le P(A)$. Here $0.6 > 0.5$, so inconsistent.',
            '**Part (ii)**\n$$P(A \\cap B) = 0.5 + 0.4 - 0.8 = 0.1$$\nWhich satisfies $0 \\le P(A \\cap B) \\le \\min(P(A), P(B))$, so consistent.',
          ],
          answer: '(i) Inconsistent, (ii) Consistent',
          subParts: [
            {
              label: '(i)',
              prompt: 'Check consistency of $P(A) = 0.5, \\; P(B) = 0.7, \\; P(A \\cap B) = 0.6$.',
              steps: [
                '**Compare $P(A \\cap B)$ with $P(A)$ and $P(B)$**\nSince $A \\cap B \\subseteq A$, we must always have $P(A \\cap B) \\le P(A)$.',
                '**Check given values**\nHere $P(A \\cap B) = 0.6 > 0.5 = P(A)$, which is impossible.',
              ],
              answer: 'Inconsistent',
            },
            {
              label: '(ii)',
              prompt: 'Check consistency of $P(A) = 0.5, \\; P(B) = 0.4, \\; P(A \\cup B) = 0.8$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Find $P(A \\cap B)$**\n$$P(A \\cap B) = 0.5 + 0.4 - 0.8 = 0.1$$',
                '**Verify probability bounds**\n$0 \\le 0.1 \\le \\min(0.5, 0.4) = 0.4$ holds, so all probability axioms are satisfied.',
              ],
              answer: 'Consistent',
            },
          ],
        },
        {
          id: '14-2-13',
          number: '13',
          question: 'Fill in the missing value using the addition rule: (i) $P(A)=1/3, P(B)=1/5, P(A\\cap B)=1/15 \\implies P(A\\cup B)=?$; (ii) $P(A)=0.35, P(A\\cap B)=0.25, P(A\\cup B)=0.6 \\implies P(B)=?$.',
          steps: [
            '**Part (i)**\n$$P(A \\cup B) = \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{15} = \\frac{5 + 3 - 1}{15} = \\frac{7}{15}$$',
            '**Part (ii)**\n$$\n\\begin{aligned}\n0.6 &= 0.35 + P(B) - 0.25 \\\\\n0.6 &= 0.10 + P(B) \\\\\nP(B) &= 0.5\n\\end{aligned}\n$$',
          ],
          answer: '(i) $\\frac{7}{15}$, (ii) $0.5$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $P(A \\cup B)$ when $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{5}$, $P(A \\cap B) = \\frac{1}{15}$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Substitute values**\n$$P(A \\cup B) = \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{15}$$',
                '**Combine fractions over common denominator $15$**\n$$P(A \\cup B) = \\frac{5 + 3 - 1}{15} = \\frac{7}{15}$$',
              ],
              answer: '$\\frac{7}{15}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $P(B)$ when $P(A) = 0.35$, $P(A \\cap B) = 0.25$, $P(A \\cup B) = 0.6$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Substitute values**\n$$0.6 = 0.35 + P(B) - 0.25$$',
                '**Solve for $P(B)$**\n$$0.6 = 0.10 + P(B) \\implies P(B) = 0.5$$',
              ],
              answer: '$0.5$',
            },
          ],
        },
        {
          id: '14-2-14',
          number: '14',
          question: 'Given $P(A) = \\frac{3}{5}$ and $P(B) = \\frac{1}{5}$. Find $P(A \\text{ or } B)$ if $A$ and $B$ are mutually exclusive events.',
          steps: [
            'Since $A$ and $B$ are mutually exclusive, $P(A \\cap B) = 0$.',
            '$$P(A \\cup B) = P(A) + P(B) = \\frac{3}{5} + \\frac{1}{5} = \\frac{4}{5}$$',
          ],
          answer: '$\\frac{4}{5}$',
        },
        {
          id: '14-2-15',
          number: '15',
          question: 'If $E$ and $F$ are events such that $P(E)=\\frac{1}{4}, P(F)=\\frac{1}{2}, P(E \\text{ and } F)=\\frac{1}{8}$, find (i) $P(E \\text{ or } F)$, (ii) $P(\\text{not } E \\text{ and not } F)$.',
          steps: [
            '**Part (i)**\n$$P(E \\cup F) = \\frac{1}{4} + \\frac{1}{2} - \\frac{1}{8} = \\frac{2 + 4 - 1}{8} = \\frac{5}{8}$$',
            '**Part (ii)**\nBy De Morgan’s law,\n$$P(E\' \\cap F\') = P((E \\cup F)\') = 1 - P(E \\cup F) = 1 - \\frac{5}{8} = \\frac{3}{8}$$',
          ],
          answer: '(i) $\\frac{5}{8}$, (ii) $\\frac{3}{8}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $P(E \\text{ or } F)$.',
              given: '$P(E) = \\frac{1}{4}, \\; P(F) = \\frac{1}{2}, \\; P(E \\cap F) = \\frac{1}{8}$.',
              formulaUsed: '$P(E \\cup F) = P(E) + P(F) - P(E \\cap F)$',
              steps: [
                '**Substitute into addition theorem**\n$$P(E \\cup F) = \\frac{1}{4} + \\frac{1}{2} - \\frac{1}{8}$$',
                '**Simplify**\n$$P(E \\cup F) = \\frac{2 + 4 - 1}{8} = \\frac{5}{8}$$',
              ],
              answer: '$\\frac{5}{8}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $P(\\text{not } E \\text{ and not } F)$.',
              given: '$P(E \\cup F) = \\frac{5}{8}$ from Part (i).',
              formulaUsed: "De Morgan's Law: $E' \\cap F' = (E \\cup F)'$",
              steps: [
                '**Rewrite using De Morgan’s law**\n$$P(\\text{not } E \\text{ and not } F) = P(E\' \\cap F\') = P((E \\cup F)\')$$',
                '**Apply complement rule**\n$$P((E \\cup F)\') = 1 - P(E \\cup F) = 1 - \\frac{5}{8} = \\frac{3}{8}$$',
              ],
              answer: '$\\frac{3}{8}$',
            },
          ],
        },
        {
          id: '14-2-16',
          number: '16',
          question: 'Events $E$ and $F$ satisfy $P(\\text{not } E \\text{ or not } F) = 0.25$. State whether $E$ and $F$ are mutually exclusive.',
          steps: [
            '**By De Morgan’s law**\n$E\' \\cup F\' = (E \\cap F)\'$.',
            'Thus:\n$$\n\\begin{aligned}\nP((E \\cap F)\') &= 0.25 \\\\\nP(E \\cap F) &= 1 - 0.25 = 0.75 \\neq 0\n\\end{aligned}\n$$',
            'Since $P(E \\cap F) \\neq 0$, $E$ and $F$ are NOT mutually exclusive.',
          ],
          answer: 'No, $P(E \\cap F) = 0.75 \\neq 0$.',
        },
        {
          id: '14-2-17',
          number: '17',
          question: 'If $P(A) = 0.42, P(B) = 0.48,$ and $P(A \\text{ and } B) = 0.16$, determine: (i) $P(\\text{not } A)$, (ii) $P(\\text{not } B)$, (iii) $P(A \\text{ or } B)$.',
          steps: [
            '**Part (i)**\n$P(A\') = 1 - 0.42 = 0.58$.',
            '**Part (ii)**\n$P(B\') = 1 - 0.48 = 0.52$.',
            '**Part (iii)**\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.42 + 0.48 - 0.16 = 0.74$$',
          ],
          answer: '(i) $0.58$, (ii) $0.52$, (iii) $0.74$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Determine $P(\\text{not } A)$.',
              given: '$P(A) = 0.42$.',
              formulaUsed: "$P(A') = 1 - P(A)$",
              steps: [
                '**Apply complement rule**\n$$P(\\text{not } A) = 1 - 0.42$$',
                '**Compute value**\n$$P(A\') = 0.58$$',
              ],
              answer: '$0.58$',
            },
            {
              label: '(ii)',
              prompt: 'Determine $P(\\text{not } B)$.',
              given: '$P(B) = 0.48$.',
              formulaUsed: "$P(B') = 1 - P(B)$",
              steps: [
                '**Apply complement rule**\n$$P(\\text{not } B) = 1 - 0.48$$',
                '**Compute value**\n$$P(B\') = 0.52$$',
              ],
              answer: '$0.52$',
            },
            {
              label: '(iii)',
              prompt: 'Determine $P(A \\text{ or } B)$.',
              given: '$P(A) = 0.42, \\; P(B) = 0.48, \\; P(A \\cap B) = 0.16$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Substitute values**\n$$P(A \\cup B) = 0.42 + 0.48 - 0.16$$',
                '**Simplify**\n$$P(A \\cup B) = 0.90 - 0.16 = 0.74$$',
              ],
              answer: '$0.74$',
            },
          ],
        },
        {
          id: '14-2-18',
          number: '18',
          question: 'In Class XI of a school, $40\\%$ students study Mathematics, $30\\%$ study Biology, and $10\\%$ study both. Find the probability that a randomly selected student studies Mathematics or Biology.',
          steps: [
            '$P(M) = 0.40$, $P(B) = 0.30$, $P(M \\cap B) = 0.10$.',
            '$$P(M \\cup B) = 0.40 + 0.30 - 0.10 = 0.60$$',
          ],
          answer: '$0.6$ (or $\\frac{3}{5}$)',
        },
        {
          id: '14-2-19',
          number: '19',
          question: 'In an entrance test, probability of passing first test is $0.8$, second test is $0.7$, and passing at least one is $0.95$. Find the probability of passing both.',
          steps: [
            'Given:\n$$P(A) = 0.8, \\; P(B) = 0.7, \\; P(A \\cup B) = 0.95$$',
            '$$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.8 + 0.7 - 0.95 = 0.55$$',
          ],
          answer: '$0.55$',
        },
        {
          id: '14-2-20',
          number: '20',
          question: 'The probability that a student passes the final exam in English is $0.75$, passes both English and Hindi is $0.5$, and passes neither is $0.1$. What is the probability of passing Hindi?',
          steps: [
            'Given:\n$$P(E) = 0.75, \\; P(E \\cap H) = 0.5, \\; P(E\' \\cap H\') = 0.1$$',
            '$$P(E \\cup H) = 1 - P((E \\cup H)\') = 1 - 0.1 = 0.9$$',
            '**Use addition formula**\n$$\n\\begin{aligned}\n0.9 &= 0.75 + P(H) - 0.5 \\\\\nP(H) &= 0.9 - 0.25 = 0.65\n\\end{aligned}\n$$',
          ],
          answer: '$0.65$',
        },
        {
          id: '14-2-21',
          number: '21',
          question: 'In a class of $60$ students, $30$ opted for NCC, $32$ opted for NSS, and $24$ opted for both. Find probability that a randomly selected student (i) opted for NCC or NSS, (ii) neither, (iii) NSS but not NCC.',
          steps: [
            '$$P(A) = \\frac{30}{60}, \\; P(B) = \\frac{32}{60}, \\; P(A \\cap B) = \\frac{24}{60}$$',
            '**Part (i)**\n$$P(A \\cup B) = \\frac{30 + 32 - 24}{60} = \\frac{38}{60} = \\frac{19}{30}$$',
            '**Part (ii)**\n$$P(\\text{neither}) = 1 - \\frac{19}{30} = \\frac{11}{30}$$',
            '**Part (iii)**\n$$P(B - A) = \\frac{32 - 24}{60} = \\frac{8}{60} = \\frac{2}{15}$$',
          ],
          answer: '(i) $\\frac{19}{30}$, (ii) $\\frac{11}{30}$, (iii) $\\frac{2}{15}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability that the student opted for NCC or NSS.',
              given: '$n(S) = 60$, $n(A) = 30$ (NCC), $n(B) = 32$ (NSS), $n(A \\cap B) = 24$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Write individual probabilities**\n$$P(A) = \\frac{30}{60}, \\; P(B) = \\frac{32}{60}, \\; P(A \\cap B) = \\frac{24}{60}$$',
                '**Apply addition theorem**\n$$P(A \\cup B) = \\frac{30 + 32 - 24}{60} = \\frac{38}{60} = \\frac{19}{30}$$',
              ],
              answer: '$\\frac{19}{30}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that the student opted for neither NCC nor NSS.',
              given: '$P(A \\cup B) = \\frac{19}{30}$.',
              formulaUsed: "$P(A' \\cap B') = 1 - P(A \\cup B)$",
              steps: [
                '**Use complement of union**\n$$P(\\text{neither}) = 1 - P(A \\cup B)$$',
                '**Compute value**\n$$P(\\text{neither}) = 1 - \\frac{19}{30} = \\frac{11}{30}$$',
              ],
              answer: '$\\frac{11}{30}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the probability that the student opted for NSS but not NCC.',
              given: '$n(B) = 32$, $n(A \\cap B) = 24$, $n(S) = 60$.',
              formulaUsed: '$P(B - A) = P(B) - P(A \\cap B)$',
              steps: [
                '**Subtract common students from NSS**\n$$n(B - A) = n(B) - n(A \\cap B) = 32 - 24 = 8$$',
                '**Divide by total students**\n$$P(B \\text{ but not } A) = \\frac{8}{60} = \\frac{2}{15}$$',
              ],
              answer: '$\\frac{2}{15}$',
            },
          ],
        },
      ],
    },
    {
      id: '14-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 14',
      topicSummary: 'All 10 Questions: Combinatorial probability, 4-digit numbers, envelopes & locks',
      questions: [
        {
          id: '14-m-1',
          number: '1',
          question: 'A box contains $10$ red, $20$ blue, and $30$ green marbles. $5$ marbles are drawn at random. What is the probability that (i) all will be blue, (ii) at least one will be green?',
          steps: [
            'Total marbles $= 60$; total ways to draw $5$ $= {^{60}C_5}$.',
            '**Part (i)**\n$$\n\\begin{aligned}\n\\text{Ways to draw } 5 \\text{ blue} &= {^{20}C_5} \\\\\nP(\\text{all blue}) &= \\frac{^{20}C_5}{^{60}C_5}\n\\end{aligned}\n$$',
            '**Part (ii)**\n$$\n\\begin{aligned}\n\\text{Ways to draw no green} &= {^{30}C_5} \\\\\nP(\\text{at least } 1 \\text{ green}) &= 1 - \\frac{^{30}C_5}{^{60}C_5}\n\\end{aligned}\n$$',
          ],
          answer: '(i) $\\frac{^{20}C_5}{^{60}C_5}$, (ii) $1 - \\frac{^{30}C_5}{^{60}C_5}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability that all $5$ drawn marbles will be blue.',
              given: '$10$ red, $20$ blue, $30$ green marbles (total $= 60$). $5$ marbles are drawn.',
              steps: [
                '**Count total ways to draw $5$ marbles**\n$n(S) = {^{60}C_5}$.',
                '**Count ways to draw $5$ blue marbles**\nAll $5$ must come from the $20$ blue marbles: $n(E) = {^{20}C_5}$.',
                '**Compute probability**\n$$P(\\text{all blue}) = \\frac{^{20}C_5}{^{60}C_5}$$',
              ],
              answer: '$\\frac{^{20}C_5}{^{60}C_5}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that at least one drawn marble will be green.',
              given: '$30$ green marbles and $10 + 20 = 30$ non-green marbles out of $60$.',
              formulaUsed: '$P(\\text{at least } 1 \\text{ green}) = 1 - P(\\text{no green})$',
              steps: [
                '**Find probability of drawing NO green marble**\nAll $5$ marbles come from the $30$ red/blue marbles: $n(E\') = {^{30}C_5}$.\n$$P(\\text{no green}) = \\frac{^{30}C_5}{^{60}C_5}$$',
                '**Subtract from $1$**\n$$P(\\text{at least } 1 \\text{ green}) = 1 - \\frac{^{30}C_5}{^{60}C_5}$$',
              ],
              answer: '$1 - \\frac{^{30}C_5}{^{60}C_5}$',
            },
          ],
        },
        {
          id: '14-m-2',
          number: '2',
          question: '$4$ cards are drawn from a well-shuffled deck of $52$ cards. What is the probability of obtaining $3$ diamonds and $1$ spade?',
          steps: [
            'Total ways to draw $4$ cards $= {^{52}C_4}$.',
            'Choose $3$ diamonds out of $13$ in $^{13}C_3$ ways and $1$ spade out of $13$ in $^{13}C_1$ ways.',
            '$$P = \\frac{^{13}C_3 \\cdot {^{13}C_1}}{^{52}C_4} = \\frac{286 \\times 13}{270725} = \\frac{286}{20825}$$',
          ],
          answer: '$\\frac{^{13}C_3 \\cdot {^{13}C_1}}{^{52}C_4} = \\frac{286}{20825}$',
        },
        {
          id: '14-m-3',
          number: '3',
          question: 'A die has two faces with number $1$, three faces with number $2$, and one face with number $3$. Find (i) $P(2)$, (ii) $P(1 \\text{ or } 3)$, (iii) $P(\\text{not } 3)$.',
          steps: [
            '**Total faces $= 6$**\n$$n(1) = 2, \\; n(2) = 3, \\; n(3) = 1$$',
            '**Part (i)**\n$P(2) = \\frac{3}{6} = \\frac{1}{2}$. (ii):\n$$P(1 \\text{ or } 3) = \\frac{2 + 1}{6} = \\frac{1}{2}$$',
            '**Part (iii)**\n$$P(\\text{not } 3) = 1 - \\frac{1}{6} = \\frac{5}{6}$$',
          ],
          answer: '(i) $\\frac{1}{2}$, (ii) $\\frac{1}{2}$, (iii) $\\frac{5}{6}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $P(2)$.',
              given: 'Die has $2$ faces marked $1$, $3$ faces marked $2$, and $1$ face marked $3$ ($6$ faces total).',
              steps: [
                '**Count faces with number $2$**\n$n(2) = 3$ out of $6$.',
                '**Compute probability**\n$$P(2) = \\frac{3}{6} = \\frac{1}{2}$$',
              ],
              answer: '$\\frac{1}{2}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $P(1 \\text{ or } 3)$.',
              given: '$n(1) = 2$, $n(3) = 1$, total $= 6$.',
              steps: [
                '**Count faces with $1$ or $3$**\nSince rolling $1$ and $3$ are mutually exclusive, $n(1 \\text{ or } 3) = 2 + 1 = 3$.',
                '**Compute probability**\n$$P(1 \\text{ or } 3) = \\frac{3}{6} = \\frac{1}{2}$$',
              ],
              answer: '$\\frac{1}{2}$',
            },
            {
              label: '(iii)',
              prompt: 'Find $P(\\text{not } 3)$.',
              given: '$n(3) = 1$, total $= 6$.',
              steps: [
                '**Find $P(3)$**\n$P(3) = \\frac{1}{6}$.',
                '**Apply complement rule**\n$$P(\\text{not } 3) = 1 - \\frac{1}{6} = \\frac{5}{6}$$',
              ],
              answer: '$\\frac{5}{6}$',
            },
          ],
        },
        {
          id: '14-m-4',
          number: '4',
          question: 'In a lottery of $10,000$ tickets, $10$ prizes are awarded. What is the probability of NOT getting a prize if you buy (a) $1$ ticket, (b) $2$ tickets, (c) $10$ tickets?',
          steps: [
            'Non-prize tickets $= 10000 - 10 = 9990$.',
            '**Part (a)**\n$$P(\\text{no prize}) = \\frac{9990}{10000} = \\frac{999}{1000}$$',
            '**Part (b)**\n$$P(\\text{no prize}) = \\frac{^{9990}C_2}{^{10000}C_2}$$',
            '**Part (c)**\n$$P(\\text{no prize}) = \\frac{^{9990}C_{10}}{^{10000}C_{10}}$$',
          ],
          answer: '(a) $\\frac{999}{1000}$, (b) $\\frac{^{9990}C_2}{^{10000}C_2}$, (c) $\\frac{^{9990}C_{10}}{^{10000}C_{10}}$',
          subParts: [
            {
              label: '(a)',
              prompt: 'Find the probability of NOT getting a prize if you buy $1$ ticket.',
              given: 'Total tickets $= 10000$; non-prize tickets $= 10000 - 10 = 9990$.',
              steps: [
                '**Select $1$ ticket out of $10000$**\nTotal ways $= {^{10000}C_1} = 10000$. Favourable non-prize ways $= {^{9990}C_1} = 9990$.',
                '**Compute probability**\n$$P(\\text{no prize}) = \\frac{9990}{10000} = \\frac{999}{1000}$$',
              ],
              answer: '$\\frac{999}{1000}$',
            },
            {
              label: '(b)',
              prompt: 'Find the probability of NOT getting a prize if you buy $2$ tickets.',
              given: 'Total tickets $= 10000$; non-prize tickets $= 9990$.',
              steps: [
                '**Count total ways to pick $2$ tickets**\n$n(S) = {^{10000}C_2}$.',
                '**Count ways both tickets are non-prize**\n$n(E) = {^{9990}C_2}$. Hence:\n$$P(\\text{no prize}) = \\frac{^{9990}C_2}{^{10000}C_2}$$',
              ],
              answer: '$\\frac{^{9990}C_2}{^{10000}C_2}$',
            },
            {
              label: '(c)',
              prompt: 'Find the probability of NOT getting a prize if you buy $10$ tickets.',
              given: 'Total tickets $= 10000$; non-prize tickets $= 9990$.',
              steps: [
                '**Count total ways to pick $10$ tickets**\n$n(S) = {^{10000}C_{10}}$.',
                '**Count ways all $10$ tickets are non-prize**\n$n(E) = {^{9990}C_{10}}$. Hence:\n$$P(\\text{no prize}) = \\frac{^{9990}C_{10}}{^{10000}C_{10}}$$',
              ],
              answer: '$\\frac{^{9990}C_{10}}{^{10000}C_{10}}$',
            },
          ],
        },
        {
          id: '14-m-5',
          number: '5',
          question: 'Out of $100$ students, two sections of $40$ and $60$ are formed. If you and your friend are among the $100$ students, find the probability that (a) both enter the same section, (b) both enter different sections.',
          steps: [
            'Total ways to select $2$ students together in Section A ($40$) or Section B ($60$) out of $^{100}C_2$ pairs:',
            '**Part (a)**\n$$P(\\text{same}) = \\frac{^{40}C_2 + {^{60}C_2}}{^{100}C_2} = \\frac{780 + 1770}{4950} = \\frac{2550}{4950} = \\frac{17}{33}$$',
            '**Part (b)**\n$$P(\\text{different}) = 1 - \\frac{17}{33} = \\frac{16}{33}$$',
          ],
          answer: '(a) $\\frac{17}{33}$, (b) $\\frac{16}{33}$',
          subParts: [
            {
              label: '(a)',
              prompt: 'Find the probability that you and your friend both enter the same section.',
              given: 'Total students $= 100$; Section A has $40$ students, Section B has $60$ students.',
              steps: [
                '**Count total ways to choose any $2$ students**\n$$n(S) = {^{100}C_2} = \\frac{100 \\times 99}{2} = 4950$$',
                '**Count ways both are in Section A or both in Section B**\n$$n(E) = {^{40}C_2} + {^{60}C_2} = 780 + 1770 = 2550$$',
                '**Compute probability**\n$$P(\\text{same section}) = \\frac{2550}{4950} = \\frac{17}{33}$$',
              ],
              answer: '$\\frac{17}{33}$',
              alternateSolution: {
                title: 'Method 2: Conditional Sequential Placement',
                whenToUse: 'Avoids evaluating large combinations like $^{100}C_2$ or $^{60}C_2$.',
                steps: [
                  '**First place yourself**\n$P(\\text{you in A}) = \\frac{40}{100}$ and $P(\\text{you in B}) = \\frac{60}{100}$.',
                  '**Once placed, $99$ seats remain for your friend**\n$$P(\\text{same section}) = \\frac{40}{100}\\cdot\\frac{39}{99} + \\frac{60}{100}\\cdot\\frac{59}{99} = \\frac{1560 + 3540}{9900} = \\frac{5100}{9900} = \\frac{17}{33}$$',
                ],
              },
            },
            {
              label: '(b)',
              prompt: 'Find the probability that you and your friend enter different sections.',
              given: 'From Part (a), $P(\\text{same section}) = \\frac{17}{33}$.',
              formulaUsed: '$P(\\text{different}) = 1 - P(\\text{same})$',
              steps: [
                '**Note that same and different sections are complementary events**\n$P(\\text{different}) = 1 - P(\\text{same})$.',
                '**Subtract from $1$**\n$$P(\\text{different}) = 1 - \\frac{17}{33} = \\frac{16}{33}$$',
              ],
              answer: '$\\frac{16}{33}$',
              alternateSolution: {
                title: 'Method 2: Direct Counting of Cross-Section Pairs',
                whenToUse: 'Useful to compute directly without Part (a).',
                steps: [
                  '**Pick $1$ from Section A ($40$) and $1$ from Section B ($60$)**\n$n(E) = {^{40}C_1} \\cdot {^{60}C_1} = 2400$.',
                  '**Divide by $^{100}C_2 = 4950$**\n$$P(\\text{different}) = \\frac{2400}{4950} = \\frac{16}{33}$$',
                ],
              },
            },
          ],
          alternateSolution: {
            title: 'Method 2: Conditional Sequential Placement',
            whenToUse: 'Avoids evaluating large combinations like $^{100}C_2$ or $^{60}C_2$.',
            steps: [
              '**First place yourself**\n$P(A) = \\frac{40}{100}$, $P(B) = \\frac{60}{100}$.',
              '**Once placed, $99$ seats remain**\n$$P(\\text{friend joins same}) = \\frac{40}{100}\\cdot\\frac{39}{99} + \\frac{60}{100}\\cdot\\frac{59}{99} = \\frac{1560 + 3540}{9900} = \\frac{5100}{9900} = \\frac{17}{33}$$',
            ],
          },
        },
        {
          id: '14-m-6',
          number: '6',
          question: 'Three letters are dictated to three persons and an envelope is addressed to each. If letters are inserted at random, find the probability that at least one letter is in its proper envelope.',
          steps: [
            'Total permutations of $3$ letters in $3$ envelopes $= 3! = 6$.',
            '**Derangements where NO letter matches its envelope**\nfor $n = 3$, there are $2$ derangements: $(2, 3, 1)$ and $(3, 1, 2)$.',
            'Hence:\n$$P(\\text{at least one match}) = 1 - \\frac{2}{6} = \\frac{4}{6} = \\frac{2}{3}$$',
          ],
          answer: '$\\frac{2}{3}$',
          alternateSolution: {
            title: 'Method 2: Direct Sample-Space Listing',
            whenToUse: 'Great sanity check for small $n = 3$ where all $3! = 6$ cases can be counted directly.',
            steps: [
              'List all $6$ placements of letters $1, 2, 3$ in envelopes $E_1, E_2, E_3$: $(1,2,3)$ [all 3 right], $(1,3,2), (3,2,1), (2,1,3)$ [exact 1 right], $(2,3,1), (3,1,2)$ [0 right].',
              'Out of $6$ equally likely outcomes, $4$ have at least one match:\n$$\\frac{4}{6} = \\frac{2}{3}$$',
            ],
          },
        },
        {
          id: '14-m-7',
          number: '7',
          question: '$A$ and $B$ are two events such that $P(A)=0.54, P(B)=0.69,$ and $P(A\\cap B)=0.35$. Find (i) $P(A\\cup B)$, (ii) $P(A\'\\cap B\')$, (iii) $P(A\\cap B\')$, (iv) $P(B\\cap A\')$.',
          steps: [
            '**Part (i)**\n$$P(A \\cup B) = 0.54 + 0.69 - 0.35 = 0.88$$',
            '**Part (ii)**\n$$P(A\' \\cap B\') = 1 - P(A \\cup B) = 1 - 0.88 = 0.12$$',
            '**Part (iii)**\n$$P(A \\cap B\') = P(A) - P(A \\cap B) = 0.54 - 0.35 = 0.19$$',
            '**Part (iv)**\n$$P(B \\cap A\') = P(B) - P(A \\cap B) = 0.69 - 0.35 = 0.34$$',
          ],
          answer: '(i) $0.88$, (ii) $0.12$, (iii) $0.19$, (iv) $0.34$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $P(A \\cup B)$.',
              given: '$P(A) = 0.54, \\; P(B) = 0.69, \\; P(A \\cap B) = 0.35$.',
              formulaUsed: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
              steps: [
                '**Substitute values**\n$$P(A \\cup B) = 0.54 + 0.69 - 0.35$$',
                '**Compute sum**\n$$P(A \\cup B) = 1.23 - 0.35 = 0.88$$',
              ],
              answer: '$0.88$',
            },
            {
              label: '(ii)',
              prompt: "Find $P(A' \\cap B')$.",
              given: '$P(A \\cup B) = 0.88$.',
              formulaUsed: "$P(A' \\cap B') = 1 - P(A \\cup B)$",
              steps: [
                '**Apply De Morgan’s law**\n$$P(A\' \\cap B\') = P((A \\cup B)\') = 1 - P(A \\cup B)$$',
                '**Compute value**\n$$1 - 0.88 = 0.12$$',
              ],
              answer: '$0.12$',
            },
            {
              label: '(iii)',
              prompt: "Find $P(A \\cap B')$.",
              given: '$P(A) = 0.54, \\; P(A \\cap B) = 0.35$.',
              formulaUsed: "$P(A \\cap B') = P(A) - P(A \\cap B)$",
              steps: [
                '**Use event difference identity**\n$$P(A \\cap B\') = P(A) - P(A \\cap B)$$',
                '**Substitute values**\n$$0.54 - 0.35 = 0.19$$',
              ],
              answer: '$0.19$',
            },
            {
              label: '(iv)',
              prompt: "Find $P(B \\cap A')$.",
              given: '$P(B) = 0.69, \\; P(A \\cap B) = 0.35$.',
              formulaUsed: "$P(B \\cap A') = P(B) - P(A \\cap B)$",
              steps: [
                '**Use event difference identity**\n$$P(B \\cap A\') = P(B) - P(A \\cap B)$$',
                '**Substitute values**\n$$0.69 - 0.35 = 0.34$$',
              ],
              answer: '$0.34$',
            },
          ],
        },
        {
          id: '14-m-8',
          number: '8',
          question: 'From the employees of a company, $5$ persons are selected to represent the company in managing affairs. Actually suppose $2$ men and $2$ women form a $2$-person committee (NCERT standard Q8): find $P(\\text{no man})$, $P(1 \\text{ man})$, $P(2 \\text{ men})$.',
          steps: [
            'Total ways to pick $2$ persons out of $4$ ($2$ men, $2$ women) $= {^4C_2} = 6$.',
            '**No man (both women)**\n$\\frac{^2C_2}{6} = \\frac{1}{6}$.',
            '**One man ($1$ man, $1$ woman)**\n$$\\frac{^2C_1 \\cdot {^2C_1}}{6} = \\frac{4}{6} = \\frac{2}{3}$$',
            '**Two men**\n$\\frac{^2C_2}{6} = \\frac{1}{6}$.',
          ],
          answer: '(i) $\\frac{1}{6}$, (ii) $\\frac{2}{3}$, (iii) $\\frac{1}{6}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability of selecting no man in the $2$-person committee.',
              given: 'Pool has $2$ men and $2$ women ($4$ persons total); $n(S) = {^4C_2} = 6$.',
              steps: [
                '**Select $2$ women out of $2$**\n$n(E) = {^2C_2} = 1$.',
                '**Divide by total committees**\n$$P(\\text{no man}) = \\frac{1}{6}$$',
              ],
              answer: '$\\frac{1}{6}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability of selecting $1$ man in the $2$-person committee.',
              given: '$2$ men, $2$ women; $n(S) = {^4C_2} = 6$.',
              steps: [
                '**Select $1$ man out of $2$ and $1$ woman out of $2$**\n$n(E) = {^2C_1} \\cdot {^2C_1} = 2 \\times 2 = 4$.',
                '**Divide by total committees**\n$$P(1 \\text{ man}) = \\frac{4}{6} = \\frac{2}{3}$$',
              ],
              answer: '$\\frac{2}{3}$',
            },
            {
              label: '(iii)',
              prompt: 'Find the probability of selecting $2$ men in the $2$-person committee.',
              given: '$2$ men, $2$ women; $n(S) = {^4C_2} = 6$.',
              steps: [
                '**Select $2$ men out of $2$**\n$n(E) = {^2C_2} = 1$.',
                '**Divide by total committees**\n$$P(2 \\text{ men}) = \\frac{1}{6}$$',
              ],
              answer: '$\\frac{1}{6}$',
            },
          ],
        },
        {
          id: '14-m-9',
          number: '9',
          question: 'If $4$-digit numbers greater than $5,000$ are randomly formed from the digits $0, 1, 3, 5,$ and $7$, what is the probability of forming a number divisible by $5$ when (i) digits are repeated, (ii) repetition is not allowed?',
          steps: [
            '**Part (i)**\nWith repetition: Thousands digit $\\in \\{5, 7\\}$ ($2$ choices); remaining $3$ places have $5^3 = 125$ ways, giving $250 - 1 = 249$ numbers $> 5000$ (excluding $5000$). Favourable (last digit $0$ or $5$):\n$$\n\\begin{aligned}\n2 \\times 5 \\times 5 \\times 2 - 1 &= 99 \\\\\n\\frac{99}{249} &= \\frac{33}{83}\n\\end{aligned}\n$$\n(or $\\frac{100}{250} = \\frac{2}{5}$ if $5000$ counted initially, check: NCERT treats numbers starting with $5$ or $7$, excluding $5000$, giving $\\frac{33}{83}$).',
            '**Part (ii)**\nWithout repetition: Thousands digit $\\in \\{5, 7\\}$ ($2$ ways) $\\times 4 \\times 3 \\times 2 = 48$ total numbers. If thousands digit is $5$, last digit must be $0$ ($3 \\times 2 = 6$ ways); if thousands digit is $7$, last digit $\\in \\{0, 5\\}$ ($2 \\times 3 \\times 2 = 12$ ways).$$\n\\begin{aligned}\n\\text{Total favourable} &= 18 \\\\\nP &= \\frac{18}{48} = \\frac{3}{8}\n\\end{aligned}\n$$',
          ],
          answer: '(i) $\\frac{33}{83}$, (ii) $\\frac{3}{8}$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find the probability that the $4$-digit number $> 5000$ formed from $\\{0, 1, 3, 5, 7\\}$ is divisible by $5$ when repetition of digits is allowed.',
              given: 'Available digits: $\\{0, 1, 3, 5, 7\\}$ ($5$ digits). Number must be strictly $> 5000$.',
              steps: [
                '**Count total $4$-digit numbers $> 5000$**\nThousands place can be $5$ or $7$ ($2$ choices); each remaining place has $5$ choices, giving $2 \\times 5 \\times 5 \\times 5 = 250$ numbers. Excluding $5000$ gives $n(S) = 249$.',
                '**Count favourable numbers divisible by $5$**\nUnits digit must be $0$ or $5$ ($2$ choices). Thus $2 \\times 5 \\times 5 \\times 2 = 100$ numbers; excluding $5000$ leaves $n(E) = 99$.',
                '**Compute probability**\n$$P = \\frac{99}{249} = \\frac{33}{83}$$',
              ],
              answer: '$\\frac{33}{83}$',
            },
            {
              label: '(ii)',
              prompt: 'Find the probability that the $4$-digit number $> 5000$ formed from $\\{0, 1, 3, 5, 7\\}$ is divisible by $5$ when repetition of digits is not allowed.',
              given: 'Available digits: $\\{0, 1, 3, 5, 7\\}$ without repetition.',
              steps: [
                '**Count total $4$-digit numbers $> 5000$**\nThousands place $\\in \\{5, 7\\}$ ($2$ choices), followed by $4 \\times 3 \\times 2$ ways for the remaining $3$ digits:\n$$n(S) = 2 \\times 4 \\times 3 \\times 2 = 48$$',
                '**Case 1: Thousands digit is $5$**\nSince $5$ is already used, units digit must be $0$ ($1$ choice), leaving $3 \\times 2 = 6$ ways for middle two digits.',
                '**Case 2: Thousands digit is $7$**\nUnits digit can be $0$ or $5$ ($2$ choices), leaving $3 \\times 2 = 6$ ways for middle two digits $\\implies 2 \\times 6 = 12$ ways.\nTotal favourable $= 6 + 12 = 18$, so:\n$$P = \\frac{18}{48} = \\frac{3}{8}$$',
              ],
              answer: '$\\frac{3}{8}$',
            },
          ],
        },
        {
          id: '14-m-10',
          number: '10',
          question: 'The number lock of a suitcase has $4$ wheels, each labelled with ten digits $0$ to $9$. The lock opens with a sequence of four digits with no repeats. What is the probability of getting the right sequence on the first attempt?',
          steps: [
            '$$\n\\begin{aligned}\n\\text{Total $4$-digit sequences with no repeats from $10$ digits} &= {^{10}P_4} \\\\\n&= 10 \\times 9 \\times 8 \\times 7 \\\\\n&= 5040\n\\end{aligned}\n$$',
            'Only $1$ sequence opens the lock.',
            'Probability $= \\frac{1}{5040}$.',
          ],
          answer: '$\\frac{1}{5040}$',
        },
      ],
    },
  ],
};
