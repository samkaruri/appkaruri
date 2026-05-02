import React, { useState, useEffect } from 'react';

export default function Header({ criticalCount, lastSync }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logoGroup}>
          <div style={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M3 18 Q7 12 11 16 Q15 20 19 14 Q23 8 25 12" stroke="#00e5ff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <path d="M3 22 Q7 16 11 20 Q15 24 19 18 Q23 12 25 16" stroke="#0066ff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>
              <circle cx="7" cy="7" r="3" fill="none" stroke="#00e5ff" strokeWidth="1.5"/>
              <path d="M7 4 L7 2 M7 10 L7 12 M4 7 L2 7 M10 7 L12 7" stroke="#00e5ff" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div style={styles.appName}>AppKaruri</div>
            <div style={styles.tagline}>Nairobi Flood Intelligence</div>
          </div>
        </div>

        {/* Center alert */}
        {criticalCount > 0 && (
          <div style={styles.alertBadge}>
            <span style={styles.alertPulse} />
            <span style={styles.alertText}>
              {criticalCount} CRITICAL ZONE{criticalCount > 1 ? 'S' : ''}
            </span>
          </div>
        )}

        {/* Time & sync */}
        <div style={styles.rightGroup}>
          <div style={styles.syncDot} />
          <div style={styles.timeBlock}>
            <span style={styles.timeValue}>
              {time.toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            <span style={styles.timeLabel}>EAT · Live</span>
          </div>
        </div>
      </div>

      {/* Wave bar */}
      <div style={styles.waveBar}>
        <div style={styles.waveInner} />
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(4, 13, 26, 0.92)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(0, 229, 255, 0.1)',
  },
  inner: {
    maxWidth: 1400,
    margin: '0 auto',
    padding: '0 24px',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: 'rgba(0,229,255,0.08)',
    border: '1px solid rgba(0,229,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 18,
    color: '#e8f4ff',
    letterSpacing: '-0.02em',
  },
  tagline: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: 'rgba(0,229,255,0.6)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  alertBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(255,61,61,0.1)',
    border: '1px solid rgba(255,61,61,0.3)',
    borderRadius: 20,
    padding: '6px 16px',
    position: 'relative',
  },
  alertPulse: {
    display: 'inline-block',
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#ff3d3d',
    boxShadow: '0 0 0 0 rgba(255,61,61,0.5)',
    animation: 'pulse-ring 1.5s ease-out infinite',
  },
  alertText: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: '#ff3d3d',
    fontWeight: 700,
    letterSpacing: '0.1em',
  },
  rightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  syncDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#00e676',
    boxShadow: '0 0 8px #00e676',
    animation: 'blink 2s ease infinite',
  },
  timeBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  timeValue: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 14,
    color: '#e8f4ff',
    fontWeight: 700,
  },
  timeLabel: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: 'rgba(0,229,255,0.5)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  waveBar: {
    height: 2,
    overflow: 'hidden',
    background: 'transparent',
  },
  waveInner: {
    height: '100%',
    background: 'linear-gradient(90deg, transparent, #00e5ff, #0066ff, transparent)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 2s linear infinite',
  },
};
