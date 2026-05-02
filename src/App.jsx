import React, { useState } from 'react';
import Header from './components/Header';
import StatBar from './components/StatBar';
import FloodMap from './components/FloodMap';
import ZoneList from './components/ZoneList';
import ZoneDetail from './components/ZoneDetail';
import RiverGauges from './components/RiverGauges';
import EmergencyContacts from './components/EmergencyContacts';
import AlertTicker from './components/AlertTicker';
import RainfallChart from './components/RainfallChart';
import WeatherForecast from './components/WeatherForecast';
import { NAIROBI_ZONES } from './data/floodData';

export default function App() {
  const [selectedZone, setSelectedZone] = useState(null);
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'alerts' | 'weather'

  const criticalCount = NAIROBI_ZONES.filter(z => z.status === 'CRITICAL').length;

  const handleSelectZone = (zone) => {
    setSelectedZone(prev => prev?.id === zone.id ? null : zone);
  };

  return (
    <div style={styles.app}>
      <Header criticalCount={criticalCount} />
      <StatBar />

      {/* Mobile tab nav */}
      <div style={styles.mobileNav}>
        {[
          { id: 'map', label: '🗺 Map' },
          { id: 'alerts', label: '🚨 Alerts' },
          { id: 'weather', label: '🌧 Weather' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.mobileTab,
              borderBottom: activeTab === tab.id ? '2px solid #00e5ff' : '2px solid transparent',
              color: activeTab === tab.id ? '#00e5ff' : '#3a5570',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main style={styles.main}>
        {/* LEFT: Zone list */}
        <aside style={{ ...styles.sidebar, display: activeTab === 'map' || window.innerWidth > 1024 ? 'flex' : 'none' }}>
          <div style={styles.sidebarInner}>
            <ZoneList selectedZone={selectedZone} onSelectZone={handleSelectZone} />
          </div>
        </aside>

        {/* CENTER: Map + detail */}
        <section style={{ ...styles.center, display: (activeTab === 'map' || window.innerWidth > 768) ? 'flex' : 'none' }}>
          <div style={styles.mapContainer}>
            <FloodMap selectedZone={selectedZone} onSelectZone={handleSelectZone} />
          </div>
          {selectedZone && (
            <ZoneDetail zone={selectedZone} onClose={() => setSelectedZone(null)} />
          )}
        </section>

        {/* RIGHT: Panels */}
        <aside style={{ ...styles.rightPanel, display: (activeTab === 'alerts' || activeTab === 'weather' || window.innerWidth > 1280) ? 'flex' : 'none' }}>
          {(activeTab === 'alerts' || window.innerWidth > 1280) && (
            <>
              <AlertTicker />
              <RainfallChart />
            </>
          )}
          {(activeTab === 'weather' || window.innerWidth > 1280) && (
            <>
              <WeatherForecast />
              <RiverGauges />
              <EmergencyContacts />
            </>
          )}
        </aside>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <span>AppKaruri © 2026 · Nairobi County Flood Intelligence</span>
        <span style={styles.footerDivider}>·</span>
        <span>Data refreshes every 2 minutes</span>
        <span style={styles.footerDivider}>·</span>
        <span>Built for Nairobi County Residents</span>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-deep)',
  },
  mobileNav: {
    display: 'flex',
    borderBottom: '1px solid rgba(0,229,255,0.08)',
    background: 'rgba(4,13,26,0.9)',
  },
  mobileTab: {
    flex: 1,
    padding: '12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    letterSpacing: '0.05em',
    transition: 'color 0.2s, border-color 0.2s',
  },
  main: {
    flex: 1,
    display: 'flex',
    gap: 0,
    overflow: 'hidden',
    maxWidth: '100vw',
  },
  sidebar: {
    width: 300,
    minWidth: 280,
    borderRight: '1px solid rgba(0,229,255,0.08)',
    background: 'rgba(4,13,26,0.6)',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  sidebarInner: {
    padding: '14px',
    height: '100%',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  center: {
    flex: 1,
    flexDirection: 'column',
    gap: 12,
    padding: '14px',
    overflow: 'auto',
    minWidth: 0,
  },
  mapContainer: {
    flex: 1,
    minHeight: 400,
    borderRadius: 12,
    overflow: 'hidden',
  },
  rightPanel: {
    width: 320,
    minWidth: 300,
    borderLeft: '1px solid rgba(0,229,255,0.08)',
    background: 'rgba(4,13,26,0.6)',
    flexDirection: 'column',
    gap: 12,
    padding: '14px',
    overflowY: 'auto',
  },
  footer: {
    borderTop: '1px solid rgba(0,229,255,0.06)',
    padding: '10px 24px',
    display: 'flex',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    letterSpacing: '0.06em',
  },
  footerDivider: {
    color: 'rgba(0,229,255,0.2)',
  },
};
