import React from 'react';

const FORECAST = [
  { day: 'Today',  icon: '⛈', high: 22, low: 14, rain: 85, wind: 18, desc: 'Heavy storms' },
  { day: 'Wed',    icon: '🌧', high: 20, low: 13, rain: 75, wind: 14, desc: 'Heavy rain' },
  { day: 'Thu',    icon: '🌦', high: 21, low: 14, rain: 55, wind: 11, desc: 'Showers' },
  { day: 'Fri',    icon: '⛅', high: 23, low: 15, rain: 30, wind: 9,  desc: 'Partly cloudy' },
  { day: 'Sat',    icon: '🌤', high: 25, low: 16, rain: 15, wind: 7,  desc: 'Mostly sunny' },
];

export default function WeatherForecast() {
  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <div style={styles.title}>
          <span>🌡</span> Nairobi Weather Forecast
        </div>
        <span style={styles.source}>KMD Data</span>
      </div>

      {/* Current conditions */}
      <div style={styles.current}>
        <div style={styles.currentMain}>
          <span style={styles.currentIcon}>⛈</span>
          <div>
            <div style={styles.currentTemp}>22°C</div>
            <div style={styles.currentDesc}>Heavy Thunderstorms</div>
          </div>
        </div>
        <div style={styles.currentMeta}>
          <div style={styles.metaChip}>
            <span style={styles.metaLabel}>Humidity</span>
            <span style={styles.metaVal}>94%</span>
          </div>
          <div style={styles.metaChip}>
            <span style={styles.metaLabel}>Wind</span>
            <span style={styles.metaVal}>18 km/h</span>
          </div>
          <div style={styles.metaChip}>
            <span style={styles.metaLabel}>Pressure</span>
            <span style={styles.metaVal}>1008 hPa</span>
          </div>
          <div style={styles.metaChip}>
            <span style={styles.metaLabel}>Visibility</span>
            <span style={styles.metaVal}>3.2 km</span>
          </div>
        </div>
      </div>

      {/* 5-day forecast */}
      <div style={styles.days}>
        {FORECAST.map((day, i) => (
          <div key={i} style={{
            ...styles.day,
            background: i === 0 ? 'rgba(0,229,255,0.05)' : 'transparent',
            borderColor: i === 0 ? 'rgba(0,229,255,0.15)' : 'rgba(0,229,255,0.05)',
          }}>
            <span style={{ ...styles.dayName, color: i === 0 ? '#00e5ff' : '#6b8ca8' }}>{day.day}</span>
            <span style={styles.dayIcon}>{day.icon}</span>
            <span style={styles.dayDesc}>{day.desc}</span>
            <div style={styles.dayTemps}>
              <span style={styles.tempHigh}>{day.high}°</span>
              <span style={styles.tempLow}>{day.low}°</span>
            </div>
            <div style={styles.rainRow}>
              <span style={styles.rainIcon}>💧</span>
              <div style={styles.rainTrack}>
                <div style={{
                  ...styles.rainFill,
                  width: `${day.rain}%`,
                  background: day.rain > 60 ? '#0066ff' : day.rain > 30 ? '#00a8cc' : '#00e5ff',
                }} />
              </div>
              <span style={styles.rainPct}>{day.rain}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Flood risk forecast */}
      <div style={styles.riskBanner}>
        <span style={styles.riskIcon}>⚠</span>
        <div>
          <div style={styles.riskTitle}>ELEVATED FLOOD RISK: Next 48 Hours</div>
          <div style={styles.riskText}>Cumulative rainfall expected to exceed 120mm. All low-lying areas remain at risk.</div>
        </div>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: 'rgba(0,229,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  source: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    letterSpacing: '0.06em',
  },
  current: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    padding: '12px',
    background: 'rgba(0,229,255,0.03)',
    borderRadius: 8,
    border: '1px solid rgba(0,229,255,0.07)',
  },
  currentMain: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  currentIcon: { fontSize: 36 },
  currentTemp: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 28,
    fontWeight: 800,
    color: '#e8f4ff',
    lineHeight: 1,
  },
  currentDesc: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: '#6b8ca8',
    marginTop: 4,
  },
  currentMeta: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 6,
  },
  metaChip: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    padding: '5px 8px',
    background: 'rgba(0,0,0,0.2)',
    borderRadius: 6,
    border: '1px solid rgba(0,229,255,0.06)',
  },
  metaLabel: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 8,
    color: '#3a5570',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  metaVal: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: '#00e5ff',
    fontWeight: 700,
  },
  days: {
    display: 'flex',
    gap: 6,
    overflowX: 'auto',
  },
  day: {
    flex: '1 0 80px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    padding: '10px 6px',
    borderRadius: 8,
    border: '1px solid',
  },
  dayName: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.06em',
  },
  dayIcon: { fontSize: 20 },
  dayDesc: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 9,
    color: '#6b8ca8',
    textAlign: 'center',
    lineHeight: 1.3,
  },
  dayTemps: {
    display: 'flex',
    gap: 4,
  },
  tempHigh: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    color: '#e8f4ff',
  },
  tempLow: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: '#3a5570',
  },
  rainRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 3,
    width: '100%',
  },
  rainIcon: { fontSize: 9 },
  rainTrack: {
    flex: 1,
    height: 3,
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  rainFill: {
    height: '100%',
    borderRadius: 2,
  },
  rainPct: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 8,
    color: '#6b8ca8',
    minWidth: 22,
    textAlign: 'right',
  },
  riskBanner: {
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    background: 'rgba(255,170,0,0.06)',
    border: '1px solid rgba(255,170,0,0.25)',
    borderRadius: 8,
    padding: '10px 12px',
  },
  riskIcon: { fontSize: 16, flexShrink: 0 },
  riskTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: '#ffaa00',
    fontWeight: 700,
    letterSpacing: '0.06em',
    marginBottom: 4,
  },
  riskText: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 11,
    color: 'rgba(232,244,255,0.6)',
    lineHeight: 1.5,
  },
};
