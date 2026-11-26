import type {ChapterData} from '../../types/ncert';

export const CHAPTER_04: ChapterData = {
  number: 4,
  slug: 'complex-numbers-and-quadratic-equations',
  title: 'Complex Numbers and Quadratic Equations',
  unit: 'Algebra',
  summary:
    'Complete rationalised NCERT coverage of imaginary unit $i$, standard form $a + ib$, algebra of complex numbers, powers of $i$, conjugate, modulus, multiplicative inverse, and Argand representation.',
  rationalisationNote:
    'Renumbered from Ch. 5 to Ch. 4 after Mathematical Induction was dropped. Polar representation and quadratic equations with negative discriminant (old Ex 5.2 & Ex 5.3) are deleted in the latest NCERT book.',
  visualizer: 'argand',
  formulas: [
    {name: 'Imaginary Unit', expression: 'i = \\sqrt{-1}, \\quad i^2 = -1, \\quad i^3 = -i, \\quad i^4 = 1'},
    {name: 'Standard Form', expression: 'z = a + ib \\quad (a, b \\in \\mathbb{R})'},
    {name: 'Conjugate', expression: '\\bar{z} = a - ib, \\quad z\\bar{z} = |z|^2 = a^2 + b^2'},
    {name: 'Modulus', expression: '|z| = \\sqrt{a^2 + b^2}, \\quad |z_1 z_2| = |z_1||z_2|'},
    {name: 'Multiplicative Inverse', expression: 'z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - ib}{a^2 + b^2}'},
  ],
  concepts: [
    {
      title: 'Algebra of Complex Numbers',
      explanation:
        'A number of the form $a + ib$, where $a, b \\in \\mathbb{R}$, is a complex number. Two complex numbers $a + ib$ and $c + id$ are equal if $a = c$ and $b = d$. Addition, subtraction, and multiplication obey closure, commutative, associative, and distributive laws.',
      formula: '(a + ib)(c + id) = (ac - bd) + i(ad + bc)',
    },
    {
      title: 'Powers of $i$, Modulus & Conjugate',
      explanation:
        'For any integer $k$, $i^{4k} = 1$, $i^{4k+1} = i$, $i^{4k+2} = -1$, $i^{4k+3} = -i$. Notice that $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ fails when both $a$ and $b$ are negative: $\\sqrt{-1}\\sqrt{-1} = i^2 = -1 \\neq \\sqrt{(-1)(-1)} = 1$.',
      formula: '|z_1 / z_2| = |z_1| / |z_2| \\; (z_2 \\neq 0), \\quad \\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2',
    },
  ],
  exercises: [
    {
      id: '4-1',
      label: 'Ex 4.1',
      title: 'Exercise 4.1',
      topicSummary: 'All 14 Questions: Standard form $a + ib$ and multiplicative inverse',
      questions: [
        {
          id: '4-1-1',
          number: '1',
          question: 'Express $(5i)\\left(-\\frac{3}{5}i\\right)$ in the form $a + ib$.',
          steps: [
            '**Multiply coefficients and powers of $i$**\n$$(5 \\cdot (-\\frac{3}{5})) i^2 = -3i^2$$',
            '**Substitute $i^2 = -1$**\n$-3(-1) = 3$.',
            '**Write in $a + ib$ form**\n$3 + 0i$.',
          ],
          answer: '$3 + 0i$',
        },
        {
          id: '4-1-2',
          number: '2',
          question: 'Express $i^9 + i^{19}$ in the form $a + ib$.',
          steps: [
            '**Reduce exponents modulo $4$**\n$$i^9 = (i^4)^2 \\cdot i = 1^2 \\cdot i = i$$',
            '$$i^{19} = (i^4)^4 \\cdot i^3 = 1 \\cdot (-i) = -i$$',
            '**Add**\n$$i^9 + i^{19} = i + (-i) = 0 = 0 + 0i$$',
          ],
          answer: '$0 + 0i$',
        },
        {
          id: '4-1-3',
          number: '3',
          question: 'Express $i^{-39}$ in the form $a + ib$.',
          steps: [
            '**Rewrite negative exponent**\n$$i^{-39} = \\frac{1}{i^{39}} = \\frac{1}{(i^4)^9 \\cdot i^3} = \\frac{1}{-i}$$',
            '**Multiply numerator and denominator by $i$**\n$\\frac{i}{-i^2} = \\frac{i}{1} = i$.',
            '**In $a + ib$ form**\n$0 + i$.',
          ],
          answer: '$0 + i$',
        },
        {
          id: '4-1-4',
          number: '4',
          question: 'Express $3(7 + i7) + i(7 + i7)$ in the form $a + ib$.',
          steps: [
            '**Distribute scalars**\n$21 + 21i + 7i + 7i^2$.',
            '**Replace $i^2 = -1$**\n$21 + 28i - 7 = 14 + 28i$.',
          ],
          answer: '$14 + 28i$',
        },
        {
          id: '4-1-5',
          number: '5',
          question: 'Express $(1 - i) - (-1 + i6)$ in the form $a + ib$.',
          steps: [
            '**Open parentheses with sign change**\n$1 - i + 1 - 6i$.',
            '**Group real and imaginary parts**\n$(1 + 1) + (-1 - 6)i = 2 - 7i$.',
          ],
          answer: '$2 - 7i$',
        },
        {
          id: '4-1-6',
          number: '6',
          question: 'Express $\\left(\\frac{1}{5} + i\\frac{2}{5}\\right) - \\left(4 + i\\frac{5}{2}\\right)$ in the form $a + ib$.',
          steps: [
            '**Group real and imaginary terms**\n$\\left(\\frac{1}{5} - 4\\right) + i\\left(\\frac{2}{5} - \\frac{5}{2}\\right)$.',
            'Real part $= \\frac{1 - 20}{5} = -\\frac{19}{5}$\n$$\\text{Imaginary part} = \\frac{4 - 25}{10} = -\\frac{21}{10}$$',
          ],
          answer: '$-\\frac{19}{5} - \\frac{21}{10}i$',
        },
        {
          id: '4-1-7',
          number: '7',
          question: 'Express $\\left[\\left(\\frac{1}{3} + i\\frac{7}{3}\\right) + \\left(4 + i\\frac{1}{3}\\right)\\right] - \\left(-\\frac{4}{3} + i\\right)$ in the form $a + ib$.',
          steps: [
            '**Add inside brackets**\n$$\\left(\\frac{1}{3} + 4\\right) + i\\left(\\frac{7}{3} + \\frac{1}{3}\\right) = \\frac{13}{3} + i\\frac{8}{3}$$',
            '**Subtract $\\left(-\\frac{4}{3} + i\\right)$**\n$$\\left(\\frac{13}{3} + \\frac{4}{3}\\right) + i\\left(\\frac{8}{3} - 1\\right) = \\frac{17}{3} + \\frac{5}{3}i$$',
          ],
          answer: '$\\frac{17}{3} + \\frac{5}{3}i$',
        },
        {
          id: '4-1-8',
          number: '8',
          question: 'Express $(1 - i)^4$ in the form $a + ib$.',
          steps: [
            'Rewrite as $[(1 - i)^2]^2$.',
            'Compute:\n$$(1 - i)^2 = 1 - 2i + i^2 = 1 - 2i - 1 = -2i$$',
            '**Square again**\n$(-2i)^2 = 4i^2 = -4 = -4 + 0i$.',
          ],
          answer: '$-4 + 0i$',
        },
        {
          id: '4-1-9',
          number: '9',
          question: 'Express $\\left(\\frac{1}{3} + 3i\\right)^3$ in the form $a + ib$.',
          steps: [
            'Apply $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ with $a = \\frac{1}{3}, b = 3i$:',
            '$$= \\left(\\frac{1}{3}\\right)^3 + 3\\left(\\frac{1}{3}\\right)^2(3i) + 3\\left(\\frac{1}{3}\\right)(3i)^2 + (3i)^3 = \\frac{1}{27} + i + 9i^2 + 27i^3$$',
            '**Substitute $i^2 = -1, i^3 = -i$**\n$$\\left(\\frac{1}{27} - 9\\right) + i(1 - 27) = -\\frac{242}{27} - 26i$$',
          ],
          answer: '$-\\frac{242}{27} - 26i$',
        },
        {
          id: '4-1-10',
          number: '10',
          question: 'Express $\\left(-2 - \\frac{1}{3}i\\right)^3$ in the form $a + ib$.',
          steps: [
            '**Factor out $(-1)^3 = -1$**\n$-\\left(2 + \\frac{1}{3}i\\right)^3$.',
            'Expand:\n$$\\left(2 + \\frac{1}{3}i\\right)^3 = 2^3 + 3(2)^2\\left(\\frac{1}{3}i\\right) + 3(2)\\left(\\frac{1}{9}i^2\\right) + \\frac{1}{27}i^3 = 8 + 4i - \\frac{2}{3} - \\frac{1}{27}i$$',
            '**Combine real and imaginary parts and apply leading minus sign**\n$$-\\left(\\frac{22}{3} + \\frac{107}{27}i\\right) = -\\frac{22}{3} - \\frac{107}{27}i$$',
          ],
          answer: '$-\\frac{22}{3} - \\frac{107}{27}i$',
        },
        {
          id: '4-1-11',
          number: '11',
          question: 'Find the multiplicative inverse of $4 - 3i$.',
          steps: [
            'Let $z = 4 - 3i$. Then $\\bar{z} = 4 + 3i$ and:\n$$|z|^2 = 4^2 + (-3)^2 = 16 + 9 = 25$$',
            'Apply:\n$$z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{4 + 3i}{25} = \\frac{4}{25} + \\frac{3}{25}i$$',
          ],
          answer: '$\\frac{4}{25} + \\frac{3}{25}i$',
        },
        {
          id: '4-1-12',
          number: '12',
          question: 'Find the multiplicative inverse of $\\sqrt{5} + 3i$.',
          steps: [
            'Let $z = \\sqrt{5} + 3i$. Its conjugate is $\\bar{z} = \\sqrt{5} - 3i$.',
            '**Modulus squared**\n$$|z|^2 = (\\sqrt{5})^2 + 3^2 = 5 + 9 = 14$$',
            '**Multiplicative inverse**\n$$z^{-1} = \\frac{\\sqrt{5} - 3i}{14} = \\frac{\\sqrt{5}}{14} - \\frac{3}{14}i$$',
          ],
          answer: '$\\frac{\\sqrt{5}}{14} - \\frac{3}{14}i$',
        },
        {
          id: '4-1-13',
          number: '13',
          question: 'Find the multiplicative inverse of $-i$.',
          steps: [
            'Let $z = -i$. Then $\\bar{z} = i$ and $|z|^2 = 0^2 + (-1)^2 = 1$.',
            '**Compute multiplicative inverse**\n$$z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{i}{1} = i$$\nVerification: $(-i)(i) = -i^2 = 1$.',
          ],
          answer: '$i$',
        },
        {
          id: '4-1-14',
          number: '14',
          question: 'Express $\\frac{(3 + i\\sqrt{5})(3 - i\\sqrt{5})}{(\\sqrt{3} + \\sqrt{2}i) - (\\sqrt{3} - i\\sqrt{2})}$ in the form $a + ib$.',
          steps: [
            '**Numerator uses $(a+b)(a-b) = a^2 - b^2$**\n$$3^2 - (i\\sqrt{5})^2 = 9 - 5i^2 = 9 + 5 = 14$$',
            '**Denominator simplifies**\n$$\\sqrt{3} + \\sqrt{2}i - \\sqrt{3} + \\sqrt{2}i = 2\\sqrt{2}i$$',
            '$$\\text{Ratio} = \\frac{14}{2\\sqrt{2}i} = \\frac{7}{\\sqrt{2}i}$$\nMultiply top and bottom by $i$:\n$$\\frac{7i}{\\sqrt{2}i^2} = -\\frac{7\\sqrt{2}}{2}i$$',
          ],
          answer: '$0 - \\frac{7\\sqrt{2}}{2}i$',
        },
      ],
    },
    {
      id: '4-misc',
      label: 'Misc. Exercise',
      title: 'Miscellaneous Exercise on Chapter 4 (Rationalised)',
      topicSummary: 'Modulus identities, conjugates, and complex algebra proofs (All 14 Rationalised Questions)',
      questions: [
        {
          id: '4-m-1',
          number: '1',
          question: 'Evaluate $\\left[i^{18} + \\left(\\frac{1}{i}\\right)^{25}\\right]^3$.',
          steps: [
            'Simplify $i^{18} = (i^4)^4 \\cdot i^2 = -1$.',
            'Simplify:\n$$\\left(\\frac{1}{i}\\right)^{25} = \\frac{1}{(i^4)^6 \\cdot i} = \\frac{1}{i} = -i$$',
            '**Cube $(-1 - i)$**\n$$[-(1 + i)]^3 = -(1 + 3i + 3i^2 + i^3) = -(1 + 3i - 3 - i) = -(-2 + 2i) = 2 - 2i$$',
          ],
          answer: '$2 - 2i$',
        },
        {
          id: '4-m-2',
          number: '2',
          question: 'For any two complex numbers $z_1$ and $z_2$, prove that $\\operatorname{Re}(z_1 z_2) = \\operatorname{Re} z_1 \\operatorname{Re} z_2 - \\operatorname{Im} z_1 \\operatorname{Im} z_2$.',
          steps: [
            'Let $z_1 = x_1 + iy_1$ and $z_2 = x_2 + iy_2$ where $x_1, y_1, x_2, y_2 \\in \\mathbb{R}$.',
            '**Multiply**\n$$z_1 z_2 = (x_1 x_2 + i x_1 y_2 + i y_1 x_2 + i^2 y_1 y_2) = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + y_1 x_2)$$',
            '**Extract real part**\n$$\\operatorname{Re}(z_1 z_2) = x_1 x_2 - y_1 y_2 = \\operatorname{Re} z_1 \\operatorname{Re} z_2 - \\operatorname{Im} z_1 \\operatorname{Im} z_2$$',
          ],
          answer: 'Proved.',
        },
        {
          id: '4-m-3',
          number: '3',
          question: 'Reduce $\\left(\\frac{1}{1 - 4i} - \\frac{2}{1 + i}\\right)\\left(\\frac{3 - 4i}{5 + i}\\right)$ to the standard form.',
          steps: [
            '**Combine first bracket**\n$$\\frac{(1+i) - 2(1-4i)}{(1-4i)(1+i)} = \\frac{-1 + 9i}{1 + i - 4i - 4i^2} = \\frac{-1 + 9i}{5 - 3i}$$',
            '**Multiply numerators**\n$$(-1 + 9i)(3 - 4i) = -3 + 4i + 27i - 36i^2 = 33 + 31i$$',
            '**Multiply denominators**\n$$(5 - 3i)(5 + i) = 25 + 5i - 15i - 3i^2 = 28 - 10i$$',
            '**Multiply by conjugate $28 + 10i$**\n$$\\frac{(33+31i)(28+10i)}{28^2 + 10^2} = \\frac{614 + 1198i}{884} = \\frac{307}{442} + \\frac{599}{442}i$$',
          ],
          answer: '$\\frac{307}{442} + \\frac{599}{442}i$',
        },
        {
          id: '4-m-4',
          number: '4',
          question: 'If $x - iy = \\sqrt{\\frac{a - ib}{c - id}}$, prove that $(x^2 + y^2)^2 = \\frac{a^2 + b^2}{c^2 + d^2}$.',
          steps: [
            '**Take conjugate on both sides**\n$$x + iy = \\sqrt{\\frac{a + ib}{c + id}}$$',
            'Multiply the original equation and conjugate equation:',
            '$$\n\\begin{aligned}\n(x - iy)(x + iy) &= \\sqrt{\\frac{a - ib}{c - id}} \\cdot \\sqrt{\\frac{a + ib}{c + id}} \\\\\nx^2 + y^2 &= \\sqrt{\\frac{a^2 + b^2}{c^2 + d^2}}\n\\end{aligned}\n$$',
            'Square both sides to get:\n$$(x^2 + y^2)^2 = \\frac{a^2 + b^2}{c^2 + d^2}$$',
          ],
          answer: 'Proved.',
        },
        {
          id: '4-m-5',
          number: '5',
          question: 'If $z_1 = 2 - i, \\; z_2 = 1 + i$, find $\\left|\\frac{z_1 + z_2 + 1}{z_1 - z_2 + 1}\\right|$ (Rationalised Misc Q5).',
          steps: [
            '**Numerator**\n$$z_1 + z_2 + 1 = (2 - i) + (1 + i) + 1 = 4$$',
            '**Denominator**\n$$z_1 - z_2 + 1 = (2 - i) - (1 + i) + 1 = 2 - 2i$$',
            '**Evaluate modulus**\n$$\\frac{|4|}{|2 - 2i|} = \\frac{4}{\\sqrt{2^2 + (-2)^2}} = \\frac{4}{2\\sqrt{2}} = \\sqrt{2}$$',
          ],
          answer: '$\\sqrt{2}$',
        },
        {
          id: '4-m-6',
          number: '6',
          question: 'If $a + ib = \\frac{(x + i)^2}{2x^2 + 1}$, prove that $a^2 + b^2 = \\frac{(x^2 + 1)^2}{(2x^2 + 1)^2}$ (Rationalised Misc Q6).',
          steps: [
            '**Take conjugate on both sides (since $x \\in \\mathbb{R}$)**\n$$a - ib = \\frac{(x - i)^2}{2x^2 + 1}$$',
            'Multiply:\n$$(a + ib)(a - ib) = \\frac{(x + i)^2 (x - i)^2}{(2x^2 + 1)^2}$$',
            'Since $(x+i)(x-i) = x^2 + 1$, we obtain:\n$$a^2 + b^2 = \\frac{(x^2 + 1)^2}{(2x^2 + 1)^2}$$',
          ],
          answer: 'Proved.',
        },
        {
          id: '4-m-7',
          number: '7',
          question: 'Let $z_1 = 2 - i, \\; z_2 = -2 + i$. Find (i) $\\operatorname{Re}\\left(\\frac{z_1 z_2}{\\bar{z}_1}\\right)$ and (ii) $\\operatorname{Im}\\left(\\frac{1}{z_1 \\bar{z}_1}\\right)$ (Rationalised Misc Q7).',
          steps: [
            '**Part (i)**\nCompute $z_1 z_2 = (2 - i)(-2 + i) = -(2 - i)^2 = -(4 - 4i - 1) = -3 + 4i$, and $\\bar{z}_1 = 2 + i$.',
            '$$\n\\begin{aligned}\n\\frac{-3+4i}{2+i} \\cdot \\frac{2-i}{2-i} &= \\frac{-6 + 3i + 8i + 4}{5} = -\\frac{2}{5} + \\frac{11}{5}i \\\\\n\\operatorname{Re} &= -\\frac{2}{5}\n\\end{aligned}\n$$',
            '**Part (ii)**\n$$z_1 \\bar{z}_1 = |z_1|^2 = 4 + 1 = 5$$\nTherefore,\n$$\n\\begin{aligned}\n\\frac{1}{z_1\\bar{z}_1} &= \\frac{1}{5} + 0i \\\\\n\\operatorname{Im} &= 0\n\\end{aligned}\n$$',
          ],
          answer: '(i) $-\\frac{2}{5}$, (ii) $0$',
          subParts: [
            {
              label: '(i)',
              prompt: 'Find $\\operatorname{Re}\\left(\\frac{z_1 z_2}{\\bar{z}_1}\\right)$ given $z_1 = 2 - i$ and $z_2 = -2 + i$.',
              given: '$z_1 = 2 - i$, $z_2 = -2 + i$.',
              formulaUsed: 'For $z = a + ib$, $\\bar{z} = a - ib$ and $\\operatorname{Re}(z) = a$.',
              steps: [
                '**Find the product $z_1 z_2$**\n$$z_1 z_2 = (2 - i)(-2 + i) = -4 + 2i + 2i - i^2 = -4 + 4i - (-1) = -3 + 4i$$',
                '**Find the conjugate $\\bar{z}_1$**\n$$\\bar{z}_1 = \\overline{2 - i} = 2 + i$$',
                '**Divide and rationalise the denominator using $(2 - i)$**\n$$\\frac{z_1 z_2}{\\bar{z}_1} = \\frac{-3 + 4i}{2 + i} \\times \\frac{2 - i}{2 - i} = \\frac{-6 + 3i + 8i - 4i^2}{2^2 - i^2} = \\frac{-6 + 11i + 4}{4 + 1} = \\frac{-2 + 11i}{5} = -\\frac{2}{5} + \\frac{11}{5}i$$',
                '**Extract the real part**\n$$\\operatorname{Re}\\left(\\frac{z_1 z_2}{\\bar{z}_1}\\right) = -\\frac{2}{5}$$',
              ],
              answer: '$-\\frac{2}{5}$',
            },
            {
              label: '(ii)',
              prompt: 'Find $\\operatorname{Im}\\left(\\frac{1}{z_1 \\bar{z}_1}\\right)$ given $z_1 = 2 - i$.',
              given: '$z_1 = 2 - i$.',
              formulaUsed: '$z_1 \\bar{z}_1 = |z_1|^2 = a^2 + b^2$ and $\\operatorname{Im}(a + ib) = b$.',
              steps: [
                '**Find $\\bar{z}_1$ and the product $z_1 \\bar{z}_1$**\n$$\\bar{z}_1 = 2 + i \\implies z_1 \\bar{z}_1 = (2 - i)(2 + i) = 2^2 - i^2 = 4 - (-1) = 5$$',
                '**Write $\\frac{1}{z_1 \\bar{z}_1}$ in standard $a + ib$ form**\n$$\\frac{1}{z_1 \\bar{z}_1} = \\frac{1}{5} = \\frac{1}{5} + 0i$$',
                '**Extract the imaginary part**\n$$\\operatorname{Im}\\left(\\frac{1}{z_1 \\bar{z}_1}\\right) = 0$$',
              ],
              answer: '$0$',
            },
          ],
        },
        {
          id: '4-m-8',
          number: '8',
          question: 'Find the real numbers $x$ and $y$ if $(x - iy)(3 + 5i)$ is the conjugate of $-6 - 24i$ (Rationalised Misc Q8).',
          steps: [
            'Conjugate of $-6 - 24i$ is $-6 + 24i$.',
            '**Expand LHS**\n$$(x - iy)(3 + 5i) = (3x + 5y) + i(5x - 3y) = -6 + 24i$$',
            '**Equate real and imaginary parts**\n$3x + 5y = -6$ and $5x - 3y = 24$.',
            '**Multiply first by $3$, second by $5$, and add**\n$$\n\\begin{aligned}\n34x &= 102 \\\\\nx &= 3\n\\end{aligned}\n$$\nSubstitute $x = 3$ into $3x + 5y = -6$:\n$$\n\\begin{aligned}\n9 + 5y &= -6 \\\\\ny &= -3\n\\end{aligned}\n$$',
          ],
          answer: '$x = 3, \\; y = -3$',
        },
        {
          id: '4-m-9',
          number: '9',
          question: 'Find the modulus of $\\frac{1 + i}{1 - i} - \\frac{1 - i}{1 + i}$ (Rationalised Misc Q9).',
          steps: [
            '**Combine over common denominator**\n$$\\frac{(1+i)^2 - (1-i)^2}{(1-i)(1+i)} = \\frac{2i - (-2i)}{1 + 1} = \\frac{4i}{2} = 2i$$',
            '**Evaluate modulus**\n$|2i| = \\sqrt{0^2 + 2^2} = 2$.',
          ],
          answer: '$2$',
        },
        {
          id: '4-m-10',
          number: '10',
          question: 'If $(x + iy)^3 = u + iv$, then show that $\\frac{u}{x} + \\frac{v}{y} = 4(x^2 - y^2)$ (Rationalised Misc Q10).',
          steps: [
            'Expand:\n$$(x + iy)^3 = x^3 + 3x^2(iy) + 3x(iy)^2 + (iy)^3 = (x^3 - 3xy^2) + i(3x^2y - y^3)$$',
            '**Compare real and imaginary parts**\n$u = x(x^2 - 3y^2)$ and $v = y(3x^2 - y^2)$.',
            '**Divide by $x$ and $y$**\n$$\\frac{u}{x} + \\frac{v}{y} = (x^2 - 3y^2) + (3x^2 - y^2) = 4x^2 - 4y^2 = 4(x^2 - y^2)$$',
          ],
          answer: 'Proved.',
        },
        {
          id: '4-m-11',
          number: '11',
          question: 'If $\\alpha$ and $\\beta$ are different complex numbers with $|\\beta| = 1$, then find $\\left|\\frac{\\beta - \\alpha}{1 - \\bar{\\alpha}\\beta}\\right|$ (Rationalised Misc Q11).',
          steps: [
            '**Use $|z|^2 = z\\bar{z}$ on numerator**\n$$|\\beta - \\alpha|^2 = (\\beta - \\alpha)(\\bar{\\beta} - \\bar{\\alpha}) = |\\beta|^2 - \\beta\\bar{\\alpha} - \\bar{\\beta}\\alpha + |\\alpha|^2$$',
            'Since $|\\beta|^2 = 1$, replace $|\\beta|^2$ with $1$ and multiply $|\\alpha|^2$ by $|\\beta|^2$:\n$$|\\beta - \\alpha|^2 = 1 - \\beta\\bar{\\alpha} - \\bar{\\beta}\\alpha + |\\alpha|^2|\\beta|^2$$',
            '**Factor denominator squared**\n$$|1 - \\bar{\\alpha}\\beta|^2 = (1 - \\bar{\\alpha}\\beta)(1 - \\alpha\\bar{\\beta}) = 1 - \\alpha\\bar{\\beta} - \\bar{\\alpha}\\beta + |\\alpha|^2|\\beta|^2$$',
            'Since numerator squared equals denominator squared (and non-zero as $\\alpha \\neq \\beta$), the ratio equals $1$.',
          ],
          answer: '$1$',
        },
        {
          id: '4-m-12',
          number: '12',
          question: 'Find the number of non-zero integral solutions of the equation $|1 - i|^x = 2^x$ (Rationalised Misc Q12).',
          steps: [
            'Compute:\n$$|1 - i| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2} = 2^{1/2}$$',
            '**Substitute into equation**\n$$\n\\begin{aligned}\n(2^{1/2})^x &= 2^x \\\\\n2^{x/2} &= 2^x\n\\end{aligned}\n$$',
            '**Equate exponents**\n$$\n\\begin{aligned}\n\\frac{x}{2} &= x \\\\\nx &= 0\n\\end{aligned}\n$$',
            'Since only $x = 0$ satisfies it, there are ZERO non-zero integral solutions.',
          ],
          answer: '$0$ (no non-zero integral solutions)',
        },
        {
          id: '4-m-13',
          number: '13',
          question: 'If $(a + ib)(c + id)(e + if)(g + ih) = A + iB$, then show that $(a^2 + b^2)(c^2 + d^2)(e^2 + f^2)(g^2 + h^2) = A^2 + B^2$ (Rationalised Misc Q13).',
          steps: [
            'Take modulus on both sides and use $|z_1 z_2 z_3 z_4| = |z_1||z_2||z_3||z_4|$:',
            '$$\\sqrt{a^2+b^2}\\sqrt{c^2+d^2}\\sqrt{e^2+f^2}\\sqrt{g^2+h^2} = \\sqrt{A^2 + B^2}$$',
            'Square both sides to obtain:\n$$(a^2 + b^2)(c^2 + d^2)(e^2 + f^2)(g^2 + h^2) = A^2 + B^2$$',
          ],
          answer: 'Proved.',
        },
        {
          id: '4-m-14',
          number: '14',
          question: 'If $\\left(\\frac{1 + i}{1 - i}\\right)^m = 1$, then find the least positive integral value of $m$ (Rationalised Misc Q14).',
          steps: [
            '**Rationalise base fraction**\n$$\\frac{1 + i}{1 - i} \\cdot \\frac{1 + i}{1 + i} = \\frac{(1 + i)^2}{1 - i^2} = \\frac{2i}{2} = i$$',
            '**Substitute back**\n$i^m = 1$.',
            '**Recall powers of $i$**\n$$i^1 = i, \\; i^2 = -1, \\; i^3 = -i, \\; i^4 = 1$$\nThus the least positive integer is $m = 4$.',
          ],
          answer: '$m = 4$',
        },
      ],
    },
  ],
};
