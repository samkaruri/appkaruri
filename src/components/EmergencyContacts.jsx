import React from 'react';
import { EMERGENCY_CONTACTS } from '../data/floodData';

const TYPE_ICONS = {
  emergency: { icon: '🚨', color: '#ff3d3d' },
  county:    { icon: '🏛', color: '#00e5ff' },
  weather:   { icon: '🌦', color: '#0af0ff' },
  roads:     { icon: '🛣', color: '#ffaa00' },
  police:    { icon: '👮', color: '#0066ff' },
  environment:{ icon: '🌿', color: '#00e676' },
};

export default function EmergencyContacts() {
  return (
    <div style={styles.panel}>
      <div style={styles.panelTitle}>
        <span>📞</span> Emergency Contacts
      </div>
      <div style={styles.list}>
        {EMERGENCY_CONTACTS.map((c, i) => {
          const t = TYPE_ICONS[c.type];
          return (
            <a key={i} href={`tel:${c.number.replace(/\s/g,'')}`} style={styles.contact}>
              <span style={{ ...styles.contactIcon, background: `${t.color}15`, border: `1px solid ${t.color}33` }}>
                {t.icon}
              </span>
              <div style={styles.contactInfo}>
                <span style={styles.contactName}>{c.name}</span>
                <span style={{ ...styles.contactNumber, color: t.color }}>{c.number}</span>
              </div>
              <span style={styles.callArrow}>↗</span>
            </a>
          );
        })}
      </div>
      <div style={styles.note}>
        Tap any contact to call directly. Available 24/7.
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
  list: { display: 'flex', flexDirection: 'column', gap: 6 },
  contact: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 10px',
    borderRadius: 8,
    background: 'rgba(0,229,255,0.02)',
    border: '1px solid rgba(0,229,255,0.06)',
    textDecoration: 'none',
    transition: 'background 0.2s, border-color 0.2s',
    cursor: 'pointer',
  },
  contactIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    flexShrink: 0,
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    flex: 1,
  },
  contactName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    color: '#e8f4ff',
  },
  contactNumber: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
  },
  callArrow: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 12,
    color: 'rgba(0,229,255,0.3)',
  },
  note: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    textAlign: 'center',
    letterSpacing: '0.05em',
  },
};
