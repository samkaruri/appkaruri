export const NAIROBI_ZONES = [
  {
    id: 1,
    name: "Mathare Valley",
    coords: [-1.2637, 36.8553],
    status: "CRITICAL",
    waterLevel: 87,
    rainfall: 42,
    river: "Mathare River",
    population: 180000,
    lastUpdate: "2 min ago",
    trend: "rising",
    description: "Severe flooding along Mathare River. Evacuation in progress."
  },
  {
    id: 2,
    name: "Mukuru Kwa Njenga",
    coords: [-1.3156, 36.8720],
    status: "CRITICAL",
    waterLevel: 92,
    rainfall: 56,
    river: "Ngong River",
    population: 250000,
    lastUpdate: "5 min ago",
    trend: "rising",
    description: "Ngong River overflow. Roads impassable. Avoid Mombasa Road junction."
  },
  {
    id: 3,
    name: "Kibera",
    coords: [-1.3133, 36.7870],
    status: "WARNING",
    waterLevel: 68,
    rainfall: 33,
    river: "Nairobi River",
    population: 300000,
    lastUpdate: "8 min ago",
    trend: "rising",
    description: "Water levels rising. Residents on alert. Prepare for possible evacuation."
  },
  {
    id: 4,
    name: "Eastleigh",
    coords: [-1.2733, 36.8533],
    status: "WARNING",
    waterLevel: 61,
    rainfall: 28,
    river: "Mathare River",
    population: 150000,
    lastUpdate: "3 min ago",
    trend: "stable",
    description: "Moderate flooding on 1st Avenue. Some businesses closed."
  },
  {
    id: 5,
    name: "South B / South C",
    coords: [-1.3100, 36.8300],
    status: "WATCH",
    waterLevel: 44,
    rainfall: 19,
    river: "Nairobi River",
    population: 90000,
    lastUpdate: "12 min ago",
    trend: "stable",
    description: "Elevated water levels. Monitor conditions. No flooding yet."
  },
  {
    id: 6,
    name: "Ruaraka",
    coords: [-1.2400, 36.8700],
    status: "WATCH",
    waterLevel: 38,
    rainfall: 15,
    river: "Nairobi River",
    population: 70000,
    lastUpdate: "15 min ago",
    trend: "falling",
    description: "Water levels stable. Situation improving after overnight rains."
  },
  {
    id: 7,
    name: "Westlands",
    coords: [-1.2676, 36.8069],
    status: "SAFE",
    waterLevel: 18,
    rainfall: 8,
    river: "N/A",
    population: 40000,
    lastUpdate: "20 min ago",
    trend: "falling",
    description: "No flooding risk. Normal conditions."
  },
  {
    id: 8,
    name: "Karen / Langata",
    coords: [-1.3400, 36.7500],
    status: "SAFE",
    waterLevel: 12,
    rainfall: 6,
    river: "Ngong River",
    population: 35000,
    lastUpdate: "18 min ago",
    trend: "falling",
    description: "Light rains. No flooding. Roads clear."
  },
  {
    id: 9,
    name: "Dandora",
    coords: [-1.2537, 36.9020],
    status: "WARNING",
    waterLevel: 71,
    rainfall: 31,
    river: "Nairobi River",
    population: 120000,
    lastUpdate: "6 min ago",
    trend: "rising",
    description: "Phase 1 & 2 affected. Rising water near Nairobi River banks."
  },
  {
    id: 10,
    name: "Korogocho",
    coords: [-1.2490, 36.8860],
    status: "CRITICAL",
    waterLevel: 89,
    rainfall: 48,
    river: "Nairobi River",
    population: 100000,
    lastUpdate: "4 min ago",
    trend: "rising",
    description: "Flash floods reported. Emergency services deployed. Evacuate now."
  },
  {
    id: 11,
    name: "Industrial Area",
    coords: [-1.3050, 36.8480],
    status: "WARNING",
    waterLevel: 59,
    rainfall: 25,
    river: "Nairobi River",
    population: 10000,
    lastUpdate: "10 min ago",
    trend: "stable",
    description: "Some roads flooded. Enterprise Road partially submerged."
  },
  {
    id: 12,
    name: "Kasarani",
    coords: [-1.2200, 36.8900],
    status: "SAFE",
    waterLevel: 22,
    rainfall: 10,
    river: "Mathare River",
    population: 80000,
    lastUpdate: "25 min ago",
    trend: "stable",
    description: "Normal conditions. No flood risk at this time."
  }
];

export const EMERGENCY_CONTACTS = [
  { name: "Kenya Red Cross", number: "1199", type: "emergency" },
  { name: "Nairobi County Disaster", number: "020 2228411", type: "county" },
  { name: "Kenya Met Dept", number: "020 3867880", type: "weather" },
  { name: "KENHA Emergency", number: "0800 723 585", type: "roads" },
  { name: "Police Emergency", number: "999 / 112", type: "police" },
  { name: "NEMA Nairobi", number: "020 2730808", type: "environment" },
];

export const RIVER_GAUGES = [
  { name: "Mathare at Kasarani", level: 2.8, capacity: 3.5, status: "WARNING" },
  { name: "Nairobi River at Kencom", level: 4.1, capacity: 4.5, status: "CRITICAL" },
  { name: "Ngong River at Langata", level: 1.2, capacity: 3.0, status: "SAFE" },
  { name: "Gitathuru at Karura", level: 0.9, capacity: 2.5, status: "SAFE" },
  { name: "Nairobi R. at Eastleigh", level: 3.3, capacity: 4.0, status: "WARNING" },
];

export const STATUS_CONFIG = {
  CRITICAL: { color: "#ff3d3d", bg: "rgba(255,61,61,0.1)", label: "CRITICAL", icon: "🔴" },
  WARNING:  { color: "#ffaa00", bg: "rgba(255,170,0,0.1)", label: "WARNING",  icon: "🟡" },
  WATCH:    { color: "#ff6d00", bg: "rgba(255,109,0,0.1)", label: "WATCH",    icon: "🟠" },
  SAFE:     { color: "#00e676", bg: "rgba(0,230,118,0.1)", label: "SAFE",     icon: "🟢" },
};
