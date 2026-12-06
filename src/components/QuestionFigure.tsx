import React from 'react';
import type {QuestionFigureId} from '../types/ncert';

interface QuestionFigureProps {
  id: QuestionFigureId;
  variant?: 'question' | 'solution';
}

interface FigureSpec {
  caption: string;
  render: () => React.ReactNode;
}

const FIGURE_SPECS: Record<QuestionFigureId, FigureSpec> = {
  'sqrt5-numberline': {
    caption: 'Right triangle OB = 2, AB = 1 gives OA = √5 projected onto number line',
    render: () => (
      <svg viewBox="0 0 280 140" className="w-full" role="img" aria-label="Square root of 5 on number line">
        <line x1="20" y1="108" x2="265" y2="108" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
        {[0, 1, 2, 3].map((t) => (
          <g key={t}>
            <line x1={40 + t * 64} y1="103" x2={40 + t * 64} y2="113" className="stroke-stone-500" strokeWidth="1.5" />
            <text x={37 + t * 64} y="128" className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">
              {t}
            </text>
          </g>
        ))}
        <polygon points="40,108 168,108 168,44" fill="#78716C" fillOpacity="0.12" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2" />
        <polyline points="160,108 160,100 168,100" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.4" />
        <path d="M 168 44 A 143 143 0 0 1 183 108" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="183" cy="108" r="4" fill="#059669" />
        <text x="34" y="100" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">O</text>
        <text x="172" y="42" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">A</text>
        <text x="163" y="100" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">B</text>
        <text x="180" y="99" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">P(√5)</text>
        <text x="90" y="69" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono font-semibold">√5</text>
        <text x="173" y="78" className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">1</text>
        <text x="98" y="121" className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">2 units</text>
      </svg>
    ),
  },

  'cartesian-plane': {
    caption: 'Cartesian plane axes XOX′ (abscissa) and YOY′ (ordinate) meeting at Origin O(0,0)',
    render: () => (
      <svg viewBox="0 0 240 170" className="w-full" role="img" aria-label="Cartesian plane axes and origin">
        <line x1="20" y1="85" x2="220" y2="85" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="1.8" />
        <line x1="120" y1="15" x2="120" y2="155" stroke="#059669" strokeWidth="1.8" />
        <circle cx="120" cy="85" r="4" fill="#D97706" />
        <text x="206" y="79" className="fill-stone-800 dark:fill-stone-200 text-[10px] font-semibold">X</text>
        <text x="18" y="79" className="fill-stone-800 dark:fill-stone-200 text-[10px] font-semibold">X′</text>
        <text x="126" y="23" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">Y</text>
        <text x="126" y="152" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">Y′</text>
        <text x="126" y="99" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono font-semibold">O(0,0)</text>
        <text x="155" y="45" className="fill-stone-500 text-[10px] font-mono">Q-I (+,+)</text>
        <text x="45" y="45" className="fill-stone-500 text-[10px] font-mono">Q-II (−,+)</text>
        <text x="42" y="135" className="fill-stone-500 text-[10px] font-mono">Q-III (−,−)</text>
        <text x="150" y="135" className="fill-stone-500 text-[10px] font-mono">Q-IV (+,−)</text>
      </svg>
    ),
  },

  'parallel-transversal-angles': {
    caption: 'AB ∥ CD ∥ EF cut by transversal; co-interior angles x + y = 180° and alternate x = z',
    render: () => (
      <svg viewBox="0 0 260 155" className="w-full" role="img" aria-label="Three parallel lines cut by transversal">
        <line x1="25" y1="32" x2="235" y2="32" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="25" y1="78" x2="235" y2="78" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="25" y1="124" x2="235" y2="124" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="82" y1="12" x2="178" y2="145" stroke="#059669" strokeWidth="2" />
        <text x="14" y="35" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">A</text>
        <text x="240" y="35" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">B</text>
        <text x="14" y="81" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">C</text>
        <text x="240" y="81" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">D</text>
        <text x="14" y="127" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">E</text>
        <text x="240" y="127" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-semibold">F</text>
        <text x="111" y="48" className="fill-stone-800 dark:fill-stone-200 text-[11px] font-mono font-semibold">x</text>
        <text x="108" y="72" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono font-semibold">y</text>
        <text x="172" y="118" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">z</text>
      </svg>
    ),
  },

  'isosceles-angle-bisectors': {
    caption: 'Isosceles △ABC (AB = AC) with angle bisectors BO and CO meeting at O; AO joined',
    render: () => (
      <svg viewBox="0 0 240 165" className="w-full" role="img" aria-label="Isosceles triangle with angle bisectors">
        <polygon points="120,22 45,142 195,142" fill="#78716C" fillOpacity="0.1" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2" />
        <line x1="45" y1="142" x2="120" y2="104" stroke="#059669" strokeWidth="2" />
        <line x1="195" y1="142" x2="120" y2="104" stroke="#059669" strokeWidth="2" />
        <line x1="120" y1="22" x2="120" y2="104" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="120" cy="104" r="3.5" fill="#059669" />
        <text x="116" y="15" className="fill-stone-800 dark:fill-stone-100 text-[11px] font-semibold">A</text>
        <text x="32" y="148" className="fill-stone-800 dark:fill-stone-100 text-[11px] font-semibold">B</text>
        <text x="200" y="148" className="fill-stone-800 dark:fill-stone-100 text-[11px] font-semibold">C</text>
        <text x="125" y="102" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-semibold">O</text>
        <text x="72" y="80" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">//</text>
        <text x="160" y="80" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">//</text>
      </svg>
    ),
  },

  'midpoint-quadrilateral': {
    caption: 'Quadrilateral ABCD with diagonal AC and mid-point parallelogram PQRS (SR ∥ AC ∥ PQ)',
    render: () => (
      <svg viewBox="0 0 250 165" className="w-full" role="img" aria-label="Midpoint theorem quadrilateral PQRS">
        <polygon points="55,32 195,28 215,132 35,126" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2" />
        <line x1="55" y1="32" x2="215" y2="132" stroke="#D97706" strokeWidth="1.6" strokeDasharray="4 3" />
        <polygon points="125,30 205,80 125,129 45,79" fill="#059669" fillOpacity="0.14" stroke="#059669" strokeWidth="2" />
        {[
          [55, 32, 'A', -10, -4],
          [195, 28, 'B', 5, -4],
          [215, 132, 'C', 5, 10],
          [35, 126, 'D', -12, 10],
          [125, 30, 'P', -3, -6],
          [205, 80, 'Q', 6, 3],
          [125, 129, 'R', -3, 13],
          [45, 79, 'S', -12, 3],
        ].map(([x, y, lbl, dx, dy]) => (
          <g key={String(lbl)}>
            <circle cx={Number(x)} cy={Number(y)} r="2.8" fill="#059669" />
            <text x={Number(x) + Number(dx)} y={Number(y) + Number(dy)} className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">
              {lbl}
            </text>
          </g>
        ))}
      </svg>
    ),
  },

  'circle-central-inscribed': {
    caption: 'Circle centre O: ∠AOB = 60°, ∠BOC = 30° ⇒ central ∠AOC = 90° and inscribed ∠ADC = 45°',
    render: () => (
      <svg viewBox="0 0 240 165" className="w-full" role="img" aria-label="Circle central and inscribed angle">
        <circle cx="120" cy="85" r="60" fill="none" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="2" />
        <line x1="120" y1="85" x2="60" y2="85" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
        <line x1="120" y1="85" x2="90" y2="137" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="120" y1="85" x2="120" y2="145" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
        <polyline points="60,85 150,33 120,145" fill="none" stroke="#059669" strokeWidth="2" />
        <circle cx="120" cy="85" r="3" fill="#D97706" />
        <text x="125" y="83" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">O</text>
        <text x="46" y="88" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">A</text>
        <text x="79" y="149" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">B</text>
        <text x="118" y="159" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">C</text>
        <text x="155" y="34" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-semibold">D (45°)</text>
      </svg>
    ),
  },

  'equilateral-signal-board': {
    caption: 'Equilateral triangle signal board of side a (60 cm when perimeter = 180 cm) and dashed altitude h',
    render: () => (
      <svg viewBox="0 0 240 160" className="w-full" role="img" aria-label="Equilateral traffic signal board">
        <polygon points="120,22 50,136 190,136" fill="#F59E0B" fillOpacity="0.15" stroke="#D97706" strokeWidth="2.2" />
        <line x1="120" y1="22" x2="120" y2="136" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="92" y="103" className="fill-stone-800 dark:fill-stone-100 text-[9px] font-bold">SCHOOL</text>
        <text x="95" y="114" className="fill-stone-800 dark:fill-stone-100 text-[9px] font-bold">AHEAD</text>
        <text x="74" y="78" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">a</text>
        <text x="160" y="78" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">a</text>
        <text x="116" y="151" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">a</text>
        <text x="124" y="82" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">h</text>
      </svg>
    ),
  },

  'cone-dimensions': {
    caption: 'Right circular cone showing radius r, vertical height h, and slant height l = √(r² + h²)',
    render: () => (
      <svg viewBox="0 0 230 160" className="w-full" role="img" aria-label="Right circular cone dimensions">
        <ellipse cx="115" cy="126" rx="55" ry="15" fill="#78716C" fillOpacity="0.13" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="60" y1="126" x2="115" y2="24" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="170" y1="126" x2="115" y2="24" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <line x1="115" y1="24" x2="115" y2="126" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="115" y1="126" x2="170" y2="126" stroke="#D97706" strokeWidth="1.8" />
        <text x="148" y="72" className="fill-stone-700 dark:fill-stone-200 text-[10px] font-mono font-semibold">l</text>
        <text x="120" y="80" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">h</text>
        <text x="138" y="121" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono font-semibold">r</text>
      </svg>
    ),
  },

  'parabola-zeros': {
    caption: 'Parabola y = x² − 2x − 8 crosses X-axis at zeroes x = −2 and x = 4',
    render: () => (
      <svg viewBox="0 0 240 160" className="w-full" role="img" aria-label="Parabola zeroes at -2 and 4">
        <line x1="15" y1="95" x2="225" y2="95" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
        <line x1="100" y1="12" x2="100" y2="152" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
        <path d="M 45 20 Q 120 205 195 20" fill="none" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.2" />
        <circle cx="67" cy="95" r="4" fill="#059669" />
        <circle cx="173" cy="95" r="4" fill="#059669" />
        <text x="50" y="110" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono">(-2, 0)</text>
        <text x="163" y="110" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono">(4, 0)</text>
      </svg>
    ),
  },

  'linear-system-intersect': {
    caption: 'Lines x + y = 14 and x − y = 4 intersect cleanly at the unique solution (9, 5)',
    render: () => (
      <svg viewBox="0 0 240 160" className="w-full" role="img" aria-label="Intersecting lines at (9, 5)">
        <line x1="25" y1="130" x2="220" y2="130" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
        <line x1="40" y1="15" x2="40" y2="145" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
        <line x1="55" y1="22" x2="195" y2="136" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.2" />
        <line x1="55" y1="138" x2="205" y2="32" stroke="#D97706" strokeWidth="2.2" />
        <circle cx="137" cy="81" r="4.5" fill="#059669" />
        <text x="145" y="79" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">(9, 5)</text>
      </svg>
    ),
  },

  'bpt-trapezium-diagonals': {
    caption: 'Trapezium ABCD (AB ∥ DC) with diagonals AC, BD meeting at O and auxiliary line EO ∥ AB ∥ DC',
    render: () => (
      <svg viewBox="0 0 260 160" className="w-full" role="img" aria-label="Trapezium diagonals intersecting at O">
        <polygon points="75,28 185,28 220,132 40,132" fill="#78716C" fillOpacity="0.08" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2" />
        <line x1="75" y1="28" x2="220" y2="132" stroke="#059669" strokeWidth="1.8" />
        <line x1="185" y1="28" x2="40" y2="132" stroke="#059669" strokeWidth="1.8" />
        <line x1="60" y1="72" x2="130" y2="72" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="130" cy="72" r="3.8" fill="#059669" />
        <text x="64" y="24" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">A</text>
        <text x="189" y="24" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">B</text>
        <text x="224" y="138" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">C</text>
        <text x="27" y="138" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">D</text>
        <text x="48" y="75" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-semibold">E</text>
        <text x="135" y="68" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-semibold">O</text>
      </svg>
    ),
  },

  'section-formula-segment': {
    caption: 'Point P(-1, 6) divides segment A(-3, 10) to B(6, -8) internally in ratio k : 1 = 2 : 7',
    render: () => (
      <svg viewBox="0 0 260 120" className="w-full" role="img" aria-label="Section formula ratio division on line segment">
        <line x1="35" y1="35" x2="225" y2="95" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.5" />
        <circle cx="35" cy="35" r="4.5" className="fill-stone-700 dark:fill-stone-200" />
        <circle cx="77" cy="48" r="4.5" fill="#059669" />
        <circle cx="225" cy="95" r="4.5" className="fill-stone-700 dark:fill-stone-200" />
        <text x="18" y="25" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">A(-3,10)</text>
        <text x="68" y="36" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">P(-1,6)</text>
        <text x="185" y="112" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">B(6,-8)</text>
        <text x="47" y="62" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono font-semibold">2</text>
        <text x="148" y="86" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono font-semibold">7</text>
      </svg>
    ),
  },

  'trig-right-triangle': {
    caption: 'Right triangle with cot θ = Adj / Opp = 7 / 8 ⇒ Hypotenuse = √(7² + 8²) = √113',
    render: () => (
      <svg viewBox="0 0 240 155" className="w-full" role="img" aria-label="Right triangle with cotangent 7 over 8">
        <polygon points="48,130 185,130 185,32" fill="#78716C" fillOpacity="0.1" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.2" />
        <polyline points="175,130 175,120 185,120" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" />
        <text x="72" y="123" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">θ</text>
        <text x="110" y="145" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">Base = 7k</text>
        <text x="190" y="85" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">Perp = 8k</text>
        <text x="84" y="72" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono font-semibold">√113 k</text>
      </svg>
    ),
  },

  'broken-tree-elevation': {
    caption: 'Tree AC breaks at B; top A′ touches ground 8 m from foot C making 30° angle',
    render: () => (
      <svg viewBox="0 0 250 165" className="w-full" role="img" aria-label="Broken tree trigonometry diagram">
        <line x1="25" y1="138" x2="225" y2="138" className="stroke-stone-400" strokeWidth="1.8" />
        <line x1="185" y1="138" x2="185" y2="24" stroke="#A8A29E" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="185" y1="138" x2="185" y2="85" stroke="#059669" strokeWidth="3.5" />
        <line x1="185" y1="85" x2="65" y2="138" stroke="#D97706" strokeWidth="3" />
        <text x="190" y="28" className="fill-stone-500 text-[10px] font-semibold">A (original top)</text>
        <text x="190" y="88" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-semibold">B (break)</text>
        <text x="190" y="140" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">C</text>
        <text x="54" y="140" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">A′</text>
        <text x="90" y="132" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono font-semibold">30°</text>
        <text x="115" y="152" className="fill-stone-700 dark:fill-stone-300 text-[10px] font-mono">8 m</text>
      </svg>
    ),
  },

  'circumscribed-quadrilateral': {
    caption: 'ABCD circumscribes circle at P, Q, R, S; equal tangents AP=AS, BP=BQ, CR=CQ, DR=DS',
    render: () => (
      <svg viewBox="0 0 240 170" className="w-full" role="img" aria-label="Quadrilateral circumscribing a circle">
        <circle cx="120" cy="86" r="46" fill="#78716C" fillOpacity="0.08" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <polygon points="56,34 176,40 202,136 44,132" fill="none" stroke="#059669" strokeWidth="2" />
        {[
          [120, 40, 'P', 0, -6],
          [188, 86, 'Q', 7, 3],
          [122, 134, 'R', 0, 12],
          [50, 84, 'S', -12, 3],
        ].map(([x, y, lbl, dx, dy]) => (
          <g key={String(lbl)}>
            <circle cx={Number(x)} cy={Number(y)} r="3" fill="#D97706" />
            <text x={Number(x) + Number(dx)} y={Number(y) + Number(dy)} className="fill-amber-700 dark:fill-amber-400 text-[10px] font-semibold">
              {lbl}
            </text>
          </g>
        ))}
        <text x="44" y="28" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">A</text>
        <text x="180" y="34" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">B</text>
        <text x="206" y="142" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">C</text>
        <text x="32" y="140" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-semibold">D</text>
      </svg>
    ),
  },

  'circle-sector-segment': {
    caption: 'Clock sector (30°, r = 14 cm) & minor segment (90° chord, r = 10 cm): Sector − Triangle',
    render: () => (
      <svg viewBox="0 0 230 165" className="w-full" role="img" aria-label="Circle sector and minor segment">
        <circle cx="115" cy="86" r="56" fill="none" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.5" />
        <path d="M 115 86 L 171 86 A 56 56 0 0 0 115 30 Z" fill="#D97706" fillOpacity="0.14" stroke="#D97706" strokeWidth="2" />
        <path d="M 171 86 A 56 56 0 0 0 115 30 Z" fill="#059669" fillOpacity="0.3" />
        <line x1="171" y1="86" x2="115" y2="30" stroke="#059669" strokeWidth="2" />
        <text x="122" y="76" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">θ</text>
        <text x="148" y="47" className="fill-emerald-700 dark:fill-emerald-400 text-[9px] font-semibold">Segment</text>
      </svg>
    ),
  },

  'capsule-cylinder-hemispheres': {
    caption: 'Medicine capsule: total length 14 mm, diameter 5 mm (r = 2.5 mm ⇒ cylinder h = 9 mm)',
    render: () => (
      <svg viewBox="0 0 260 120" className="w-full" role="img" aria-label="Capsule with cylinder and two hemispherical ends">
        <rect x="65" y="34" width="130" height="50" fill="#78716C" fillOpacity="0.12" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <path d="M 65 34 A 25 25 0 0 0 65 84 Z" fill="#059669" fillOpacity="0.22" stroke="#059669" strokeWidth="2" />
        <path d="M 195 34 A 25 25 0 0 1 195 84 Z" fill="#059669" fillOpacity="0.22" stroke="#059669" strokeWidth="2" />
        <line x1="40" y1="100" x2="220" y2="100" stroke="#D97706" strokeWidth="1.4" />
        <text x="110" y="114" className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono">Total = 14 mm</text>
        <text x="108" y="63" className="fill-stone-800 dark:fill-stone-200 text-[10px] font-mono font-semibold">h = 9 mm</text>
        <text x="200" y="63" className="fill-emerald-700 dark:fill-emerald-400 text-[9px] font-mono">r=2.5</text>
      </svg>
    ),
  },

  'venn-sets-ab': {
    caption: 'Venn diagram illustrating sets A and B inside Universal set U',
    render: () => (
      <svg viewBox="0 0 240 140" className="w-full" role="img" aria-label="Venn diagram of sets A and B">
        <rect x="14" y="12" width="212" height="116" rx="8" fill="none" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.5" />
        <circle cx="95" cy="70" r="38" fill="#D97706" fillOpacity="0.16" stroke="#D97706" strokeWidth="2" />
        <circle cx="145" cy="70" r="38" fill="#059669" fillOpacity="0.16" stroke="#059669" strokeWidth="2" />
        <text x="22" y="27" className="fill-stone-500 text-[10px] font-mono">U</text>
        <text x="72" y="74" className="fill-amber-700 dark:fill-amber-300 text-xs font-semibold">A</text>
        <text x="160" y="74" className="fill-emerald-700 dark:fill-emerald-400 text-xs font-semibold">B</text>
      </svg>
    ),
  },

  'trig-quadrant-3': {
    caption: 'Angle x in Quadrant III (cos x < 0, sin x < 0, tan x > 0)',
    render: () => (
      <svg viewBox="0 0 220 155" className="w-full" role="img" aria-label="Unit circle angle in Quadrant III">
        <line x1="25" y1="78" x2="195" y2="78" className="stroke-stone-400" strokeWidth="1.2" />
        <line x1="110" y1="14" x2="110" y2="144" className="stroke-stone-400" strokeWidth="1.2" />
        <circle cx="110" cy="78" r="52" fill="none" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.5" />
        <polygon points="110,78 84,78 84,123" fill="#D97706" fillOpacity="0.18" stroke="#D97706" strokeWidth="2" />
        <circle cx="84" cy="123" r="3.5" fill="#059669" />
        <text x="148" y="34" className="fill-stone-500 text-[9px] font-mono">Q-I (All +)</text>
        <text x="34" y="132" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-mono font-semibold">Q-III (tan +)</text>
      </svg>
    ),
  },

  'triangle-median-coord': {
    caption: 'Median RD connects vertex R(4, 5) to midpoint D(0, 2) of side PQ',
    render: () => (
      <svg viewBox="0 0 240 160" className="w-full" role="img" aria-label="Median of triangle PQR">
        <polygon points="165,30 55,112 135,134" fill="#78716C" fillOpacity="0.1" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2" />
        <line x1="165" y1="30" x2="95" y2="123" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="95" cy="123" r="3.5" fill="#059669" />
        <text x="169" y="28" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">R(4,5)</text>
        <text x="20" y="116" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">Q(-2,3)</text>
        <text x="140" y="142" className="fill-stone-800 dark:fill-stone-100 text-[10px] font-mono">P(2,1)</text>
        <text x="74" y="144" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">D(0,2)</text>
      </svg>
    ),
  },

  'ellipse-major-minor': {
    caption: 'Ellipse x²/36 + y²/16 = 1: semi-major a = 6, semi-minor b = 4, foci (±2√5, 0)',
    render: () => (
      <svg viewBox="0 0 240 155" className="w-full" role="img" aria-label="Ellipse vertices and foci">
        <line x1="20" y1="78" x2="220" y2="78" className="stroke-stone-400" strokeWidth="1.2" />
        <line x1="120" y1="15" x2="120" y2="142" className="stroke-stone-400" strokeWidth="1.2" />
        <ellipse cx="120" cy="78" rx="78" ry="50" fill="#78716C" fillOpacity="0.1" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2" />
        <circle cx="62" cy="78" r="3.5" fill="#059669" />
        <circle cx="178" cy="78" r="3.5" fill="#059669" />
        <text x="199" y="72" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">(6,0)</text>
        <text x="125" y="23" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">(0,4)</text>
        <text x="48" y="92" className="fill-emerald-700 dark:fill-emerald-400 text-[9px] font-mono">F₁</text>
        <text x="174" y="92" className="fill-emerald-700 dark:fill-emerald-400 text-[9px] font-mono">F₂</text>
      </svg>
    ),
  },

  'tin-box-cutout': {
    caption: '18 cm × 18 cm square tin with x × x corners removed; folded base has side (18 − 2x)',
    render: () => (
      <svg viewBox="0 0 220 165" className="w-full" role="img" aria-label="Square tin sheet with corner cutouts">
        <rect x="40" y="16" width="130" height="130" fill="#78716C" fillOpacity="0.1" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        {[
          [40, 16],
          [146, 16],
          [40, 122],
          [146, 122],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="24" height="24" fill="#F59E0B" fillOpacity="0.28" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
        ))}
        <rect x="64" y="40" width="82" height="82" fill="none" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="72" y="84" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">18 − 2x</text>
        <text x="47" y="32" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">x</text>
        <text x="90" y="159" className="fill-stone-700 dark:fill-stone-300 text-[10px] font-mono">18 cm</text>
      </svg>
    ),
  },

  'ellipse-area-shaded': {
    caption: 'Symmetric ellipse x²/16 + y²/9 = 1: Total Area = 4 × Area in Quadrant I',
    render: () => (
      <svg viewBox="0 0 240 155" className="w-full" role="img" aria-label="Ellipse area 4 times first quadrant">
        <ellipse cx="120" cy="78" rx="75" ry="48" fill="#78716C" fillOpacity="0.12" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
        <path d="M 120 78 L 195 78 A 75 48 0 0 0 120 30 Z" fill="#059669" fillOpacity="0.32" />
        <line x1="20" y1="78" x2="220" y2="78" className="stroke-stone-500" strokeWidth="1.2" />
        <line x1="120" y1="12" x2="120" y2="145" className="stroke-stone-500" strokeWidth="1.2" />
        <text x="142" y="62" className="fill-emerald-800 dark:fill-emerald-300 text-[10px] font-semibold">Q-I (×4)</text>
        <text x="196" y="92" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">x=4</text>
        <text x="125" y="24" className="fill-stone-700 dark:fill-stone-300 text-[9px] font-mono">y=3</text>
      </svg>
    ),
  },

  'vector-projection': {
    caption: 'Orthogonal condition (a + λb) ⊥ c ⇒ dot product = 0',
    render: () => (
      <svg viewBox="0 0 240 140" className="w-full" role="img" aria-label="Perpendicular vector dot product diagram">
        <line x1="55" y1="112" x2="195" y2="112" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.4" />
        <line x1="55" y1="112" x2="55" y2="26" stroke="#059669" strokeWidth="2.4" />
        <polyline points="55,98 69,98 69,112" fill="none" stroke="#D97706" strokeWidth="1.6" />
        <text x="64" y="55" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">a + λb</text>
        <text x="135" y="128" className="fill-stone-800 dark:fill-stone-200 text-[10px] font-mono font-semibold">c (90°)</text>
      </svg>
    ),
  },

  'lpp-feasible-corner': {
    caption: 'Bounded feasible triangle with corners O(0,0), A(4,0), B(0,4) for x + y ≤ 4, x,y ≥ 0',
    render: () => (
      <svg viewBox="0 0 240 160" className="w-full" role="img" aria-label="LPP feasible corner points graph">
        <line x1="40" y1="135" x2="210" y2="135" className="stroke-stone-400" strokeWidth="1.5" />
        <line x1="40" y1="18" x2="40" y2="135" className="stroke-stone-400" strokeWidth="1.5" />
        <polygon points="40,135 160,135 40,32" fill="#059669" fillOpacity="0.18" stroke="#059669" strokeWidth="2" />
        <circle cx="40" cy="135" r="3.8" fill="#78716C" />
        <circle cx="160" cy="135" r="4" fill="#D97706" />
        <circle cx="40" cy="32" r="4.5" fill="#059669" />
        <text x="18" y="148" className="fill-stone-600 dark:fill-stone-300 text-[9px] font-mono">(0,0)</text>
        <text x="150" y="150" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-mono">(4,0)</text>
        <text x="48" y="34" className="fill-emerald-700 dark:fill-emerald-400 text-[9px] font-mono font-semibold">(0,4) Max</text>
      </svg>
    ),
  },
};

export const QuestionFigure: React.FC<QuestionFigureProps> = ({id, variant = 'question'}) => {
  const spec = FIGURE_SPECS[id];
  if (!spec) return null;

  return (
    <figure className="rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 dark:border-stone-800 dark:bg-stone-900/70">
      <div className="mb-1.5 text-[11px] font-medium tracking-wide text-stone-500 dark:text-stone-400">
        {variant === 'solution' ? 'Construction & Solution Figure' : 'NCERT Figure'}
      </div>
      <div className="mx-auto max-w-[250px]">{spec.render()}</div>
      <figcaption className="mt-2 text-center text-[11px] leading-snug text-stone-600 dark:text-stone-400">
        {spec.caption}
      </figcaption>
    </figure>
  );
};
