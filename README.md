# NinaivuMap (நினைவு வரைபடம்)

**Theme:** *Warning People About Dangers That Have Been Forgotten*

NinaivuMap is a clean, minimalist light-mode civic-tech map dashboard (inspired by modern SaaS / Untitled UI design) that visualizes historical hazard memories across Tamil Nadu—floodplains, dried lakes, riverbeds, abandoned open wells, legacy industrial waste sites, and landslide corridors—so people can remember what used to exist before building or settling.

---

## Key Features

- **Collapsible Left Sidebar Navigation:**
  - Full-height `#FFFFFF` sidebar (`260px` on desktop with `«` / `»` edge collapse rail; slide-over drawer with backdrop on mobile).
  - Orange-red NinaivuMap emblem, `Demo` badge, live mapped zone count, `+ Report Danger` action button, and expandable sidebar search with bilingual autocomplete.
  - Navigation links: **Map Overview**, **Risk Reports**, **Timeline**, **Warnings Library**, and **Saved / Bookmarks**.
  - Pinned bottom utility controls: **Legend & Info**, **EN | தமிழ்** toggle, and a transparent **Demo Archive Data** note.
- **Minimalist Light-Mode Map & Halo Markers (Leaflet.js + OpenStreetMap):**
  - Uses free **OpenStreetMap** tiles (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) styled with a CSS grayscale filter (`.map-minimal-tiles .leaflet-tile-pane`) by default, toggleable to full-color **Detailed OpenStreetMap** from the floating toolbar.
  - Soft-halo circular numeric `L.divIcon` markers showing each zone's `riskScore` (`1–10`) or `P` for pending community reports:
    - **Red (`#EF4444`):** High Risk
    - **Amber (`#F59E0B`):** Medium Risk
    - **Green (`#10B981`):** Safe / Verified (Low Risk)
    - **Indigo Dashed Ring (`#6366F1`):** Pending Community Report
- **Floating Top-Right Dark Icon Toolbar (`#1F2937`):**
  - **Layers** — toggle between Minimal Light (Positron) and Detailed OSM.
  - **Filters** — open/close the floating category filter popover (`All`, `Flood`, `Dried Lake`, `Open Well`, `Industrial Waste`, `Landslide`).
  - **My Location** — centers on the user's location with a dismissible inline banner and toast if permission is denied or unavailable.
  - **Legend / Settings** — toggles the compact floating color legend card.
- **Floating Area Risk Report Panel & Voice Readout:**
  - Appears as a crisp white right-side card (bottom-sheet on mobile) when clicking any pin, search result, or **Risk Reports / Saved**, with a `×` close button so the map can stay open full-bleed.
  - Includes Risk Score bar, historic year, verification badge, era context note, summary, 3-item safety checklist, bookmark toggle (`localStorage`), prev/next stepping, Zoom to Pin, Copy Coords, and **Listen / Stop** Web Speech API readout (`en-IN` / `ta-IN`).
- **Floating "Then vs Now" Timeline Pill (`1960 → 1990 → 2026`):**
  - Centered near the bottom of the map; shifts map tone, updates the era badge, adds waterbody halos to intact historical sites, compares natural features vs. active risk spots, and displays the selected location's era note.
- **"Report a Past Danger" Form & "Forgotten Warnings Library":**
  - Clean light-mode sections below the map workspace: submit reports with **Pick on Map** coordinate selection (persisted in `localStorage` as **Pending Verification**, immediately adding pins and incrementing **Community Reports**), plus a 3-card **Forgotten Warnings Library** highlighting the **Aneyoshi Tsunami Stone (Japan)**, **European Hunger Stones (Elbe River)**, and **Nuclear Semiotics / Landscape of Thorns**.
- **Full EN | தமிழ் Language Toggle:** Switches all navigation, popovers, toolbar tooltips, timeline notes, report panels, forms, library cards, and ARIA labels between English and natural Tamil with **Noto Sans Tamil** (`localStorage` persisted).

---

## Tech Stack

- **HTML5, CSS3, Vanilla JavaScript** (no framework or build step)
- **[Leaflet.js 1.9.4](https://leafletjs.com/)** (CDN) + **OpenStreetMap** tiles (styled with CSS grayscale filter)
- **Google Fonts:** `Inter` & `Noto Sans Tamil`
- **Browser APIs:** `localStorage`, Geolocation API, Web Speech API (`speechSynthesis`), Clipboard API

---

## Project Structure

```text
GROUND-REMEMBER/
├── index.html   # Sidebar dashboard layout, map stage, floating panels, and sections
├── style.css    # Light-mode Untitled UI palette, halo markers, floating UI, and mobile rules
├── data.js      # 10 Tamil Nadu illustrative demo records (EN + தமிழ் + 1960/1990/2026 notes)
├── app.js       # Map, layers, filters, sidebar, bookmarks, speech, reports, and I18N logic
└── README.md    # Project overview and usage instructions
```

---

## Run Locally

Open `index.html` directly in any modern browser (works locally without CORS issues since data lives in `data.js`), or run a quick local static server (recommended for geolocation & clipboard permissions):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

> Note: Internet access is required to fetch Leaflet.js, Google Fonts (`Inter` & `Noto Sans Tamil`), and OpenStreetMap tiles. Tamil voice playback depends on having a `ta-IN` speech voice installed on your device/browser.

---

## Demo Data Notice

All demo records, coordinates, risk scores, historical narratives, era counts, and report tallies in `data.js` are **illustrative demo data** created solely for prototype demonstration. User-submitted warnings and bookmarks are stored only in your browser's `localStorage` (`Pending Verification`). NinaivuMap does **not** provide official government, geological, legal, or construction advice.
