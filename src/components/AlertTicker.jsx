import React, { useState, useEffect, useRef } from 'react';

const ALERTS = [
  { id: 1, severity: 'CRITICAL', text: 'Flash flood warning issued for Korogocho — evacuate low-lying areas immediately', time: '14:32' },
  { id: 2, severity: 'CRITICAL', text: 'Mathare River has breached its banks at Mathare Valley junction — roads closed', time: '14:28' },
  { id: 3, severity: 'WARNING', text: 'Kenya Met Department forecasts 60–80mm additional rainfall in next 6 hours', time: '14:15' },
  { id: 4, severity: 'WARNING', text: 'Ngong River water level at 92% capacity — Mukuru residents on high alert', time: '14:02' },
  { id: 5, severity: 'INFO', text: 'Red Cross emergency teams deployed to Kibera and Mathare Valley', time: '13:55' },
  { id: 6, severity: 'WARNING', text: 'Mombasa Road near Industrial Area partially submerged — seek alternative routes', time: '13:44' },
  { id: 7, severity: 'INFO', text: 'Nairobi County opens 4 evacuation centres — Pumwani, City Stadium, Moi Girls, Karura Forest', time: '13:30' },
  { id: 8, severity: 'CRITICAL', text: 'Dandora Phase 1 & 2 residents urged to move to higher ground immediately', time: '13:22' },
];

const SEV_COLOR = {
  CRITICAL: '#ff3d3d',
  WARNING: '#ffaa00',
  INFO: '#00e5ff',
};

export default function AlertTicker() {
  const [activeAlert, setActiveAlert] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveAlert(prev => (prev + 1) % ALERTS.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const alert = ALERTS[activeAlert];
  const color = SEV_COLOR[alert.severity];

  return (
    <div style={styles.wrapper}>
      {/* Scrolling ticker */}
      <div style={styles.tickerBar}>
        <div style={{ ...styles.tickerTag, background: `${color}22`, color, border: `1px solid ${color}44` }}>
          {alert.severity}
        </div>
        <div style={styles.tickerScroll}>
          <span style={styles.tickerText} key={activeAlert}>
            ▶ {alert.text}
          </span>
        </div>
        <span style={styles.tickerTime}>{alert.time} EAT</span>
      </div>

      {/* Alert feed */}
      <div style={styles.feed}>
        <div style={styles.feedTitle}>
          <span style={styles.feedDot} />
          LIVE ALERT FEED
        </div>
        <div style={styles.feedList}>
          {ALERTS.map((a, i) => {
            const c = SEV_COLOR[a.severity];
            return (
              <div key={a.id} style={{
                ...styles.feedItem,
                borderLeftColor: c,
                background: i === activeAlert ? `${c}06` : 'transparent',
              }}>
                <div style={styles.feedTop}>
                  <span style={{ ...styles.feedSev, color: c }}>{a.severity}</span>
                  <span style={styles.feedTime}>{a.time}</span>
                </div>
                <p style={styles.feedText}>{a.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  tickerBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'rgba(7,15,32,0.9)',
    border: '1px solid rgba(0,229,255,0.1)',
    borderRadius: 8,
    padding: '8px 14px',
    overflow: 'hidden',
  },
  tickerTag: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 4,
    letterSpacing: '0.08em',
    flexShrink: 0,
  },
  tickerScroll: {
    flex: 1,
    overflow: 'hidden',
  },
  tickerText: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 12,
    color: '#e8f4ff',
    display: 'block',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    animation: 'slide-up 0.4s ease forwards',
  },
  tickerTime: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    flexShrink: 0,
  },
  feed: {
    background: 'rgba(7,15,32,0.8)',
    border: '1px solid rgba(0,229,255,0.1)',
    borderRadius: 12,
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  feedTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: 'rgba(0,229,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  feedDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#00e676',
    boxShadow: '0 0 6px #00e676',
    display: 'inline-block',
    animation: 'blink 2s ease infinite',
  },
  feedList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    maxHeight: 320,
    overflowY: 'auto',
  },
  feedItem: {
    borderLeft: '2px solid',
    paddingLeft: 10,
    paddingTop: 4,
    paddingBottom: 4,
    borderRadius: '0 6px 6px 0',
    transition: 'background 0.3s',
  },
  feedTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  feedSev: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.08em',
  },
  feedTime: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
  },
  feedText: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 11,
    color: 'rgba(232,244,255,0.7)',
    lineHeight: 1.5,
  },
};
