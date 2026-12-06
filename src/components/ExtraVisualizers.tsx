import React, {useState} from 'react';
import {MathText} from './MathText';

export const NumberSystemVisualizer: React.FC = () => {
  const [n, setN] = useState(5);
  const baseA = Math.floor(Math.sqrt(n));
  const remSq = Math.max(0, n - baseA * baseA);
  const remB = Math.sqrt(remSq);
  const scale = 42;
  const ox = 45;
  const oy = 155;
  const ax = ox + baseA * scale;
  const by = oy - Math.max(0.45, remB) * scale;
  const px = ox + Math.sqrt(n) * scale;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 360 195" className="w-full max-w-md" role="img" aria-label="Square root number line construction">
          <line x1="20" y1={oy} x2="340" y2={oy} className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((t) => (
            <g key={t}>
              <line x1={ox + t * scale} y1={oy - 4} x2={ox + t * scale} y2={oy + 4} className="stroke-stone-400" strokeWidth="1" />
              <text x={ox + t * scale} y={oy + 18} textAnchor="middle" className="fill-stone-500 text-[10px] font-mono">
                {t}
              </text>
            </g>
          ))}
          <polygon
            points={`${ox},${oy} ${ax},${oy} ${ax},${by}`}
            fill="#78716C"
            fillOpacity="0.12"
            className="stroke-stone-800 dark:stroke-stone-200"
            strokeWidth="2"
          />
          {remB > 0 && (
            <rect x={ax - 7} y={oy - 7} width="7" height="7" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1" />
          )}
          <path
            d={`M ${ax} ${by} A ${Math.sqrt(n) * scale} ${Math.sqrt(n) * scale} 0 0 1 ${px} ${oy}`}
            fill="none"
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx={px} cy={oy} r="5" fill="#059669" />
          <text x={(ox + ax) / 2} y={oy - 6} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">
            {baseA}
          </text>
          {remB > 0 && (
            <text x={ax + 8} y={(oy + by) / 2} className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono">
              {Number.isInteger(remB) ? remB : `√${remSq}`}
            </text>
          )}
          <text x={px} y={oy - 10} textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">
            √{n}
          </text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {[2, 3, 5, 8, 9, 10, 13].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setN(preset)}
              className={`rounded-md px-2 py-1 text-xs font-mono font-medium transition-colors ${
                n === preset
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              √{preset}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-sm text-stone-700 dark:text-stone-300">
            <label htmlFor="sqrt-n-slider">Target radicand (n)</label>
            <span className="font-mono tabular-nums font-semibold">√{n}</span>
          </div>
          <input
            id="sqrt-n-slider"
            type="range"
            min={2}
            max={13}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500"
          />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div>
            Pythagoras check: <MathText text={`$${baseA}^2 + ${remSq} = ${n} \\implies \\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(4)}$`} />
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            Classification:{' '}
            <span className="font-medium text-stone-800 dark:text-stone-200">
              {Number.isInteger(Math.sqrt(n)) ? 'Rational (Exact Integer)' : 'Irrational (Non-terminating, Non-recurring)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PolynomialZerosVisualizer: React.FC = () => {
  const [r1, setR1] = useState(-1);
  const [r2, setR2] = useState(2);
  const toX = (x: number) => 140 + x * 28;
  const toY = (y: number) => 145 - y * 15;
  const pts = Array.from({length: 53}, (_, i) => {
    const x = -3.8 + i * 0.15;
    const y = (x - r1) * (x - r2);
    return `${toX(x)},${toY(y)}`;
  }).join(' ');
  const sum = r1 + r2;
  const prod = r1 * r2;
  const vx = sum / 2;
  const vy = (vx - r1) * (vx - r2);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 230" className="w-full max-w-[280px]" role="img" aria-label="Polynomial zeros graph">
          {[-3, -2, -1, 1, 2, 3].map((g) => (
            <line key={g} x1={toX(g)} y1="15" x2={toX(g)} y2="215" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {[-4, -2, 2, 4, 6].map((g) => (
            <line key={g} x1="15" y1={toY(g)} x2="265" y2={toY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          <line x1="15" y1={toY(0)} x2="265" y2={toY(0)} className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1={toX(0)} y1="15" x2={toX(0)} y2="215" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={pts} />
          <circle cx={toX(r1)} cy={toY(0)} r="5" fill="#059669" />
          <circle cx={toX(r2)} cy={toY(0)} r="5" fill="#059669" />
          <circle cx={toX(vx)} cy={toY(vy)} r="4" fill="#D97706" />
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="poly-r1">First zero α</label>
            <span className="font-mono tabular-nums">{r1}</span>
          </div>
          <input id="poly-r1" type="range" min={-3} max={3} step={0.5} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="poly-r2">Second zero β</label>
            <span className="font-mono tabular-nums">{r2}</span>
          </div>
          <input id="poly-r2" type="range" min={-3} max={3} step={0.5} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div>
            <MathText text={`$p(x) = x^2 ${-sum >= 0 ? '+' : '-'} ${Math.abs(sum)}x ${prod >= 0 ? '+' : '-'} ${Math.abs(prod)}$`} />
          </div>
          <div className="text-xs text-stone-500">
            <MathText text={`$\\alpha+\\beta = ${sum}, \\quad \\alpha\\beta = ${prod}$`} /> · Vertex: <span className="font-mono">({vx.toFixed(2)}, {vy.toFixed(2)})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LinearPairVisualizer: React.FC = () => {
  const [m2, setM2] = useState(-1);
  const [c2, setC2] = useState(3);
  const toX = (x: number) => 140 + x * 22;
  const toY = (y: number) => 140 - y * 22;
  const parallel = Math.abs(1 - m2) < 0.01;
  const ix = parallel ? null : (c2 - 1) / (1 - m2);
  const iy = ix !== null ? ix + 1 : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 280" className="w-full max-w-[270px]" role="img" aria-label="Pair of linear equations graph">
          {[-4, -2, 2, 4].map((g) => (
            <g key={g}>
              <line x1={toX(g)} y1="15" x2={toX(g)} y2="265" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <line x1="15" y1={toY(g)} x2="265" y2={toY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
            </g>
          ))}
          <line x1="15" y1="140" x2="265" y2="140" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1="140" y1="15" x2="140" y2="265" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1={toX(-5)} y1={toY(-4)} x2={toX(5)} y2={toY(6)} className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.5" />
          <line x1={toX(-5)} y1={toY(m2 * -5 + c2)} x2={toX(5)} y2={toY(m2 * 5 + c2)} stroke="#D97706" strokeWidth="2.5" strokeDasharray={parallel && c2 === 1 ? '6 4' : undefined} />
          {ix !== null && iy !== null && (
            <>
              <circle cx={toX(ix)} cy={toY(iy)} r="5.5" fill="#059669" />
              <text x={toX(ix) + 7} y={toY(iy) - 6} className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-semibold">
                ({ix.toFixed(1)}, {iy.toFixed(1)})
              </text>
            </>
          )}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => {setM2(-1); setC2(3);}} className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
            Intersecting
          </button>
          <button type="button" onClick={() => {setM2(1); setC2(3);}} className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
            Parallel
          </button>
          <button type="button" onClick={() => {setM2(1); setC2(1);}} className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
            Coincident
          </button>
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="lin-m2">Line 2 slope (m₂)</label>
            <span className="font-mono tabular-nums">{m2.toFixed(1)}</span>
          </div>
          <input id="lin-m2" type="range" min={-2} max={2} step={0.5} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="lin-c2">Line 2 intercept (c₂)</label>
            <span className="font-mono tabular-nums">{c2.toFixed(1)}</span>
          </div>
          <input id="lin-c2" type="range" min={-3} max={4} step={0.5} value={c2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div><MathText text="L₁: $y = x + 1$" /> vs <MathText text={`L₂: $y = ${m2}x + ${c2}$`} /></div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            {parallel
              ? c2 === 1
                ? 'Coincident Lines · Infinitely many solutions (Dependent)'
                : 'Parallel Lines · No solution (Inconsistent)'
              : `Consistent · Unique intersection at (${ix!.toFixed(2)}, ${iy!.toFixed(2)})`}
          </div>
        </div>
      </div>
    </div>
  );
};

export const TriangleAnglesVisualizer: React.FC = () => {
  const [angleA, setAngleA] = useState(50);
  const [angleB, setAngleB] = useState(65);
  const safeA = angleA + angleB >= 165 ? 165 - angleB : angleA;
  const angleC = 180 - safeA - angleB;

  const radB = (angleB * Math.PI) / 180;
  const radC = (angleC * Math.PI) / 180;
  const base = 150;
  const bx = 55;
  const by = 168;
  const cx = bx + base;
  const cy = 168;
  const ax = bx + (base * Math.tan(radC)) / (Math.tan(radB) + Math.tan(radC));
  const ay = by - (ax - bx) * Math.tan(radB);
  const clampedAy = Math.max(38, Math.min(148, ay));

  const kind =
    safeA === 90 || angleB === 90 || angleC === 90
      ? 'Right-angled Triangle'
      : safeA > 90 || angleB > 90 || angleC > 90
      ? 'Obtuse Triangle'
      : 'Acute Triangle';

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 205" className="w-full max-w-[270px]" role="img" aria-label="Parallel line and triangle angles">
          <line x1="25" y1={clampedAy} x2="235" y2={clampedAy} stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 3" />
          <polygon points={`${ax},${clampedAy} ${bx},${by} ${cx},${cy}`} fill="#059669" fillOpacity="0.14" stroke="#059669" strokeWidth="2.5" />
          <text x={ax} y={clampedAy - 10} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">A ({safeA}°)</text>
          <text x={bx - 8} y={by + 16} className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">B ({angleB}°)</text>
          <text x={cx - 18} y={cy + 16} className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">C ({angleC}°)</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="tri-ang-a">Angle A</label>
            <span className="font-mono tabular-nums">{safeA}°</span>
          </div>
          <input id="tri-ang-a" type="range" min={20} max={100} step={5} value={safeA} onChange={(e) => setAngleA(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="tri-ang-b">Angle B</label>
            <span className="font-mono tabular-nums">{angleB}°</span>
          </div>
          <input id="tri-ang-b" type="range" min={25} max={90} step={5} value={angleB} onChange={(e) => setAngleB(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>
            Sum: <span className="font-mono tabular-nums font-semibold">{safeA}° + {angleB}° + {angleC}° = 180°</span> · <span className="text-emerald-700 dark:text-emerald-400 font-medium">{kind}</span>
          </div>
          <p className="text-xs text-stone-500">Dashed line through A ∥ BC illustrates the alternate interior angle proof.</p>
        </div>
      </div>
    </div>
  );
};

export const CircleChordsVisualizer: React.FC = () => {
  const [centralDeg, setCentralDeg] = useState(100);
  const rad = (centralDeg * Math.PI) / 180;
  const cx = 130;
  const cy = 120;
  const r = 75;
  const ax = cx + r * Math.cos(Math.PI / 2 - rad / 2);
  const ay = cy + r * Math.sin(Math.PI / 2 - rad / 2);
  const bx = cx + r * Math.cos(Math.PI / 2 + rad / 2);
  const by = cy + r * Math.sin(Math.PI / 2 + rad / 2);
  const px = cx;
  const py = cy - r;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 235" className="w-full max-w-[255px]" role="img" aria-label="Circle central and inscribed angles">
          <circle cx={cx} cy={cy} r={r} fill="none" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="2" />
          <polygon points={`${cx},${cy} ${ax},${ay} ${bx},${by}`} fill="#D97706" fillOpacity="0.14" stroke="#D97706" strokeWidth="2" />
          <polyline points={`${ax},${ay} ${px},${py} ${bx},${by}`} fill="none" stroke="#059669" strokeWidth="2.2" />
          <circle cx={cx} cy={cy} r="4" fill="#D97706" />
          <circle cx={px} cy={py} r="4.5" fill="#059669" />
          <text x={cx + 6} y={cy - 5} className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono font-bold">O</text>
          <text x={px} y={py - 9} textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">P</text>
          <text x={ax + 8} y={ay + 4} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">B</text>
          <text x={bx - 14} y={by + 4} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">A</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {[60, 90, 120, 180].map((ang) => (
            <button
              key={ang}
              type="button"
              onClick={() => setCentralDeg(ang)}
              className={`rounded-md px-2.5 py-1 text-xs font-mono font-medium transition-colors ${
                centralDeg === ang
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {ang === 180 ? '180° (Semicircle)' : `${ang}°`}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="chord-angle">Central angle ∠AOB</label>
            <span className="font-mono tabular-nums">{centralDeg}°</span>
          </div>
          <input id="chord-angle" type="range" min={40} max={180} step={10} value={centralDeg} onChange={(e) => setCentralDeg(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>Central ∠AOB = <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">{centralDeg}°</span></div>
          <div>Inscribed ∠APB = <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">{(centralDeg / 2).toFixed(0)}°</span> <span className="text-xs text-stone-500">(= ½ ∠AOB)</span></div>
        </div>
      </div>
    </div>
  );
};

export const HeronVisualizer: React.FC = () => {
  const [a, setA] = useState(5);
  const [b, setB] = useState(6);
  const [c, setC] = useState(7);
  const valid = a + b > c && a + c > b && b + c > a;
  const s = (a + b + c) / 2;
  const area = valid ? Math.sqrt(s * (s - a) * (s - b) * (s - c)) : 0;

  // Dynamic true-proportion vertex computation via Law of Cosines
  const maxDim = Math.max(a, b, c, 8);
  const pxScale = 160 / maxDim;
  const xB = 45;
  const yB = 148;
  const xC = xB + a * pxScale;
  const yC = yB;
  const cosB = valid ? (a * a + c * c - b * b) / (2 * a * c) : 0.5;
  const sinB = valid ? Math.sqrt(Math.max(0, 1 - cosB * cosB)) : 0.866;
  const xA = xB + c * cosB * pxScale;
  const yA = yB - c * sinB * pxScale;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 175" className="w-full max-w-[270px]" role="img" aria-label="Heron triangle sides">
          {valid ? (
            <>
              <polygon points={`${xB},${yB} ${xC},${yC} ${xA},${yA}`} fill="#059669" fillOpacity="0.14" stroke="#059669" strokeWidth="2.5" />
              <line x1={xA} y1={yA} x2={xA} y2={yB} stroke="#D97706" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={(xB + xC) / 2} y={yB + 16} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">a = {a}</text>
              <text x={(xA + xC) / 2 + 12} y={(yA + yC) / 2} className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">b = {b}</text>
              <text x={(xA + xB) / 2 - 28} y={(yA + yB) / 2} className="fill-stone-700 dark:fill-stone-200 text-xs font-mono">c = {c}</text>
            </>
          ) : (
            <text x="130" y="90" textAnchor="middle" className="fill-rose-600 text-xs font-medium">
              Cannot form closed triangle
            </text>
          )}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        {([['a', a, setA], ['b', b, setB], ['c', c, setC]] as const).map(([lbl, v, setter]) => (
          <div key={lbl}>
            <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
              <label htmlFor={`heron-${lbl}`}>Side {lbl}</label>
              <span className="font-mono tabular-nums">{v}</span>
            </div>
            <input id={`heron-${lbl}`} type="range" min={3} max={12} step={1} value={v} onChange={(e) => setter(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
          </div>
        ))}
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-sm dark:border-stone-800 dark:bg-stone-900">
          {valid ? (
            <span>Semi-perimeter <span className="font-mono">s = {s}</span> · Area = <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">{area.toFixed(2)}</span> sq. units</span>
          ) : (
            <span className="text-rose-600 dark:text-rose-400">Triangle inequality violated (sum of any two sides must exceed the third).</span>
          )}
        </div>
      </div>
    </div>
  );
};

export const Mensuration3DVisualizer: React.FC = () => {
  const [r, setR] = useState(3);
  const [h, setH] = useState(4);
  const l = Math.hypot(r, h);
  const coneCsa = Math.PI * r * l;
  const coneVol = (Math.PI * r * r * h) / 3;
  const sphereSa = 4 * Math.PI * r * r;
  const sphereVol = (4 * Math.PI * r * r * r) / 3;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 195" className="w-full max-w-[260px]" role="img" aria-label="Right circular cone geometry">
          <ellipse cx="130" cy="145" rx={22 + r * 8} ry="16" fill="#78716C" fillOpacity="0.14" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
          <line x1={130 - (22 + r * 8)} y1="145" x2="130" y2={145 - h * 15} className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
          <line x1={130 + (22 + r * 8)} y1="145" x2="130" y2={145 - h * 15} className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
          <line x1="130" y1="145" x2="130" y2={145 - h * 15} stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="130" y1="145" x2={130 + (22 + r * 8)} y2="145" stroke="#D97706" strokeWidth="1.8" />
          <rect x="130" y="138" width="7" height="7" fill="none" stroke="#059669" strokeWidth="1" />
          <text x={135 + r * 3} y="139" className="fill-amber-600 text-[10px] font-mono">r={r}</text>
          <text x="112" y={145 - h * 7} className="fill-emerald-600 text-[10px] font-mono">h={h}</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="m3d-r">Radius (r)</label>
            <span className="font-mono tabular-nums">{r} cm</span>
          </div>
          <input id="m3d-r" type="range" min={2} max={7} step={1} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="m3d-h">Height (h)</label>
            <span className="font-mono tabular-nums">{h} cm</span>
          </div>
          <input id="m3d-h" type="range" min={2} max={7} step={1} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs space-y-1 dark:border-stone-800 dark:bg-stone-900">
          <div>Slant height <span className="font-mono font-semibold">l = √(r²+h²) = {l.toFixed(2)} cm</span></div>
          <div>Cone CSA: <span className="font-mono font-semibold">{coneCsa.toFixed(1)} cm²</span> · Cone Vol: <span className="font-mono font-semibold">{coneVol.toFixed(1)} cm³</span></div>
          <div>Sphere SA: <span className="font-mono font-semibold">{sphereSa.toFixed(1)} cm²</span> · Sphere Vol: <span className="font-mono font-semibold">{sphereVol.toFixed(1)} cm³</span></div>
        </div>
      </div>
    </div>
  );
};

export const QuadraticRootsVisualizer: React.FC = () => {
  const [b, setB] = useState(4);
  const [c, setC] = useState(3);
  const D = b * b - 4 * c;
  const toX = (x: number) => 140 + x * 24;
  const toY = (y: number) => 155 - y * 14;
  const pts = Array.from({length: 45}, (_, i) => {
    const x = -4.4 + i * 0.2;
    const y = x * x + b * x + c;
    return `${toX(x)},${toY(y)}`;
  }).join(' ');
  const root1 = D >= 0 ? (-b - Math.sqrt(D)) / 2 : null;
  const root2 = D >= 0 ? (-b + Math.sqrt(D)) / 2 : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 280 220" className="w-full max-w-[280px]" role="img" aria-label="Quadratic discriminant parabola">
          {[-4, -2, 2, 4].map((g) => (
            <line key={g} x1={toX(g)} y1="15" x2={toX(g)} y2="205" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {[-2, 2, 4, 6].map((g) => (
            <line key={g} x1="15" y1={toY(g)} x2="265" y2={toY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          <line x1="15" y1="155" x2="265" y2="155" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <line x1="140" y1="15" x2="140" y2="205" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
          <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={pts} />
          {root1 !== null && <circle cx={toX(root1)} cy={toY(0)} r="5" fill="#059669" />}
          {root2 !== null && <circle cx={toX(root2)} cy={toY(0)} r="5" fill="#059669" />}
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="quad-b">Coefficient b in x² + bx + c</label>
            <span className="font-mono tabular-nums">{b}</span>
          </div>
          <input id="quad-b" type="range" min={-4} max={4} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="quad-c">Constant c</label>
            <span className="font-mono tabular-nums">{c}</span>
          </div>
          <input id="quad-c" type="range" min={-3} max={5} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>Discriminant <span className="font-mono font-semibold">D = b² − 4c = {D}</span></div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            {D > 0
              ? `Two distinct real roots: x = ${root1!.toFixed(2)}, ${root2!.toFixed(2)}`
              : D === 0
              ? `Two equal real roots: x = ${root1!.toFixed(2)} (tangent to X-axis)`
              : 'No real roots (parabola stays strictly above X-axis)'}
          </div>
        </div>
      </div>
    </div>
  );
};

export const APSequenceVisualizer: React.FC = () => {
  const [a, setA] = useState(2);
  const [d, setD] = useState(3);
  const terms = Array.from({length: 6}, (_, k) => a + k * d);
  const sum = (6 / 2) * (2 * a + 5 * d);
  const maxVal = Math.max(...terms, 1);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-7 flex items-end justify-around gap-3 h-48 rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900/60">
        {terms.map((t, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
            <span className="font-mono text-[10px] tabular-nums text-stone-500">{t}</span>
            <div className="w-full max-w-[32px] rounded-t bg-emerald-700 dark:bg-emerald-500 transition-all" style={{height: `${Math.max(10, (Math.abs(t) / maxVal) * 105)}px`}} />
            <span className="font-mono text-[11px] text-stone-600 dark:text-stone-400">a{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="lg:col-span-5 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="ap-a">First term (a)</label>
            <span className="font-mono tabular-nums">{a}</span>
          </div>
          <input id="ap-a" type="range" min={1} max={10} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="ap-d">Common difference (d)</label>
            <span className="font-mono tabular-nums">{d}</span>
          </div>
          <input id="ap-d" type="range" min={1} max={8} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div><MathText text={`$a_n = ${a} + (n - 1)(${d})$`} /></div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            6th Term: <span className="font-mono font-semibold text-stone-900 dark:text-stone-100">{terms[5]}</span> · Sum S₆ = <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">{sum}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TrigHeightsVisualizer: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const dist = 30;
  const height = dist * Math.tan((deg * Math.PI) / 180);
  const topY = Math.max(25, 160 - height * 2.1);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 195" className="w-full max-w-[260px]" role="img" aria-label="Angle of elevation diagram">
          <line x1="25" y1="160" x2="225" y2="160" className="stroke-stone-400" strokeWidth="2" />
          <line x1="205" y1="160" x2="205" y2={topY} className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="4.5" />
          <line x1="45" y1="160" x2="205" y2={topY} stroke="#059669" strokeWidth="2" strokeDasharray="5 3" />
          <rect x="198" y="153" width="7" height="7" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1" />
          <circle cx="45" cy="160" r="4" fill="#059669" />
          <text x="72" y="150" className="fill-emerald-600 text-xs font-mono font-semibold">θ = {deg}°</text>
          <text x="125" y="176" textAnchor="middle" className="fill-stone-500 text-xs font-mono">Base = 30 m</text>
          <text x="212" y={(160 + topY) / 2} className="fill-amber-700 dark:fill-amber-400 text-[10px] font-mono">h={height.toFixed(1)}</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-4">
        <div className="flex gap-2">
          {[30, 45, 60].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setDeg(a)}
              className={`rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors ${
                deg === a
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              θ = {a}°
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>
            Tower Height: <MathText text={`$h = 30 \\tan ${deg}^\\circ \\approx ${height.toFixed(2)}\\text{ m}$`} />
          </div>
          <div className="text-xs text-stone-500">
            Line of sight = <span className="font-mono">{(30 / Math.cos((deg * Math.PI) / 180)).toFixed(2)} m</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DefiniteIntegralVisualizer: React.FC = () => {
  const [b, setB] = useState(2);
  const [nRects, setNRects] = useState(8);
  const toX = (x: number) => 40 + x * 68;
  const toY = (y: number) => 175 - y * 24;
  const exactArea = (b * b * b) / 3;
  const dx = b / nRects;
  const riemannArea = Array.from({length: nRects}, (_, i) => {
    const mid = (i + 0.5) * dx;
    return mid * mid * dx;
  }).reduce((acc, v) => acc + v, 0);

  const curvePts = Array.from({length: 28}, (_, i) => {
    const x = i * 0.1;
    return `${toX(x)},${toY(x * x)}`;
  }).join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 260 205" className="w-full max-w-[270px]" role="img" aria-label="Definite integral Riemann approximation">
          {[1, 2].map((gx) => (
            <line key={gx} x1={toX(gx)} y1="15" x2={toX(gx)} y2="185" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          {[2, 4, 6].map((gy) => (
            <line key={gy} x1="25" y1={toY(gy)} x2="245" y2={toY(gy)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          ))}
          <line x1="25" y1={toY(0)} x2="245" y2={toY(0)} className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
          <line x1={toX(0)} y1="15" x2={toX(0)} y2="185" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />

          {/* Midpoint Riemann Rectangles */}
          {Array.from({length: nRects}, (_, i) => {
            const xLeft = i * dx;
            const mid = xLeft + dx / 2;
            const hVal = mid * mid;
            const rectH = toY(0) - toY(hVal);
            return (
              <rect
                key={i}
                x={toX(xLeft)}
                y={toY(hVal)}
                width={Math.max(1, toX(xLeft + dx) - toX(xLeft))}
                height={rectH}
                fill="#059669"
                fillOpacity="0.22"
                stroke="#059669"
                strokeOpacity="0.55"
                strokeWidth="0.8"
              />
            );
          })}

          <polyline fill="none" className="stroke-stone-900 dark:stroke-stone-100" strokeWidth="2.5" points={curvePts} />
          <text x={toX(b)} y={toY(0) + 14} textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">
            b={b}
          </text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="int-b">Upper limit (b)</label>
            <span className="font-mono tabular-nums">{b.toFixed(2)}</span>
          </div>
          <input id="int-b" type="range" min={0.5} max={2.5} step={0.25} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="int-n">Riemann Strips (n)</label>
            <span className="font-mono tabular-nums">{nRects}</span>
          </div>
          <input id="int-n" type="range" min={2} max={32} step={2} value={nRects} onChange={(e) => setNRects(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-sm dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>
            Exact Integral: <MathText text={`$\\int_0^{${b}} x^2\\,dx = ${exactArea.toFixed(3)}$`} />
          </div>
          <div className="text-xs text-stone-600 dark:text-stone-400">
            Sum of {nRects} strips ≈ <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">{riemannArea.toFixed(3)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MatricesDetVisualizer: React.FC = () => {
  const [a, setA] = useState(2);
  const [d, setD] = useState(2);
  const [b, setB] = useState(1);
  const det = a * d - b * 1;

  // Map (0,0), (a, 1), (a+b, 1+d), (b, d) onto clean SVG grid
  const cx = 65;
  const cy = 125;
  const sc = 18;
  const p0 = `${cx},${cy}`;
  const p1 = `${cx + a * sc},${cy - 1 * sc}`;
  const p2 = `${cx + (a + b) * sc},${cy - (1 + d) * sc}`;
  const p3 = `${cx + b * sc},${cy - d * sc}`;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60 space-y-3">
        <svg viewBox="0 0 240 165" className="w-full max-w-[240px]" role="img" aria-label="Determinant as signed area scale factor">
          <line x1="20" y1={cy} x2="225" y2={cy} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
          <line x1={cx} y1="15" x2={cx} y2="150" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
          {/* Original Unit Square */}
          <rect x={cx} y={cy - sc} width={sc} height={sc} fill="none" stroke="#A8A29E" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Transformed Parallelogram */}
          <polygon
            points={`${p0} ${p1} ${p2} ${p3}`}
            fill={det === 0 ? '#E11D48' : '#059669'}
            fillOpacity="0.22"
            stroke={det === 0 ? '#E11D48' : '#059669'}
            strokeWidth="2"
          />
        </svg>
        <div className="rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm dark:border-stone-800 dark:bg-stone-900">
          <MathText text={`$A = \\begin{bmatrix} ${a} & ${b} \\\\ 1 & ${d} \\end{bmatrix}, \\quad |A| = ${det}$`} />
        </div>
      </div>
      <div className="lg:col-span-6 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="mat-a">Entry a₁₁</label>
            <span className="font-mono">{a}</span>
          </div>
          <input id="mat-a" type="range" min={-2} max={4} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="mat-b">Entry a₁₂</label>
            <span className="font-mono">{b}</span>
          </div>
          <input id="mat-b" type="range" min={-2} max={4} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="mat-d">Entry a₂₂</label>
            <span className="font-mono">{d}</span>
          </div>
          <input id="mat-d" type="range" min={-2} max={4} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs space-y-1 dark:border-stone-800 dark:bg-stone-900">
          <div>Shaded parallelogram area = <span className="font-mono font-semibold">|det(A)| = {Math.abs(det)}</span></div>
          <div className="font-semibold text-stone-900 dark:text-stone-100">
            {det === 0
              ? 'Singular Matrix (|A| = 0, area collapses to a line, A⁻¹ does not exist)'
              : 'Non-Singular Matrix (Invertible)'}
          </div>
        </div>
      </div>
    </div>
  );
};

export const LPPRegionVisualizer: React.FC = () => {
  const [c1, setC1] = useState(3);
  const [c2, setC2] = useState(4);
  const z40 = 4 * c1;
  const z04 = 4 * c2;
  const maxZ = Math.max(z40, z04);

  // Iso-profit line c1*x + c2*y = maxZ passes through optimal corner!
  const toX = (x: number) => 45 + x * 32;
  const toY = (y: number) => 170 - y * 32;
  const xAtY0 = maxZ / c1;
  const yAtX0 = maxZ / c2;

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-center">
      <div className="lg:col-span-6 flex justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <svg viewBox="0 0 250 210" className="w-full max-w-[260px]" role="img" aria-label="LPP feasible corner region with objective line">
          {[1, 2, 3, 4].map((g) => (
            <g key={g}>
              <line x1={toX(g)} y1="20" x2={toX(g)} y2="175" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
              <line x1="40" y1={toY(g)} x2="215" y2={toY(g)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
            </g>
          ))}
          <line x1="40" y1={toY(0)} x2="215" y2={toY(0)} className="stroke-stone-400" strokeWidth="1.5" />
          <line x1={toX(0)} y1="20" x2={toX(0)} y2="175" className="stroke-stone-400" strokeWidth="1.5" />

          {/* Feasible Region */}
          <polygon points={`${toX(0)},${toY(0)} ${toX(4)},${toY(0)} ${toX(0)},${toY(4)}`} fill="#D97706" fillOpacity="0.18" stroke="#D97706" strokeWidth="2" />

          {/* Optimal Iso-Profit Line */}
          <line
            x1={toX(0)}
            y1={toY(yAtX0)}
            x2={toX(xAtY0)}
            y2={toY(0)}
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="5 3"
          />

          <circle cx={toX(0)} cy={toY(0)} r="4.5" fill="#78716C" />
          <circle cx={toX(4)} cy={toY(0)} r="5.5" fill={z40 >= z04 ? '#059669' : '#D97706'} />
          <circle cx={toX(0)} cy={toY(4)} r="5.5" fill={z04 >= z40 ? '#059669' : '#D97706'} />
          <text x={toX(4) - 8} y={toY(0) + 15} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">(4,0)</text>
          <text x={toX(0) - 30} y={toY(4) + 4} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-mono">(0,4)</text>
        </svg>
      </div>
      <div className="lg:col-span-6 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="lpp-c1">x-weight in Z = ax + by</label>
            <span className="font-mono">{c1}</span>
          </div>
          <input id="lpp-c1" type="range" min={1} max={8} step={1} value={c1} onChange={(e) => setC1(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-stone-700 dark:text-stone-300">
            <label htmlFor="lpp-c2">y-weight in Z = ax + by</label>
            <span className="font-mono">{c2}</span>
          </div>
          <input id="lpp-c2" type="range" min={1} max={8} step={1} value={c2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-emerald-700 dark:accent-emerald-500" />
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs space-y-1 dark:border-stone-800 dark:bg-stone-900">
          <div><MathText text={`$Z = ${c1}x + ${c2}y$ subject to $x + y \\le 4, \\; x,y \\ge 0$`} /></div>
          <div className="text-stone-600 dark:text-stone-400 font-mono">
            Z(0,0)=0 · Z(4,0)={z40} · Z(0,4)={z04}
          </div>
          <div className="font-semibold text-emerald-700 dark:text-emerald-400">
            Max Z = {maxZ} at {z40 > z04 ? '(4, 0)' : z04 > z40 ? '(0, 4)' : 'Every point on segment (4,0)–(0,4)'}
          </div>
        </div>
      </div>
    </div>
  );
};
