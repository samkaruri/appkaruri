import React from 'react';
import { NAIROBI_ZONES } from '../data/floodData';

export default function RainfallChart() {
  const sorted = [...NAIROBI_ZONES].sort((a, b) => b.rainfall - a.rainfall).slice(0, 8);
  const maxRain = Math.max(...sorted.map(z => z.rainfall));

  const W = 520, H = 160, PAD = { top: 10, right: 10, bottom: 40, left: 36 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;
  const barW = chartW / sorted.length - 6;

  const getColor = (zone) => {
    if (zone.status === 'CRITICAL') return '#ff3d3d';
    if (zone.status === 'WARNING') return '#ffaa00';
    if (zone.status === 'WATCH') return '#ff6d00';
    return '#00e676';
  };

  return (
    <div style={styles.panel}>
      <div style={styles.panelTitle}>
        <span>🌧</span> Rainfall Intensity by Zone (mm)
      </div>
      <div style={{ overflowX: 'auto' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ minWidth: 300 }}>
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map(pct => {
            const y = PAD.top + chartH - (pct / 100) * chartH;
            const val = Math.round((pct / 100) * maxRain);
            return (
              <g key={pct}>
                <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
                  stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                <text x={PAD.left - 6} y={y + 4} fill="rgba(107,140,168,0.6)"
                  fontSize="9" textAnchor="end" fontFamily="Space Mono, monospace">{val}</text>
              </g>
            );
          })}

          {/* Bars */}
          {sorted.map((zone, i) => {
            const barH = (zone.rainfall / maxRain) * chartH;
            const x = PAD.left + i * (chartW / sorted.length) + 3;
            const y = PAD.top + chartH - barH;
            const color = getColor(zone);
            const shortName = zone.name.split(' ')[0];

            return (
              <g key={zone.id}>
                {/* Bar glow */}
                {zone.rainfall > 30 && (
                  <rect x={x} y={y} width={barW} height={barH}
                    fill={color} opacity="0.08" rx="3" />
                )}
                {/* Bar */}
                <rect x={x} y={y} width={barW} height={barH}
                  fill={`url(#grad-${zone.id})`} rx="3" opacity="0.9" />
                {/* Gradient def */}
                <defs>
                  <linearGradient id={`grad-${zone.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="1" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                {/* Value label */}
                <text x={x + barW / 2} y={y - 4} fill={color}
                  fontSize="9" textAnchor="middle" fontFamily="Space Mono, monospace"
                  fontWeight="700">
                  {zone.rainfall}
                </text>
                {/* Zone label */}
                <text x={x + barW / 2} y={H - 6} fill="rgba(107,140,168,0.7)"
                  fontSize="8.5" textAnchor="middle" fontFamily="Syne, sans-serif">
                  {shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

const styles = {
  panel: {
    background: 'rgba(7,15,32,0.8)',
    border: '1px solid rgba(0,229,255,0.1)',
    borderRadius: 12,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  panelTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: 'rgba(0,229,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
};
