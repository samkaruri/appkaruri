import React from 'react';
import { NAIROBI_ZONES } from '../data/floodData';

export default function StatBar() {
  const counts = NAIROBI_ZONES.reduce((acc, z) => {
    acc[z.status] = (acc[z.status] || 0) + 1;
    return acc;
  }, {});

  const totalAffected = NAIROBI_ZONES
    .filter(z => z.status !== 'SAFE')
    .reduce((sum, z) => sum + z.population, 0);

  const stats = [
    { label: 'Critical Zones', value: counts.CRITICAL || 0, color: '#ff3d3d', suffix: '' },
    { label: 'Warning Zones', value: counts.WARNING || 0, color: '#ffaa00', suffix: '' },
    { label: 'Under Watch', value: counts.WATCH || 0, color: '#ff6d00', suffix: '' },
    { label: 'Safe Zones', value: counts.SAFE || 0, color: '#00e676', suffix: '' },
    { label: 'People at Risk', value: (totalAffected / 1000).toFixed(0), color: '#00e5ff', suffix: 'K' },
    { label: 'Avg Rainfall', value: Math.round(NAIROBI_ZONES.reduce((s,z)=>s+z.rainfall,0)/NAIROBI_ZONES.length), color: '#0af0ff', suffix: 'mm' },
  ];

  return (
    <div style={styles.bar}>
      {stats.map((s, i) => (
        <div key={i} style={styles.stat}>
          <span style={{ ...styles.value, color: s.color }}>
            {s.value}<span style={styles.suffix}>{s.suffix}</span>
          </span>
          <span style={styles.label}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  bar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: 1,
    background: 'rgba(0,229,255,0.05)',
    borderBottom: '1px solid rgba(0,229,255,0.08)',
    maxWidth: '100%',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '14px 8px',
    gap: 4,
    background: 'rgba(4,13,26,0.8)',
    borderRight: '1px solid rgba(0,229,255,0.05)',
    transition: 'background 0.2s',
  },
  value: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 1,
  },
  suffix: {
    fontSize: 12,
    opacity: 0.8,
    marginLeft: 1,
  },
  label: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 10,
    color: 'rgba(107,140,168,1)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    textAlign: 'center',
  },
};
