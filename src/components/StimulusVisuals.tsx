import React, { useState } from 'react';
import { DailyRiceRecord, StimulusVisualType } from '../types';

interface StimulusVisualsProps {
  visualType: StimulusVisualType;
  caption?: string;
  chartData?: DailyRiceRecord[];
}

/**
 * Ilustrasi Papan Berpetak 6 x 6 untuk TEKS 2
 * Hanya menampilkan informasi yang diberikan di stimulus (tidak membocorkan jawaban).
 */
const GridBoardVisual: React.FC = () => {
  const row1 = ['1', '2', '4', '8', '16', '32'];
  const row2 = ['64', '...', '...', '...', '...', '...'];

  return (
    <div className="mt-4 overflow-x-auto thin-scroll">
      <div className="min-w-[300px] rounded-xl border border-blue-200 bg-white p-3">
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono tabular-nums">
          <div className="p-1.5 font-sans font-semibold text-slate-400"></div>
          {[1, 2, 3, 4, 5, 6].map((col) => (
            <div key={col} className="p-1 font-sans text-[11px] font-semibold text-blue-700">
              P{col}
            </div>
          ))}

          {/* Baris 1 */}
          <div className="p-1.5 font-sans text-[11px] font-semibold text-slate-600 flex items-center justify-center">
            B1
          </div>
          {row1.map((val, idx) => (
            <div
              key={`r1-${idx}`}
              className="py-2 px-1 rounded-md border border-blue-200 bg-blue-50/80 font-bold text-blue-900"
            >
              {val}
            </div>
          ))}

          {/* Baris 2 */}
          <div className="p-1.5 font-sans text-[11px] font-semibold text-slate-600 flex items-center justify-center">
            B2
          </div>
          {row2.map((val, idx) => (
            <div
              key={`r2-${idx}`}
              className={`py-2 px-1 rounded-md border ${
                idx === 0
                  ? 'border-cyan-300 bg-cyan-50 font-bold text-cyan-900'
                  : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
              }`}
            >
              {val}
            </div>
          ))}

          {/* Baris 3-5 ringkas */}
          <div className="p-1 font-sans text-[11px] font-medium text-slate-400 flex items-center justify-center">
            ⋮
          </div>
          {[1, 2, 3, 4, 5, 6].map((col) => (
            <div
              key={`dots-${col}`}
              className="py-1 text-slate-300 flex items-center justify-center"
            >
              ⋮
            </div>
          ))}

          {/* Baris 6 */}
          <div className="p-1.5 font-sans text-[11px] font-semibold text-slate-600 flex items-center justify-center">
            B6
          </div>
          {[1, 2, 3, 4, 5, 6].map((col) => (
            <div
              key={`r6-${col}`}
              className="py-2 px-1 rounded-md border border-dashed border-slate-300 bg-slate-50 text-slate-400"
            >
              ?
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Diagram Geometri Proyeksi Lampu Dinding untuk TEKS 3
 * Mempertahankan struktur visual PDF asli (dinding, lantai, lampu, meja segitiga ABC,
 * bayangan A'B'C', alas patung) dengan angka baru yang konsisten (5 m, 1,2 m, 2,0 m).
 */
const LampShadowVisual: React.FC = () => {
  return (
    <div className="mt-4 rounded-xl border border-blue-200 bg-white p-3 sm:p-4">
      <svg
        viewBox="0 0 540 280"
        className="w-full h-auto max-h-[300px]"
        role="img"
        aria-label="Diagram proyeksi lampu sorot dinding setinggi 5 meter, meja segitiga ABC dengan sisi AB 1,2 meter menempel dinding, bayangan A'B' sepanjang 2,0 meter di lantai, serta alas patung di depan lampu."
      >
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#facc15" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tableGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="rayFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#f8fafc" />
          </linearGradient>
        </defs>

        {/* Background floor & wall perspective */}
        <polygon points="36,36 168,18 168,195 36,245" fill="url(#wallGrad)" stroke="#64748b" strokeWidth="1.5" />
        <polygon points="36,245 168,195 510,195 385,260" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />

        {/* Wall height guide line */}
        <line x1="168" y1="18" x2="168" y2="195" stroke="#475569" strokeWidth="2" />
        <line x1="168" y1="195" x2="510" y2="195" stroke="#475569" strokeWidth="2" />

        {/* Vertical height dimension 5 m */}
        <line x1="182" y1="52" x2="182" y2="195" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="178" y1="52" x2="186" y2="52" stroke="#2563eb" strokeWidth="1.2" />
        <line x1="178" y1="195" x2="186" y2="195" stroke="#2563eb" strokeWidth="1.2" />
        <text x="191" y="128" fill="#1d4ed8" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          5 m
        </text>

        {/* Decorative gallery frame on wall (mirroring 'lukisan' in PDF) */}
        <polygon points="56,92 108,82 108,122 56,133" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1" />
        <text x="64" y="112" fill="#2563eb" fontSize="8.5" fontWeight="600" opacity="0.8">
          lukisan
        </text>

        {/* Light cone rays from Lamp L(110, 52) to floor shadow A'B'C' */}
        <polygon points="110,52 60,242 184,205 162,250" fill="url(#rayFill)" />

        {/* Projection rays */}
        <line x1="110" y1="52" x2="60" y2="242" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="110" y1="52" x2="184" y2="205" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="110" y1="52" x2="162" y2="250" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Shadow triangle A'B'C' on floor */}
        <polygon
          points="60,242 184,205 162,250"
          fill="#94a3b8"
          fillOpacity="0.45"
          stroke="#334155"
          strokeWidth="1.5"
        />

        {/* Triangular Table ABC attached to wall */}
        <polygon
          points="79,165 154,143 141,182"
          fill="url(#tableGrad)"
          stroke="#9a3412"
          strokeWidth="1.6"
        />

        {/* Side AB emphasis */}
        <line x1="79" y1="165" x2="154" y2="143" stroke="#7c2d12" strokeWidth="2.4" />
        {/* Side A'B' emphasis */}
        <line x1="60" y1="242" x2="184" y2="205" stroke="#0f172a" strokeWidth="2.4" />

        {/* Vertices dots */}
        {[
          { x: 79, y: 165, label: 'A', dx: -14, dy: -2 },
          { x: 154, y: 143, label: 'B', dx: 6, dy: -4 },
          { x: 141, y: 182, label: 'C', dx: -2, dy: 14 },
          { x: 60, y: 242, label: "A'", dx: -16, dy: 4 },
          { x: 184, y: 205, label: "B'", dx: 6, dy: 4 },
          { x: 162, y: 250, label: "C'", dx: 6, dy: 10 },
        ].map((pt) => (
          <g key={pt.label}>
            <circle cx={pt.x} cy={pt.y} r="3" fill="#0f172a" />
            <text
              x={pt.x + pt.dx}
              y={pt.y + pt.dy}
              fill="#0f172a"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {pt.label}
            </text>
          </g>
        ))}

        {/* Labels for AB and A'B' */}
        <rect x="86" y="132" width="60" height="17" rx="4" fill="#fff7ed" stroke="#fb923c" strokeWidth="0.9" />
        <text x="116" y="144" textAnchor="middle" fill="#9a3412" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          AB = 1,2 m
        </text>

        <rect x="92" y="253" width="68" height="18" rx="4" fill="#f8fafc" stroke="#64748b" strokeWidth="0.9" />
        <text x="126" y="265" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          A&apos;B&apos; = 2,0 m
        </text>

        {/* Lamp bulb at L */}
        <circle cx="110" cy="52" r="22" fill="url(#lampGlow)" />
        <circle cx="110" cy="52" r="6" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        <rect x="104" y="42" width="12" height="5" rx="1.5" fill="#475569" />
        <text x="124" y="48" fill="#0f172a" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Lampu (5 m)
        </text>

        {/* Pedestal / Alas Patung in front of lamp (x distance 3 m) */}
        <g>
          {/* Distance dashed arrow from wall base (168,195) to pedestal (340,195) */}
          <line x1="168" y1="184" x2="320" y2="184" stroke="#0891b2" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="168" y1="179" x2="168" y2="189" stroke="#0891b2" strokeWidth="1.3" />
          <line x1="320" y1="179" x2="320" y2="189" stroke="#0891b2" strokeWidth="1.3" />
          <text x="244" y="174" textAnchor="middle" fill="#0e7490" fontSize="10" fontWeight="700">
            jarak depan lampu
          </text>

          {/* 3D Cylinder-like pedestal */}
          <ellipse cx="342" cy="195" rx="17" ry="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.4" />
          <rect x="325" y="160" width="34" height="35" fill="#e2e8f0" stroke="none" />
          <line x1="325" y1="160" x2="325" y2="195" stroke="#334155" strokeWidth="1.4" />
          <line x1="359" y1="160" x2="359" y2="195" stroke="#334155" strokeWidth="1.4" />
          <ellipse cx="342" cy="160" rx="17" ry="6" fill="#f8fafc" stroke="#334155" strokeWidth="1.4" />
          {/* Dashed silhouette for statue hint */}
          <path
            d="M342,115 C348,115 350,125 346,132 L350,158 L334,158 L338,132 C334,125 336,115 342,115 Z"
            fill="#bae6fd"
            fillOpacity="0.45"
            stroke="#0284c7"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text x="369" y="178" fill="#334155" fontSize="10.5" fontWeight="600">
            alas patung
          </text>
          <text x="369" y="139" fill="#0284c7" fontSize="10" fontWeight="600">
            (posisi patung)
          </text>
        </g>

        {/* Structural text labels */}
        <text x="176" y="29" fill="#475569" fontSize="10.5" fontWeight="600">
          dinding
        </text>
        <text x="455" y="189" fill="#475569" fontSize="10.5" fontWeight="600">
          lantai
        </text>
      </svg>
    </div>
  );
};

/**
 * Interactive SVG Line Chart for TEKS 4 (mirroring PDF style).
 * Blue line with diamond markers = Pasokan
 * Coral-Red line with square markers = Terjual
 */
const SupplySalesChart: React.FC<{ data: DailyRiceRecord[] }> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 540;
  const height = 232;
  const padLeft = 38;
  const padRight = 22;
  const padTop = 18;
  const padBottom = 34;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const yMax = 20;
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

  const getX = (i: number) =>
    padLeft + (data.length > 1 ? (i / (data.length - 1)) * chartW : chartW / 2);
  const getY = (val: number) => padTop + chartH - (val / yMax) * chartH;

  const pasokanPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.pasokan).toFixed(1)}`)
    .join(' ');
  const terjualPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.terjual).toFixed(1)}`)
    .join(' ');

  const active = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="mt-4 rounded-xl border border-blue-200 bg-white p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
        <span className="text-xs font-semibold text-slate-600">
          Satuan: kuintal per hari
        </span>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-blue-700">
            <span className="w-2.5 h-2.5 rotate-45 bg-blue-600 inline-block" aria-hidden="true" />
            Pasokan
          </span>
          <span className="inline-flex items-center gap-1.5 text-rose-700">
            <span className="w-2.5 h-2.5 bg-rose-600 inline-block" aria-hidden="true" />
            Terjual
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label="Diagram garis pasokan dan penjualan beras premium Senin sampai Minggu dalam kuintal."
      >
        {/* Horizontal Gridlines & Y Labels */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#475569' : '#e2e8f0'}
                strokeWidth={tick === 0 ? 1.4 : 1}
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="#475569"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Vertical subtle hover guide */}
        {hoveredIdx !== null && (
          <line
            x1={getX(hoveredIdx)}
            y1={padTop}
            x2={getX(hoveredIdx)}
            y2={padTop + chartH}
            stroke="#94a3b8"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        )}

        {/* Lines */}
        <path
          d={pasokanPath}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={terjualPath}
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Data markers & hit areas */}
        {data.map((d, i) => {
          const cx = getX(i);
          const py = getY(d.pasokan);
          const ty = getY(d.terjual);
          const isActive = hoveredIdx === i;

          return (
            <g
              key={d.day}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(isActive ? null : i)}
              role="button"
              tabIndex={0}
              aria-label={`${d.day}: Pasokan ${d.pasokan} kuintal, Terjual ${d.terjual} kuintal`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setHoveredIdx(isActive ? null : i);
                }
              }}
            >
              {/* Invisible wide touch hit column */}
              <rect
                x={cx - chartW / (data.length * 2)}
                y={padTop}
                width={chartW / data.length}
                height={chartH + 28}
                fill="transparent"
              />

              {/* X-axis label */}
              <text
                x={cx}
                y={height - 16}
                textAnchor="middle"
                fill={isActive ? '#1d4ed8' : '#334155'}
                fontSize="11"
                fontWeight={isActive ? '700' : '500'}
                fontFamily="DM Sans, sans-serif"
              >
                {d.day}
              </text>

              {/* Blue Diamond Marker (Pasokan) */}
              <polygon
                points={`${cx},${py - (isActive ? 7 : 5.5)} ${cx + (isActive ? 7 : 5.5)},${py} ${cx},${py + (isActive ? 7 : 5.5)} ${cx - (isActive ? 7 : 5.5)},${py}`}
                fill="#2563eb"
                stroke="#ffffff"
                strokeWidth="1.5"
              />

              {/* Red Square Marker (Terjual) */}
              <rect
                x={cx - (isActive ? 5.5 : 4.5)}
                y={ty - (isActive ? 5.5 : 4.5)}
                width={isActive ? 11 : 9}
                height={isActive ? 11 : 9}
                fill="#dc2626"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      {/* Live readout strip so touch users on phones read values clearly */}
      <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        {active ? (
          <div className="flex flex-wrap items-center gap-3 font-medium text-slate-800">
            <span className="font-bold text-slate-900">{active.day}:</span>
            <span className="font-mono tabular-nums text-blue-700">
              Pasokan {active.pasokan} kuintal
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono tabular-nums text-rose-700">
              Terjual {active.terjual} kuintal
            </span>
          </div>
        ) : (
          <span className="text-slate-500">
            Arahkan kursor atau ketuk salah satu hari untuk membaca nilai titik.
          </span>
        )}
      </div>

      {/* Compact accessible summary table beneath chart for mobile zero-zoom reading */}
      <div className="mt-3 overflow-x-auto thin-scroll">
        <table className="w-full text-[11px] font-mono tabular-nums border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-y border-slate-200">
              <th className="py-1.5 px-2 text-left font-sans font-semibold">Hari</th>
              {data.map((d) => (
                <th key={d.day} className="py-1.5 px-1.5 text-center font-sans font-semibold">
                  {d.day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-1.5 px-2 font-sans font-semibold text-blue-700">Pasokan</td>
              {data.map((d) => (
                <td key={`p-${d.day}`} className="py-1.5 px-1.5 text-center text-slate-800">
                  {d.pasokan}
                </td>
              ))}
            </tr>
            <tr className="border-b border-slate-200">
              <td className="py-1.5 px-2 font-sans font-semibold text-rose-700">Terjual</td>
              {data.map((d) => (
                <td key={`t-${d.day}`} className="py-1.5 px-1.5 text-center text-slate-800">
                  {d.terjual}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const StimulusVisuals: React.FC<StimulusVisualsProps> = ({
  visualType,
  caption,
  chartData,
}) => {
  if (visualType === 'none') return null;

  return (
    <figure className="mt-3">
      {visualType === 'grid_board' && <GridBoardVisual />}
      {visualType === 'lamp_shadow' && <LampShadowVisual />}
      {visualType === 'supply_sales_chart' && chartData && <SupplySalesChart data={chartData} />}
      {caption && (
        <figcaption className="mt-2 text-xs text-slate-500 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
