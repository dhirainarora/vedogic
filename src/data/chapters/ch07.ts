import type {ChapterData} from '../../types/ncert';

export const CHAPTER_07: ChapterData = {
  number: 7,
  slug: 'binomial-theorem',
  title: 'Binomial Theorem',
  unit: 'Algebra',
  summary:
    'Complete rationalised NCERT coverage of Binomial Theorem for positive integral indices, Pascal’s triangle, algebraic expansions, numerical approximations, and divisibility/inequality proofs.',
  rationalisationNote:
    'Latest Rationalised NCERT Edition: Renumbered from Ch. 8 to Ch. 7. General and middle terms (Section 8.3 & old Ex 8.2) have been dropped.',
  visualizer: 'pascal',
  formulas: [
    {name: 'Binomial Expansion', expression: '(a + b)^n = \\sum_{k=0}^{n} {^nC_k} \\, a^{n-k} b^k'},
    {name: 'Alternating Expansion', expression: '(a - b)^n = \\sum_{k=0}^{n} (-1)^k {^nC_k} \\, a^{n-k} b^k'},
    {name: 'Sum of Coefficients', expression: '\\sum_{k=0}^{n} {^nC_k} = 2^n'},
    {name: 'Alternating Sum', expression: '\\sum_{k=0}^{n} (-1)^k {^nC_k} = 0'},
  ],
  concepts: [
    {
      title: 'Binomial Theorem for Positive Integral Indices',
      explanation:
        'The expansion of $(a + b)^n$ has $n + 1$ terms. Powers of $a$ decrease from $n$ to $0$ while powers of $b$ increase from $0$ to $n$, with the sum of exponents in every term always equal to $n$. Coefficients follow Pascal’s triangle.',
      formula: '(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots + x^n',
      example: {
        label: 'NCERT Example',
        prompt: 'Which is larger: $(1.01)^{1000000}$ or $10,000$?',
        solution:
          '$(1 + 0.01)^{1000000} = 1 + 1000000(0.01) + \\text{positive terms} = 1 + 10000 + \\text{positive terms} > 10000$.',
      },
    },
  ],
  exercises: [
    {
      id: '7-1',
      label: 'Ex 7.1',
      title: 'Exercise 7.1',
      topicSummary: 'All 14 Questions: Binomial expansions, approximations, and divisibility proofs',
      questions: [
        {
          id: '7-1-1',
          number: '1',
          question: 'Expand the expression $(1 - 2x)^5$.',
          steps: [
            'Apply $(a - b)^5 = \\sum_{k=0}^{5} (-1)^k {^5C_k} a^{5-k} b^k$ with $a = 1, b = 2x$:',
            '$$= {^5C_0} - {^5C_1}(2x) + {^5C_2}(2x)^2 - {^5C_3}(2x)^3 + {^5C_4}(2x)^4 - {^5C_5}(2x)^5$$',
            '$$= 1 - 5(2x) + 10(4x^2) - 10(8x^3) + 5(16x^4) - 32x^5$$',
            '$$= 1 - 10x + 40x^2 - 80x^3 + 80x^4 - 32x^5$$',
          ],
          answer: '$1 - 10x + 40x^2 - 80x^3 + 80x^4 - 32x^5$',
        },
        {
          id: '7-1-2',
          number: '2',
          question: 'Expand the expression $\\left(\\frac{2}{x} - \\frac{x}{2}\\right)^5$.',
          steps: [
            'Use coefficients $^5C_0..^5C_5 = 1, 5, 10, 10, 5, 1$ with alternating signs:',
            '$$= \\left(\\frac{2}{x}\\right)^5 - 5\\left(\\frac{2}{x}\\right)^4\\left(\\frac{x}{2}\\right) + 10\\left(\\frac{2}{x}\\right)^3\\left(\\frac{x}{2}\\right)^2 - 10\\left(\\frac{2}{x}\\right)^2\\left(\\frac{x}{2}\\right)^3 + 5\\left(\\frac{2}{x}\\right)\\left(\\frac{x}{2}\\right)^4 - \\left(\\frac{x}{2}\\right)^5$$',
            '**Simplify each term**\n$\\frac{32}{x^5} - \\frac{40}{x^3} + \\frac{20}{x} - 5x + \\frac{5}{8}x^3 - \\frac{x^5}{32}$.',
          ],
          answer: '$\\frac{32}{x^5} - \\frac{40}{x^3} + \\frac{20}{x} - 5x + \\frac{5}{8}x^3 - \\frac{x^5}{32}$',
        },
        {
          id: '7-1-3',
          number: '3',
          question: 'Expand the expression $(2x - 3)^6$.',
          steps: [
            'Coefficients for $n = 6$ are $1, 6, 15, 20, 15, 6, 1$.',
            '$$= (2x)^6 - 6(2x)^5(3) + 15(2x)^4(3)^2 - 20(2x)^3(3)^3 + 15(2x)^2(3)^4 - 6(2x)(3)^5 + 3^6$$',
            '**Compute powers**\n$64x^6 - 576x^5 + 2160x^4 - 4320x^3 + 4860x^2 - 2916x + 729$.',
          ],
          answer: '$64x^6 - 576x^5 + 2160x^4 - 4320x^3 + 4860x^2 - 2916x + 729$',
        },
        {
          id: '7-1-4',
          number: '4',
          question: 'Expand the expression $\\left(\\frac{x}{3} + \\frac{1}{x}\\right)^5$.',
          steps: [
            'Apply binomial theorem for $n = 5$ with $a = \\frac{x}{3}$ and $b = \\frac{1}{x}$:',
            '$$= \\left(\\frac{x}{3}\\right)^5 + 5\\left(\\frac{x}{3}\\right)^4\\left(\\frac{1}{x}\\right) + 10\\left(\\frac{x}{3}\\right)^3\\left(\\frac{1}{x}\\right)^2 + 10\\left(\\frac{x}{3}\\right)^2\\left(\\frac{1}{x}\\right)^3 + 5\\left(\\frac{x}{3}\\right)\\left(\\frac{1}{x}\\right)^4 + \\left(\\frac{1}{x}\\right)^5$$',
            '$$= \\frac{x^5}{243} + \\frac{5x^3}{81} + \\frac{10x}{27} + \\frac{10}{9x} + \\frac{5}{3x^3} + \\frac{1}{x^5}$$',
          ],
          answer: '$\\frac{x^5}{243} + \\frac{5x^3}{81} + \\frac{10x}{27} + \\frac{10}{9x} + \\frac{5}{3x^3} + \\frac{1}{x^5}$',
        },
        {
          id: '7-1-5',
          number: '5',
          question: 'Expand the expression $\\left(x + \\frac{1}{x}\\right)^6$.',
          steps: [
            'Apply binomial coefficients $1, 6, 15, 20, 15, 6, 1$:',
            '$$= x^6 + 6x^5\\left(\\frac{1}{x}\\right) + 15x^4\\left(\\frac{1}{x^2}\\right) + 20x^3\\left(\\frac{1}{x^3}\\right) + 15x^2\\left(\\frac{1}{x^4}\\right) + 6x\\left(\\frac{1}{x^5}\\right) + \\frac{1}{x^6}$$',
            '$$= x^6 + 6x^4 + 15x^2 + 20 + \\frac{15}{x^2} + \\frac{6}{x^4} + \\frac{1}{x^6}$$',
          ],
          answer: '$x^6 + 6x^4 + 15x^2 + 20 + \\frac{15}{x^2} + \\frac{6}{x^4} + \\frac{1}{x^6}$',
        },
        {
          id: '7-1-6',
          number: '6',
          question: 'Using Binomial Theorem, evaluate $(96)^3$.',
          steps: [
            'Write $96 = 100 - 4$.',
            '$$(100 - 4)^3 = 100^3 - 3(100)^2(4) + 3(100)(4)^2 - 4^3$$',
            '$$= 1000000 - 120000 + 4800 - 64 = 884736$$',
          ],
          answer: '$884736$',
        },
        {
          id: '7-1-7',
          number: '7',
          question: 'Using Binomial Theorem, evaluate $(102)^5$.',
          steps: [
            'Write $102 = 100 + 2$.',
            '$$(100 + 2)^5 = 100^5 + 5(100)^4(2) + 10(100)^3(2)^2 + 10(100)^2(2)^3 + 5(100)(2)^4 + 2^5$$',
            '$$= 10^{10} + 10^9 + 4\\times 10^7 + 8\\times 10^5 + 8000 + 32 = 11040808032$$',
          ],
          answer: '$11040808032$',
        },
        {
          id: '7-1-8',
          number: '8',
          question: 'Using Binomial Theorem, evaluate $(101)^4$.',
          steps: [
            'Write $101 = 100 + 1$.',
            '$$(100 + 1)^4 = 100^4 + 4(100)^3 + 6(100)^2 + 4(100) + 1$$',
            '$$= 100000000 + 4000000 + 60000 + 400 + 1 = 104060401$$',
          ],
          answer: '$104060401$',
        },
        {
          id: '7-1-9',
          number: '9',
          question: 'Using Binomial Theorem, evaluate $(99)^5$.',
          steps: [
            'Write $99 = 100 - 1$.',
            '$$(100 - 1)^5 = 100^5 - 5(100)^4 + 10(100)^3 - 10(100)^2 + 5(100) - 1$$',
            '$$= 10000000000 - 500000000 + 10000000 - 100000 + 500 - 1 = 9509900499$$',
          ],
          answer: '$9509900499$',
        },
        {
          id: '7-1-10',
          number: '10',
          question: 'Using Binomial Theorem, indicate which number is larger: $(1.1)^{10000}$ or $1000$.',
          steps: [
            'Write $(1.1)^{10000} = (1 + 0.1)^{10000}$.',
            '**Expand first two terms**\n$$(1.1)^{10000} = {^{10000}C_0} + {^{10000}C_1}(0.1) + \\text{remaining positive terms}$$',
            '$$= 1 + 10000(0.1) + \\text{positive terms} = 1001 + \\text{positive terms} > 1000$$',
          ],
          answer: '$(1.1)^{10000}$ is larger than $1000$.',
        },
        {
          id: '7-1-11',
          number: '11',
          question: 'Find $(a + b)^4 - (a - b)^4$. Hence, evaluate $(\\sqrt{3} + \\sqrt{2})^4 - (\\sqrt{3} - \\sqrt{2})^4$.',
          steps: [
            'Even powers cancel upon subtraction, leaving twice the odd-$b$-power terms:\n$$2[{^4C_1} a^3 b + {^4C_3} a b^3] = 8ab(a^2 + b^2)$$',
            'Substitute $a = \\sqrt{3}$ and $b = \\sqrt{2}$:',
            '$$8(\\sqrt{3})(\\sqrt{2})(3 + 2) = 8\\sqrt{6}(5) = 40\\sqrt{6}$$',
          ],
          answer: '$8ab(a^2 + b^2)$; value $= 40\\sqrt{6}$',
        },
        {
          id: '7-1-12',
          number: '12',
          question: 'Find $(x + 1)^6 + (x - 1)^6$. Hence or otherwise evaluate $(\\sqrt{2} + 1)^6 + (\\sqrt{2} - 1)^6$.',
          steps: [
            'Odd powers cancel upon addition, leaving:\n$$2[{^6C_0}x^6 + {^6C_2}x^4 + {^6C_4}x^2 + {^6C_6}] = 2(x^6 + 15x^4 + 15x^2 + 1)$$',
            '**Put $x = \\sqrt{2}$**\n$x^2 = 2, \\; x^4 = 4, \\; x^6 = 8$.',
            '$$\n\\begin{aligned}\n\\text{Value} &= 2(8 + 15(4) + 15(2) + 1) \\\\\n&= 2(8 + 60 + 30 + 1) \\\\\n&= 2(99) \\\\\n&= 198\n\\end{aligned}\n$$',
          ],
          answer: '$2(x^6 + 15x^4 + 15x^2 + 1)$; value $= 198$',
        },
        {
          id: '7-1-13',
          number: '13',
          question: 'Show that $9^{n + 1} - 8n - 9$ is divisible by $64$, whenever $n$ is a positive integer.',
          steps: [
            'Rewrite $9^{n+1} = (1 + 8)^{n+1}$.',
            '**Expand**\n$$(1 + 8)^{n+1} = 1 + (n + 1)(8) + {^{n+1}C_2}8^2 + {^{n+1}C_3}8^3 + \\cdots + 8^{n+1}$$',
            '**Simplify**\n$9^{n+1} = 1 + 8n + 8 + 64[{^{n+1}C_2} + {^{n+1}C_3}(8) + \\cdots + 8^{n-1}] = 8n + 9 + 64k$ ($k \\in \\mathbb{Z}^+$).',
            'Thus $9^{n+1} - 8n - 9 = 64k$, which is clearly divisible by $64$.',
          ],
          answer: 'Proved ($9^{n+1} - 8n - 9 = 64k$).',
        },
        {
          id: '7-1-14',
          number: '14',
          question: 'Prove that $\\sum_{r=0}^{n} 3^r \\, {^nC_r} = 4^n$.',
          steps: [
            '**Write the binomial expansion of $(1 + x)^n$**\n$$(1 + x)^n = \\sum_{r=0}^{n} {^nC_r} \\, x^r$$',
            '**Substitute $x = 3$**\n$$(1 + 3)^n = \\sum_{r=0}^{n} {^nC_r} \\, 3^r$$',
            '**Simplify LHS**\n$$4^n = \\sum_{r=0}^{n} 3^r \\, {^nC_r}$$',
          ],
          answer: 'Proved.',
        },
      ],
    },
    {
      id: '7-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 7 (Rationalised)',
      topicSummary: 'Symmetric binomial expansions and trinomial grouping (All 4 Rationalised Questions)',
      questions: [
        {
          id: '7-m-1',
          number: '1',
          question: 'Find the value of $(a^2 + \\sqrt{a^2 - 1})^4 + (a^2 - \\sqrt{a^2 - 1})^4$.',
          steps: [
            'Let $x = a^2$ and $y = \\sqrt{a^2 - 1}$. Using $(x + y)^4 + (x - y)^4 = 2(x^4 + 6x^2 y^2 + y^4)$:',
            '$$= 2[a^8 + 6a^4(a^2 - 1) + (a^2 - 1)^2]$$',
            '$$= 2[a^8 + 6a^6 - 6a^4 + a^4 - 2a^2 + 1] = 2a^8 + 12a^6 - 10a^4 - 4a^2 + 2$$',
          ],
          answer: '$2a^8 + 12a^6 - 10a^4 - 4a^2 + 2$',
        },
        {
          id: '7-m-2',
          number: '2',
          question: 'Find an approximation of $(0.99)^5$ using the first three terms of its expansion.',
          steps: [
            'Write $(0.99)^5 = (1 - 0.01)^5$.',
            '**First three terms**\n${^5C_0}(1)^5 - {^5C_1}(1)^4(0.01) + {^5C_2}(1)^3(0.01)^2$.',
            '$$= 1 - 5(0.01) + 10(0.0001) = 1 - 0.05 + 0.001 = 0.951$$',
          ],
          answer: '$0.951$',
        },
        {
          id: '7-m-3',
          number: '3',
          question: 'Expand using Binomial Theorem $\\left(1 + \\frac{x}{2} - \\frac{2}{x}\\right)^4$, $x \\neq 0$.',
          given: 'Trinomial expression $\\left(1 + \\frac{x}{2} - \\frac{2}{x}\\right)^4$ with $x \\neq 0$.',
          formulaUsed: '$(a - b)^4 = a^4 - 4a^3b + 6a^2b^2 - 4ab^3 + b^4$',
          steps: [
            '**Group into a binomial and apply Binomial Theorem**\nLet $a = 1 + \\frac{x}{2}$ and $b = \\frac{2}{x}$:\n$$\\left[\\left(1 + \\frac{x}{2}\\right) - \\frac{2}{x}\\right]^4 = a^4 - 4a^3\\left(\\frac{2}{x}\\right) + 6a^2\\left(\\frac{4}{x^2}\\right) - 4a\\left(\\frac{8}{x^3}\\right) + \\frac{16}{x^4}$$',
            '**Expand each term individually**\n$$\n\\begin{aligned}\n\\left(1 + \\frac{x}{2}\\right)^4 &= 1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{2}x^3 + \\frac{x^4}{16} \\\\\n-\\frac{8}{x}\\left(1 + \\frac{x}{2}\\right)^3 &= -\\frac{8}{x}\\left(1 + \\frac{3x}{2} + \\frac{3x^2}{4} + \\frac{x^3}{8}\\right) = -\\frac{8}{x} - 12 - 6x - x^2 \\\\\n\\frac{24}{x^2}\\left(1 + \\frac{x}{2}\\right)^2 &= \\frac{24}{x^2}\\left(1 + x + \\frac{x^2}{4}\\right) = \\frac{24}{x^2} + \\frac{24}{x} + 6 \\\\\n-\\frac{32}{x^3}\\left(1 + \\frac{x}{2}\\right) &= -\\frac{32}{x^3} - \\frac{16}{x^2}\n\\end{aligned}\n$$',
            '**Combine like powers of $x$**\nAdd all five terms together (including $+\\frac{16}{x^4}$):\n$$\\frac{x^4}{16} + \\frac{x^3}{2} + \\frac{x^2}{2} - 4x - 5 + \\frac{16}{x} + \\frac{8}{x^2} - \\frac{32}{x^3} + \\frac{16}{x^4}$$',
          ],
          answer: '$\\frac{x^4}{16} + \\frac{x^3}{2} + \\frac{x^2}{2} - 4x - 5 + \\frac{16}{x} + \\frac{8}{x^2} - \\frac{32}{x^3} + \\frac{16}{x^4}$',
        },
        {
          id: '7-m-4',
          number: '4',
          question: 'Find the expansion of $(3x^2 - 2ax + 3a^2)^3$ using binomial theorem.',
          steps: [
            '**Group first two terms**\n$[(3x^2 - 2ax) + 3a^2]^3$.',
            '**Expand**\n$(3x^2 - 2ax)^3 + 3(3x^2 - 2ax)^2(3a^2) + 3(3x^2 - 2ax)(3a^2)^2 + (3a^2)^3$.',
            '**Expand internal binomials**\n$(27x^6 - 54ax^5 + 36a^2x^4 - 8a^3x^3) + 9a^2(9x^4 - 12ax^3 + 4a^2x^2) + 27a^4(3x^2 - 2ax) + 27a^6$.',
            '**Collect powers of $x$**\n$27x^6 - 54ax^5 + 117a^2x^4 - 116a^3x^3 + 117a^4x^2 - 54a^5x + 27a^6$.',
          ],
          answer: '$27x^6 - 54ax^5 + 117a^2x^4 - 116a^3x^3 + 117a^4x^2 - 54a^5x + 27a^6$',
        },
      ],
    },
  ],
};
