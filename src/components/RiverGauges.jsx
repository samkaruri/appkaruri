import React from 'react';
import { RIVER_GAUGES, STATUS_CONFIG } from '../data/floodData';

export default function RiverGauges() {
  return (
    <div style={styles.panel}>
      <div style={styles.panelTitle}>
        <span style={styles.titleIcon}>〰</span> River Gauge Readings
      </div>
      <div style={styles.list}>
        {RIVER_GAUGES.map((g, i) => {
          const cfg = STATUS_CONFIG[g.status];
          const pct = Math.min((g.level / g.capacity) * 100, 100);
          return (
            <div key={i} style={styles.row}>
              <div style={styles.rowTop}>
                <span style={styles.gaugeName}>{g.name}</span>
                <span style={{ ...styles.gaugeBadge, color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}33` }}>
                  {g.status}
                </span>
              </div>
              <div style={styles.levels}>
                <span style={{ color: cfg.color, fontFamily: "'Space Mono',monospace", fontSize: 11 }}>
                  {g.level}m
                </span>
                <span style={styles.capacity}>/ {g.capacity}m capacity</span>
              </div>
              <div style={styles.track}>
                <div style={{
                  ...styles.fill,
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, ${cfg.color}66, ${cfg.color})`,
                  boxShadow: pct > 80 ? `0 0 8px ${cfg.color}55` : 'none',
                }} />
              </div>
            </div>
          );
        })}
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
    gap: 14,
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
  titleIcon: { fontSize: 14, color: '#00e5ff' },
  list: { display: 'flex', flexDirection: 'column', gap: 12 },
  row: { display: 'flex', flexDirection: 'column', gap: 5 },
  rowTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  gaugeName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    color: '#e8f4ff',
  },
  gaugeBadge: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    fontWeight: 700,
    padding: '2px 7px',
    borderRadius: 4,
    letterSpacing: '0.08em',
  },
  levels: { display: 'flex', alignItems: 'baseline', gap: 4 },
  capacity: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
  },
  track: {
    height: 4,
    background: 'rgba(255,255,255,0.05)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.8s ease',
  },
};
