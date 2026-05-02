# AppKaruri — Nairobi Flood Tracker 🌊

Real-time flood monitoring and alerts dashboard for Nairobi County, Kenya.

## Features

- 🗺 **Interactive Map** — Live flood zone markers on a dark Leaflet map of Nairobi County
- 🚨 **12 Monitored Zones** — Including Mathare, Kibera, Mukuru, Korogocho, Dandora & more
- 📊 **River Gauge Readings** — Live water level vs. capacity for 5 major rivers
- 🌧 **Rainfall Chart** — Bar chart of current rainfall by zone
- ⛈ **5-Day Forecast** — Weather outlook with flood risk advisory
- 🔔 **Live Alert Feed** — Scrolling ticker + prioritised alert list
- 📞 **Emergency Contacts** — One-tap calling for Red Cross, Police, County Disaster & more
- 📱 **Mobile Responsive** — Tab navigation for map / alerts / weather views

## Quick Start

```bash
# Clone the repo
git clone https://github.com/samkaruri/appkaruri.git
cd appkaruri

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy on Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**

No environment variables needed for the base app.

## Project Structure

```
appkaruri/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Sticky header with live clock
│   │   ├── StatBar.jsx       # Summary stats bar
│   │   ├── FloodMap.jsx      # Leaflet interactive map
│   │   ├── ZoneList.jsx      # Filterable zone list
│   │   ├── ZoneCard.jsx      # Individual zone card
│   │   ├── ZoneDetail.jsx    # Expanded zone info panel
│   │   ├── RiverGauges.jsx   # River level gauges
│   │   ├── AlertTicker.jsx   # Live alert feed + ticker
│   │   ├── RainfallChart.jsx # SVG rainfall bar chart
│   │   ├── WeatherForecast.jsx # 5-day weather + risk advisory
│   │   └── EmergencyContacts.jsx # Tap-to-call contacts
│   ├── data/
│   │   └── floodData.js      # All zone, gauge & contact data
│   ├── App.jsx               # Root layout
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles & CSS variables
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Extending with Real Data

To connect live data, replace the static arrays in `src/data/floodData.js` with API calls to:
- **Kenya Meteorological Department** API for live weather
- **NEMA** or **WRA** river gauge data
- **Nairobi County** open data portal

## Tech Stack

- **Vite** + **React 18**
- **Leaflet** + **React-Leaflet** for maps
- **CartoDB Dark Matter** tile layer
- Deployed via **Vercel**

---

Built for the people of Nairobi County 🇰🇪
