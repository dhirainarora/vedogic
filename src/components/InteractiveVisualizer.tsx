import React, {useState} from 'react';
import type {VisualizerId} from '../types/ncert';
import {
  APSequenceVisualizer,
  CircleChordsVisualizer,
  DefiniteIntegralVisualizer,
  HeronVisualizer,
  LinearPairVisualizer,
  LPPRegionVisualizer,
  MatricesDetVisualizer,
  Mensuration3DVisualizer,
  NumberSystemVisualizer,
  PolynomialZerosVisualizer,
  QuadraticRootsVisualizer,
  TriangleAnglesVisualizer,
  TrigHeightsVisualizer,
} from './ExtraVisualizers';
import {MathText} from './MathText';

interface InteractiveVisualizerProps {
  id: VisualizerId;
}

const VennVisualizer: React.FC = () => {
  const [op, setOp] = useState<
    'union' | 'intersection' | 'diffAB' | 'diffBA' | 'symDiff' | 'compA' | 'demorgan'
  >('union');

  // Concrete NCERT example sets inside U = {1,2,3,4,5,6,7,8}:
  // A \ B = {1,2}, A ∩ B = {3,4}, B \ A = {5,6}, (A ∪ B)' = {7,8}
  const regionActive = {
    aOnly: op === 'union' || op === 'diffAB' || op === 'symDiff',
    both: op === 'union' || op === 'intersection',
    bOnly: op === 'union' || op === 'diffBA' || op === 'symDiff' || op === 'compA',
    outside: op === 'compA' || op === 'demorgan',
  };

  const resultElements: number[] = [
    ...(regionActive.aOnly ? [1, 2] : []),
    ...(regionActive.both ? [3, 4] : []),
    ...(regionActive.bOnly ? [5, 6] : []),
    ...(regionActive.outside ? [7, 8] : []),
  ];

  const descriptions: Record<typeof op, {formula: string; label: string}> = {
    union: {
      formula: 'A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}',
      label: 'All elements belonging to A, B, or both.',
    },
    intersection: {
      formula: 'A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}',
      label: 'Only elements shared by both A and B.',
    },
    diffAB: {
      formula: 'A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}',
      label: 'Elements strictly in A, excluding B.',
    },
    diffBA: {
      formula: 'B - A = \\{x : x \\in B \\text{ and } x \\notin A\\}',
      label: 'Elements strictly in B, excluding A.',
    },
    symDiff: {
      formula: 'A \\triangle B = (A - B) \\cup (B - A)',
      label: 'Elements in either A or B, but not both.',
    },
    compA: {
      formula: "A' = U - A = \\{x : x \\in U \\text{ and } x \\notin A\\}",
      label: 'Every element in the universal set U outside circle A.',
    },
    demorgan: {
      formula: "(A \\cup B)' = A' \\cap B'",
      label: "De Morgan's Law: elements outside both A and B.",
    },
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 380 230" className="w-full max-w-md" role="img" aria-label="Interactive Venn Diagram">
          <defs>
            <clipPath id="clipCircleA">
              <circle cx="150" cy="118" r="66" />
            </clipPath>
            <clipPath id="clipCircleB">
              <circle cx="230" cy="118" r="66" />
            </clipPath>
          </defs>

          {/* Universal Set Box */}
          <rect
            x="10"
            y="10"
            width="360"
            height="210"
            rx="10"
            fill={regionActive.outside ? '#059669' : 'none'}
            fillOpacity={regionActive.outside ? 0.14 : 0}
            className="stroke-stone-300 dark:stroke-stone-700"
            strokeWidth="1.5"
          />

          {/* Neutral mask inside A/B if outside is shaded */}
          {regionActive.outside && (
            <>
              <circle cx="150" cy="118" r="66" className="fill-stone-50 dark:fill-stone-900" />
              <circle cx="230" cy="118" r="66" className="fill-stone-50 dark:fill-stone-900" />
            </>
          )}

          {/* A-only & B-only */}
          {regionActive.aOnly && <circle cx="150" cy="118" r="66" fill="#059669" fillOpacity="0.22" />}
          {regionActive.bOnly && <circle cx="230" cy="118" r="66" fill="#059669" fillOpacity="0.22" />}

          {/* Intersection region handling */}
          {!regionActive.both && (
            <circle
              cx="230"
              cy="118"
              r="66"
              clipPath="url(#clipCircleA)"
              className="fill-stone-50 dark:fill-stone-900"
            />
          )}
          {regionActive.both && !regionActive.aOnly && !regionActive.bOnly && (
            <circle
              cx="230"
              cy="118"
              r="66"
              clipPath="url(#clipCircleA)"
              fill="#059669"
              fillOpacity="0.32"
            />
          )}

          <circle cx="150" cy="118" r="66" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="230" cy="118" r="66" fill="none" stroke="#D97706" strokeWidth="2" />

          {/* Labels */}
          <text x="24" y="30" className="fill-stone-500 text-xs font-mono font-semibold">
            U
          </text>
          <text x="106" y="72" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">
            A
          </text>
          <text x="266" y="72" className="fill-amber-700 dark:fill-amber-300 text-xs font-bold">
            B
          </text>

          {/* Concrete sample numbers in each region */}
          <text
            x="112"
            y="122"
            textAnchor="middle"
            className={`text-xs font-mono font-semibold ${
              regionActive.aOnly ? 'fill-emerald-800 dark:fill-emerald-200' : 'fill-stone-400'
            }`}
          >
            1, 2
          </text>
          <text
            x="190"
            y="122"
            textAnchor="middle"
            className={`text-xs font-mono font-semibold ${
              regionActive.both ? 'fill-emerald-800 dark:fill-emerald-200' : 'fill-stone-400'
            }`}
          >
            3, 4
          </text>
          <text
            x="268"
            y="122"
            textAnchor="middle"
            className={`text-xs font-mono font-semibold ${
              regionActive.bOnly ? 'fill-emerald-800 dark:fill-emerald-200' : 'fill-stone-400'
            }`}
          >
            5, 6
          </text>
          <text
            x="325"
            y="202"
            textAnchor="middle"
            className={`text-xs font-mono font-semibold ${
              regionActive.outside ? 'fill-emerald-800 dark:fill-emerald-200' : 'fill-stone-400'
            }`}
          >
            7, 8
          </text>
        </svg>
        <div className="mt-2 text-xs font-mono text-stone-500 dark:text-stone-400">
          A = {'{1, 2, 3, 4}'} · B = {'{3, 4, 5, 6}'} · U = {'{1..8}'}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['union', 'A ∪ B'],
              ['intersection', 'A ∩ B'],
              ['diffAB', 'A − B'],
              ['diffBA', 'B − A'],
              ['symDiff', 'A △ B'],
              ['compA', "A'"],
              ['demorgan', "(A ∪ B)'"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setOp(key)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                op === key
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 space-y-2">
          <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
            <MathText text={`$${descriptions[op].formula}$`} />
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">{descriptions[op].label}</p>
          <div className="border-t border-stone-100 pt-2 text-xs font-mono text-emerald-700 dark:border-stone-800 dark:text-emerald-400">
            Result = {'{'}
            {resultElements.join(', ')}
            {'}'} (n = {resultElements.length})
          </div>
        </div>
      </div>
    </div>
  );
};

const FunctionGraphsVisualizer: React.FC = () => {
  const [fn, setFn] = useState<'modulus' | 'square' | 'greatest' | 'signum' | 'reciprocal'>('modulus');
  const [xVal, setXVal] = useState(1.5);

  const evalFn = (x: number): number | null => {
    if (fn === 'modulus') return Math.abs(x);
    if (fn === 'square') return x * x;
    if (fn === 'greatest') return Math.floor(x);
    if (fn === 'reciprocal') return Math.abs(x) < 0.08 ? null : 1 / x;
    return x > 0 ? 1 : x < 0 ? -1 : 0;
  };

  const toX = (x: number) => 140 + x * 32;
  const toY = (y: number) => 135 - y * 24;
  const yVal = evalFn(xVal);

  const meta: Record<typeof fn, {eq: string; domain: string; range: string}> = {
    modulus: {eq: 'f(x) = |x|', domain: '\\mathbb{R}', range: '[0, \\infty)'},
    square: {eq: 'f(x) = x^2', domain: '\\mathbb{R}', range: '[0, \\infty)'},
    greatest: {eq: 'f(x) = [x]', domain: '\\mathbb{R}', range: '\\mathbb{Z}'},
    signum: {eq: 'f(x) = \\text{sgn}(x)', domain: '\\mathbb{R}', range: '\\{-1, 0, 1\\}'},
    reciprocal: {eq: 'f(x) = \\frac{1}{x}', domain: '\\mathbb{R} - \\{0\\}', range: '\\mathbb{R} - \\{0\\}'},
  };

  const curvePts =
    fn === 'modulus'
      ? `${toX(-3.5)},${toY(3.5)} ${toX(0)},${toY(0)} ${toX(3.5)},${toY(3.5)}`
      : fn === 'square'
      ? Array.from({length: 45}, (_, idx) => {
          const x = -2.2 + idx * 0.1;
          return `${toX(x)},${toY(x * x)}`;
        }).join(' ')
      : '';

  const recipPos = Array.from({length: 25}, (_, i) => {
    const x = 0.25 + i * 0.13;
    return `${toX(x)},${toY(1 / x)}`;
  }).join(' ');
  const recipNeg = Array.from({length: 25}, (_, i) => {
    const x = -3.37 + i * 0.13;
    return `${toX(x)},${toY(1 / x)}`;
  }).join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 230" className="w-full max-w-[300px]" role="img" aria-label="Real function graph">
          {/* Grid */}
          {[-3, -2, -1, 1, 2, 3].map((gx) => (
            <line key={`gx-${gx}`} x1={toX(gx)} y1="15" x2={toX(gx)} y2="215" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {[-2, -1, 1, 2, 3, 4].map((gy) => (
            <line key={`gy-${gy}`} x1="20" y1={toY(gy)} x2="260" y2={toY(gy)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1="20" y1={toY(0)} x2="260" y2={toY(0)} className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.4" />
          <line x1={toX(0)} y1="15" x2={toX(0)} y2="215" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.4" />

          {/* Ticks */}
          {[-3, -2, -1, 1, 2, 3].map((t) => (
            <text key={`tx-${t}`} x={toX(t)} y={toY(0) + 12} textAnchor="middle" className="fill-stone-400 text-[9px] font-mono">
              {t}
            </text>
          ))}
          {[-2, -1, 1, 2, 3, 4].map((t) => (
            <text key={`ty-${t}`} x={toX(0) - 8} y={toY(t) + 3} textAnchor="end" className="fill-stone-400 text-[9px] font-mono">
              {t}
            </text>
          ))}

          {(fn === 'modulus' || fn === 'square') && (
            <polyline fill="none" stroke="#059669" strokeWidth="2.5" points={curvePts} />
          )}
          {fn === 'reciprocal' && (
            <>
              <polyline fill="none" stroke="#059669" strokeWidth="2.5" points={recipPos} />
              <polyline fill="none" stroke="#059669" strokeWidth="2.5" points={recipNeg} />
            </>
          )}
          {fn === 'greatest' &&
            [-3, -2, -1, 0, 1, 2].map((k) => (
              <g key={k}>
                <line x1={toX(k)} y1={toY(k)} x2={toX(k + 1)} y2={toY(k)} stroke="#059669" strokeWidth="2.5" />
                <circle cx={toX(k)} cy={toY(k)} r="3.5" fill="#059669" />
                <circle cx={toX(k + 1)} cy={toY(k)} r="3.5" fill="white" stroke="#059669" strokeWidth="1.5" />
              </g>
            ))}
          {fn === 'signum' && (
            <>
              <line x1={toX(-3.2)} y1={toY(-1)} x2={toX(0)} y2={toY(-1)} stroke="#059669" strokeWidth="2.5" />
              <line x1={toX(0)} y1={toY(1)} x2={toX(3.2)} y2={toY(1)} stroke="#059669" strokeWidth="2.5" />
              <circle cx={toX(0)} cy={toY(0)} r="4" fill="#059669" />
              <circle cx={toX(0)} cy={toY(1)} r="3.5" fill="white" stroke="#059669" strokeWidth="1.5" />
              <circle cx={toX(0)} cy={toY(-1)} r="3.5" fill="white" stroke="#059669" strokeWidth="1.5" />
            </>
          )}

          {/* Dashed projections from point */}
          {yVal !== null && Math.abs(yVal) <= 4.5 && (
            <>
              <line x1={toX(xVal)} y1={toY(0)} x2={toX(xVal)} y2={toY(yVal)} stroke="#D97706" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={toX(0)} y1={toY(yVal)} x2={toX(xVal)} y2={toY(yVal)} stroke="#D97706" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx={toX(xVal)} cy={toY(yVal)} r="5" fill="#D97706" />
            </>
          )}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['modulus', '|x|'],
              ['square', 'x²'],
              ['greatest', '[x]'],
              ['signum', 'sgn(x)'],
              ['reciprocal', '1/x'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFn(key)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                fn === key
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="fn-x-slider">Input x</label>
            <span className="font-mono tabular-nums">{xVal.toFixed(2)}</span>
          </div>
          <input
            id="fn-x-slider"
            type="range"
            min={-2}
            max={2}
            step={0.25}
            value={xVal}
            onChange={(e) => setXVal(Number(e.target.value))}
            className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500"
          />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <MathText text={`$${meta[fn].eq}$`} />
            <span className="font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
              {yVal === null ? 'Undefined (x = 0)' : `f(${xVal.toFixed(2)}) = ${yVal.toFixed(2)}`}
            </span>
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            Domain: <MathText text={`$${meta[fn].domain}$`} /> · Range: <MathText text={`$${meta[fn].range}$`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const UnitCircleVisualizer: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const rad = (deg * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const sinVal = Math.sin(rad);
  const cx = 140 + cosVal * 88;
  const cy = 140 - sinVal * 88;

  const arcR = 24;
  const arcX = 140 + arcR * cosVal;
  const arcY = 140 - arcR * sinVal;
  const largeArc = deg > 180 ? 1 : 0;

  const tanUndefined = deg === 90 || deg === 270;
  const tanVal = tanUndefined ? null : Math.tan(rad);

  const presets = [0, 30, 45, 60, 90, 120, 135, 150, 180];

  const quadrant =
    deg % 90 === 0
      ? 'Quadrantal Axis Angle'
      : deg < 90
      ? 'Quadrant I (All +)'
      : deg < 180
      ? 'Quadrant II (sin +)'
      : deg < 270
      ? 'Quadrant III (tan +)'
      : 'Quadrant IV (cos +)';

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 280" className="w-full max-w-[270px]" role="img" aria-label="Unit circle explorer">
          <line x1="25" y1="140" x2="255" y2="140" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.2" />
          <line x1="140" y1="25" x2="140" y2="255" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.2" />
          <circle cx="140" cy="140" r="88" fill="none" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />

          {/* Axis Angle Labels */}
          <text x="234" y="134" className="fill-stone-500 text-[10px] font-mono">0°</text>
          <text x="145" y="42" className="fill-stone-500 text-[10px] font-mono">90°</text>
          <text x="24" y="134" className="fill-stone-500 text-[10px] font-mono">180°</text>
          <text x="145" y="246" className="fill-stone-500 text-[10px] font-mono">270°</text>

          {/* Angle Arc Sector */}
          {deg > 0 && deg < 360 && (
            <path
              d={`M 140 140 L ${140 + arcR} 140 A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcX} ${arcY} Z`}
              fill="#78716C"
              fillOpacity="0.18"
            />
          )}

          <line x1="140" y1="140" x2={cx} y2={cy} className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.5" />
          <line x1={cx} y1="140" x2={cx} y2={cy} stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="140" y1="140" x2={cx} y2="140" stroke="#D97706" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r="5" fill="#059669" />
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setDeg(p)}
              className={`rounded-md px-2 py-1 text-xs font-mono font-medium transition-colors ${
                deg === p
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {p}°
            </button>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-medium text-stone-700 dark:text-stone-300">
            <label htmlFor="trig-angle-slider">Angle θ</label>
            <span className="font-mono tabular-nums text-stone-900 dark:text-stone-100">
              {deg}° ({rad.toFixed(2)} rad)
            </span>
          </div>
          <input
            id="trig-angle-slider"
            type="range"
            min={0}
            max={360}
            step={5}
            value={deg}
            onChange={(e) => setDeg(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700 dark:accent-emerald-500"
          />
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-sm">
          <div className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div className="text-[11px] text-stone-500">cos θ (x)</div>
            <div className="mt-1 font-mono tabular-nums font-semibold text-amber-600 dark:text-amber-400">
              {cosVal.toFixed(3)}
            </div>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div className="text-[11px] text-stone-500">sin θ (y)</div>
            <div className="mt-1 font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
              {sinVal.toFixed(3)}
            </div>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div className="text-[11px] text-stone-500">tan θ (y/x)</div>
            <div className="mt-1 font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
              {tanVal === null ? 'Undef.' : tanVal.toFixed(2)}
            </div>
          </div>
        </div>
        <p className="text-xs text-stone-600 dark:text-stone-400">
          Position: <span className="font-medium text-stone-900 dark:text-stone-200">{quadrant}</span> · Identity check: <span className="font-mono">sin²θ + cos²θ = 1.00</span>
        </p>
      </div>
    </div>
  );
};

const ArgandVisualizer: React.FC = () => {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const scale = 19;
  const px = 140 + a * scale;
  const py = 140 - b * scale;
  const cy = 140 + b * scale;
  const mod = Math.hypot(a, b);
  const argDeg = (Math.atan2(b, a) * 180) / Math.PI;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 280" className="w-full max-w-[270px]" role="img" aria-label="Argand plane">
          {[-4, -2, 2, 4].map((g) => (
            <g key={g}>
              <line x1={140 + g * scale} y1="20" x2={140 + g * scale} y2="260" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <line x1="20" y1={140 - g * scale} x2="260" y2={140 - g * scale} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
            </g>
          ))}
          <line x1="20" y1="140" x2="260" y2="140" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1="140" y1="20" x2="140" y2="260" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <text x="242" y="133" className="fill-stone-500 text-[10px] font-mono">Re</text>
          <text x="145" y="30" className="fill-stone-500 text-[10px] font-mono">Im</text>

          {/* Dashed coordinate legs */}
          <line x1={px} y1="140" x2={px} y2={py} stroke="#059669" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="140" y1={py} x2={px} y2={py} stroke="#059669" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Modulus and Conjugate vectors */}
          <line x1="140" y1="140" x2={px} y2={py} stroke="#059669" strokeWidth="2.5" />
          <line x1="140" y1="140" x2={px} y2={cy} stroke="#A8A29E" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx={px} cy={py} r="5" fill="#059669" />
          <circle cx={px} cy={cy} r="4" fill="#78716C" />
          <text x={px + 7} y={py - 5} className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono font-semibold">
            z
          </text>
          <text x={px + 7} y={cy + 11} className="fill-stone-500 text-[11px] font-mono">
            z̄
          </text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="real-part-slider">Real part (a)</label>
            <span className="font-mono tabular-nums">{a}</span>
          </div>
          <input id="real-part-slider" type="range" min={-5} max={5} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="imag-part-slider">Imaginary part (b)</label>
            <span className="font-mono tabular-nums">{b}</span>
          </div>
          <input id="imag-part-slider" type="range" min={-5} max={5} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div>
            <MathText text={`$z = ${a} ${b >= 0 ? '+' : '-'} ${Math.abs(b)}i$`} /> · Conjugate <MathText text={`$\\bar{z} = ${a} ${b >= 0 ? '-' : '+'} ${Math.abs(b)}i$`} />
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            Modulus <MathText text={`$|z| = \\sqrt{${a * a + b * b}} \\approx ${mod.toFixed(2)}$`} /> · Argument <span className="font-mono">{argDeg.toFixed(1)}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const NumberLineVisualizer: React.FC = () => {
  const [ineq, setIneq] = useState<'lt' | 'le' | 'gt' | 'ge'>('le');
  const [bound, setBound] = useState(2);

  const toX = (n: number) => 180 + n * 24;
  const isLeft = ineq === 'lt' || ineq === 'le';
  const isClosed = ineq === 'le' || ineq === 'ge';

  const intervalStr =
    ineq === 'lt'
      ? `(-\\infty, ${bound})`
      : ineq === 'le'
      ? `(-\\infty, ${bound}]`
      : ineq === 'gt'
      ? `(${bound}, \\infty)`
      : `[${bound}, \\infty)`;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 360 110" className="w-full max-w-md" role="img" aria-label="Number line inequality ray">
          <line x1="20" y1="55" x2="340" y2="55" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((tick) => (
            <g key={tick}>
              <line x1={toX(tick)} y1="49" x2={toX(tick)} y2="61" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" />
              <text x={toX(tick)} y="80" textAnchor="middle" className="fill-stone-500 text-[10px] font-mono">
                {tick}
              </text>
            </g>
          ))}
          <line
            x1={isLeft ? 20 : toX(bound)}
            y1="55"
            x2={isLeft ? toX(bound) : 340}
            y2="55"
            stroke="#059669"
            strokeWidth="4.5"
          />
          {isLeft ? (
            <polygon points="16,55 26,49 26,61" fill="#059669" />
          ) : (
            <polygon points="344,55 334,49 334,61" fill="#059669" />
          )}
          <circle
            cx={toX(bound)}
            cy="55"
            r="6"
            fill={isClosed ? '#059669' : '#FFFFFF'}
            stroke="#059669"
            strokeWidth="2.5"
          />
        </svg>
        <div className="text-[11px] text-stone-500 dark:text-stone-400">
          {isClosed ? 'Filled circle = boundary included (≤ or ≥)' : 'Hollow circle = boundary excluded (< or >)'}
        </div>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['lt', 'x < a'],
              ['le', 'x ≤ a'],
              ['gt', 'x > a'],
              ['ge', 'x ≥ a'],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setIneq(k)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                ineq === k
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="bound-slider">Boundary value (a)</label>
            <span className="font-mono tabular-nums">{bound}</span>
          </div>
          <input id="bound-slider" type="range" min={-4} max={4} step={1} value={bound} onChange={(e) => setBound(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900">
          Solution Interval: <MathText text={`$x \\in ${intervalStr}$`} />
        </div>
      </div>
    </div>
  );
};

const CountingSlotsVisualizer: React.FC = () => {
  const [n, setN] = useState(5);
  const [r, setR] = useState(3);

  const safeR = Math.min(r, n);
  const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
  const nPr = fact(n) / fact(n - safeR);
  const nCr = nPr / fact(safeR);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900/60">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({length: safeR}, (_, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <span className="font-mono text-sm font-bold text-stone-400">×</span>}
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-lg border-2 border-stone-800 bg-white dark:border-stone-200 dark:bg-stone-900">
                <span className="text-[10px] text-stone-500">Slot {idx + 1}</span>
                <span className="font-mono text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {n - idx}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone-500 dark:text-stone-400 text-center">
          Fundamental Principle of Counting: multiply remaining choices per position.
        </p>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="perm-n-slider">Total distinct items (n)</label>
            <span className="font-mono tabular-nums">{n}</span>
          </div>
          <input id="perm-n-slider" type="range" min={2} max={8} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="perm-r-slider">Items chosen (r)</label>
            <span className="font-mono tabular-nums">{safeR}</span>
          </div>
          <input id="perm-r-slider" type="range" min={1} max={n} step={1} value={safeR} onChange={(e) => setR(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div className="text-xs text-stone-500">Permutations (Order matters)</div>
            <div className="mt-1 font-mono tabular-nums font-semibold text-amber-700 dark:text-amber-400">
              {n}P{safeR} = {nPr}
            </div>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div className="text-xs text-stone-500">Combinations (Group only)</div>
            <div className="mt-1 font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
              {n}C{safeR} = {nCr}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PascalVisualizer: React.FC = () => {
  const [row, setRow] = useState(4);
  const rows: number[][] = [];
  for (let i = 0; i <= 6; i++) {
    const r: number[] = [];
    for (let j = 0; j <= i; j++) {
      r.push(j === 0 || j === i ? 1 : rows[i - 1][j - 1] + rows[i - 1][j]);
    }
    rows.push(r);
  }

  const expansionTerms = rows[row].map((coeff, k) => {
    const aPow = row - k;
    const bPow = k;
    const cStr = coeff === 1 && row > 0 ? '' : `${coeff}`;
    const aStr = aPow === 0 ? '' : aPow === 1 ? 'a' : `a^{${aPow}}`;
    const bStr = bPow === 0 ? '' : bPow === 1 ? 'b' : `b^{${bPow}}`;
    return `${cStr}${aStr}${bStr}` || '1';
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60 space-y-1.5">
        {rows.map((r, rIdx) => (
          <div
            key={rIdx}
            className={`flex gap-2 rounded-md px-2 py-0.5 transition-colors ${
              rIdx === row ? 'bg-emerald-600/12 ring-1 ring-emerald-600/40' : ''
            }`}
          >
            {r.map((val, cIdx) => (
              <span
                key={cIdx}
                className={`w-7 text-center font-mono text-xs tabular-nums ${
                  rIdx === row ? 'font-bold text-emerald-700 dark:text-emerald-300' : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                {val}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="pascal-n-slider">Binomial Index (n)</label>
            <span className="font-mono tabular-nums">{row}</span>
          </div>
          <input id="pascal-n-slider" type="range" min={0} max={6} step={1} value={row} onChange={(e) => setRow(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-2">
          <div className="overflow-x-auto">
            <MathText text={`$(a + b)^{${row}} = ${expansionTerms.join(' + ')}$`} />
          </div>
          <div className="text-xs text-stone-500">
            Sum of coefficients = <span className="font-mono tabular-nums font-semibold">{Math.pow(2, row)}</span>{' '}
            (<MathText text={`$2^{${row}}$`} />)
          </div>
        </div>
      </div>
    </div>
  );
};

const GPSeriesVisualizer: React.FC = () => {
  const [r, setR] = useState(0.7);
  const terms = Array.from({length: 6}, (_, k) => Math.pow(r, k));
  const maxTerm = Math.max(...terms, 1);
  const sum = Math.abs(r - 1) < 0.001 ? 6 : (1 - Math.pow(r, 6)) / (1 - r);
  const converges = Math.abs(r) < 1;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex items-end justify-around gap-3 h-52 rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900/60">
        {terms.map((val, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
            <span className="font-mono text-[10px] tabular-nums text-stone-500">{val.toFixed(2)}</span>
            <div
              className="w-full max-w-[34px] rounded-t bg-emerald-700 dark:bg-emerald-500 transition-all"
              style={{height: `${Math.max(8, (val / maxTerm) * 115)}px`}}
            />
            <span className="font-mono text-[11px] text-stone-600 dark:text-stone-400">a{idx + 1}</span>
          </div>
        ))}
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="gp-r-slider">Common ratio (r) with a = 1</label>
            <span className="font-mono tabular-nums">{r.toFixed(2)}</span>
          </div>
          <input id="gp-r-slider" type="range" min={0.4} max={1.5} step={0.1} value={r} onChange={(e) => setR(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div>
            Sum of 6 terms: <span className="font-mono tabular-nums font-semibold">S₆ = {sum.toFixed(3)}</span>
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            {converges ? (
              <span>
                Since |r| &lt; 1, infinite sum converges to{' '}
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  S∞ = {(1 / (1 - r)).toFixed(2)}
                </span>
              </span>
            ) : (
              <span>Since r ≥ 1, terms grow or stay constant (does not converge).</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const LineVisualizer: React.FC = () => {
  const [m, setM] = useState(1);
  const [c, setC] = useState(1);
  const toSvgX = (x: number) => 140 + x * 22;
  const toSvgY = (y: number) => 140 - y * 22;
  const xIntercept = Math.abs(m) > 0.05 ? -c / m : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 280" className="w-full max-w-[270px]" role="img" aria-label="Slope-intercept line graph">
          {[-4, -2, 2, 4].map((g) => (
            <g key={g}>
              <line x1={toSvgX(g)} y1="15" x2={toSvgX(g)} y2="265" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <line x1="15" y1={toSvgY(g)} x2="265" y2={toSvgY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <text x={toSvgX(g)} y="153" textAnchor="middle" className="fill-stone-400 text-[9px] font-mono">{g}</text>
              <text x="132" y={toSvgY(g) + 3} textAnchor="end" className="fill-stone-400 text-[9px] font-mono">{g}</text>
            </g>
          ))}
          <line x1="15" y1="140" x2="265" y2="140" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1="140" y1="15" x2="140" y2="265" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />

          {/* Slope rise/run step triangle */}
          <line x1={toSvgX(0)} y1={toSvgY(c)} x2={toSvgX(1)} y2={toSvgY(c)} stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1={toSvgX(1)} y1={toSvgY(c)} x2={toSvgX(1)} y2={toSvgY(m + c)} stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />

          <line x1={toSvgX(-6)} y1={toSvgY(m * -6 + c)} x2={toSvgX(6)} y2={toSvgY(m * 6 + c)} className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" />
          <circle cx={toSvgX(0)} cy={toSvgY(c)} r="4.5" fill="#059669" />
          {xIntercept !== null && Math.abs(xIntercept) <= 5.5 && (
            <circle cx={toSvgX(xIntercept)} cy={toSvgY(0)} r="4.5" fill="#D97706" />
          )}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="slope-slider">Slope (m)</label>
            <span className="font-mono tabular-nums">{m.toFixed(1)}</span>
          </div>
          <input id="slope-slider" type="range" min={-3} max={3} step={0.5} value={m} onChange={(e) => setM(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="intercept-slider">y-intercept (c)</label>
            <span className="font-mono tabular-nums">{c.toFixed(1)}</span>
          </div>
          <input id="intercept-slider" type="range" min={-4} max={4} step={0.5} value={c} onChange={(e) => setC(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>
            Equation: <MathText text={`$y = ${m}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}$`} />
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            y-intercept: <span className="font-mono">(0, {c})</span> · x-intercept:{' '}
            <span className="font-mono">{xIntercept === null ? 'None' : `(${xIntercept.toFixed(2)}, 0)`}</span> · Angle:{' '}
            <span className="font-mono">{((Math.atan(m) * 180) / Math.PI).toFixed(1)}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConicsVisualizer: React.FC = () => {
  const [conic, setConic] = useState<'circle' | 'parabola' | 'ellipse' | 'hyperbola'>('ellipse');
  const [param, setParam] = useState(4);

  const b = 3;
  const toSvgX = (x: number) => 140 + x * 18;
  const toSvgY = (y: number) => 140 - y * 18;

  const ecc =
    conic === 'circle'
      ? '0'
      : conic === 'parabola'
      ? '1'
      : conic === 'ellipse'
      ? (Math.sqrt(Math.max(0, param * param - b * b)) / Math.max(param, b)).toFixed(2)
      : (Math.sqrt(param * param + b * b) / param).toFixed(2);

  const focusC =
    conic === 'ellipse'
      ? Math.sqrt(Math.abs(param * param - b * b))
      : conic === 'hyperbola'
      ? Math.sqrt(param * param + b * b)
      : conic === 'parabola'
      ? param * 0.6
      : 0;

  const eqTex =
    conic === 'circle'
      ? `x^2 + y^2 = ${param}^2`
      : conic === 'parabola'
      ? `y^2 = 4(${(param * 0.6).toFixed(1)})x`
      : conic === 'ellipse'
      ? `\\frac{x^2}{${param}^2} + \\frac{y^2}{${b}^2} = 1`
      : `\\frac{x^2}{${param}^2} - \\frac{y^2}{${b}^2} = 1`;

  const parabolaPts = Array.from({length: 41}, (_, i) => {
    const y = -5 + i * 0.25;
    const x = (y * y) / (4 * (param * 0.6));
    return `${toSvgX(x)},${toSvgY(y)}`;
  }).join(' ');

  const hyperRight = Array.from({length: 37}, (_, i) => {
    const y = -4.5 + i * 0.25;
    const x = param * Math.sqrt(1 + (y * y) / (b * b));
    return `${toSvgX(x)},${toSvgY(y)}`;
  }).join(' ');
  const hyperLeft = Array.from({length: 37}, (_, i) => {
    const y = -4.5 + i * 0.25;
    const x = -param * Math.sqrt(1 + (y * y) / (b * b));
    return `${toSvgX(x)},${toSvgY(y)}`;
  }).join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 280" className="w-full max-w-[270px]" role="img" aria-label="Conic section explorer">
          {[-4, -2, 2, 4].map((g) => (
            <g key={g}>
              <line x1={toSvgX(g)} y1="15" x2={toSvgX(g)} y2="265" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <line x1="15" y1={toSvgY(g)} x2="265" y2={toSvgY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
            </g>
          ))}
          <line x1="15" y1="140" x2="265" y2="140" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1="140" y1="15" x2="140" y2="265" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />

          {conic === 'circle' && (
            <>
              <circle cx="140" cy="140" r={param * 18} fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" />
              <circle cx="140" cy="140" r="4" fill="#059669" />
            </>
          )}
          {conic === 'ellipse' && (
            <>
              <ellipse cx="140" cy="140" rx={param * 18} ry={b * 18} fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" />
              {param >= b ? (
                <>
                  <circle cx={toSvgX(focusC)} cy="140" r="4.5" fill="#059669" />
                  <circle cx={toSvgX(-focusC)} cy="140" r="4.5" fill="#059669" />
                </>
              ) : (
                <>
                  <circle cx="140" cy={toSvgY(focusC)} r="4.5" fill="#059669" />
                  <circle cx="140" cy={toSvgY(-focusC)} r="4.5" fill="#059669" />
                </>
              )}
            </>
          )}
          {conic === 'parabola' && (
            <>
              <line x1={toSvgX(-focusC)} y1="25" x2={toSvgX(-focusC)} y2="255" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
              <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={parabolaPts} />
              <circle cx={toSvgX(focusC)} cy="140" r="4.5" fill="#059669" />
              <text x={toSvgX(focusC) - 3} y="156" className="fill-emerald-600 text-[10px] font-mono">F</text>
            </>
          )}
          {conic === 'hyperbola' && (
            <>
              <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={hyperRight} />
              <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={hyperLeft} />
              <circle cx={toSvgX(focusC)} cy="140" r="4.5" fill="#059669" />
              <circle cx={toSvgX(-focusC)} cy="140" r="4.5" fill="#059669" />
            </>
          )}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(['circle', 'parabola', 'ellipse', 'hyperbola'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setConic(type)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors whitespace-nowrap ${
                conic === type
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="conic-param-slider">Semi-axis / Radius parameter (a)</label>
            <span className="font-mono tabular-nums">{param}</span>
          </div>
          <input id="conic-param-slider" type="range" min={2} max={5} step={0.5} value={param} onChange={(e) => setParam(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div>
            Standard Form: <MathText text={`$${eqTex}$`} />
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            Eccentricity <span className="font-mono tabular-nums font-semibold">e = {ecc}</span> · Green dots mark Focus/Foci (c = {focusC.toFixed(2)})
          </div>
        </div>
      </div>
    </div>
  );
};

const Axes3DVisualizer: React.FC = () => {
  const [x, setX] = useState(2);
  const [y, setY] = useState(3);
  const [z, setZ] = useState(2);

  const proj = (px: number, py: number, pz: number) => ({
    sx: 135 + py * 18 - px * 13,
    sy: 130 - pz * 18 + px * 8,
  });

  const o = proj(0, 0, 0);
  const p = proj(x, y, z);
  const px0 = proj(x, 0, 0);
  const py0 = proj(0, y, 0);
  const pz0 = proj(0, 0, z);
  const pxy0 = proj(x, y, 0);
  const pxz = proj(x, 0, z);
  const pyz = proj(0, y, z);
  const dist = Math.hypot(x, y, z);

  const octant =
    z >= 0
      ? x >= 0
        ? y >= 0
          ? 'I'
          : 'IV'
        : y >= 0
        ? 'II'
        : 'III'
      : x >= 0
      ? y >= 0
        ? 'V'
        : 'VIII'
      : y >= 0
      ? 'VI'
      : 'VII';

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 270 250" className="w-full max-w-[270px]" role="img" aria-label="3D coordinate axes projection">
          {/* Negative dashed axis extensions */}
          <line x1={o.sx} y1={o.sy} x2={proj(-4, 0, 0).sx} y2={proj(-4, 0, 0).sy} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={o.sx} y1={o.sy} x2={proj(0, -4, 0).sx} y2={proj(0, -4, 0).sy} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={o.sx} y1={o.sy} x2={proj(0, 0, -4).sx} y2={proj(0, 0, -4).sy} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 3" />

          {/* Positive axes */}
          <line x1={o.sx} y1={o.sy} x2={proj(5, 0, 0).sx} y2={proj(5, 0, 0).sy} className="stroke-stone-400" strokeWidth="1.5" />
          <line x1={o.sx} y1={o.sy} x2={proj(0, 5, 0).sx} y2={proj(0, 5, 0).sy} className="stroke-stone-400" strokeWidth="1.5" />
          <line x1={o.sx} y1={o.sy} x2={proj(0, 0, 5).sx} y2={proj(0, 0, 5).sy} className="stroke-stone-400" strokeWidth="1.5" />
          <text x={proj(5.3, 0, 0).sx} y={proj(5.3, 0, 0).sy} className="fill-stone-500 text-xs font-mono">X</text>
          <text x={proj(0, 5.3, 0).sx} y={proj(0, 5.3, 0).sy} className="fill-stone-500 text-xs font-mono">Y</text>
          <text x={proj(0, 0, 5.3).sx} y={proj(0, 0, 5.3).sy} className="fill-stone-500 text-xs font-mono">Z</text>

          {/* 3D Cuboid Box Guides */}
          <line x1={px0.sx} y1={px0.sy} x2={pxy0.sx} y2={pxy0.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={py0.sx} y1={py0.sy} x2={pxy0.sx} y2={pxy0.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={pxy0.sx} y1={pxy0.sy} x2={p.sx} y2={p.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={px0.sx} y1={px0.sy} x2={pxz.sx} y2={pxz.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={py0.sx} y1={py0.sy} x2={pyz.sx} y2={pyz.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={pz0.sx} y1={pz0.sy} x2={pxz.sx} y2={pxz.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={pz0.sx} y1={pz0.sy} x2={pyz.sx} y2={pyz.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={pxz.sx} y1={pxz.sy} x2={p.sx} y2={p.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={pyz.sx} y1={pyz.sy} x2={p.sx} y2={p.sy} stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 3" />

          <line x1={o.sx} y1={o.sy} x2={p.sx} y2={p.sy} stroke="#059669" strokeWidth="2.5" />
          <circle cx={p.sx} cy={p.sy} r="5" fill="#059669" />
          <text x={p.sx + 7} y={p.sy - 4} className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">
            P({x},{y},{z})
          </text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        {(
          [
            ['x', x, setX],
            ['y', y, setY],
            ['z', z, setZ],
          ] as const
        ).map(([axis, val, setter]) => (
          <div key={axis}>
            <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
              <label htmlFor={`axis-${axis}`}>{axis.toUpperCase()}-coordinate</label>
              <span className="font-mono tabular-nums">{val}</span>
            </div>
            <input id={`axis-${axis}`} type="range" min={-4} max={4} step={1} value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
          </div>
        ))}
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>
            Point: <span className="font-mono tabular-nums font-semibold">({x}, {y}, {z})</span> · Octant <span className="font-semibold">{octant}</span>
          </div>
          <div className="text-xs text-stone-500">
            Position vector magnitude <MathText text={`$|\\vec{OP}| = \\sqrt{x^2+y^2+z^2} = ${dist.toFixed(2)}$`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const DerivativeVisualizer: React.FC = () => {
  const [x0, setX0] = useState(1);
  const [h, setH] = useState(1.0);
  const y0 = x0 * x0;
  const x1 = x0 + h;
  const y1 = x1 * x1;
  const tangentSlope = 2 * x0;
  const secantSlope = (y1 - y0) / h;

  const toSvgX = (x: number) => 135 + x * 30;
  const toSvgY = (y: number) => 205 - y * 24;
  const curvePoints = Array.from({length: 45}, (_, idx) => {
    const x = -2.8 + idx * 0.13;
    return `${toSvgX(x)},${toSvgY(x * x)}`;
  }).join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 270 250" className="w-full max-w-[280px]" role="img" aria-label="Secant to Tangent derivative limit">
          {[-2, -1, 1, 2].map((gx) => (
            <line key={`gx-${gx}`} x1={toSvgX(gx)} y1="15" x2={toSvgX(gx)} y2="235" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {[1, 2, 3, 4, 5, 6].map((gy) => (
            <line key={`gy-${gy}`} x1="15" y1={toSvgY(gy)} x2="255" y2={toSvgY(gy)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          <line x1="15" y1={toSvgY(0)} x2="255" y2={toSvgY(0)} className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1={toSvgX(0)} y1="15" x2={toSvgX(0)} y2="235" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />

          <polyline fill="none" stroke="#78716C" strokeWidth="2" points={curvePoints} />

          {/* Exact Tangent Line */}
          <line
            x1={toSvgX(x0 - 1.4)}
            y1={toSvgY(y0 + tangentSlope * -1.4)}
            x2={toSvgX(x0 + 1.4)}
            y2={toSvgY(y0 + tangentSlope * 1.4)}
            stroke="#059669"
            strokeWidth="2.5"
          />

          {/* Secant Line through P and Q */}
          <line
            x1={toSvgX(x0 - 0.8)}
            y1={toSvgY(y0 + secantSlope * -0.8)}
            x2={toSvgX(x1 + 0.6)}
            y2={toSvgY(y1 + secantSlope * 0.6)}
            stroke="#D97706"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="5" fill="#059669" />
          <circle cx={toSvgX(x1)} cy={toSvgY(y1)} r="4.5" fill="#D97706" />
          <text x={toSvgX(x0) - 10} y={toSvgY(y0) - 8} className="fill-emerald-600 text-[10px] font-mono font-bold">P</text>
          <text x={toSvgX(x1) + 6} y={toSvgY(y1) - 6} className="fill-amber-600 text-[10px] font-mono font-bold">Q</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="deriv-x-slider">Point x₀ on f(x) = x²</label>
            <span className="font-mono tabular-nums">{x0.toFixed(2)}</span>
          </div>
          <input id="deriv-x-slider" type="range" min={-1.5} max={1.5} step={0.25} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="deriv-h-slider">Step size (h = Δx → 0)</label>
            <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">{h.toFixed(2)}</span>
          </div>
          <input id="deriv-h-slider" type="range" min={0.05} max={1.2} step={0.05} value={h} onChange={(e) => setH(Number(e.target.value))} className="mt-1 w-full accent-amber-600" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div className="text-amber-700 dark:text-amber-400 text-xs font-mono">
            Secant Slope (PQ): (f(x₀+h) − f(x₀))/h = {secantSlope.toFixed(2)}
          </div>
          <div>
            Tangent Slope: <MathText text={`$f'(${x0}) = 2(${x0}) = ${tangentSlope.toFixed(2)}$`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatisticsVisualizer: React.FC = () => {
  const [spread, setSpread] = useState(2);
  const mean = 10;
  const pts = [mean - 2 * spread, mean - spread, mean, mean + spread, mean + 2 * spread];
  const md = pts.reduce((s, v) => s + Math.abs(v - mean), 0) / pts.length;
  const variance = pts.reduce((s, v) => s + (v - mean) ** 2, 0) / pts.length;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex flex-col justify-center rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 320 110" className="w-full" role="img" aria-label="Dispersion around mean">
          <line x1="20" y1="65" x2="300" y2="65" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1.5" />
          {[2, 6, 10, 14, 18].map((t) => (
            <g key={t}>
              <line x1={160 + (t - mean) * 14} y1="61" x2={160 + (t - mean) * 14} y2="69" className="stroke-stone-400" strokeWidth="1" />
              <text x={160 + (t - mean) * 14} y="82" textAnchor="middle" className="fill-stone-400 text-[9px] font-mono">{t}</text>
            </g>
          ))}
          <line x1="160" y1="22" x2="160" y2="90" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
          {pts.map((v, i) => {
            const cx = 160 + (v - mean) * 14;
            return (
              <g key={i}>
                <line x1={160} y1="45" x2={cx} y2="45" stroke="#A8A29E" strokeWidth="1.2" />
                <circle cx={cx} cy="65" r="5.5" fill="#D97706" />
              </g>
            );
          })}
          <text x="160" y="16" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">Mean x̄ = 10</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="stat-spread">Data Spread Step</label>
            <span className="font-mono tabular-nums">{spread}</span>
          </div>
          <input id="stat-spread" type="range" min={1} max={4} step={0.5} value={spread} onChange={(e) => setSpread(Number(e.target.value))} className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-xs space-y-1.5 dark:border-stone-800 dark:bg-stone-900">
          <div>Data: <span className="font-mono tabular-nums">{pts.join(', ')}</span></div>
          <div>Mean Deviation: <span className="font-mono tabular-nums font-semibold">{md.toFixed(2)}</span></div>
          <div>Variance: <span className="font-mono tabular-nums font-semibold">{variance.toFixed(2)}</span> · Std. Dev.: <span className="font-mono tabular-nums font-semibold text-amber-700 dark:text-amber-400">{Math.sqrt(variance).toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
};

const ProbabilityVisualizer: React.FC = () => {
  const [pA, setPA] = useState(0.5);
  const [pB, setPB] = useState(0.4);
  const [pBoth, setPBoth] = useState(0.15);

  const maxBoth = Math.min(pA, pB);
  const clampedBoth = Math.min(pBoth, maxBoth);
  const pUnion = Math.min(1, pA + pB - clampedBoth);
  const pOnlyA = Math.max(0, pA - clampedBoth);
  const pOnlyB = Math.max(0, pB - clampedBoth);
  const pNeither = Math.max(0, 1 - pUnion);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 space-y-3 rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
        {/* Visual Proportional Probability Bar */}
        <div>
          <div className="mb-1.5 flex justify-between text-[11px] font-mono text-stone-500">
            <span>Sample Space S (Total = 1.00)</span>
            <span>P(A ∪ B) = {pUnion.toFixed(2)}</span>
          </div>
          <div className="flex h-6 w-full overflow-hidden rounded-md border border-stone-300 dark:border-stone-700">
            <div style={{width: `${pOnlyA * 100}%`}} className="bg-amber-500 transition-all" title="Only A" />
            <div style={{width: `${clampedBoth * 100}%`}} className="bg-emerald-600 transition-all" title="A ∩ B" />
            <div style={{width: `${pOnlyB * 100}%`}} className="bg-stone-700 dark:bg-stone-400 transition-all" title="Only B" />
            <div style={{width: `${pNeither * 100}%`}} className="bg-stone-200 dark:bg-stone-800 transition-all" title="Neither" />
          </div>
          <div className="mt-1.5 flex flex-wrap gap-3 text-[10px] text-stone-500">
            <span>Amber: A−B ({pOnlyA.toFixed(2)})</span>
            <span>Green: A∩B ({clampedBoth.toFixed(2)})</span>
            <span>Ink: B−A ({pOnlyB.toFixed(2)})</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="prob-a">P(A)</label>
            <span className="font-mono tabular-nums">{pA.toFixed(2)}</span>
          </div>
          <input id="prob-a" type="range" min={0.1} max={0.7} step={0.05} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="prob-b">P(B)</label>
            <span className="font-mono tabular-nums">{pB.toFixed(2)}</span>
          </div>
          <input id="prob-b" type="range" min={0.1} max={0.7} step={0.05} value={pB} onChange={(e) => setPB(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="prob-both">P(A ∩ B)</label>
            <span className="font-mono tabular-nums">{clampedBoth.toFixed(2)}</span>
          </div>
          <input id="prob-both" type="range" min={0} max={maxBoth} step={0.05} value={clampedBoth} onChange={(e) => setPBoth(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
      </div>
      <div className="lg:col-span-6 space-y-2 rounded-lg border border-stone-200 bg-white p-4 text-sm dark:border-stone-800 dark:bg-stone-900">
        <div>
          <MathText text={`$P(A \\cup B) = ${pA.toFixed(2)} + ${pB.toFixed(2)} - ${clampedBoth.toFixed(2)} = ${pUnion.toFixed(2)}$`} />
        </div>
        <div className="text-xs text-stone-600 dark:text-stone-400">
          Conditional P(A|B) = <span className="font-mono tabular-nums font-semibold">{(clampedBoth / pB).toFixed(2)}</span> · P(neither) = <span className="font-mono tabular-nums">{pNeither.toFixed(2)}</span>
        </div>
        <div className="text-xs font-medium text-stone-800 dark:text-stone-200">
          Status: {clampedBoth === 0 ? 'Mutually Exclusive Events' : 'Overlapping Events'}
        </div>
      </div>
    </div>
  );
};

export const InteractiveVisualizer: React.FC<InteractiveVisualizerProps> = ({id}) => {
  switch (id) {
    case 'venn':
      return <VennVisualizer />;
    case 'function-graphs':
      return <FunctionGraphsVisualizer />;
    case 'unit-circle':
    case 'inverse-trig':
      return <UnitCircleVisualizer />;
    case 'argand':
      return <ArgandVisualizer />;
    case 'number-line':
      return <NumberLineVisualizer />;
    case 'counting-slots':
      return <CountingSlotsVisualizer />;
    case 'pascal':
      return <PascalVisualizer />;
    case 'gp-series':
      return <GPSeriesVisualizer />;
    case 'straight-line':
      return <LineVisualizer />;
    case 'conics':
      return <ConicsVisualizer />;
    case 'axes-3d':
    case 'vector-3d':
      return <Axes3DVisualizer />;
    case 'derivative':
      return <DerivativeVisualizer />;
    case 'statistics':
      return <StatisticsVisualizer />;
    case 'probability':
      return <ProbabilityVisualizer />;
    case 'number-system':
      return <NumberSystemVisualizer />;
    case 'polynomial-zeros':
      return <PolynomialZerosVisualizer />;
    case 'linear-pair':
      return <LinearPairVisualizer />;
    case 'triangle-angles':
      return <TriangleAnglesVisualizer />;
    case 'circle-chords':
      return <CircleChordsVisualizer />;
    case 'heron-triangle':
      return <HeronVisualizer />;
    case 'mensuration-3d':
      return <Mensuration3DVisualizer />;
    case 'quadratic-roots':
      return <QuadraticRootsVisualizer />;
    case 'ap-sequence':
      return <APSequenceVisualizer />;
    case 'trig-heights':
      return <TrigHeightsVisualizer />;
    case 'matrices-det':
      return <MatricesDetVisualizer />;
    case 'definite-integral':
      return <DefiniteIntegralVisualizer />;
    case 'lpp-region':
      return <LPPRegionVisualizer />;
  }
};
