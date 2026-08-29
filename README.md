# Mausam 🌦️

**Mausam** ("weather" in Hindi/Urdu) is a personalized weather home screen built for Smart India Hackathon (SIH). Instead of showing every user the same forecast, Mausam lets people choose what matters to them — skin & UV sensitivity, air quality, sea conditions for beachgoers, farming outlook, travel alerts, or student pickup times — and reorders the home screen around those priorities. All weather, air quality, and UV data is fetched live from free public weather APIs.

## ✨ Features

- **Personalized onboarding** — a first-run flow where users pick one or more priorities (e.g. *Skin & UV sensitivity*, *Beachgoers & surfers*, *Farmers & growers*, *Travellers & commuters*, *Students & parents*). Selected priorities are pinned to the top of the home screen under "Prioritized for you," with everything else available below under "More conditions." Priorities can be changed anytime from the Profile tab.
- **Live weather & air quality data** — temperature, feels-like, condition, humidity, wind, rainfall, UV index, AQI, sunrise/sunset, and a 5-day outlook are pulled in real time from [Open-Meteo](https://open-meteo.com/)'s free weather and air-quality APIs (no API key required).
- **Location search or live GPS** — search any Indian city/state, or tap "Use my current location" to reverse-geocode your device's GPS position and load conditions for wherever you actually are.
- **Location-based language** — the interface greeting and language pill automatically switch to the dominant regional language when you pick a city (e.g. Chennai → Tamil, Mumbai → Marathi), and can be overridden manually.
- **Emergency disaster alerts** — a dismissible district-level alert banner for events like cyclones, floods, and heat waves.
- **Sun-arc hero** — a live visual tracking the sun's position between sunrise and sunset, highlighting the best low-UV running windows for outdoor fitness.
- **Alerts, Map, and Profile tabs** — a real alert history view, a radar-style map with switchable AQI/rain/wind/temperature layers, and a profile screen with name, unit toggle (°C/°F), and priority management.

## 🧭 Priority categories

| Priority | Pinned cards |
|---|---|
| Skin & UV sensitivity | UV index, skin sensitivity, humidity |
| Air quality & breathing | AQI, pollen count, humidity |
| Beachgoers & surfers | Sea conditions (tide, wave height, water temperature) |
| Outdoor fitness | Best running windows, UV index, AQI |
| Farmers & growers | Soil moisture, rainfall prediction, frost alerts |
| Travellers & commuters | Route alerts, visibility & storm watch |
| Students & parents | School-hours rain alert, rainfall today |
| General weather watcher | Temperature, AQI, UV, humidity, comfort index |

## 🛠️ Tech stack

- **React** (hooks: `useState`, `useEffect`, `useMemo`, `useRef`)
- **[lucide-react](https://lucide.dev/)** for icons
- **[Open-Meteo API](https://open-meteo.com/)** — forecast, air quality, and geocoding endpoints (free, no key)
- **[BigDataCloud reverse geocoding](https://www.bigdatacloud.com/geocoding-apis)** — free client-side GPS-to-city lookup
- Plain CSS (scoped via a single injected `<style>` block) — no external CSS framework required

## 📦 Getting started

This project is currently a single self-contained component (`MausamApp.jsx`). To run it locally:

```bash
# 1. Scaffold a React app (Vite recommended)
npm create vite@latest mausam -- --template react
cd mausam

# 2. Install dependencies
npm install lucide-react

# 3. Copy MausamApp.jsx into src/, then render it from src/App.jsx:
#    import MausamApp from "./MausamApp";
#    export default function App() { return <MausamApp />; }

# 4. Run it
npm run dev
```

No environment variables or API keys are needed — all data sources used are free and keyless.

## 📁 Project structure
# 🌤️ Mausam - Weather Web Application

**Mausam** is a sleek and responsive weather forecasting web application that provides real-time weather updates, temperature, humidity, wind speed, and meteorological conditions for any searched location. 

---

## 🚀 Features

- **Real-Time Weather Data:** Fetch live weather updates using modern APIs.
- **Search Functionality:** Look up weather details for cities worldwide.
- **Detailed Metrics:** View temperature, feels-like temperature, humidity levels, wind speed, and atmospheric pressure.
- **Responsive Design:** Optimized for seamless viewing across desktops, tablets, and mobile devices.
- **Clean UI:** Intuitive and modern user interface.

---

## 📂 Project Structure & File Descriptions

Here is a breakdown of the code files included in the `mausam-github-ready` directory and what each one does:

```text
mausam-github-ready/
│
├── index.html       # Main HTML structure of the application (UI layout, search bar, weather cards)
├── style.css        # Styling and layout design (responsiveness, color schemes, animations)
├── script.js        # Core JavaScript logic (API calls, DOM manipulation, event listeners)
└── assets/          # Directory for images, icons, or logos used in the UI

```
mausam/
├── MausamApp.jsx     # Main app component (onboarding, home, alerts, map, profile)
└── README.md
```

## ⚠️ Known limitations

- Pollen count, skin sensitivity, sea/tide data, soil moisture, and travel/student alerts are currently illustrative placeholders — reliable free, India-wide data feeds for these (especially tide tables and pollen) aren't readily available and would need a specialized or paid data source in production.
- The city list covers major cities and towns across every state and union territory, but is not exhaustive — "Use my current location" is the reliable fallback for any city not in the list.
- The map view shows a stylized radar placeholder rather than real map tiles; wiring in a live tile/radar provider is a natural next step.

## 🚀 Roadmap ideas

- Real pollen, tide, and soil-moisture data integration (e.g. IMD, INCOIS for Indian coastal/tide data)
- Push notification delivery for disaster alerts
- Offline caching of the last known forecast
- Persisted user preferences (currently reset each session)

## 📄 License

Built as a prototype for Smart India Hackathon. Add a license of your choice before publishing.
