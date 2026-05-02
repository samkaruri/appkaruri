import React, { useEffect, useRef } from 'react';
import { NAIROBI_ZONES, STATUS_CONFIG } from '../data/floodData';

export default function FloodMap({ selectedZone, onSelectZone }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    // Dynamically load Leaflet CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Dynamically load Leaflet JS
    const initMap = async () => {
      const L = await import('leaflet');

      if (mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        center: [-1.286389, 36.817223],
        zoom: 12,
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 18,
      }).addTo(map);

      // Add markers
      NAIROBI_ZONES.forEach(zone => {
        const cfg = STATUS_CONFIG[zone.status];
        
        const icon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;width:40px;height:40px;display:flex;align-items:center;justify-content:center;">
              <div style="
                position:absolute;
                width:40px;height:40px;
                border-radius:50%;
                background:${cfg.color}22;
                border:2px solid ${cfg.color};
                animation: ${zone.status === 'CRITICAL' ? 'none' : 'none'};
              "></div>
              <div style="
                width:14px;height:14px;
                border-radius:50%;
                background:${cfg.color};
                box-shadow:0 0 12px ${cfg.color};
                z-index:2;
              "></div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        const marker = L.marker(zone.coords, { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:'Syne',sans-serif;min-width:200px;background:#070f20;border:1px solid ${cfg.color}44;border-radius:8px;overflow:hidden;">
              <div style="background:${cfg.color}18;padding:10px 14px;border-bottom:1px solid ${cfg.color}33;">
                <span style="background:${cfg.color}22;color:${cfg.color};font-size:10px;font-weight:700;padding:2px 8px;border-radius:4px;letter-spacing:0.1em;font-family:'Space Mono',monospace;">${zone.status}</span>
                <div style="color:#e8f4ff;font-size:15px;font-weight:700;margin-top:6px;">${zone.name}</div>
              </div>
              <div style="padding:10px 14px;">
                <div style="color:#6b8ca8;font-size:11px;font-family:'Space Mono',monospace;">Water Level: <span style="color:${cfg.color}">${zone.waterLevel}%</span></div>
                <div style="color:#6b8ca8;font-size:11px;font-family:'Space Mono',monospace;margin-top:4px;">Rainfall: <span style="color:#00e5ff">${zone.rainfall}mm</span></div>
                <div style="color:#6b8ca8;font-size:11px;margin-top:6px;line-height:1.4;">${zone.description}</div>
              </div>
            </div>
          `, {
            maxWidth: 260,
            className: 'custom-popup',
          });

        marker.on('click', () => onSelectZone(zone));
        markersRef.current.push(marker);
      });

      // Style popup
      const style = document.createElement('style');
      style.textContent = `
        .custom-popup .leaflet-popup-content-wrapper {
          background: transparent !important;
          border: none !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.6) !important;
          padding: 0 !important;
          border-radius: 8px !important;
        }
        .custom-popup .leaflet-popup-tip-container { display: none; }
        .custom-popup .leaflet-popup-content { margin: 0 !important; }
        .leaflet-container { background: #040d1a !important; font-family: 'Syne', sans-serif; }
        .leaflet-control-zoom a {
          background: #070f20 !important;
          border: 1px solid rgba(0,229,255,0.2) !important;
          color: #00e5ff !important;
        }
        .leaflet-control-zoom a:hover { background: rgba(0,229,255,0.1) !important; }
      `;
      document.head.appendChild(style);

      mapInstanceRef.current = map;
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Pan to selected zone
  useEffect(() => {
    if (selectedZone && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(selectedZone.coords, 14, { duration: 1.2 });
    }
  }, [selectedZone]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.mapLabel}>
        <span style={styles.labelDot} />
        NAIROBI COUNTY — LIVE FLOOD MAP
      </div>
      <div ref={mapRef} style={styles.map} />
      <div style={styles.legend}>
        {[
          { status: 'CRITICAL', color: '#ff3d3d' },
          { status: 'WARNING', color: '#ffaa00' },
          { status: 'WATCH', color: '#ff6d00' },
          { status: 'SAFE', color: '#00e676' },
        ].map(l => (
          <div key={l.status} style={styles.legendItem}>
            <span style={{ ...styles.legendDot, background: l.color, boxShadow: `0 0 6px ${l.color}` }} />
            <span style={styles.legendLabel}>{l.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'relative',
    height: '100%',
    minHeight: 400,
    borderRadius: 12,
    overflow: 'hidden',
    border: '1px solid rgba(0,229,255,0.12)',
  },
  map: {
    width: '100%',
    height: '100%',
    minHeight: 400,
  },
  mapLabel: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 1000,
    background: 'rgba(4,13,26,0.85)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(0,229,255,0.15)',
    borderRadius: 6,
    padding: '6px 12px',
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: 'rgba(0,229,255,0.7)',
    letterSpacing: '0.1em',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  labelDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#00e676',
    boxShadow: '0 0 6px #00e676',
    display: 'inline-block',
    animation: 'blink 2s ease infinite',
  },
  legend: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    zIndex: 1000,
    background: 'rgba(4,13,26,0.9)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(0,229,255,0.12)',
    borderRadius: 8,
    padding: '8px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
  },
  legendLabel: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: 'rgba(232,244,255,0.7)',
    letterSpacing: '0.08em',
  },
};
