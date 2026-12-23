# NinaivuMap (நினைவு வரைபடம்)

**Theme:** *Warning People About Dangers That Have Been Forgotten*

NinaivuMap is a clean, responsive civic-tech prototype that maps historical hazard memories across Tamil Nadu—floodplains, dried lakes, riverbeds, abandoned open wells, legacy industrial waste sites, and landslide corridors—so people can inspect what used to exist before building or settling.

---

## Key Features

- **Interactive Hazard Map (Leaflet.js + OpenStreetMap):** Color-coded markers across Tamil Nadu with a clean risk legend directly below the map:
  - **Red:** High Risk
  - **Yellow:** Medium Risk
  - **Green:** Safe / Verified (Low Risk)
  - **Dashed Cyan "P" Badge:** Pending Community Report
- **Live Filtering & Search:** Search by area, city, category, year, or status in either **English or Tamil**, and filter dynamically using category chips (`All`, `Flood`, `Dried Lake`, `Open Well`, `Industrial Waste`, `Landslide`). All 3 hero stat cards (`Mapped Zones`, `Historical Warnings`, `Community Reports`) update live.
- **Full EN | தமிழ் Language Toggle:** Switches the navbar, hero banner, stats, filter chips, map legend, timeline notes, Area Risk Report panel, form labels/placeholders, Forgotten Warnings Library, ARIA labels, and warning cards between English and natural Tamil using Google Fonts **Noto Sans Tamil** (persisted in `localStorage`).
- **"Then vs Now" Timeline Slider (`1960 → 1990 → 2026`):** Visually shifts the map tone, displays an era overlay badge, highlights historical waterbody halos, compares intact natural features vs. active risk spots across eras, and shows an era-specific note for the selected location.
- **Area Risk Report Panel & Voice Readout:** Clicking any pin zooms in and shows the Risk Score meter, historical story, 3-item safety checklist, coordinate copy button, and a **Listen / Stop** button powered by the browser Web Speech API (`speechSynthesis`) for English (`en-IN`) and Tamil (`ta-IN`).
- **"Use My Location" Geolocation:** Centers on the user's location and calculates the distance to the nearest mapped warning, displaying a clear, dismissible inline banner if permission is denied or geolocation is unavailable.
- **"Report a Past Danger" Form:** Users can submit a new warning by entering coordinates or using **Pick on Map**. Reports save to `localStorage`, appear immediately as **Pending Verification** pins, increment the **Community Reports** counter, and can be revisited or deleted from the saved reports drawer.
- **"Forgotten Warnings Library":** A 3-card global memory showcase featuring the **Aneyoshi Tsunami Stone (Japan)**, **European Hunger Stones (Elbe River)**, and **Nuclear Semiotics / Landscape of Thorns**.
- **Responsive Mobile Layout:** Stacks map, legend, timeline, report panel, submission form, and library cards cleanly on tablet and mobile screens with touch-friendly controls and no horizontal overflow.

---

## Tech Stack

- **HTML5, CSS3, Vanilla JavaScript** (no framework or build step required)
- **[Leaflet.js 1.9.4](https://leafletjs.com/)** (via unpkg CDN) + **OpenStreetMap** tiles
- **Google Fonts:** `Inter` & `Noto Sans Tamil`
- **Browser APIs:** `localStorage`, Geolocation API, Web Speech API (`speechSynthesis`), Clipboard API

---

## Project Structure

```text
GROUND-REMEMBER/
├── index.html   # Page layout, semantic landmarks, and CDN imports
├── style.css    # Dark-slate civic-tech theme, timeline filters, and responsive rules
├── data.js      # 10 Tamil Nadu illustrative demo records (EN + தமிழ் + 1960/1990/2026 notes)
├── app.js       # Map logic, filters, search, timeline, speech, form persistence, and I18N
└── README.md    # Project overview and usage instructions
```

---

## Run Locally

Because data is stored in `data.js` instead of fetched over JSON, you can run NinaivuMap either directly or via any local static server:

**Option 1 — Open directly**
Open `index.html` in any modern web browser.

**Option 2 — Local HTTP server (recommended for geolocation & clipboard permissions)**

Using Python:
```bash
python -m http.server 8000
```

Or using Node.js:
```bash
npx serve .
```

Then visit `http://localhost:8000` (or the URL printed by `serve`).

> Note: An internet connection is needed to load Leaflet.js, Google Fonts (`Inter` & `Noto Sans Tamil`), and OpenStreetMap tiles. Browser **Listen** support in Tamil depends on whether a `ta-IN` voice is installed on your OS/browser.

---

## Demo Data Notice

All sample entries, coordinates, risk scores, historical narratives, era comparisons, and report counts shipped in `data.js` are **illustrative demo data** created solely for prototype demonstration. Community submissions added through the **Report a Past Danger** form are stored only in your browser's `localStorage` as **Pending Verification**. NinaivuMap does **not** constitute official municipal, geological, environmental, legal, or construction advice.
