/* ============================================================================
   NinaivuMap — Application Logic
   Vanilla JS + Leaflet.js + EN/தமிழ் + Timeline + Speech + Reports + Library
   ============================================================================ */

(function () {
  "use strict";

  const BASE_DATA = Array.isArray(window.NINAIVU_DATA)
    ? window.NINAIVU_DATA
    : typeof NINAIVU_DATA !== "undefined" && Array.isArray(NINAIVU_DATA)
      ? NINAIVU_DATA
      : [];

  const CATEGORIES = [
    "All",
    "Flood",
    "Dried Lake",
    "Open Well",
    "Industrial Waste",
    "Landslide"
  ];

  const REPORT_CATEGORIES = CATEGORIES.filter((c) => c !== "All");
  const ERAS = [1960, 1990, 2026];

  const RISK_COLORS = {
    high: "#ef4444",
    medium: "#eab308",
    low: "#10b981"
  };

  const DEFAULT_CENTER = [10.85, 78.55];
  const DEFAULT_ZOOM = 7;
  const LANG_STORAGE_KEY = "ninaivumap_lang";
  const USER_REPORTS_KEY = "ninaivumap_user_reports";

  // Global Forgotten Warnings Library (EN + natural Tamil)
  const LIBRARY_CARDS = [
    {
      id: "lib-aneyoshi",
      emblemClass: "emblem-stone",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 20V7L12 4L16 7V20" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 20H19M10.2 10.5H13.8M10.2 13.8H13.8M10.2 17H13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      en: {
        eraTag: "1896 & 1933",
        title: "Aneyoshi Tsunami Stone (Japan)",
        location: "Miyako, Iwate Prefecture, Japan",
        quote: "“High dwellings ensure peace and harmony for our descendants. Do not build below this point.”",
        body:
          "After devastating tsunamis killed thousands, coastal villagers carved warnings into tall stone tablets placed above the high-water mark. In 2011, every home built above the Aneyoshi stone survived while newer streets below it were swept away.",
        lessonLabel: "Why Societies Forget",
        lesson:
          "Decades of calm seas make flood lines feel obsolete. Land scarcity and rising prices tempt new generations to build downhill past ancestral markers."
      },
      ta: {
        eraTag: "1896 & 1933",
        title: "அனேயோஷி சுனாமி கல் (ஜப்பான்)",
        location: "மியாகோ, இவாட்டே மாகாணம், ஜப்பான்",
        quote: "“உயரமான இடங்களில் வாழும் வீடுகள் நம் சந்ததியினருக்கு அமைதியைத் தரும். இந்த இடத்திற்குக் கீழே வீடு கட்ட வேண்டாம்.”",
        body:
          "கொடிய சுனாமிப் பேரலைகளுக்குப் பிறகு, கடற்கரை மக்கள் உயர்ந்த இடத்தில் கல்வெட்டுகளை நட்டு எச்சரிக்கை விடுத்தனர். 2011 சுனாமியில், அனேயோஷி கல்லிற்கு மேலே கட்டப்பட்ட வீடுகள் தப்பித்தன; கீழே உருவான புதிய குடியிருப்புகள் அழிந்தன.",
        lessonLabel: "சமூகங்கள் ஏன் மறக்கின்றன",
        lesson:
          "பல ஆண்டுகள் கடல் அமைதியாக இருக்கும்போது பழைய எச்சரிக்கை எல்லைகள் தேவையற்றவை போல் தோன்றும். நிலத் தட்டுப்பாடும் விலையேற்றமும் மக்களை மீண்டும் அபாய எல்லைக்குள் குடியேறத் தூண்டுகின்றன."
      }
    },
    {
      id: "lib-hunger",
      emblemClass: "emblem-river",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 17C6.5 15 8.5 15 11 17C13.5 19 15.5 19 20 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7.5 14L9.2 7.5L13 6L16.5 9L17.5 14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.5 10.5H13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      en: {
        eraTag: "Since 1616",
        title: "European Hunger Stones (Elbe River)",
        location: "Děčín & Elbe Basin, Central Europe",
        quote: "“Wenn du mich siehst, dann weine.” — “If you see me, weep.”",
        body:
          "Submerged boulders in the Elbe River carry centuries-old drought years etched directly into the rock. They stay hidden during normal rainfall and resurface only when water falls low enough to threaten harvests and drinking supplies.",
        lessonLabel: "Why Societies Forget",
        lesson:
          "Hazards that hide underwater—or strike only once a lifetime—slip out of daily sight. When conditions return to normal, communities often rebuild assuming the extreme was a rare fluke."
      },
      ta: {
        eraTag: "1616 முதல்",
        title: "ஐரோப்பியப் பஞ்சக் கற்கள் (எல்பெ நதி)",
        location: "டெசின் & எல்பெ ஆற்றுப் படுகை, மத்திய ஐரோப்பா",
        quote: "“நீ என்னைக் கண்டால், அழுவாயாக.” — கடும் வறட்சியைக் குறிக்கும் கல்வெட்டு.",
        body:
          "எல்பெ நதியின் அடித்தளத்தில் உள்ள பாறைகளில், பல நூற்றாண்டுகளுக்கு முன் ஏற்பட்ட கடும் வறட்சி ஆண்டுகள் செதுக்கப்பட்டுள்ளன. சாதாரண மழைக்காலங்களில் நீருக்கடியில் மறைந்திருக்கும் இக்கற்கள், விளைச்சலும் குடிநீரும் பாதிக்கப்படும் அளவுக்கு நீர் குறையும்போது மட்டுமே வெளிப்படுகின்றன.",
        lessonLabel: "சமூகங்கள் ஏன் மறக்கின்றன",
        lesson:
          "நீருக்குள் மறைந்திருக்கும் அல்லது தலைமுறைக்கு ஒருமுறை மட்டுமே நிகழும் அபாயங்கள் மக்களின் அன்றாடக் கவனத்திலிருந்து மறைந்துவிடுகின்றன. இயல்பு நிலை திரும்பியதும், அந்தப் பேரிடரைத் தற்செயலான ஒன்றாக எண்ணி மக்கள் மறந்துவிடுகின்றனர்."
      }
    },
    {
      id: "lib-nuclear",
      emblemClass: "emblem-thorn",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 19H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6 19L9 8L11.5 19M12.5 19L15 5L18.5 19" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 19L5.5 12L8 19" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
      en: {
        eraTag: "1993 Concept",
        title: "Nuclear Semiotics / Landscape of Thorns",
        location: "Sandia National Labs, New Mexico, USA",
        quote: "“This place is not a place of honor… No highly esteemed deed is commemorated here.”",
        body:
          "Tasked with warning humans 10,000 years into the future—long after modern languages fade—architects and linguists proposed hostile concrete spikes jutting from black earth so danger would be felt instinctively without reading a single word.",
        lessonLabel: "Why Societies Forget",
        lesson:
          "Written records, maps, and even languages evolve or vanish within centuries. Without persistent spatial markers woven into landscapes and local stories, buried industrial waste can be mistaken for harmless land."
      },
      ta: {
        eraTag: "1993 வடிவமைப்பு",
        title: "அணுக் குறியீட்டியல் / முட்கள் நிலப்பரப்பு",
        location: "சாண்டியா தேசிய ஆய்வகக் கருத்துரு, அமெரிக்கா",
        quote: "“இது மரியாதைக்குரிய இடம் அல்ல… இங்கு எவ்விதப் பெருமைமிகு செயலும் நினைவுகூரப்படவில்லை.”",
        body:
          "இன்றைய மொழிகள் மறைந்துபோகக்கூடிய 10,000 ஆண்டுகளுக்குப் பிறகும் மனிதர்களை எச்சரிக்கும் வகையில், மொழியியலாளர்களும் கட்டிடக் கலைஞர்களும் ஒரு வார்த்தை கூடப் படிக்காமல் ஆபத்தை உணரச் செய்யும் அச்சுறுத்தும் கான்கிரீட் முட்கள் கொண்ட நிலப்பரப்பைப் பரிந்துரைத்தனர்.",
        lessonLabel: "சமூகங்கள் ஏன் மறக்கின்றன",
        lesson:
          "எழுத்துப்பூர்வ ஆவணங்கள், வரைபடங்கள் மற்றும் மொழிகள் கூட சில நூற்றாண்டுகளில் மாறி அல்லது மறைந்துவிடுகின்றன. உள்ளூர் கதைகளிலும் நிலப்பரப்பிலும் நிரந்தரக் குறியீடுகள் இல்லாவிட்டால், புதையுண்ட நச்சுக் கழிவு இடங்கள் பாதுகாப்பான நிலமாகத் தவறாகக் கருதப்படும்."
      }
    }
  ];

  // Complete EN | தமிழ் UI dictionary
  const I18N = {
    en: {
      pageTitle: "NinaivuMap — Historical Hazard & Memory Map (DEMO)",
      brandAria: "NinaivuMap Home — Reset map view",
      brandSub: "நினைவு • Memory Map",
      searchLabel: "Search area name, city, or hazard",
      searchPlaceholder: "Search area name, city, or hazard...",
      searchClearAria: "Clear search",
      searchNoMatch: "No matching area or city in the archive.",
      locate: "Use My Location",
      locateAria: "Use my current location",
      locating: "Locating...",
      langToggleAria: "Switch language between English and Tamil",
      langToggleTitle: "Switch interface, forms, cards, and warnings between English and Tamil",
      heroBadge: "HISTORICAL HAZARD & MEMORY ARCHIVE • DEMO DATA",
      heroSectionAria: "Overview and live statistics",
      workspaceSectionAria: "Interactive hazard map and area risk report",
      eraTicksAria: "Jump to historical era",
      submittedDrawerAria: "Your locally saved reports",
      locationBannerDismissAria: "Dismiss location message",
      heroTitlePrefix: "Before You Build or Settle, ",
      heroTitleHighlight: "Remember What Was Here",
      heroSubtitle:
        "Explore illustrative historical floodplains, vanished lakes, riverbeds, open wells, legacy waste sites, and landslide zones across Tamil Nadu.",
      statMapped: "Mapped Zones",
      statWarnings: "Historical Warnings",
      statReports: "Community Reports",
      statMappedDefault: "Across Tamil Nadu (Demo)",
      statFilteredMeta: (shown, total) => `${shown} / ${total} shown`,
      statWarningsMeta: (highCount) =>
        `${highCount} high-risk ${highCount === 1 ? "alert" : "alerts"}`,
      statReportsSub: (userCount) =>
        userCount > 0
          ? `Includes ${userCount} pending ${userCount === 1 ? "report" : "reports"}`
          : "Illustrative demo tally",
      filterGroupAria: "Filter hazards by category",
      resetView: "Reset View",
      resetViewTitle: "Reset map view and filters",
      clear: "Clear",
      mapAria: "Interactive map of Tamil Nadu historical hazard demo zones",
      mapPickText: "Click anywhere on the map to place your warning pin",
      mapPickCancel: "Cancel",
      legendAria: "Marker risk level legend",
      legendHigh: "High Risk",
      legendMedium: "Medium Risk",
      legendLow: "Safe / Verified",
      legendPending: "Pending Community Report",
      filterStatusText: (shown, total, parts) =>
        `Showing ${shown} of ${total} (${parts.join(" • ")})`,
      timelineAria: "Then vs Now Historical Timeline",
      timelineKicker: "THEN VS NOW",
      timelineHeading: "Historical Landscape Timeline",
      timelineSliderLabel: "Select historical era: 1960, 1990, or 2026",
      eraWaterLabel: "Waterbodies / Natural",
      eraRiskLabel: "Active Risk Spots",
      eraCompareToday: (wToday, rToday) => `Today (2026): ${wToday} natural • ${rToday} risk`,
      eraCompareBaseline: (w1960, r1960) => `1960 baseline: ${w1960} natural • ${r1960} risk`,
      eraTicks: {
        1960: "Archival",
        1990: "Expansion",
        2026: "Today"
      },
      eraBadges: {
        1960: "Archival Waterbody View",
        1990: "Urban Expansion View",
        2026: "Current Risk View"
      },
      eraOverviewNotes: {
        1960: "Illustrative 1960 baseline: intact sand dunes, wetlands, riverbeds, and marked farm wells kept most visible zones naturally buffered. Click any pin to read its 1960 note.",
        1990: "Illustrative 1990 transition: road networks, land filling, and industrial expansion reduced natural buffers and increased active hazard exposure. Click any pin to compare.",
        2026: "Illustrative 2026 snapshot: fewer natural buffers remain intact while urban settlement exposure has risen across visible zones. Slide left to compare with 1960."
      },
      eraTooltipWater: (year) => `Natural feature intact (${year})`,
      eraTooltipRisk: (year) => `Active risk spot (${year})`,
      eraTooltipCalm: (year) => `Low built exposure (${year})`,
      panelAria: "Area Risk Report Panel",
      panelHeading: "Area Risk Report",
      demoArchive: "Demo Archive",
      pendingVerification: "Pending Verification",
      overviewTitle: "Click any pin on the map to inspect its history",
      overviewText:
        "Each colored pin marks an illustrative historical hazard zone (or a community-submitted warning pending verification). Pick a pin or card below to view its Risk Score, story, audio readout, and safety checklist.",
      visibleListLabel: "Forgotten Warnings",
      backToList: "All Forgotten Warnings",
      prevZoneAria: "Previous visible warning",
      nextZoneAria: "Next visible warning",
      riskScoreLabel: "Composite Risk Score",
      demoReportCount: (n) => `${n} ${n === 1 ? "report" : "reports"}`,
      storyHeading: "Historical Memory",
      checklistHeading: "Safety Checklist — Before You Build or Settle",
      audioReady: "Audio summary ready",
      audioSpeaking: "Speaking report aloud...",
      listenBtn: "Listen",
      stopBtn: "Stop",
      listenAria: "Listen to this risk report and safety checklist aloud",
      stopAria: "Stop reading aloud",
      zoomToPin: "Zoom to Pin",
      copyCoords: "Copy Coords",
      copied: "Copied!",
      reportDemoNotePrefix: "Status:",
      reportDemoNoteBody:
        "Illustrative placeholder record for prototype display only; verify with official municipal, geological, and pollution-control authorities before making any land or building decision.",
      reportPendingNoteBody:
        "Submitted locally by a user in this browser and awaiting independent field verification. Do not treat unverified entries as official surveys.",
      emptyTitle: "No matching warnings found",
      emptyDesc: 'Try clearing your search or selecting the "All" category chip.',
      emptyBtn: "Show All Warnings",
      errorTitle: "Interactive Map Unavailable",
      errorDesc:
        "Leaflet.js or map tiles could not be loaded (check your internet connection). You can still browse Forgotten Warnings in the right panel.",
      // Report a Past Danger Form
      reportFormKicker: "COMMUNITY ARCHIVE",
      reportFormHeading: "Report a Past Danger",
      reportFormDescLead:
        "Help preserve local memory by logging a forgotten flood spot, vanished lake, open well, waste site, or landslide. Entries are saved locally in your browser as ",
      reportFormDescTail: ".",
      lblReportTitle: "Hazard Title",
      phReportTitle: "e.g., Old Tank Bund Sinkhole",
      lblReportCity: "City / Area",
      phReportCity: "e.g., Salem",
      lblReportCategory: "Category",
      lblReportYear: "Approximate Year",
      phReportYear: "e.g., 1988",
      lblReportCoords: "Location Coordinates",
      pickOnMap: "Pick on Map",
      pickingOnMap: "Click Map...",
      lblReportLat: "Latitude",
      phReportLat: "e.g., 11.6643",
      lblReportLng: "Longitude",
      phReportLng: "e.g., 78.1460",
      lblReportSummary: "Short Description",
      phReportSummary: "Describe what used to be here and why future residents should be cautious...",
      reportSubmitBtn: "Submit Warning",
      reportResetBtn: "Clear Form",
      submittedHeading: "Your Saved Reports",
      submittedHint:
        "Submissions appear immediately on the map with a Pending Verification badge and are stored only in this browser's localStorage.",
      submittedEmpty: "No community reports saved yet. Submit the form to pin a warning on the map.",
      submittedViewBtn: "View on Map",
      submittedRemoveBtn: "Remove",
      errRequired: "Please fill in the hazard title, city, and short description.",
      errYear: "Please enter a valid year between 1800 and 2026.",
      errCoords: "Please pick a spot on the map or enter valid latitude (-90 to 90) and longitude (-180 to 180).",
      toastReportSaved: "Warning saved locally (Pending Verification) and added to the map!",
      toastReportRemoved: "Removed saved report from map and localStorage.",
      toastPickStarted: "Map picker active — click any location on the map.",
      toastPickDone: (lat, lng) => `Coordinates selected: ${lat}, ${lng}`,
      userDefaultChecklist: [
        "Confirm historical boundary records and older satellite imagery for this reported site.",
        "Consult neighboring long-time residents and local civic authorities for independent verification.",
        "Conduct professional soil, drainage, or structural safety checks before building."
      ],
      userTimelineNote: (year, stage) =>
        stage === "pre"
          ? `Community-submitted record references an event around ${year}; pre-event site conditions are unverified.`
          : `Community-submitted warning referencing ${year}. Pending independent field verification.`,
      // Forgotten Warnings Library
      libraryKicker: "GLOBAL MEMORY",
      libraryHeading: "Forgotten Warnings Library",
      libraryDesc:
        "Across centuries and continents, communities carved stone, moved boulders, and designed monuments to warn future generations. Yet memory still fades when urgency disappears.",
      // Footer & toasts
      footerDisclaimerLead: "Demo Data Notice:",
      footerDisclaimerBody:
        "All demo entries, locations, historical summaries, timeline notes, risk scores, and tally counts displayed in NinaivuMap are illustrative demo data created for prototype demonstration only. User-submitted reports are saved only in local browser storage as Pending Verification. Nothing here is official government or construction advice.",
      footerMetaPrefix: "NinaivuMap • Civic Memory Prototype • Map data © ",
      footerMetaSuffix: " contributors",
      userLocationTooltip: "Your Location",
      toastSwitchedEn: "Switched interface, timeline, report form, and all cards to English.",
      toastSpeechUnsupported: "Audio playback is not supported in this browser.",
      toastSpeechError: "Could not start audio playback on this device.",
      toastSpeechNoTamilVoice:
        "No Tamil speech voice found on this device; using the browser default voice.",
      toastGeoUnsupported: "Geolocation is not supported by your browser.",
      toastGeoFound: (city, km) =>
        `Location found. Nearest warning: ${city} (${km} km away).`,
      toastGeoCentered: "Location centered on map.",
      toastGeoDenied:
        "Location access denied. Please allow permission or search by city name.",
      toastGeoFailed:
        "Could not determine your location right now. Try searching by city name.",
      toastCopied: (text) => `Copied coordinates: ${text}`,
      toastCoordsFallback: (text) => `Coordinates: ${text}`,
      speechIntro: (loc, score, riskLabel, year) =>
        `${loc.title}. ${loc.city}. Risk score ${score} out of 10, ${riskLabel}. Historic reference year ${year}.`,
      speechEraPrefix: (year) => `Timeline note for ${year}: `,
      speechChecklistPrefix: "Safety checklist: ",
      categories: {
        All: "All",
        Flood: "Flood",
        "Dried Lake": "Dried Lake",
        "Open Well": "Open Well",
        "Industrial Waste": "Industrial Waste",
        Landslide: "Landslide"
      },
      riskLabels: {
        high: "High Risk",
        medium: "Medium Risk",
        low: "Low / Verified"
      }
    },
    ta: {
      pageTitle: "NinaivuMap — வரலாற்று அபாய மற்றும் நினைவு வரைபடம் (மாதிரி)",
      brandAria: "NinaivuMap முகப்பு — வரைபடக் காட்சியை மீட்டமை",
      brandSub: "நினைவு • நினைவு வரைபடம்",
      searchLabel: "பகுதி பெயர், நகரம் அல்லது அபாயத்தைத் தேடுங்கள்",
      searchPlaceholder: "பகுதி, நகரம் அல்லது அபாயத்தைத் தேடுங்கள்...",
      searchClearAria: "தேடலை அழி",
      searchNoMatch: "காப்பகத்தில் பொருந்தும் பகுதி அல்லது நகரம் இல்லை.",
      locate: "என் இருப்பிடம்",
      locateAria: "எனது தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
      locating: "தேடுகிறது...",
      langToggleAria: "ஆங்கிலம் மற்றும் தமிழ் இடையே மொழியை மாற்று",
      langToggleTitle: "இடைமுகம், படிவம் மற்றும் அனைத்து அட்டைகளையும் ஆங்கிலம் / தமிழில் மாற்று",
      heroBadge: "வரலாற்று அபாய & நினைவு காப்பகம் • மாதிரி தரவு",
      heroSectionAria: "கண்ணோட்டம் மற்றும் நேரடிப் புள்ளிவிவரங்கள்",
      workspaceSectionAria: "ஊடாடும் அபாய வரைபடம் மற்றும் பகுதி அறிக்கை",
      eraTicksAria: "வரலாற்றுக் காலகட்டத்திற்குத் தாவு",
      submittedDrawerAria: "நீங்கள் உள்ளூரில் சேமித்த அறிக்கைகள்",
      locationBannerDismissAria: "இருப்பிடச் செய்தியை மூடு",
      heroTitlePrefix: "கட்டுவதற்கு அல்லது குடியேறுவதற்கு முன், ",
      heroTitleHighlight: "இங்கு என்ன இருந்தது என்பதை நினைவில் கொள்ளுங்கள்",
      heroSubtitle:
        "தமிழ்நாடு முழுவதும் உள்ள வரலாற்று வெள்ளப் பகுதிகள், வறண்ட ஏரிகள், ஆற்றுப் படுகைகள், திறந்த கிணறுகள், பழைய தொழிற்சாலைக் கழிவு இடங்கள் மற்றும் நிலச்சரிவு மண்டலங்களை மாதிரி வரைபடத்தில் அறிந்து கொள்ளுங்கள்.",
      statMapped: "வரைபடப் பகுதிகள்",
      statWarnings: "வரலாற்று எச்சரிக்கைகள்",
      statReports: "சமூக அறிக்கைகள்",
      statMappedDefault: "தமிழ்நாடு முழுவதும் (மாதிரி)",
      statFilteredMeta: (shown, total) => `${total}-இல் ${shown} காட்டப்படுகின்றன`,
      statWarningsMeta: (highCount) => `${highCount} அதிக அபாய எச்சரிக்கைகள்`,
      statReportsSub: (userCount) =>
        userCount > 0
          ? `${userCount} சரிபார்ப்பு நிலுவைப் பதிவு உட்பட`
          : "மாதிரி எண்ணிக்கை",
      filterGroupAria: "வகையின் அடிப்படையில் அபாயங்களை வடிகட்டு",
      resetView: "மீட்டமை",
      resetViewTitle: "வரைபடக் காட்சியையும் வடிகட்டிகளையும் மீட்டமை",
      clear: "அழி",
      mapAria: "தமிழ்நாடு வரலாற்று அபாய மாதிரி மண்டலங்களின் ஊடாடும் வரைபடம்",
      mapPickText: "உங்கள் எச்சரிக்கைக் குறியை வைக்க வரைபடத்தில் எங்கு வேண்டுமானாலும் கிளிக் செய்யவும்",
      mapPickCancel: "ரத்து",
      legendAria: "அபாய நிலைக் குறியீட்டு விளக்கம்",
      legendHigh: "அதிக அபாயம்",
      legendMedium: "மிதமான அபாயம்",
      legendLow: "பாதுகாப்பானது / சரிபார்க்கப்பட்டது",
      legendPending: "நிலுவையிலுள்ள சமூக அறிக்கை",
      filterStatusText: (shown, total, parts) =>
        `${total}-இல் ${shown} பகுதிகள் (${parts.join(" • ")})`,
      timelineAria: "அப்போதும் இப்போதும் வரலாற்றுக் காலவரிசை",
      timelineKicker: "அப்போதும் இப்போதும்",
      timelineHeading: "வரலாற்று நிலப்பரப்புக் காலவரிசை",
      timelineSliderLabel: "காலகட்டத்தைத் தேர்ந்தெடுக்கவும்: 1960, 1990 அல்லது 2026",
      eraWaterLabel: "நீர்நிலைகள் / இயற்கை அரண்கள்",
      eraRiskLabel: "செயலில் உள்ள அபாய இடங்கள்",
      eraCompareToday: (wToday, rToday) => `இன்று (2026): ${wToday} இயற்கை • ${rToday} அபாயம்`,
      eraCompareBaseline: (w1960, r1960) => `1960 நிலை: ${w1960} இயற்கை • ${r1960} அபாயம்`,
      eraTicks: {
        1960: "பழைய பதிவு",
        1990: "விரிவாக்கம்",
        2026: "இன்று"
      },
      eraBadges: {
        1960: "பழைய நீர்நிலை காட்சி",
        1990: "நகர விரிவாக்கக் காட்சி",
        2026: "தற்போதைய அபாயக் காட்சி"
      },
      eraOverviewNotes: {
        1960: "மாதிரி 1960 அடிப்படை நிலை: இயற்கையான மணல் திட்டுகள், ஈரநிலங்கள், ஆற்றுப் படுகைகள் மற்றும் குறிக்கப்பட்ட கிணறுகள் பெரும்பாலான பகுதிகளைப் பாதுகாத்தன. எந்தக் குறியையும் அழுத்தி 1960 குறிப்பைப் படிக்கவும்.",
        1990: "மாதிரி 1990 மாற்றக் காலம்: சாலைகள், நில நிரப்பல் மற்றும் தொழிற்சாலை விரிவாக்கத்தால் இயற்கை அரண்கள் குறைந்து அபாய இடங்கள் அதிகரித்தன. ஒப்பிட ஏதேனும் குறியை அழுத்தவும்.",
        2026: "மாதிரி 2026 இன்றைய நிலை: இயற்கை அரண்கள் மிகக் குறைவாகவே எஞ்சியுள்ளன; குடியிருப்பு அபாயம் உயர்ந்துள்ளது. 1960-உடன் ஒப்பிட இடதுபுறம் நகர்த்தவும்."
      },
      eraTooltipWater: (year) => `இயற்கை நீர்நிலை இருந்தது (${year})`,
      eraTooltipRisk: (year) => `அபாய இடம் (${year})`,
      eraTooltipCalm: (year) => `குறைந்த கட்டுமான அபாயம் (${year})`,
      panelAria: "பகுதி அபாய அறிக்கை பலகம்",
      panelHeading: "பகுதி அபாய அறிக்கை",
      demoArchive: "மாதிரி காப்பகம்",
      pendingVerification: "சரிபார்ப்பு நிலுவையில்",
      overviewTitle: "வரலாற்றை அறிய வரைபடத்தில் உள்ள குறியை அழுத்தவும்",
      overviewText:
        "ஒவ்வொரு வண்ணக் குறியும் மாதிரி வரலாற்று அபாயப் பகுதியையோ அல்லது சரிபார்ப்பு நிலுவையிலுள்ள சமூகப் பதிவையோ காட்டுகிறது. அபாய மதிப்பெண், வரலாறு, ஒலி வடிவம் மற்றும் பாதுகாப்புப் பட்டியலைக் காண ஒன்றைத் தேர்ந்தெடுக்கவும்.",
      visibleListLabel: "மறக்கப்பட்ட எச்சரிக்கைகள்",
      backToList: "அனைத்து மறக்கப்பட்ட எச்சரிக்கைகளும்",
      prevZoneAria: "முந்தைய எச்சரிக்கை",
      nextZoneAria: "அடுத்த எச்சரிக்கை",
      riskScoreLabel: "ஒருங்கிணைந்த அபாய மதிப்பெண்",
      demoReportCount: (n) => `${n} அறிக்கைகள்`,
      storyHeading: "வரலாற்று நினைவு",
      checklistHeading: "பாதுகாப்புச் சரிபார்ப்பு பட்டியல் — கட்டுவதற்கு முன்",
      audioReady: "ஒலி வடிவச் சுருக்கம் தயார்",
      audioSpeaking: "அறிக்கை வாசிக்கப்படுகிறது...",
      listenBtn: "கேளுங்கள்",
      stopBtn: "நிறுத்து",
      listenAria: "இந்த அபாய அறிக்கையையும் பாதுகாப்புக் குறிப்புகளையும் ஒலியாகக் கேளுங்கள்",
      stopAria: "வாசிப்பதை நிறுத்து",
      zoomToPin: "குறிக்குச் செல்",
      copyCoords: "ஆயங்களை நகலெடு",
      copied: "நகலெடுக்கப்பட்டது!",
      reportDemoNotePrefix: "நிலை:",
      reportDemoNoteBody:
        "மாதிரி முன்னோட்டத்திற்காக உருவாக்கப்பட்ட விளக்கப் பதிவு மட்டுமே; நிலம் அல்லது கட்டுமான முடிவுகளுக்கு முன் நகராட்சி, புவியியல் மற்றும் மாசுக் கட்டுப்பாட்டு அதிகாரிகளிடம் அதிகாரப்பூர்வமாகச் சரிபார்க்கவும்.",
      reportPendingNoteBody:
        "இது இந்த உலாவியில் பயனரால் சேர்க்கப்பட்ட உள்ளூர் பதிவு; இன்னும் களச் சரிபார்ப்பு நிலுவையில் உள்ளது. இதை அதிகாரப்பூர்வ ஆய்வாகக் கருத வேண்டாம்.",
      emptyTitle: "பொருந்தும் எச்சரிக்கைகள் இல்லை",
      emptyDesc: "தேடலை அழித்து அல்லது 'அனைத்தும்' என்ற வகையைத் தேர்ந்தெடுத்துப் பார்க்கவும்.",
      emptyBtn: "அனைத்து எச்சரிக்கைகளையும் காட்டு",
      errorTitle: "வரைபடத்தைத் திறக்க முடியவில்லை",
      errorDesc:
        "Leaflet.js அல்லது வரைபட அடுக்குகளை ஏற்ற முடியவில்லை (இணைய இணைப்பைச் சரிபார்க்கவும்). வலது பலகையில் உள்ள மறக்கப்பட்ட எச்சரிக்கைகளை நீங்கள் தொடர்ந்து பார்க்கலாம்.",
      // Report a Past Danger Form
      reportFormKicker: "சமூக ஆவணக் காப்பகம்",
      reportFormHeading: "கடந்தகால அபாயத்தைப் பதிவு செய்யுங்கள்",
      reportFormDescLead:
        "மறக்கப்பட்ட வெள்ள இடம், வறண்ட ஏரி, திறந்த கிணறு, கழிவு இடம் அல்லது நிலச்சரிவுப் பகுதியை உங்கள் பகுதியில் பதிவு செய்து நினைவைப் பாதுகாக்க உதவுங்கள். பதிவுகள் இந்த உலாவியில் ",
      reportFormDescTail: " என்ற நிலையில் சேமிக்கப்படும்.",
      lblReportTitle: "அபாயத் தலைப்பு",
      phReportTitle: "எ.கா., பழைய குளக் கரைப் பள்ளம்",
      lblReportCity: "நகரம் / பகுதி",
      phReportCity: "எ.கா., சேலம்",
      lblReportCategory: "வகை",
      lblReportYear: "தோராயமான ஆண்டு",
      phReportYear: "எ.கா., 1988",
      lblReportCoords: "இட ஆயங்கள் (Coordinates)",
      pickOnMap: "வரைபடத்தில் தேர்வு",
      pickingOnMap: "வரைபடத்தைக் கிளிக்...",
      lblReportLat: "அட்சரேகை (Latitude)",
      phReportLat: "எ.கா., 11.6643",
      lblReportLng: "தீர்க்கரேகை (Longitude)",
      phReportLng: "எ.கா., 78.1460",
      lblReportSummary: "சுருக்கமான விளக்கம்",
      phReportSummary: "இங்கு முன்பு என்ன இருந்தது, எதிர்காலக் குடியிருப்பாளர்கள் ஏன் எச்சரிக்கையாக இருக்க வேண்டும் என்பதை எழுதுங்கள்...",
      reportSubmitBtn: "எச்சரிக்கையைச் சமர்ப்பி",
      reportResetBtn: "படிவத்தை அழி",
      submittedHeading: "நீங்கள் சேமித்த அறிக்கைகள்",
      submittedHint:
        "சமர்ப்பிக்கப்பட்ட பதிவுகள் 'சரிபார்ப்பு நிலுவையில்' குறிச்சொல்லுடன் உடனடியாக வரைபடத்தில் தோன்றும்; இவை இந்த உலாவியின் localStorage-இல் மட்டுமே சேமிக்கப்படுகின்றன.",
      submittedEmpty: "இதுவரை சமூக அறிக்கைகள் எதுவும் சேமிக்கப்படவில்லை. படிவத்தை நிரப்பி வரைபடத்தில் புதிய குறியைச் சேர்க்கவும்.",
      submittedViewBtn: "வரைபடத்தில் காட்டு",
      submittedRemoveBtn: "நீக்கு",
      errRequired: "தயவுசெய்து அபாயத் தலைப்பு, நகரம் மற்றும் சுருக்கமான விளக்கத்தை நிரப்பவும்.",
      errYear: "தயவுசெய்து 1800 முதல் 2026 வரையிலான சரியான ஆண்டை உள்ளிடவும்.",
      errCoords: "தயவுசெய்து வரைபடத்தில் இடத்தைத் தேர்வு செய்யவும் அல்லது சரியான அட்சரேகை (-90 முதல் 90) மற்றும் தீர்க்கரேகை (-180 முதல் 180) உள்ளிடவும்.",
      toastReportSaved: "எச்சரிக்கை உள்ளூரில் சேமிக்கப்பட்டு (சரிபார்ப்பு நிலுவையில்) வரைபடத்தில் சேர்க்கப்பட்டது!",
      toastReportRemoved: "சேமிக்கப்பட்ட அறிக்கை வரைபடம் மற்றும் localStorage-இலிருந்து நீக்கப்பட்டது.",
      toastPickStarted: "வரைபடத் தேர்வு இயக்கப்பட்டது — வரைபடத்தில் ஏதேனும் இடத்தைக் கிளிக் செய்யவும்.",
      toastPickDone: (lat, lng) => `ஆயங்கள் தேர்வு செய்யப்பட்டன: ${lat}, ${lng}`,
      userDefaultChecklist: [
        "இந்தப் பகுதிக்குரிய பழைய எல்லை ஆவணங்கள் மற்றும் முந்தைய செயற்கைக்கோள் படங்களைச் சரிபார்க்கவும்.",
        "சுயாதீனச் சரிபார்ப்பிற்காக அப்பகுதியின் மூத்த குடியிருப்பாளர்கள் மற்றும் உள்ளாட்சி அதிகாரிகளிடம் விசாரிக்கவும்.",
        "கட்டுமானத்திற்கு முன் தகுந்த மண், வடிகால் மற்றும் கட்டமைப்புப் பாதுகாப்பு ஆய்வுகளை மேற்கொள்ளவும்."
      ],
      userTimelineNote: (year, stage) =>
        stage === "pre"
          ? `${year}-ஐச் சுற்றிய சமூகப் பதிவு இது; முந்தைய நிலை இன்னும் சரிபார்க்கப்படவில்லை.`
          : `${year} ஆண்டைக் குறிப்பிடும் சமூகப் பதிவு. சுயாதீனக் களச் சரிபார்ப்பு நிலுவையில் உள்ளது.`,
      // Forgotten Warnings Library
      libraryKicker: "உலகளாவிய நினைவு",
      libraryHeading: "மறக்கப்பட்ட எச்சரிக்கைகள் நூலகம்",
      libraryDesc:
        "பல நூற்றாண்டுகளாக உலகின் பல்வேறு சமூகங்கள் கற்களில் செதுக்கியும் பாறைகளைக் குறித்தும் நினைவுச் சின்னங்களை அமைத்தும் எதிர்காலத் தலைமுறைகளை எச்சரித்தன. இருப்பினும் அவசரம் தணியும் போது நினைவு மங்கிவிடுகிறது.",
      // Footer & toasts
      footerDisclaimerLead: "மாதிரி தரவு அறிவிப்பு:",
      footerDisclaimerBody:
        "NinaivuMap-இல் காட்டப்படும் அனைத்து மாதிரிப் பதிவுகள், இடங்கள், வரலாற்றுச் சுருக்கங்கள், காலவரிசைக் குறிப்புகள், அபாய மதிப்பெண்கள் மற்றும் எண்ணிக்கைகள் மாதிரி முன்னோட்டத்திற்காக மட்டுமே உருவாக்கப்பட்டவை. பயனர் பதிவுகள் 'சரிபார்ப்பு நிலுவையில்' என உலாவியின் உள்ளூர் சேமிப்பில் மட்டுமே வைக்கப்படுகின்றன. இவை அதிகாரப்பூர்வ அரசு ஆலோசனைகள் அல்ல.",
      footerMetaPrefix: "NinaivuMap • குடிமக்கள் நினைவு மாதிரி • வரைபடத் தரவு © ",
      footerMetaSuffix: " பங்களிப்பாளர்கள்",
      userLocationTooltip: "உங்கள் இருப்பிடம்",
      toastSwitchedTa: "இடைமுகம், காலவரிசை, படிவம் மற்றும் அனைத்து அட்டைகளும் தமிழுக்கு மாற்றப்பட்டன.",
      toastSpeechUnsupported: "இந்த உலாவியில் ஒலி வாசிப்பு (Speech) வசதி ஆதரிக்கப்படவில்லை.",
      toastSpeechError: "இந்தச் சாதனத்தில் ஒலி வாசிப்பைத் தொடங்க முடியவில்லை.",
      toastSpeechNoTamilVoice:
        "இந்தச் சாதனத்தில் தமிழ் குரல் இல்லை; உலாவியின் இயல்புநிலைக் குரல் பயன்படுத்தப்படுகிறது.",
      toastGeoUnsupported: "உங்கள் உலாவி இருப்பிடச் சேவையை (Geolocation) ஆதரிக்கவில்லை.",
      toastGeoFound: (city, km) =>
        `இருப்பிடம் கண்டறியப்பட்டது. அருகிலுள்ள எச்சரிக்கை: ${city} (${km} கி.மீ தூரம்).`,
      toastGeoCentered: "உங்கள் இருப்பிடம் வரைபடத்தில் மையப்படுத்தப்பட்டது.",
      toastGeoDenied:
        "இருப்பிட அனுமதி மறுக்கப்பட்டது. அனுமதியை இயக்கவும் அல்லது நகரத்தின் பெயரால் தேடவும்.",
      toastGeoFailed:
        "தற்போது உங்கள் இருப்பிடத்தைக் கண்டறிய முடியவில்லை. நகரத்தின் பெயரால் தேடவும்.",
      toastCopied: (text) => `ஆயங்கள் நகலெடுக்கப்பட்டன: ${text}`,
      toastCoordsFallback: (text) => `ஆயங்கள்: ${text}`,
      speechIntro: (loc, score, riskLabel, year) =>
        `${loc.title}. ${loc.city}. அபாய மதிப்பெண் பத்தில் ${score}, ${riskLabel}. வரலாற்று ஆண்டு ${year}.`,
      speechEraPrefix: (year) => `${year} காலவரிசைக் குறிப்பு: `,
      speechChecklistPrefix: "பாதுகாப்புச் சரிபார்ப்பு பட்டியல்: ",
      categories: {
        All: "அனைத்தும்",
        Flood: "வெள்ளம்",
        "Dried Lake": "வறண்ட ஏரி",
        "Open Well": "திறந்த கிணறு",
        "Industrial Waste": "தொழில்துறை கழிவு",
        Landslide: "நிலச்சரிவு"
      },
      riskLabels: {
        high: "அதிக அபாயம்",
        medium: "மிதமான அபாயம்",
        low: "குறைந்த / சரிபார்க்கப்பட்டது"
      }
    }
  };

  /* ---------- Persistence ---------- */
  function loadSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "ta" ? "ta" : "en";
    } catch {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }

  function loadUserReports() {
    try {
      const raw = window.localStorage.getItem(USER_REPORTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          typeof item.id === "string" &&
          typeof item.title === "string" &&
          typeof item.city === "string" &&
          REPORT_CATEGORIES.includes(item.category) &&
          Number.isFinite(Number(item.lat)) &&
          Number.isFinite(Number(item.lng))
      );
    } catch {
      return [];
    }
  }

  function saveUserReports(reports) {
    try {
      window.localStorage.setItem(USER_REPORTS_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage errors
    }
  }

  // App State
  const state = {
    category: "All",
    query: "",
    selectedId: null,
    lang: loadSavedLang(),
    eraYear: 2026,
    isSpeaking: false,
    isPickingLocation: false,
    dropdownFocusIndex: -1,
    locationNotice: null, // { type: 'error' | 'success', kind: 'unsupported' | 'denied' | 'failed' | 'found' | 'centered', city?, km? }
    userReports: loadUserReports()
  };

  // DOM References
  const els = {
    brandReset: document.getElementById("brand-reset"),
    brandSub: document.getElementById("brand-sub"),
    searchLabel: document.getElementById("search-label"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    searchResults: document.getElementById("search-results"),
    locateBtn: document.getElementById("locate-btn"),
    locateLabel: document.getElementById("locate-label"),
    langToggle: document.getElementById("lang-toggle"),
    locationBanner: document.getElementById("location-banner"),
    locationBannerText: document.getElementById("location-banner-text"),
    locationBannerClose: document.getElementById("location-banner-close"),
    heroSection: document.getElementById("hero-section"),
    heroBadgeText: document.getElementById("hero-badge-text"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    statLabelMapped: document.getElementById("stat-label-mapped"),
    statLabelWarnings: document.getElementById("stat-label-warnings"),
    statLabelReports: document.getElementById("stat-label-reports"),
    statMapped: document.getElementById("stat-mapped"),
    statMappedMeta: document.getElementById("stat-mapped-meta"),
    statWarnings: document.getElementById("stat-warnings"),
    statWarningsMeta: document.getElementById("stat-warnings-meta"),
    statReports: document.getElementById("stat-reports"),
    statReportsMeta: document.getElementById("stat-reports-meta"),
    categoryChips: document.getElementById("category-chips"),
    resetViewBtn: document.getElementById("reset-view-btn"),
    resetLabel: document.getElementById("reset-label"),
    mapCard: document.getElementById("map-card"),
    mapContainer: document.getElementById("map"),
    eraBadgeYear: document.getElementById("era-badge-year"),
    eraBadgeLabel: document.getElementById("era-badge-label"),
    mapPickBanner: document.getElementById("map-pick-banner"),
    mapPickText: document.getElementById("map-pick-text"),
    mapPickCancel: document.getElementById("map-pick-cancel"),
    mapLegend: document.getElementById("map-legend"),
    mapFilterStatus: document.getElementById("map-filter-status"),
    mapStatusText: document.getElementById("map-status-text"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    legendHigh: document.getElementById("legend-high"),
    legendMedium: document.getElementById("legend-medium"),
    legendLow: document.getElementById("legend-low"),
    legendPending: document.getElementById("legend-pending"),
    mapEmptyOverlay: document.getElementById("map-empty-overlay"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    mapErrorOverlay: document.getElementById("map-error-overlay"),
    errorTitle: document.getElementById("error-title"),
    errorDesc: document.getElementById("error-desc"),
    timelineCard: document.getElementById("timeline-card"),
    timelineKicker: document.getElementById("timeline-kicker"),
    timelineHeading: document.getElementById("timeline-heading"),
    eraSliderLabel: document.getElementById("era-slider-label"),
    eraSlider: document.getElementById("era-slider"),
    eraWaterCount: document.getElementById("era-water-count"),
    eraWaterLabel: document.getElementById("era-water-label"),
    eraRiskCount: document.getElementById("era-risk-count"),
    eraRiskLabel: document.getElementById("era-risk-label"),
    eraComparePill: document.getElementById("era-compare-pill"),
    eraSub1960: document.getElementById("era-sub-1960"),
    eraSub1990: document.getElementById("era-sub-1990"),
    eraSub2026: document.getElementById("era-sub-2026"),
    eraTicks: document.getElementById("era-ticks"),
    timelineNoteTag: document.getElementById("timeline-note-tag"),
    timelineNoteText: document.getElementById("timeline-note-text"),
    workspaceSection: document.getElementById("workspace-section"),
    reportPanel: document.getElementById("report-panel"),
    panelHeading: document.getElementById("panel-heading"),
    panelStatusChip: document.getElementById("panel-status-chip"),
    reportBody: document.getElementById("report-body"),
    // Report Form elements
    reportFormKicker: document.getElementById("report-form-kicker"),
    reportFormHeading: document.getElementById("report-form-heading"),
    reportFormDesc: document.getElementById("report-form-desc"),
    reportFormBadge: document.getElementById("report-form-badge"),
    dangerReportForm: document.getElementById("danger-report-form"),
    lblReportTitle: document.getElementById("lbl-report-title"),
    reportTitleInput: document.getElementById("report-title-input"),
    lblReportCity: document.getElementById("lbl-report-city"),
    reportCityInput: document.getElementById("report-city-input"),
    lblReportCategory: document.getElementById("lbl-report-category"),
    reportCategoryInput: document.getElementById("report-category-input"),
    lblReportYear: document.getElementById("lbl-report-year"),
    reportYearInput: document.getElementById("report-year-input"),
    lblReportCoords: document.getElementById("lbl-report-coords"),
    pickOnMapBtn: document.getElementById("pick-on-map-btn"),
    pickOnMapLabel: document.getElementById("pick-on-map-label"),
    lblReportLat: document.getElementById("lbl-report-lat"),
    reportLatInput: document.getElementById("report-lat-input"),
    lblReportLng: document.getElementById("lbl-report-lng"),
    reportLngInput: document.getElementById("report-lng-input"),
    lblReportSummary: document.getElementById("lbl-report-summary"),
    reportSummaryInput: document.getElementById("report-summary-input"),
    reportFormError: document.getElementById("report-form-error"),
    reportSubmitBtn: document.getElementById("report-submit-btn"),
    reportResetBtn: document.getElementById("report-reset-btn"),
    submittedHeading: document.getElementById("submitted-heading"),
    submittedDrawer: document.getElementById("submitted-drawer"),
    submittedCount: document.getElementById("submitted-count"),
    submittedHint: document.getElementById("submitted-hint"),
    submittedList: document.getElementById("submitted-list"),
    // Library elements
    libraryKicker: document.getElementById("library-kicker"),
    libraryHeading: document.getElementById("library-heading"),
    libraryDesc: document.getElementById("library-desc"),
    libraryGrid: document.getElementById("library-grid"),
    // Footer & Toast
    footerDisclaimer: document.getElementById("footer-disclaimer"),
    footerMeta: document.getElementById("footer-meta"),
    toast: document.getElementById("toast")
  };

  // Leaflet & Speech State
  let map = null;
  let markersLayer = null;
  let userMarker = null;
  let userCircle = null;
  let draftMarker = null;
  const markerById = new Map();
  let toastTimer = null;
  let availableVoices = [];

  /* ---------- Data & Localization Helpers ---------- */
  function getAllData() {
    return [...BASE_DATA, ...state.userReports];
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t() {
    return I18N[state.lang] || I18N.en;
  }

  function getLocalizedEntry(entry) {
    const copy = t();
    if (entry.isUserReport) {
      return {
        ...entry,
        safetyChecklist: copy.userDefaultChecklist,
        verificationStatus: copy.pendingVerification
      };
    }
    if (state.lang === "ta" && entry.ta) {
      return {
        ...entry,
        title: entry.ta.title || entry.title,
        city: entry.ta.city || entry.city,
        district: entry.ta.district || entry.district,
        summary: entry.ta.summary || entry.summary,
        safetyChecklist: Array.isArray(entry.ta.safetyChecklist)
          ? entry.ta.safetyChecklist
          : entry.safetyChecklist,
        verificationStatus: entry.ta.verificationStatus || copy.demoArchive
      };
    }
    return entry;
  }

  function getEraEntry(entry, year = state.eraYear) {
    if (!entry) return { waterbody: false, riskActive: true, note: "", noteTa: "" };
    if (entry.isUserReport) {
      const eventYear = Number(entry.historicYear) || 2026;
      const isActive = year >= eventYear || year === 2026;
      return {
        waterbody: false,
        riskActive: isActive,
        note: I18N.en.userTimelineNote(eventYear, isActive ? "active" : "pre"),
        noteTa: I18N.ta.userTimelineNote(eventYear, isActive ? "active" : "pre")
      };
    }
    if (!entry.timeline) return { waterbody: false, riskActive: true, note: "", noteTa: "" };
    return (
      entry.timeline[year] ||
      entry.timeline[2026] || { waterbody: false, riskActive: true, note: "", noteTa: "" }
    );
  }

  function getEraNoteText(entry, year = state.eraYear) {
    const info = getEraEntry(entry, year);
    return state.lang === "ta" ? info.noteTa || info.note : info.note;
  }

  function showToast(message, durationMs = 3600) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, durationMs);
  }

  function renderLocationBanner() {
    if (!els.locationBanner || !els.locationBannerText) return;
    const notice = state.locationNotice;
    if (!notice) {
      els.locationBanner.hidden = true;
      els.locationBanner.classList.remove("is-error", "is-success");
      return;
    }

    const copy = t();
    let message = "";
    if (notice.kind === "unsupported") message = copy.toastGeoUnsupported;
    else if (notice.kind === "denied") message = copy.toastGeoDenied;
    else if (notice.kind === "failed") message = copy.toastGeoFailed;
    else if (notice.kind === "centered") message = copy.toastGeoCentered;
    else if (notice.kind === "found") {
      const target = getAllData().find((item) => item.id === notice.nearestId);
      const city = target ? getLocalizedEntry(target).city : notice.city || "";
      message = copy.toastGeoFound(city, notice.km);
    }

    els.locationBannerText.textContent = message;
    els.locationBanner.classList.toggle("is-error", notice.type === "error");
    els.locationBanner.classList.toggle("is-success", notice.type === "success");
    els.locationBanner.hidden = false;
  }

  function setLocationNotice(notice) {
    state.locationNotice = notice;
    renderLocationBanner();
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatCoords(lat, lng) {
    const ns = lat >= 0 ? "N" : "S";
    const ew = lng >= 0 ? "E" : "W";
    return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lng).toFixed(4)}° ${ew}`;
  }

  function matchesQuery(entry, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    const catTa = I18N.ta.categories[entry.category] || "";
    const riskTa = I18N.ta.riskLabels[entry.riskLevel] || "";
    const statusTa = entry.isUserReport ? I18N.ta.pendingVerification : I18N.ta.demoArchive;
    const haystack = [
      entry.title,
      entry.city,
      entry.district || "",
      entry.category,
      catTa,
      entry.riskLevel,
      riskTa,
      entry.verificationStatus || "",
      statusTa,
      String(entry.historicYear),
      entry.summary,
      entry.ta ? entry.ta.title : "",
      entry.ta ? entry.ta.city : "",
      entry.ta ? entry.ta.district : "",
      entry.ta ? entry.ta.summary : ""
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredData() {
    return getAllData().filter((entry) => {
      const catOk = state.category === "All" || entry.category === state.category;
      return catOk && matchesQuery(entry, state.query);
    });
  }

  /* ---------- Web Speech API ("Listen" / "Stop") ---------- */
  function speechSupported() {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof window.SpeechSynthesisUtterance !== "undefined"
    );
  }

  function refreshVoices() {
    if (!speechSupported()) return;
    try {
      availableVoices = window.speechSynthesis.getVoices() || [];
    } catch {
      availableVoices = [];
    }
  }

  function pickVoice(langCode) {
    if (!availableVoices.length) refreshVoices();
    const prefix = langCode.split("-")[0].toLowerCase();
    return (
      availableVoices.find((v) => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
      availableVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function updateAudioBarUI() {
    const bar = document.getElementById("audio-bar");
    if (!bar) return;
    const copy = t();
    const status = document.getElementById("audio-status-text");
    const eq = document.getElementById("audio-eq");
    const listenBtn = document.getElementById("listen-btn");
    const stopBtn = document.getElementById("stop-speech-btn");

    bar.classList.toggle("is-speaking", state.isSpeaking);
    if (eq) eq.hidden = !state.isSpeaking;
    if (status) {
      status.textContent = state.isSpeaking ? copy.audioSpeaking : copy.audioReady;
    }
    if (listenBtn) listenBtn.hidden = state.isSpeaking;
    if (stopBtn) stopBtn.hidden = !state.isSpeaking;
  }

  function stopSpeech() {
    state.isSpeaking = false;
    if (speechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    updateAudioBarUI();
  }

  function buildSpeechText(rawEntry) {
    const copy = t();
    const loc = getLocalizedEntry(rawEntry);
    const riskLabel = copy.riskLabels[rawEntry.riskLevel] || rawEntry.riskLevel;
    const eraNote = getEraNoteText(rawEntry, state.eraYear);
    const tips = (loc.safetyChecklist || []).join(" ");
    return [
      copy.speechIntro(loc, rawEntry.riskScore, riskLabel, rawEntry.historicYear),
      loc.summary,
      eraNote ? `${copy.speechEraPrefix(state.eraYear)}${eraNote}` : "",
      tips ? `${copy.speechChecklistPrefix}${tips}` : ""
    ]
      .filter(Boolean)
      .join(" ");
  }

  function startSpeech() {
    const copy = t();
    if (!speechSupported()) {
      showToast(copy.toastSpeechUnsupported);
      return;
    }
    const rawEntry = getAllData().find((item) => item.id === state.selectedId);
    if (!rawEntry) return;

    stopSpeech();

    const targetLang = state.lang === "ta" ? "ta-IN" : "en-IN";
    const utterance = new window.SpeechSynthesisUtterance(buildSpeechText(rawEntry));
    utterance.lang = targetLang;
    utterance.rate = state.lang === "ta" ? 0.94 : 0.98;
    utterance.pitch = 1;

    const voice = pickVoice(targetLang);
    if (voice) {
      utterance.voice = voice;
    } else if (state.lang === "ta") {
      showToast(copy.toastSpeechNoTamilVoice, 4200);
    }

    utterance.onstart = () => {
      state.isSpeaking = true;
      updateAudioBarUI();
    };
    utterance.onend = () => {
      state.isSpeaking = false;
      updateAudioBarUI();
    };
    utterance.onerror = (event) => {
      state.isSpeaking = false;
      updateAudioBarUI();
      if (event && event.error !== "canceled" && event.error !== "interrupted") {
        showToast(t().toastSpeechError);
      }
    };

    state.isSpeaking = true;
    updateAudioBarUI();
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      state.isSpeaking = false;
      updateAudioBarUI();
      showToast(copy.toastSpeechError);
    }
  }

  /* ---------- Pick-on-Map Coordinate Helper ---------- */
  function setPickingMode(active, options = {}) {
    const { scrollToMap = false } = options;
    state.isPickingLocation = Boolean(active);
    const copy = t();

    if (els.mapContainer) {
      els.mapContainer.classList.toggle("is-picking", state.isPickingLocation);
    }
    if (els.mapPickBanner) {
      els.mapPickBanner.hidden = !state.isPickingLocation;
    }
    if (els.pickOnMapBtn) {
      els.pickOnMapBtn.classList.toggle("is-picking", state.isPickingLocation);
      els.pickOnMapBtn.setAttribute(
        "aria-pressed",
        state.isPickingLocation ? "true" : "false"
      );
    }
    if (els.pickOnMapLabel) {
      els.pickOnMapLabel.textContent = state.isPickingLocation
        ? copy.pickingOnMap
        : copy.pickOnMap;
    }

    if (state.isPickingLocation) {
      if (scrollToMap && els.mapCard) {
        els.mapCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      showToast(copy.toastPickStarted, 3200);
    }
  }

  function updateDraftMarker(lat, lng) {
    if (!map) return;
    if (draftMarker) {
      draftMarker.setLatLng([lat, lng]);
    } else {
      draftMarker = L.marker([lat, lng], {
        icon: L.divIcon({
          className: "nm-marker-wrap",
          html: '<div class="nm-draft-pin"></div>',
          iconSize: [22, 22],
          iconAnchor: [11, 11]
        }),
        zIndexOffset: 1200
      }).addTo(map);
    }
  }

  function clearDraftMarker() {
    if (draftMarker && map) {
      map.removeLayer(draftMarker);
    }
    draftMarker = null;
  }

  function handlePickedCoords(lat, lng) {
    const latStr = Number(lat).toFixed(4);
    const lngStr = Number(lng).toFixed(4);
    if (els.reportLatInput) els.reportLatInput.value = latStr;
    if (els.reportLngInput) els.reportLngInput.value = lngStr;
    updateDraftMarker(Number(latStr), Number(lngStr));
    setPickingMode(false);
    showToast(t().toastPickDone(latStr, lngStr), 3000);
    if (els.dangerReportForm) {
      els.dangerReportForm.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /* ---------- Leaflet Map Initialization ---------- */
  function createPinIcon(entry, isSelected) {
    const color = RISK_COLORS[entry.riskLevel] || RISK_COLORS.medium;
    const stroke = isSelected
      ? "#f59e0b"
      : entry.isUserReport
        ? "#38bdf8"
        : "#0f172a";
    const strokeWidth = isSelected ? 2.5 : entry.isUserReport ? 2.2 : 1.7;
    const eraInfo = getEraEntry(entry, state.eraYear);
    const showWaterRing = state.eraYear !== 2026 && eraInfo.waterbody;
    const isCalmHistorical = state.eraYear !== 2026 && !eraInfo.riskActive;

    const pulseHtml =
      (entry.riskLevel === "high" && state.eraYear === 2026) || isSelected
        ? `<span class="nm-pin-pulse" style="background:${isSelected ? "#f59e0b" : color};"></span>`
        : "";
    const waterRingHtml = showWaterRing ? `<span class="nm-pin-water-ring"></span>` : "";

    const html = `
      <div class="nm-pin ${isSelected ? "is-selected" : ""} ${isCalmHistorical ? "is-historical-calm" : ""}">
        ${waterRingHtml}
        ${pulseHtml}
        <svg viewBox="0 0 32 38" width="32" height="38" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M16 1.8C8.4 1.8 2.4 7.8 2.4 15.2C2.4 24.7 16 36.4 16 36.4C16 36.4 29.6 24.7 29.6 15.2C29.6 7.8 23.6 1.8 16 1.8Z"
            fill="${color}"
            stroke="${stroke}"
            stroke-width="${strokeWidth}"
            ${entry.isUserReport ? 'stroke-dasharray="3 1.5"' : ""}
          />
          <circle cx="16" cy="14.6" r="8.2" fill="rgba(15,23,42,0.42)" />
        </svg>
        <span class="nm-pin-score">${escapeHtml(entry.isUserReport ? "P" : entry.riskScore)}</span>
      </div>
    `;

    return L.divIcon({
      className: "nm-marker-wrap",
      html,
      iconSize: [32, 38],
      iconAnchor: [16, 37],
      tooltipAnchor: [0, -34]
    });
  }

  function initMap() {
    if (typeof window.L === "undefined") {
      els.mapErrorOverlay.hidden = false;
      return;
    }

    map = L.map("map", {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: true
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);

    map.on("click", (e) => {
      if (state.isPickingLocation && e.latlng) {
        handlePickedCoords(e.latlng.lat, e.latlng.lng);
      }
    });
  }

  function fitMapToEntries(entries, maxZoom = 12) {
    if (!map || entries.length === 0) return;
    if (entries.length === 1) {
      map.flyTo([entries[0].lat, entries[0].lng], 13, { duration: 0.7 });
      return;
    }
    const bounds = L.latLngBounds(entries.map((item) => [item.lat, item.lng]));
    map.fitBounds(bounds.pad(0.16), { maxZoom, animate: true, duration: 0.65 });
  }

  function renderMarkers(filtered) {
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    markerById.clear();

    const copy = t();

    filtered.forEach((entry) => {
      const loc = getLocalizedEntry(entry);
      const isSelected = entry.id === state.selectedId;
      const eraInfo = getEraEntry(entry, state.eraYear);
      const marker = L.marker([entry.lat, entry.lng], {
        icon: createPinIcon(entry, isSelected),
        title: `${loc.title} — ${loc.city}`,
        zIndexOffset: isSelected
          ? 1000
          : entry.isUserReport
            ? 500
            : entry.riskLevel === "high"
              ? 300
              : 100
      });

      const catLabel = copy.categories[entry.category] || entry.category;
      const riskLabel = copy.riskLabels[entry.riskLevel] || entry.riskLevel;
      const badgeLine = entry.isUserReport
        ? copy.pendingVerification
        : eraInfo.waterbody
          ? copy.eraTooltipWater(state.eraYear)
          : eraInfo.riskActive
            ? copy.eraTooltipRisk(state.eraYear)
            : copy.eraTooltipCalm(state.eraYear);

      marker.bindTooltip(
        `${escapeHtml(loc.title)}<span class="tooltip-sub">${escapeHtml(loc.city)} &bull; ${escapeHtml(catLabel)} &bull; ${escapeHtml(riskLabel)} (${escapeHtml(entry.riskScore)}/10)</span><span class="tooltip-sub">${escapeHtml(badgeLine)}</span>`,
        {
          direction: "top",
          className: "nm-tooltip",
          opacity: 1
        }
      );

      marker.on("click", () => {
        if (state.isPickingLocation) {
          handlePickedCoords(entry.lat, entry.lng);
          return;
        }
        selectEntry(entry.id, { zoom: true, scrollPanel: true });
      });

      marker.addTo(markersLayer);
      markerById.set(entry.id, marker);
    });

    if (userMarker) {
      userMarker.setTooltipContent(copy.userLocationTooltip);
    }
  }

  /* ---------- UI Rendering ---------- */
  function renderCategoryChips() {
    const copy = t();
    const queryFiltered = getAllData().filter((entry) => matchesQuery(entry, state.query));

    els.categoryChips.innerHTML = CATEGORIES.map((category) => {
      const count =
        category === "All"
          ? queryFiltered.length
          : queryFiltered.filter((item) => item.category === category).length;
      const isActive = state.category === category;
      const label = copy.categories[category] || category;

      return `
        <button
          type="button"
          class="chip ${isActive ? "is-active" : ""}"
          data-category="${escapeHtml(category)}"
          aria-pressed="${isActive ? "true" : "false"}"
        >
          <span>${escapeHtml(label)}</span>
          <span class="chip-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function renderStats(filtered) {
    const copy = t();
    const allTotal = getAllData().length;
    const highCount = filtered.filter((e) => e.riskLevel === "high").length;
    const warningCount = filtered.filter(
      (e) => e.riskLevel === "high" || e.riskLevel === "medium"
    ).length;
    const totalReports = filtered.reduce(
      (sum, e) => sum + (Number(e.demoReports) || 0),
      0
    );
    const pendingCount = filtered.filter((e) => e.isUserReport).length;

    els.statMapped.textContent = String(filtered.length);
    els.statMappedMeta.textContent =
      filtered.length === allTotal
        ? copy.statMappedDefault
        : copy.statFilteredMeta(filtered.length, allTotal);

    els.statWarnings.textContent = String(warningCount);
    els.statWarningsMeta.textContent = copy.statWarningsMeta(highCount);

    els.statReports.textContent = totalReports.toLocaleString("en-IN");
    els.statReportsMeta.textContent = copy.statReportsSub(pendingCount);
  }

  function renderTimeline(filtered) {
    const copy = t();
    const eraIndex = Math.max(0, ERAS.indexOf(state.eraYear));

    if (els.mapCard) els.mapCard.dataset.era = String(state.eraYear);
    if (els.eraBadgeYear) els.eraBadgeYear.textContent = String(state.eraYear);
    if (els.eraBadgeLabel) {
      els.eraBadgeLabel.textContent = copy.eraBadges[state.eraYear] || "";
    }

    if (els.eraSlider) {
      els.eraSlider.value = String(eraIndex);
      els.eraSlider.setAttribute("aria-valuenow", String(state.eraYear));
      els.eraSlider.setAttribute(
        "aria-valuetext",
        `${state.eraYear} — ${copy.eraTicks[state.eraYear] || ""}`
      );
    }

    document.querySelectorAll(".era-tick[data-era-index]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.eraIndex) === eraIndex);
    });

    const waterNow = filtered.filter((e) => getEraEntry(e, state.eraYear).waterbody).length;
    const riskNow = filtered.filter((e) => getEraEntry(e, state.eraYear).riskActive).length;
    const water2026 = filtered.filter((e) => getEraEntry(e, 2026).waterbody).length;
    const risk2026 = filtered.filter((e) => getEraEntry(e, 2026).riskActive).length;
    const water1960 = filtered.filter((e) => getEraEntry(e, 1960).waterbody).length;
    const risk1960 = filtered.filter((e) => getEraEntry(e, 1960).riskActive).length;

    if (els.eraWaterCount) els.eraWaterCount.textContent = String(waterNow);
    if (els.eraRiskCount) els.eraRiskCount.textContent = String(riskNow);
    if (els.eraComparePill) {
      els.eraComparePill.textContent =
        state.eraYear === 2026
          ? copy.eraCompareBaseline(water1960, risk1960)
          : copy.eraCompareToday(water2026, risk2026);
    }

    const selected = filtered.find((e) => e.id === state.selectedId) || null;
    if (els.timelineNoteTag) els.timelineNoteTag.textContent = String(state.eraYear);
    if (els.timelineNoteText) {
      if (selected) {
        const loc = getLocalizedEntry(selected);
        els.timelineNoteText.textContent = `${loc.city} — ${getEraNoteText(selected, state.eraYear)}`;
      } else {
        els.timelineNoteText.textContent = copy.eraOverviewNotes[state.eraYear] || "";
      }
    }
  }

  function renderMapStatus(filtered) {
    const copy = t();
    const total = getAllData().length;
    const hasFilter = state.category !== "All" || state.query.trim() !== "";
    els.mapEmptyOverlay.hidden = filtered.length > 0;

    if (hasFilter && filtered.length > 0) {
      els.mapFilterStatus.hidden = false;
      const parts = [];
      if (state.category !== "All") {
        parts.push(copy.categories[state.category] || state.category);
      }
      if (state.query.trim()) parts.push(`"${state.query.trim()}"`);
      els.mapStatusText.textContent = copy.filterStatusText(filtered.length, total, parts);
    } else {
      els.mapFilterStatus.hidden = true;
    }
  }

  function renderScoreBar(score, riskLevel) {
    const clamped = Math.max(0, Math.min(10, Math.round(score)));
    const segments = [];
    for (let i = 1; i <= 10; i++) {
      const cls = i <= clamped ? `score-seg fill-${riskLevel}` : "score-seg";
      segments.push(`<span class="${cls}"></span>`);
    }
    return `<div class="score-bar-track" aria-hidden="true">${segments.join("")}</div>`;
  }

  function renderReportPanel(filtered) {
    const copy = t();
    const rawSelected = filtered.find((e) => e.id === state.selectedId) || null;

    if (!rawSelected) {
      const sorted = [...filtered].sort((a, b) => {
        if (Boolean(b.isUserReport) !== Boolean(a.isUserReport)) {
          return b.isUserReport ? 1 : -1;
        }
        return b.riskScore - a.riskScore;
      });
      const listHtml =
        sorted.length === 0
          ? `<div class="report-empty-list">${escapeHtml(copy.emptyTitle)}. ${escapeHtml(copy.emptyDesc)}</div>`
          : sorted
              .map((entry) => {
                const loc = getLocalizedEntry(entry);
                const catLabel = copy.categories[entry.category] || entry.category;
                const riskClass = `risk-${entry.riskLevel}`;
                const pendingBadge = entry.isUserReport
                  ? `<span class="tag tag-pending">${escapeHtml(copy.pendingVerification)}</span>`
                  : "";
                return `
                  <button type="button" class="zone-item" data-select-id="${escapeHtml(entry.id)}">
                    <div class="zone-item-left">
                      <h3 class="zone-item-title">${escapeHtml(loc.title)}</h3>
                      <div class="zone-item-meta">
                        <span>${escapeHtml(loc.city)}</span>
                        <span>&bull;</span>
                        <span>${escapeHtml(catLabel)}</span>
                        <span>&bull;</span>
                        <span>${escapeHtml(entry.historicYear)}</span>
                        ${pendingBadge}
                      </div>
                    </div>
                    <span class="zone-score-pill ${riskClass}">${escapeHtml(entry.riskScore)}/10</span>
                  </button>
                `;
              })
              .join("");

      els.reportBody.innerHTML = `
        <div class="overview-intro">
          <p class="overview-intro-title">${escapeHtml(copy.overviewTitle)}</p>
          <p class="overview-intro-text">${escapeHtml(copy.overviewText)}</p>
        </div>
        <div class="overview-list-header">
          <span>${escapeHtml(copy.visibleListLabel)}</span>
          <span>${sorted.length}</span>
        </div>
        <div class="zone-list">${listHtml}</div>
      `;
      return;
    }

    const selected = getLocalizedEntry(rawSelected);
    const catLabel = copy.categories[selected.category] || selected.category;
    const riskLabel = copy.riskLabels[selected.riskLevel] || selected.riskLevel;
    const riskColor = RISK_COLORS[selected.riskLevel] || RISK_COLORS.medium;
    const coordsText = formatCoords(selected.lat, selected.lng);
    const reportsCount = Number(selected.demoReports) || 0;
    const eraNote = getEraNoteText(rawSelected, state.eraYear);
    const statusBadgeClass = rawSelected.isUserReport ? "tag tag-pending" : "tag";

    const checklistHtml = (selected.safetyChecklist || [])
      .map(
        (tip) => `
          <li class="checklist-item">
            <span class="check-icon" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none">
                <path d="M2.2 6.2L4.8 8.8L9.8 3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span>${escapeHtml(tip)}</span>
          </li>
        `
      )
      .join("");

    els.reportBody.innerHTML = `
      <div class="report-nav-row">
        <button type="button" class="back-link" id="back-to-overview">
          <span aria-hidden="true">&larr;</span>
          <span>${escapeHtml(copy.backToList)}</span>
        </button>
        <div class="report-step-btns">
          <button type="button" class="icon-btn" id="prev-zone-btn" title="${escapeHtml(copy.prevZoneAria)}" aria-label="${escapeHtml(copy.prevZoneAria)}">&lsaquo;</button>
          <button type="button" class="icon-btn" id="next-zone-btn" title="${escapeHtml(copy.nextZoneAria)}" aria-label="${escapeHtml(copy.nextZoneAria)}">&rsaquo;</button>
        </div>
      </div>

      <div class="report-badges">
        <span class="tag tag-amber">${escapeHtml(catLabel)}</span>
        <span class="tag">${escapeHtml(selected.historicYear)}</span>
        <span class="${statusBadgeClass}">${escapeHtml(selected.verificationStatus)}</span>
        <span class="tag">${escapeHtml(selected.id)}</span>
      </div>

      <div>
        <h3 class="report-title">${escapeHtml(selected.title)}</h3>
        <div class="report-location">
          <span>${escapeHtml(selected.city)}${selected.district ? `, ${escapeHtml(selected.district)}` : ""}</span>
          <span class="coord-chip">${escapeHtml(coordsText)}</span>
        </div>
      </div>

      <div class="audio-bar ${state.isSpeaking ? "is-speaking" : ""}" id="audio-bar">
        <div class="audio-status">
          <span class="eq-bars" id="audio-eq" aria-hidden="true" ${state.isSpeaking ? "" : "hidden"}>
            <span></span><span></span><span></span>
          </span>
          <span id="audio-status-text">${escapeHtml(state.isSpeaking ? copy.audioSpeaking : copy.audioReady)}</span>
        </div>
        <button
          type="button"
          id="listen-btn"
          class="btn btn-sm btn-listen"
          aria-label="${escapeHtml(copy.listenAria)}"
          ${state.isSpeaking ? "hidden" : ""}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 8H7L11.5 4.2V15.8L7 12H4V8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
            <path d="M14.2 7.2C15.1 8.1 15.1 11.9 14.2 12.8M16.4 5C18.3 7.2 18.3 12.8 16.4 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <span>${escapeHtml(copy.listenBtn)}</span>
        </button>
        <button
          type="button"
          id="stop-speech-btn"
          class="btn btn-sm btn-stop"
          aria-label="${escapeHtml(copy.stopAria)}"
          ${state.isSpeaking ? "" : "hidden"}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect x="5.5" y="5.5" width="9" height="9" rx="1.8" fill="currentColor" />
          </svg>
          <span>${escapeHtml(copy.stopBtn)}</span>
        </button>
      </div>

      <div class="risk-score-box">
        <div class="risk-score-top">
          <span class="risk-score-label">${escapeHtml(copy.riskScoreLabel)}</span>
          <span class="risk-level-badge risk-${escapeHtml(selected.riskLevel)}">${escapeHtml(riskLabel)}</span>
        </div>
        <div class="risk-score-value-row">
          <div>
            <span class="risk-score-num" style="color:${riskColor};">${escapeHtml(selected.riskScore)}</span>
            <span class="risk-score-denom">/ 10</span>
          </div>
          <span class="risk-score-reports">${escapeHtml(copy.demoReportCount(reportsCount))}</span>
        </div>
        ${renderScoreBar(selected.riskScore, selected.riskLevel)}
      </div>

      ${
        eraNote
          ? `<div class="era-context-strip"><strong>${escapeHtml(state.eraYear)}:</strong> ${escapeHtml(eraNote)}</div>`
          : ""
      }

      <section class="story-card" aria-label="${escapeHtml(copy.storyHeading)}">
        <h4 class="section-heading">
          <span>${escapeHtml(copy.storyHeading)}</span>
          <span>${escapeHtml(selected.historicYear)}</span>
        </h4>
        <p class="story-text">${escapeHtml(selected.summary)}</p>
      </section>

      <section class="checklist-card" aria-label="${escapeHtml(copy.checklistHeading)}">
        <h4 class="section-heading">${escapeHtml(copy.checklistHeading)}</h4>
        <ul class="checklist">${checklistHtml}</ul>
      </section>

      <div class="report-actions">
        <button type="button" class="btn btn-amber" id="zoom-pin-btn">${escapeHtml(copy.zoomToPin)}</button>
        <button type="button" class="btn btn-ghost" id="copy-coords-btn">${escapeHtml(copy.copyCoords)}</button>
      </div>

      <p class="report-demo-note">
        ${escapeHtml(copy.reportDemoNotePrefix)} <strong>${escapeHtml(selected.verificationStatus)}</strong> — ${escapeHtml(rawSelected.isUserReport ? copy.reportPendingNoteBody : copy.reportDemoNoteBody)}
      </p>
    `;
  }

  function renderSubmittedReports() {
    const copy = t();
    if (els.submittedCount) {
      els.submittedCount.textContent = String(state.userReports.length);
    }
    if (!els.submittedList) return;

    if (state.userReports.length === 0) {
      els.submittedList.innerHTML = `<div class="submitted-empty">${escapeHtml(copy.submittedEmpty)}</div>`;
      return;
    }

    els.submittedList.innerHTML = [...state.userReports]
      .reverse()
      .map((entry) => {
        const catLabel = copy.categories[entry.category] || entry.category;
        return `
          <div class="submitted-item">
            <div class="submitted-item-top">
              <button type="button" class="submitted-item-title" data-view-report="${escapeHtml(entry.id)}">
                ${escapeHtml(entry.title)}
              </button>
              <span class="tag tag-pending">${escapeHtml(copy.pendingVerification)}</span>
            </div>
            <div class="submitted-item-meta">
              <span>${escapeHtml(entry.city)}</span>
              <span>&bull;</span>
              <span>${escapeHtml(catLabel)}</span>
              <span>&bull;</span>
              <span>${escapeHtml(entry.historicYear)}</span>
            </div>
            <div class="submitted-item-actions">
              <button type="button" class="back-link" data-view-report="${escapeHtml(entry.id)}">
                ${escapeHtml(copy.submittedViewBtn)} &rarr;
              </button>
              <button type="button" class="btn-link-danger" data-delete-report="${escapeHtml(entry.id)}">
                ${escapeHtml(copy.submittedRemoveBtn)}
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderLibrary() {
    if (!els.libraryGrid) return;
    const langKey = state.lang === "ta" ? "ta" : "en";
    els.libraryGrid.innerHTML = LIBRARY_CARDS.map((card) => {
      const content = card[langKey];
      return `
        <article class="library-card">
          <div class="library-card-top">
            <span class="library-emblem ${escapeHtml(card.emblemClass)}">${card.iconSvg}</span>
            <span class="library-era-tag">${escapeHtml(content.eraTag)}</span>
          </div>
          <h3 class="library-title">${escapeHtml(content.title)}</h3>
          <p class="library-location">${escapeHtml(content.location)}</p>
          <blockquote class="library-quote">${escapeHtml(content.quote)}</blockquote>
          <p class="library-body">${escapeHtml(content.body)}</p>
          <div class="library-lesson">
            <strong>${escapeHtml(content.lessonLabel)}</strong>
            <span>${escapeHtml(content.lesson)}</span>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderCategorySelectOptions() {
    if (!els.reportCategoryInput) return;
    const copy = t();
    const prevValue = els.reportCategoryInput.value || "Flood";
    els.reportCategoryInput.innerHTML = REPORT_CATEGORIES.map((category) => {
      const label = copy.categories[category] || category;
      return `<option value="${escapeHtml(category)}">${escapeHtml(label)}</option>`;
    }).join("");
    els.reportCategoryInput.value = REPORT_CATEGORIES.includes(prevValue)
      ? prevValue
      : "Flood";
  }

  function applyStaticTranslations() {
    const copy = t();
    document.documentElement.lang = state.lang;
    document.title = copy.pageTitle;

    els.brandReset.setAttribute("aria-label", copy.brandAria);
    els.brandSub.textContent = copy.brandSub;

    if (els.searchLabel) els.searchLabel.textContent = copy.searchLabel;
    els.searchInput.placeholder = copy.searchPlaceholder;
    els.searchInput.setAttribute("aria-label", copy.searchLabel);
    els.searchClear.setAttribute("aria-label", copy.searchClearAria);

    els.locateBtn.setAttribute("aria-label", copy.locateAria);
    els.locateLabel.textContent = copy.locate;

    els.langToggle.setAttribute("aria-label", copy.langToggleAria);
    els.langToggle.setAttribute("title", copy.langToggleTitle);
    els.langToggle.querySelectorAll(".lang-option").forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === state.lang);
    });
    els.langToggle.setAttribute("aria-pressed", state.lang === "ta" ? "true" : "false");

    if (els.locationBannerClose) {
      els.locationBannerClose.setAttribute("aria-label", copy.locationBannerDismissAria);
    }
    if (els.heroSection) els.heroSection.setAttribute("aria-label", copy.heroSectionAria);
    if (els.workspaceSection) {
      els.workspaceSection.setAttribute("aria-label", copy.workspaceSectionAria);
    }
    if (els.eraTicks) els.eraTicks.setAttribute("aria-label", copy.eraTicksAria);
    if (els.submittedDrawer) {
      els.submittedDrawer.setAttribute("aria-label", copy.submittedDrawerAria);
    }

    els.heroBadgeText.textContent = copy.heroBadge;
    els.heroTitle.innerHTML = `${escapeHtml(copy.heroTitlePrefix)}<span class="highlight">${escapeHtml(copy.heroTitleHighlight)}</span>`;
    els.heroSubtitle.textContent = copy.heroSubtitle;

    els.statLabelMapped.textContent = copy.statMapped;
    els.statLabelWarnings.textContent = copy.statWarnings;
    els.statLabelReports.textContent = copy.statReports;

    els.categoryChips.setAttribute("aria-label", copy.filterGroupAria);
    els.resetViewBtn.setAttribute("title", copy.resetViewTitle);
    els.resetLabel.textContent = copy.resetView;
    els.clearFiltersBtn.textContent = copy.clear;

    els.mapContainer.setAttribute("aria-label", copy.mapAria);
    if (els.mapPickText) els.mapPickText.textContent = copy.mapPickText;
    if (els.mapPickCancel) els.mapPickCancel.textContent = copy.mapPickCancel;
    if (els.mapLegend) els.mapLegend.setAttribute("aria-label", copy.legendAria);
    els.legendHigh.textContent = copy.legendHigh;
    els.legendMedium.textContent = copy.legendMedium;
    els.legendLow.textContent = copy.legendLow;
    if (els.legendPending) els.legendPending.textContent = copy.legendPending;

    if (els.timelineCard) els.timelineCard.setAttribute("aria-label", copy.timelineAria);
    if (els.timelineKicker) els.timelineKicker.textContent = copy.timelineKicker;
    if (els.timelineHeading) els.timelineHeading.textContent = copy.timelineHeading;
    if (els.eraSliderLabel) els.eraSliderLabel.textContent = copy.timelineSliderLabel;
    if (els.eraWaterLabel) els.eraWaterLabel.textContent = copy.eraWaterLabel;
    if (els.eraRiskLabel) els.eraRiskLabel.textContent = copy.eraRiskLabel;
    if (els.eraSub1960) els.eraSub1960.textContent = copy.eraTicks[1960];
    if (els.eraSub1990) els.eraSub1990.textContent = copy.eraTicks[1990];
    if (els.eraSub2026) els.eraSub2026.textContent = copy.eraTicks[2026];

    els.reportPanel.setAttribute("aria-label", copy.panelAria);
    els.panelHeading.textContent = copy.panelHeading;
    if (els.panelStatusChip) els.panelStatusChip.textContent = copy.demoArchive;

    els.emptyTitle.textContent = copy.emptyTitle;
    els.emptyDesc.textContent = copy.emptyDesc;
    els.emptyResetBtn.textContent = copy.emptyBtn;
    if (els.errorTitle) els.errorTitle.textContent = copy.errorTitle;
    if (els.errorDesc) els.errorDesc.textContent = copy.errorDesc;

    // Report a Past Danger Form
    if (els.reportFormKicker) els.reportFormKicker.textContent = copy.reportFormKicker;
    if (els.reportFormHeading) els.reportFormHeading.textContent = copy.reportFormHeading;
    if (els.reportFormDesc) {
      els.reportFormDesc.innerHTML = `${escapeHtml(copy.reportFormDescLead)}<strong>${escapeHtml(copy.pendingVerification)}</strong>${escapeHtml(copy.reportFormDescTail)}`;
    }
    if (els.reportFormBadge) els.reportFormBadge.textContent = copy.pendingVerification;
    if (els.lblReportTitle) els.lblReportTitle.textContent = copy.lblReportTitle;
    if (els.reportTitleInput) els.reportTitleInput.placeholder = copy.phReportTitle;
    if (els.lblReportCity) els.lblReportCity.textContent = copy.lblReportCity;
    if (els.reportCityInput) els.reportCityInput.placeholder = copy.phReportCity;
    if (els.lblReportCategory) els.lblReportCategory.textContent = copy.lblReportCategory;
    renderCategorySelectOptions();
    if (els.lblReportYear) els.lblReportYear.textContent = copy.lblReportYear;
    if (els.reportYearInput) els.reportYearInput.placeholder = copy.phReportYear;
    if (els.lblReportCoords) els.lblReportCoords.textContent = copy.lblReportCoords;
    if (els.pickOnMapLabel) {
      els.pickOnMapLabel.textContent = state.isPickingLocation
        ? copy.pickingOnMap
        : copy.pickOnMap;
    }
    if (els.lblReportLat) els.lblReportLat.textContent = copy.lblReportLat;
    if (els.reportLatInput) els.reportLatInput.placeholder = copy.phReportLat;
    if (els.lblReportLng) els.lblReportLng.textContent = copy.lblReportLng;
    if (els.reportLngInput) els.reportLngInput.placeholder = copy.phReportLng;
    if (els.lblReportSummary) els.lblReportSummary.textContent = copy.lblReportSummary;
    if (els.reportSummaryInput) els.reportSummaryInput.placeholder = copy.phReportSummary;
    if (els.reportSubmitBtn) els.reportSubmitBtn.textContent = copy.reportSubmitBtn;
    if (els.reportResetBtn) els.reportResetBtn.textContent = copy.reportResetBtn;
    if (els.submittedHeading) els.submittedHeading.textContent = copy.submittedHeading;
    if (els.submittedHint) els.submittedHint.textContent = copy.submittedHint;

    // Forgotten Warnings Library
    if (els.libraryKicker) els.libraryKicker.textContent = copy.libraryKicker;
    if (els.libraryHeading) els.libraryHeading.textContent = copy.libraryHeading;
    if (els.libraryDesc) els.libraryDesc.textContent = copy.libraryDesc;

    if (els.footerDisclaimer) {
      els.footerDisclaimer.innerHTML = `<strong>${escapeHtml(copy.footerDisclaimerLead)}</strong> ${escapeHtml(copy.footerDisclaimerBody)}`;
    }
    if (els.footerMeta) {
      els.footerMeta.innerHTML = `${escapeHtml(copy.footerMetaPrefix)}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>${escapeHtml(copy.footerMetaSuffix)}`;
    }
  }

  function renderAll() {
    const filtered = getFilteredData();
    if (state.selectedId && !filtered.some((item) => item.id === state.selectedId)) {
      stopSpeech();
      state.selectedId = null;
    }

    renderCategoryChips();
    renderStats(filtered);
    renderMarkers(filtered);
    renderTimeline(filtered);
    renderMapStatus(filtered);
    renderReportPanel(filtered);
    renderSubmittedReports();
    renderLibrary();
    renderLocationBanner();
  }

  /* ---------- Search Suggestions ---------- */
  function renderSearchDropdown() {
    const copy = t();
    const q = state.query.trim();
    els.searchClear.hidden = q.length === 0;

    if (!q) {
      els.searchResults.hidden = true;
      els.searchInput.setAttribute("aria-expanded", "false");
      state.dropdownFocusIndex = -1;
      return;
    }

    const matches = getAllData()
      .filter((entry) => matchesQuery(entry, q))
      .slice(0, 8);
    if (matches.length === 0) {
      els.searchResults.innerHTML = `<li class="search-no-match">${escapeHtml(copy.searchNoMatch)}</li>`;
    } else {
      els.searchResults.innerHTML = matches
        .map((entry, idx) => {
          const loc = getLocalizedEntry(entry);
          const catLabel = copy.categories[entry.category] || entry.category;
          const color = RISK_COLORS[entry.riskLevel] || RISK_COLORS.medium;
          const isFocused = idx === state.dropdownFocusIndex;
          return `
            <li role="option" aria-selected="${isFocused ? "true" : "false"}">
              <button
                type="button"
                class="search-result-item ${isFocused ? "is-focused" : ""}"
                data-search-id="${escapeHtml(entry.id)}"
              >
                <span class="search-result-main">
                  <span class="search-result-dot" style="background:${color};"></span>
                  <span>
                    <div class="search-result-title">${escapeHtml(loc.title)}</div>
                    <div class="search-result-meta">${escapeHtml(loc.city)} &bull; ${escapeHtml(catLabel)}</div>
                  </span>
                </span>
                <span class="search-result-score risk-${escapeHtml(entry.riskLevel)}">${escapeHtml(entry.riskScore)}/10</span>
              </button>
            </li>
          `;
        })
        .join("");
    }

    els.searchResults.hidden = false;
    els.searchInput.setAttribute("aria-expanded", "true");
  }

  function closeSearchDropdown() {
    els.searchResults.hidden = true;
    els.searchInput.setAttribute("aria-expanded", "false");
    state.dropdownFocusIndex = -1;
  }

  /* ---------- Form Submission & Actions ---------- */
  function showFormError(msg) {
    if (!els.reportFormError) return;
    if (!msg) {
      els.reportFormError.textContent = "";
      els.reportFormError.hidden = true;
    } else {
      els.reportFormError.textContent = msg;
      els.reportFormError.hidden = false;
    }
  }

  function handleReportSubmit(e) {
    e.preventDefault();
    const copy = t();
    showFormError("");

    const title = (els.reportTitleInput.value || "").trim();
    const city = (els.reportCityInput.value || "").trim();
    const category = els.reportCategoryInput.value;
    const yearRaw = Number(els.reportYearInput.value);
    const latRaw = els.reportLatInput.value.trim();
    const lngRaw = els.reportLngInput.value.trim();
    const lat = Number(latRaw);
    const lng = Number(lngRaw);
    const summary = (els.reportSummaryInput.value || "").trim();

    if (!title || !city || !summary || !REPORT_CATEGORIES.includes(category)) {
      showFormError(copy.errRequired);
      return;
    }
    if (!Number.isFinite(yearRaw) || yearRaw < 1800 || yearRaw > 2026) {
      showFormError(copy.errYear);
      return;
    }
    if (
      latRaw === "" ||
      lngRaw === "" ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      showFormError(copy.errCoords);
      return;
    }

    const nextId = `UR-${String(Date.now()).slice(-5)}`;
    const newEntry = {
      id: nextId,
      title,
      city,
      district: "",
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4)),
      category,
      riskLevel: "medium",
      riskScore: 6,
      historicYear: Math.round(yearRaw),
      summary,
      safetyChecklist: I18N.en.userDefaultChecklist,
      verificationStatus: "Pending Verification",
      demoReports: 1,
      isUserReport: true
    };

    state.userReports.push(newEntry);
    saveUserReports(state.userReports);
    setPickingMode(false);
    clearDraftMarker();

    els.dangerReportForm.reset();
    renderCategorySelectOptions();

    // Ensure new report is visible immediately regardless of prior filter/search
    state.category = "All";
    state.query = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    state.selectedId = newEntry.id;
    renderAll();

    if (map) {
      map.flyTo([newEntry.lat, newEntry.lng], 12, { duration: 0.75 });
    }
    if (els.mapCard) {
      els.mapCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    showToast(copy.toastReportSaved, 4200);
  }

  function deleteUserReport(id) {
    const idx = state.userReports.findIndex((item) => item.id === id);
    if (idx === -1) return;
    if (state.selectedId === id) {
      stopSpeech();
      state.selectedId = null;
    }
    state.userReports.splice(idx, 1);
    saveUserReports(state.userReports);
    renderAll();
    showToast(t().toastReportRemoved, 3000);
  }

  function setEraByIndex(index) {
    const clamped = Math.max(0, Math.min(ERAS.length - 1, Number(index) || 0));
    const nextYear = ERAS[clamped];
    if (nextYear === state.eraYear) return;
    stopSpeech();
    state.eraYear = nextYear;
    const filtered = getFilteredData();
    renderMarkers(filtered);
    renderTimeline(filtered);
    renderReportPanel(filtered);
  }

  function selectEntry(id, options = {}) {
    const { zoom = true, scrollPanel = false, scrollToMap = false } = options;
    const entry = getAllData().find((item) => item.id === id);
    if (!entry) return;

    if (state.selectedId !== id) {
      stopSpeech();
    }

    if (state.category !== "All" && entry.category !== state.category) {
      state.category = "All";
    }

    state.selectedId = id;
    renderAll();

    if (zoom && map) {
      const targetZoom = Math.max(map.getZoom(), 12);
      map.flyTo([entry.lat, entry.lng], Math.min(targetZoom, 13), {
        duration: 0.75
      });
    }

    if (scrollToMap && els.mapCard) {
      els.mapCard.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (scrollPanel && window.innerWidth <= 1120) {
      els.reportPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (els.reportBody) {
      els.reportBody.scrollTop = 0;
    }
  }

  function resetAll() {
    stopSpeech();
    setPickingMode(false);
    clearDraftMarker();
    state.category = "All";
    state.query = "";
    state.selectedId = null;
    state.eraYear = 2026;
    els.searchInput.value = "";
    closeSearchDropdown();
    els.searchClear.hidden = true;
    renderAll();
    if (map) {
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.65 });
    }
  }

  function stepSelectedZone(direction) {
    const filtered = getFilteredData();
    if (filtered.length === 0) return;
    const idx = filtered.findIndex((item) => item.id === state.selectedId);
    const nextIdx =
      idx === -1 ? 0 : (idx + direction + filtered.length) % filtered.length;
    selectEntry(filtered[nextIdx].id, { zoom: true });
  }

  function handleLocateUser() {
    const copy = t();
    if (!navigator.geolocation) {
      setLocationNotice({ type: "error", kind: "unsupported" });
      showToast(copy.toastGeoUnsupported);
      return;
    }

    els.locateBtn.classList.add("is-loading");
    els.locateLabel.textContent = copy.locating;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const currentCopy = t();
        els.locateBtn.classList.remove("is-loading");
        els.locateLabel.textContent = currentCopy.locate;

        if (map) {
          if (userMarker) map.removeLayer(userMarker);
          if (userCircle) map.removeLayer(userCircle);

          userCircle = L.circle([latitude, longitude], {
            radius: Math.min(accuracy || 150, 2500),
            color: "#38bdf8",
            fillColor: "#38bdf8",
            fillOpacity: 0.12,
            weight: 1.5
          }).addTo(map);

          userMarker = L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: "nm-marker-wrap",
              html: '<div class="nm-user-dot"></div>',
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            })
          })
            .bindTooltip(currentCopy.userLocationTooltip, {
              direction: "top",
              className: "nm-tooltip"
            })
            .addTo(map);

          map.flyTo([latitude, longitude], 11, { duration: 0.85 });
        }

        let nearest = null;
        let minDist = Infinity;
        getAllData().forEach((entry) => {
          const dist = haversineKm(latitude, longitude, entry.lat, entry.lng);
          if (dist < minDist) {
            minDist = dist;
            nearest = entry;
          }
        });

        if (nearest) {
          const loc = getLocalizedEntry(nearest);
          const kmText = minDist.toFixed(1);
          setLocationNotice({
            type: "success",
            kind: "found",
            nearestId: nearest.id,
            city: loc.city,
            km: kmText
          });
          showToast(currentCopy.toastGeoFound(loc.city, kmText), 4200);
        } else {
          setLocationNotice({ type: "success", kind: "centered" });
          showToast(currentCopy.toastGeoCentered);
        }
      },
      (error) => {
        const currentCopy = t();
        els.locateBtn.classList.remove("is-loading");
        els.locateLabel.textContent = currentCopy.locate;
        const kind = error.code === error.PERMISSION_DENIED ? "denied" : "failed";
        const msg = kind === "denied" ? currentCopy.toastGeoDenied : currentCopy.toastGeoFailed;
        setLocationNotice({ type: "error", kind });
        showToast(msg, 4500);
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 60000 }
    );
  }

  function copySelectedCoords() {
    const entry = getAllData().find((item) => item.id === state.selectedId);
    if (!entry) return;
    const text = `${entry.lat.toFixed(4)}, ${entry.lng.toFixed(4)}`;
    const btn = document.getElementById("copy-coords-btn");

    const markCopied = () => {
      if (btn) {
        btn.textContent = t().copied;
        setTimeout(() => {
          if (document.body.contains(btn)) btn.textContent = t().copyCoords;
        }, 1600);
      }
      showToast(t().toastCopied(text), 2400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        showToast(t().toastCoordsFallback(text), 3200);
      });
    } else {
      showToast(t().toastCoordsFallback(text), 3200);
    }
  }

  /* ---------- Event Listeners ---------- */
  function bindEvents() {
    els.brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      resetAll();
    });

    els.categoryChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip[data-category]");
      if (!btn) return;
      stopSpeech();
      state.category = btn.dataset.category;
      state.selectedId = null;
      renderAll();
      const filtered = getFilteredData();
      if (filtered.length > 0) fitMapToEntries(filtered, 11);
    });

    if (els.eraSlider) {
      els.eraSlider.addEventListener("input", () => {
        setEraByIndex(els.eraSlider.value);
      });
    }

    if (els.timelineCard) {
      els.timelineCard.addEventListener("click", (e) => {
        const tick = e.target.closest(".era-tick[data-era-index]");
        if (!tick) return;
        setEraByIndex(tick.dataset.eraIndex);
      });
    }

    // Search
    els.searchInput.addEventListener("input", () => {
      state.query = els.searchInput.value;
      state.dropdownFocusIndex = -1;
      renderSearchDropdown();
      renderAll();
    });

    els.searchInput.addEventListener("focus", () => {
      if (state.query.trim()) renderSearchDropdown();
    });

    els.searchInput.addEventListener("keydown", (e) => {
      const items = Array.from(
        els.searchResults.querySelectorAll(".search-result-item[data-search-id]")
      );
      if (e.key === "ArrowDown" && items.length > 0) {
        e.preventDefault();
        state.dropdownFocusIndex = (state.dropdownFocusIndex + 1) % items.length;
        renderSearchDropdown();
      } else if (e.key === "ArrowUp" && items.length > 0) {
        e.preventDefault();
        state.dropdownFocusIndex =
          (state.dropdownFocusIndex - 1 + items.length) % items.length;
        renderSearchDropdown();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (items.length > 0) {
          const targetIdx = state.dropdownFocusIndex >= 0 ? state.dropdownFocusIndex : 0;
          const targetId = items[targetIdx].dataset.searchId;
          closeSearchDropdown();
          selectEntry(targetId, { zoom: true, scrollPanel: true });
        } else {
          const filtered = getFilteredData();
          if (filtered.length === 1) {
            closeSearchDropdown();
            selectEntry(filtered[0].id, { zoom: true, scrollPanel: true });
          } else if (filtered.length > 1) {
            closeSearchDropdown();
            fitMapToEntries(filtered, 11);
          }
        }
      } else if (e.key === "Escape") {
        closeSearchDropdown();
      }
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      closeSearchDropdown();
      renderAll();
      els.searchInput.focus();
      const filtered = getFilteredData();
      if (filtered.length > 0) fitMapToEntries(filtered, 11);
    });

    els.searchResults.addEventListener("click", (e) => {
      const btn = e.target.closest(".search-result-item[data-search-id]");
      if (!btn) return;
      const id = btn.dataset.searchId;
      closeSearchDropdown();
      selectEntry(id, { zoom: true, scrollPanel: true });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        closeSearchDropdown();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.isPickingLocation) {
        setPickingMode(false);
      }
    });

    els.resetViewBtn.addEventListener("click", resetAll);
    els.clearFiltersBtn.addEventListener("click", resetAll);
    els.emptyResetBtn.addEventListener("click", resetAll);
    els.locateBtn.addEventListener("click", handleLocateUser);
    if (els.locationBannerClose) {
      els.locationBannerClose.addEventListener("click", () => setLocationNotice(null));
    }

    // Language toggle
    els.langToggle.addEventListener("click", () => {
      stopSpeech();
      state.lang = state.lang === "en" ? "ta" : "en";
      saveLang(state.lang);
      showFormError("");
      applyStaticTranslations();
      renderAll();
      if (!els.searchResults.hidden) renderSearchDropdown();
      if (map) map.invalidateSize();
      showToast(state.lang === "ta" ? t().toastSwitchedTa : t().toastSwitchedEn, 2800);
    });

    // Report a Past Danger Form events
    if (els.pickOnMapBtn) {
      els.pickOnMapBtn.addEventListener("click", () => {
        setPickingMode(!state.isPickingLocation, { scrollToMap: !state.isPickingLocation });
      });
    }
    if (els.mapPickCancel) {
      els.mapPickCancel.addEventListener("click", () => setPickingMode(false));
    }
    if (els.dangerReportForm) {
      els.dangerReportForm.addEventListener("submit", handleReportSubmit);
      els.dangerReportForm.addEventListener("reset", () => {
        showFormError("");
        setPickingMode(false);
        clearDraftMarker();
        setTimeout(renderCategorySelectOptions, 0);
      });
    }
    if (els.submittedList) {
      els.submittedList.addEventListener("click", (e) => {
        const viewBtn = e.target.closest("[data-view-report]");
        if (viewBtn) {
          selectEntry(viewBtn.dataset.viewReport, { zoom: true, scrollToMap: true });
          return;
        }
        const delBtn = e.target.closest("[data-delete-report]");
        if (delBtn) {
          deleteUserReport(delBtn.dataset.deleteReport);
        }
      });
    }

    // Report panel delegated events
    els.reportBody.addEventListener("click", (e) => {
      const listItem = e.target.closest(".zone-item[data-select-id]");
      if (listItem) {
        selectEntry(listItem.dataset.selectId, { zoom: true });
        return;
      }
      if (e.target.closest("#back-to-overview")) {
        stopSpeech();
        state.selectedId = null;
        renderAll();
        const filtered = getFilteredData();
        if (filtered.length > 0) fitMapToEntries(filtered, 11);
        return;
      }
      if (e.target.closest("#prev-zone-btn")) {
        stepSelectedZone(-1);
        return;
      }
      if (e.target.closest("#next-zone-btn")) {
        stepSelectedZone(1);
        return;
      }
      if (e.target.closest("#listen-btn")) {
        startSpeech();
        return;
      }
      if (e.target.closest("#stop-speech-btn")) {
        stopSpeech();
        return;
      }
      if (e.target.closest("#zoom-pin-btn")) {
        const entry = getAllData().find((item) => item.id === state.selectedId);
        if (entry && map) {
          map.flyTo([entry.lat, entry.lng], 14, { duration: 0.7 });
        }
        return;
      }
      if (e.target.closest("#copy-coords-btn")) {
        copySelectedCoords();
      }
    });

    window.addEventListener("beforeunload", stopSpeech);
    if (speechSupported() && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initMap();
    refreshVoices();
    applyStaticTranslations();
    bindEvents();
    renderAll();

    const all = getAllData();
    if (map && all.length > 0) {
      setTimeout(() => {
        map.invalidateSize();
        fitMapToEntries(all, 8);
      }, 80);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
