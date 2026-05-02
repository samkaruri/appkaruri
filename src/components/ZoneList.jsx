import React, { useState } from 'react';
import { NAIROBI_ZONES } from '../data/floodData';
import ZoneCard from './ZoneCard';

const FILTERS = ['ALL', 'CRITICAL', 'WARNING', 'WATCH', 'SAFE'];

export default function ZoneList({ selectedZone, onSelectZone }) {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const filtered = NAIROBI_ZONES
    .filter(z => filter === 'ALL' || z.status === filter)
    .filter(z => z.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const order = { CRITICAL: 0, WARNING: 1, WATCH: 2, SAFE: 3 };
      return order[a.status] - order[b.status];
    });

  const counts = NAIROBI_ZONES.reduce((acc, z) => {
    acc[z.status] = (acc[z.status] || 0) + 1;
    return acc;
  }, {});

  const FILTER_COLORS = {
    ALL: '#00e5ff',
    CRITICAL: '#ff3d3d',
    WARNING: '#ffaa00',
    WATCH: '#ff6d00',
    SAFE: '#00e676',
  };

  return (
    <div style={styles.wrapper}>
      {/* Search */}
      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>⌕</span>
        <input
          type="text"
          placeholder="Search zones..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        {search && (
          <button onClick={() => setSearch('')} style={styles.clearBtn}>✕</button>
        )}
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        {FILTERS.map(f => {
          const color = FILTER_COLORS[f];
          const isActive = filter === f;
          const count = f === 'ALL' ? NAIROBI_ZONES.length : (counts[f] || 0);
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.filterBtn,
                borderColor: isActive ? color : 'rgba(0,229,255,0.08)',
                background: isActive ? `${color}15` : 'transparent',
                color: isActive ? color : '#3a5570',
              }}
            >
              {f} <span style={styles.filterCount}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Count */}
      <div style={styles.resultCount}>
        Showing {filtered.length} zone{filtered.length !== 1 ? 's' : ''}
      </div>

      {/* Cards */}
      <div style={styles.list}>
        {filtered.length === 0 ? (
          <div style={styles.empty}>No zones match your filter.</div>
        ) : (
          filtered.map(zone => (
            <ZoneCard
              key={zone.id}
              zone={zone}
              isSelected={selectedZone?.id === zone.id}
              onClick={() => onSelectZone(zone)}
            />
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    height: '100%',
  },
  searchWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 10,
    fontSize: 16,
    color: '#3a5570',
    pointerEvents: 'none',
    lineHeight: 1,
  },
  searchInput: {
    width: '100%',
    background: 'rgba(7,15,32,0.8)',
    border: '1px solid rgba(0,229,255,0.1)',
    borderRadius: 8,
    padding: '9px 36px',
    color: '#e8f4ff',
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    outline: 'none',
  },
  clearBtn: {
    position: 'absolute',
    right: 8,
    background: 'none',
    border: 'none',
    color: '#3a5570',
    cursor: 'pointer',
    fontSize: 12,
    padding: '2px 4px',
  },
  filters: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap',
  },
  filterBtn: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.08em',
    padding: '5px 10px',
    borderRadius: 6,
    border: '1px solid',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  filterCount: {
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 3,
    padding: '1px 4px',
    fontSize: 8,
  },
  resultCount: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    color: '#3a5570',
    letterSpacing: '0.05em',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    overflowY: 'auto',
    flex: 1,
    paddingRight: 2,
  },
  empty: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    color: '#3a5570',
    textAlign: 'center',
    padding: '24px 0',
  },
};
