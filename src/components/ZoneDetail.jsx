import React from 'react';
import { STATUS_CONFIG } from '../data/floodData';

export default function ZoneDetail({ zone, onClose }) {
  if (!zone) return null;
  const cfg = STATUS_CONFIG[zone.status];

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <div>
          <span style={{
            ...styles.badge,
            background: cfg.bg,
            color: cfg.color,
            border: `1px solid ${cfg.color}44`,
          }}>
            {cfg.icon} {zone.status}
          </span>
          <h2 style={styles.name}>{zone.name}</h2>
        </div>
        <button onClick={onClose} style={styles.closeBtn}>✕</button>
      </div>

      <p style={styles.desc}>{zone.description}</p>

      {/* Metrics grid */}
      <div style={styles.grid}>
        {[
          { label: 'Water Level', value: `${zone.waterLevel}%`, color: cfg.color },
          { label: 'Rainfall', value: `${zone.rainfall}mm`, color: '#00e5ff' },
          { label: 'River', value: zone.river, color: '#6b8ca8' },
          { label: 'Population', value: `${(zone.population/1000).toFixed(0)}K`, color: '#e8f4ff' },
          { label: 'Trend', value: zone.trend, color: zone.trend === 'rising' ? '#ff3d3d' : zone.trend === 'falling' ? '#00e676' : '#ffaa00' },
          { label: 'Last Update', value: zone.lastUpdate, color: '#6b8ca8' },
        ].map(m => (
          <div key={m.label} style={styles.metric}>
            <span style={styles.metricLabel}>{m.label}</span>
            <span style={{ ...styles.metricValue, color: m.color }}>{m.value}</span>
          </div>
        ))}
      </div>

      {/* Water level visual */}
      <div style={styles.levelWrap}>
        <div style={styles.levelLabel}>
          <span style={styles.levelText}>Water Level Gauge</span>
          <span style={{ color: cfg.color, fontFamily: "'Space Mono', monospace", fontSize: 12 }}>{zone.waterLevel}%</span>
        </div>
        <div style={styles.levelTrack}>
          <div style={{
            ...styles.levelFill,
            width: `${zone.waterLevel}%`,
            background: `linear-gradient(90deg, ${cfg.color}44, ${cfg.color})`,
            boxShadow: `0 0 12px ${cfg.color}44`,
          }} />
          {[25, 50, 75].map(mark => (
            <div key={mark} style={{ ...styles.levelMark, left: `${mark}%` }} />
          ))}
        </div>
        <div style={styles.levelScale}>
          <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
        </div>
      </div>

      {/* Advisory */}
      {zone.status === 'CRITICAL' && (
        <div style={styles.advisory}>
          <div style={styles.advisoryTitle}>⚠ EMERGENCY ADVISORY</div>
          <div style={styles.advisoryText}>
            Immediate evacuation recommended. Contact Nairobi County Disaster Management at <strong>020 2228411</strong>. Do not attempt to cross flooded roads or rivers.
          </div>
        </div>
      )}
      {zone.status === 'WARNING' && (
        <div style={{ ...styles.advisory, borderColor: 'rgba(255,170,0,0.3)', background: 'rgba(255,170,0,0.06)' }}>
          <div style={{ ...styles.advisoryTitle, color: '#ffaa00' }}>⚡ WARNING NOTICE</div>
          <div style={styles.advisoryText}>
            Prepare emergency kits. Monitor updates every 30 minutes. Be ready to evacuate on short notice.
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  panel: {
    background: 'rgba(7,15,32,0.95)',
    border: '1px solid rgba(0,229,255,0.12)',
    borderRadius: 12,
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    animation: 'slide-up 0.3s ease forwards',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  badge: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 4,
    letterSpacing: '0.06em',
    display: 'inline-block',
    marginBottom: 8,
  },
  name: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 20,
    color: '#e8f4ff',
  },
  closeBtn: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 6,
    color: '#6b8ca8',
    cursor: 'pointer',
    padding: '4px 10px',
    fontSize: 12,
    fontFamily: "'Space Mono', monospace",
  },
  desc: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    color: 'rgba(107,140,168,0.9)',
    lineHeight: 1.6,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8,
  },
  metric: {
    background: 'rgba(0,229,255,0.03)',
    border: '1px solid rgba(0,229,255,0.07)',
    borderRadius: 8,
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  metricLabel: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
  },
  metricValue: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 15,
    fontWeight: 700,
    textTransform: 'capitalize',
  },
  levelWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  levelLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelText: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: '#3a5570',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  levelTrack: {
    height: 12,
    background: 'rgba(255,255,255,0.04)',
    borderRadius: 6,
    overflow: 'hidden',
    position: 'relative',
  },
  levelFill: {
    height: '100%',
    borderRadius: 6,
    transition: 'width 1s ease',
  },
  levelMark: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    background: 'rgba(255,255,255,0.1)',
  },
  levelScale: {
    display: 'flex',
    justifyContent: 'space-between',
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
  },
  advisory: {
    background: 'rgba(255,61,61,0.06)',
    border: '1px solid rgba(255,61,61,0.3)',
    borderRadius: 8,
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  advisoryTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: '#ff3d3d',
    fontWeight: 700,
    letterSpacing: '0.1em',
  },
  advisoryText: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 12,
    color: 'rgba(232,244,255,0.7)',
    lineHeight: 1.6,
  },
};
