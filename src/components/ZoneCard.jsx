import React from 'react';
import { STATUS_CONFIG } from '../data/floodData';

export default function ZoneCard({ zone, isSelected, onClick }) {
  const cfg = STATUS_CONFIG[zone.status];
  const trendIcon = zone.trend === 'rising' ? '↑' : zone.trend === 'falling' ? '↓' : '→';
  const trendColor = zone.trend === 'rising' ? '#ff3d3d' : zone.trend === 'falling' ? '#00e676' : '#ffaa00';

  return (
    <div onClick={onClick} style={{
      ...styles.card,
      borderColor: isSelected ? cfg.color : 'rgba(0,229,255,0.08)',
      background: isSelected ? `${cfg.color}0a` : 'rgba(7,15,32,0.8)',
      cursor: 'pointer',
    }}>
      {/* Status badge */}
      <div style={styles.topRow}>
        <span style={{
          ...styles.badge,
          background: cfg.bg,
          color: cfg.color,
          border: `1px solid ${cfg.color}44`,
        }}>
          {cfg.icon} {zone.status}
        </span>
        <span style={{ ...styles.trend, color: trendColor }}>
          {trendIcon} {zone.trend}
        </span>
      </div>

      {/* Zone name */}
      <div style={styles.zoneName}>{zone.name}</div>

      {/* Water level bar */}
      <div style={styles.barWrap}>
        <div style={styles.barLabel}>
          <span>Water Level</span>
          <span style={{ color: cfg.color, fontFamily: "'Space Mono', monospace" }}>{zone.waterLevel}%</span>
        </div>
        <div style={styles.barTrack}>
          <div style={{
            ...styles.barFill,
            width: `${zone.waterLevel}%`,
            background: `linear-gradient(90deg, ${cfg.color}88, ${cfg.color})`,
            boxShadow: zone.waterLevel > 70 ? `0 0 8px ${cfg.color}66` : 'none',
          }} />
        </div>
      </div>

      {/* Meta */}
      <div style={styles.meta}>
        <span style={styles.metaItem}>
          <span style={styles.metaIcon}>🌧</span> {zone.rainfall}mm
        </span>
        <span style={styles.metaItem}>
          <span style={styles.metaIcon}>🏘</span> {(zone.population / 1000).toFixed(0)}K
        </span>
        <span style={styles.metaTime}>{zone.lastUpdate}</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid',
    borderRadius: 10,
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 4,
    letterSpacing: '0.06em',
  },
  trend: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    textTransform: 'capitalize',
    letterSpacing: '0.05em',
  },
  zoneName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 14,
    fontWeight: 700,
    color: '#e8f4ff',
    lineHeight: 1.2,
  },
  barWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
  },
  barLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: 'rgba(107,140,168,0.8)',
  },
  barTrack: {
    height: 4,
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.6s ease',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  metaItem: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: 'rgba(107,140,168,0.8)',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  metaIcon: { fontSize: 10 },
  metaTime: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: 'rgba(107,140,168,0.5)',
    marginLeft: 'auto',
  },
};
