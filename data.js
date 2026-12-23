/*
 * NinaivuMap — Illustrative DEMO Historical Hazard Dataset (EN + தமிழ்)
 * ---------------------------------------------------------------------
 * WARNING: All records below are fictional/illustrative DEMO entries created
 * solely for prototype demonstration. Coordinates, risk scores, historical
 * narratives, timeline notes, and report counts are NOT official municipal,
 * geological, or legal records and must not be used for real-world land or
 * safety decisions.
 */

const NINAIVU_DATA = [
  {
    id: "NM-001",
    title: "Nagapattinam Coastal Flood Zone (DEMO)",
    city: "Nagapattinam",
    district: "Nagapattinam District",
    lat: 10.7672,
    lng: 79.8449,
    category: "Flood",
    riskLevel: "high",
    riskScore: 9,
    historicYear: 2015,
    summary:
      "Illustrative low-lying coastal settlement pocket situated behind historic sand-dune barriers that were flattened over decades of informal expansion. During intense northeast monsoon depressions and storm surges, tidal backwater repeatedly stalls drainage outlets for several days.",
    safetyChecklist: [
      "Verify minimum plinth elevation against peak historical monsoon high-water marks before construction.",
      "Keep natural tidal creeks and storm-drain outfalls unobstructed along plot boundaries.",
      "Confirm local cyclone-shelter access routes and elevated utility placement for power panels."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 48,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Broad coastal sand dunes and tidal creeks absorbed seasonal monsoon surges with minimal settlement behind the shoreline.",
        noteTa: "பருவகாலப் புயல் மற்றும் கடல் நீரைத் தடுக்கும் இயற்கையான மணல் திட்டுகளும் ஓதக் கால்வாய்களும் இங்கு விரிவாக இருந்தன; குடியிருப்புகள் மிகக் குறைவு."
      },
      1990: {
        waterbody: true,
        riskActive: true,
        note: "Gradual levelling of dunes and expanding coastal lanes narrowed tidal outflow channels during heavy cyclones.",
        noteTa: "மணல் திட்டுகள் படிப்படியாகச் சமன் செய்யப்பட்டு, கடற்கரைச் சாலைகள் விரிவடைந்ததால் ஓதநீர் வெளியேறும் கால்வாய்கள் சுருங்கத் தொடங்கின."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Dense low-lying structures now sit behind flattened barriers, trapping monsoon water and tidal backflow for days.",
        noteTa: "சமன் செய்யப்பட்ட தடுப்புப் பகுதிகளுக்குப் பின்னால் நெருக்கமான குடியிருப்புகள் உருவாகியுள்ளதால், மழைநீரும் கடல் பின்னோட்டமும் பல நாட்கள் தேங்குகின்றன."
      }
    },
    ta: {
      title: "நாகப்பட்டினம் கடற்கரை வெள்ள மண்டலம் (மாதிரி)",
      city: "நாகப்பட்டினம்",
      district: "நாகப்பட்டினம் மாவட்டம்",
      summary:
        "பல தசாப்தங்களாகத் திட்டமிடப்படாத விரிவாக்கத்தால் சமன் செய்யப்பட்ட பழைய மணல் திட்டுகளுக்குப் பின்னால் அமைந்த தாழ்வான கடற்கரைக் குடியிருப்புப் பகுதியின் மாதிரிப் பதிவு இது. தீவிர வடகிழக்குப் பருவமழைக் காற்றழுத்தத் தாழ்வு மற்றும் கடல் அலை உயர்வின்போது, ஓதப் பின்னோட்ட நீர் பல நாட்களுக்கு வடிகால் வழித்தடங்களை அடைத்துவிடுகிறது.",
      safetyChecklist: [
        "கட்டுமானத்திற்கு முன், கடந்தகாலப் பருவமழையின் உச்ச நீர்மட்டத்தைவிடக் கட்டிடத் தளத்தின் (Plinth) உயரம் பாதுகாப்பாக உள்ளதா என்பதைச் சரிபார்க்கவும்.",
        "மனை எல்லைகளை ஒட்டியுள்ள இயற்கையான ஓதக் கால்வாய்கள் மற்றும் மழைநீர் வடிகால் வழிகளை அடைக்காமல் வைத்திருக்கவும்.",
        "அருகிலுள்ள புயல் பாதுகாப்பு மையத்திற்குச் செல்லும் வழிகளையும், மின்சாரப் பலகைகளை உயரத்தில் அமைப்பதையும் உறுதி செய்யவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-002",
    title: "Thamirabarani Low-Lying Riverbed Bank (DEMO)",
    city: "Tirunelveli",
    district: "Tirunelveli District",
    lat: 8.7285,
    lng: 77.7085,
    category: "Flood",
    riskLevel: "medium",
    riskScore: 6,
    historicYear: 2023,
    summary:
      "Illustrative seasonal riverbed terrace that stays dry and walkable for much of the year, encouraging informal parking and boundary extensions. Upstream reservoir releases combined with heavy Western Ghats rainfall can submerge the lower bank within hours.",
    safetyChecklist: [
      "Cross-check official river-bank setback lines before fencing or laying permanent foundations.",
      "Review historical reservoir-release advisories and install rain-season drainage grading.",
      "Avoid locating basements, septic tanks, or ground-level electrical rooms inside the terrace belt."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 27,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Unobstructed sandy floodplain carried monsoon river flow safely away from elevated agricultural hamlets.",
        noteTa: "தடையற்ற மணல் ஆற்றுப் படுகை பருவமழை வெள்ள நீரை உயரமான கிராமங்களைத் தொடாமல் பாதுகாப்பாகக் கடத்திச் சென்றது."
      },
      1990: {
        waterbody: true,
        riskActive: false,
        note: "Seasonal farming and temporary footpaths appeared along the dry terrace, though the active channel stayed wide.",
        noteTa: "வறண்ட கரையில் பருவகாலப் பயிர்களும் நடைபாதைகளும் உருவானாலும், ஆற்றின் முக்கிய வழித்தடம் அகலமாகவே இருந்தது."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Informal parking and boundary extensions now encroach on the terrace, exposing plots during sudden dam releases.",
        noteTa: "தற்காலிக வாகன நிறுத்துமிடங்களும் எல்லை விரிவாக்கங்களும் ஆற்றுத் தளத்தை நெருக்கியுள்ளதால், திடீர் அணை நீர் திறப்பின்போது அபாயம் ஏற்படுகிறது."
      }
    },
    ta: {
      title: "தாமிரபரணி தாழ்வான ஆற்றுப் படுகைக் கரை (மாதிரி)",
      city: "திருநெல்வேலி",
      district: "திருநெல்வேலி மாவட்டம்",
      summary:
        "ஆண்டின் பெரும்பாலான காலங்களில் வறண்டும் நடக்கக் கூடியதாகவும் இருக்கும் பருவகால ஆற்றுப் படுகையின் மாதிரிப் பதிவு இது; இதனால் இப்பகுதியில் தற்காலிக வாகன நிறுத்துமிடங்களும் எல்லை விரிவாக்கங்களும் உருவாகின்றன. மேற்குத் தொடர்ச்சி மலையில் பெய்யும் கனமழையும் அணைகளிலிருந்து திறக்கப்படும் உபரி நீரும் சேரும்போது, சில மணி நேரங்களிலேயே தாழ்வான கரைப் பகுதி நீரில் மூழ்கக்கூடும்.",
      safetyChecklist: [
        "வேலி அமைப்பதற்கு அல்லது நிரந்தர அடித்தளம் போடுவதற்கு முன், அதிகாரப்பூர்வ ஆற்றங்கரைப் பாதுகாப்பு எல்லைகளைச் சரிபார்க்கவும்.",
        "கடந்தகால அணை நீர் திறப்பு எச்சரிக்கைகளை ஆய்வு செய்து, மழைக்கால நீர் வடிமானச் சரிவைத் திட்டமிடவும்.",
        "இந்த ஆற்றுப் படுகைப் பகுதியில் அடித்தள அறைகள், கழிவுநீர்த் தொட்டிகள் அல்லது தரைமட்ட மின்சார அறைகளை அமைப்பதைத் தவிர்க்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-003",
    title: "Velachery–Pallikaranai Filled Lakebed Margin (DEMO)",
    city: "Chennai",
    district: "Chennai District",
    lat: 12.961,
    lng: 80.218,
    category: "Dried Lake",
    riskLevel: "high",
    riskScore: 8,
    historicYear: 2005,
    summary:
      "Illustrative reclaimed wetland margin resembling part of a vanished tank-and-marsh network erased from newer street layouts. Even when the surface looks dry in summer, deep alluvial clay retains rainwater and causes prolonged waterlogging and differential settlement.",
    safetyChecklist: [
      "Inspect historical village revenue maps and older satellite imagery for vanished waterbody boundaries.",
      "Commission a geotechnical soil-bearing test to account for soft alluvial clay before footing design.",
      "Include rainwater recharge trenches and raised access roads suited for extreme single-day rainfall."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 64,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Expansive marshland and interconnected village tanks stored monsoon runoff naturally and recharged groundwater.",
        noteTa: "விரிவான சதுப்புநிலமும் இணைக்கப்பட்ட கிராம ஏரிகளும் மழைநீரை இயற்கையாகச் சேமித்து நிலத்தடி நீரை உயர்த்தின."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Rapid arterial roads and land filling began fragmenting the wetland into isolated dry-looking housing pockets.",
        noteTa: "புதிய சாலைகளும் நில நிரப்பலும் சதுப்புநிலத்தைப் பிரித்து, வறண்டது போல் தோன்றும் தனித்தனி வீட்டுமனைப் பகுதிகளாக மாற்றின."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Urban streets mask deep alluvial clay below; extreme rainfall repeatedly returns surface water to the old lakebed.",
        noteTa: "நகர்ப்புறச் சாலைகளின் அடியில் வண்டல் களிமண் மறைந்திருப்பதால், கனமழையின்போது நீர் மீண்டும் பழைய ஏரிப் படுகையில் தேங்குகிறது."
      }
    },
    ta: {
      title: "வேளச்சேரி–பள்ளிக்கரணை நிரப்பப்பட்ட ஏரிப் படுகை ஓரம் (மாதிரி)",
      city: "சென்னை",
      district: "சென்னை மாவட்டம்",
      summary:
        "புதிய சாலை வரைபடங்களிலிருந்து மறைந்துபோன பழைய ஏரி மற்றும் சதுப்புநில அமைப்பின் ஒரு பகுதியை நினைவூட்டும் மாதிரி மீட்கப்பட்ட நீர்ப்பிடிப்பு ஓரம் இது. கோடைக்காலத்தில் மேற்பரப்பு வறண்டது போல் தோன்றினாலும், அடியிலுள்ள வண்டல் களிமண் மழைநீரைத் தக்கவைத்து, நீண்ட நேர நீர் தேக்கத்திற்கும் சமச்சீரற்ற கட்டிட இறக்கத்திற்கும் வழிவகுக்கிறது.",
      safetyChecklist: [
        "மறைந்துபோன நீர்நிலை எல்லைகளைக் கண்டறிய, பழைய கிராம வருவாய் வரைபடங்கள் மற்றும் முந்தைய செயற்கைக்கோள் படங்களை ஆய்வு செய்யவும்.",
        "அடித்தளம் வடிவமைப்பதற்கு முன், மென்மையான வண்டல் களிமண் தன்மையை மதிப்பிடப் புவித்தொழில்நுட்ப மண் பரிசோதனை (Geotechnical Test) மேற்கொள்ளவும்.",
        "தீவிர ஒருநாள் கனமழையைத் தாங்கும் வகையில் மழைநீர் சேகரிப்புக் குழிகள் மற்றும் உயர்த்தப்பட்ட அணுகு சாலைகளை அமைக்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-004",
    title: "Ukkadam Former Tank Overflow Channel (DEMO)",
    city: "Coimbatore",
    district: "Coimbatore District",
    lat: 10.9905,
    lng: 76.9614,
    category: "Dried Lake",
    riskLevel: "low",
    riskScore: 3,
    historicYear: 1992,
    summary:
      "Illustrative de-silted former tank weir corridor that has since been demarcated with a landscaped buffer and engineered box-culvert bypass. While historical records mark it as a seasonal overflow path, current demo status reflects active maintenance and clear signage.",
    safetyChecklist: [
      "Preserve the demarcated public buffer strip and avoid encroaching on culvert inspection hatches.",
      "Check annual pre-monsoon de-silting records before approving adjacent ground-floor storage.",
      "Maintain permeable paving around nearby plots to slow stormwater runoff toward the tank."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 11,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Open earthen weir channel carried surplus tank water cleanly across outer farmland during monsoon peaks.",
        noteTa: "திறந்த மண் கலிங்கக் கால்வாய் பருவமழை உபரி நீரை விவசாய நிலங்கள் வழியாகத் தடையின்றி வெளியேற்றியது."
      },
      1990: {
        waterbody: true,
        riskActive: false,
        note: "City growth began edging near the channel, prompting early desilting and boundary-marking plans.",
        noteTa: "நகர வளர்ச்சி கால்வாயை நெருங்கியதால், தூர்வாரல் மற்றும் எல்லை வரையறைத் திட்டங்கள் தொடங்கப்பட்டன."
      },
      2026: {
        waterbody: true,
        riskActive: false,
        note: "Restored corridor now pairs a landscaped buffer with a lined box-culvert bypass and visible signage.",
        noteTa: "சீரமைக்கப்பட்ட வழித்தடத்தில் பசுமை இடையகமும் பெட்டி-கல்வெர்ட் வடிகாலும் தெளிவான அறிவிப்புப் பலகைகளும் உள்ளன."
      }
    },
    ta: {
      title: "உக்கடம் முன்னாள் குள உபரிநீர் கால்வாய் (மாதிரி)",
      city: "கோயம்புத்தூர்",
      district: "கோயம்புத்தூர் மாவட்டம்",
      summary:
        "தூர்வாரப்பட்டு, பசுமையான இடையகப் பகுதி மற்றும் பொறியியல் பெட்டி-கல்வெர்ட் (Box-culvert) மாற்று வழித்தடத்துடன் வரையறுக்கப்பட்ட முன்னாள் குளத்தின் கலிங்கப் பாதையின் மாதிரிப் பதிவு இது. வரலாற்று ஆவணங்கள் இதை ஒரு பருவகால உபரிநீர் வழியாகக் குறிப்பிட்டாலும், தொடர்ச்சியான பராமரிப்பும் தெளிவான அறிவிப்புப் பலகைகளும் தற்போதைய குறைந்த அபாய நிலையைக் காட்டுகின்றன.",
      safetyChecklist: [
        "வரையறுக்கப்பட்ட பொது இடையகப் பகுதியைப் பாதுகாத்து, கால்வாய் ஆய்வு மூடிகளின் மீது ஆக்கிரமிப்பு செய்வதைத் தவிர்க்கவும்.",
        "அருகிலுள்ள தரைத்தளக் கிடங்குகளுக்கு அனுமதி வழங்கும் முன், ஆண்டுதோறும் மேற்கொள்ளப்படும் பருவமழைக்கு முந்தைய தூர்வாரும் பதிவைச் சரிபார்க்கவும்.",
        "மழைநீர் ஓட்டத்தைத் தணிக்கும் வகையில் அருகிலுள்ள மனைகளில் நீர் ஊடுருவும் தளங்களைப் (Permeable paving) பராமரிக்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-005",
    title: "Abandoned Irrigation Open Well Cluster (DEMO)",
    city: "Tiruchirappalli",
    district: "Tiruchirappalli District",
    lat: 10.805,
    lng: 78.6856,
    category: "Open Well",
    riskLevel: "high",
    riskScore: 8,
    historicYear: 2019,
    summary:
      "Illustrative former agricultural parcel containing wide-diameter unlined open wells overgrown by scrub after farming gave way to plotted layouts. Hidden shaft edges pose severe collapse and fall hazards during site clearing, monsoon saturation, or foot traffic at night.",
    safetyChecklist: [
      "Walk the parcel with older neighboring landowners to locate concealed shafts or buried well rings.",
      "Barricade and professionally cap or engineer-fill unused openings rather than covering with thin slabs.",
      "Mark exact GPS coordinates on site-safety drawings prior to bringing in heavy excavation machinery."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 39,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Active farm irrigation wells with stone parapets served cultivated fields and were visible to everyone nearby.",
        noteTa: "கல் தடுப்புச் சுவருடன் கூடிய பாசனக் கிணறுகள் விவசாயத்திற்குப் பயன்பட்டு, அனைவருக்கும் தெளிவாகத் தெரிந்தன."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Shift to borewells left several wide open shafts unused, slowly losing parapets and clear maintenance.",
        noteTa: "ஆழ்துளைக் கிணறுகளின் வருகையால் பழைய திறந்த கிணறுகள் கைவிடப்பட்டு, தடுப்புச் சுவர்கள் சேதமடைந்தன."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Scrub-covered shafts now sit beside plotted residential layouts, creating hidden collapse and fall hazards.",
        noteTa: "வீட்டுமனைப் பகுதிகளின் நடுவே புதர்கள் மண்டி மறைந்திருக்கும் கிணற்று வாய்கள் கடும் விபத்து அபாயத்தை உருவாக்குகின்றன."
      }
    },
    ta: {
      title: "கைவிடப்பட்ட பாசனத் திறந்த கிணறுத் தொகுதி (மாதிரி)",
      city: "திருச்சிராப்பள்ளி",
      district: "திருச்சிராப்பள்ளி மாவட்டம்",
      summary:
        "விவசாய நிலம் வீட்டுமனைகளாக மாற்றப்பட்ட பிறகு, புதர்கள் மண்டி மறைந்திருக்கும் அகலமான, சுவர் கட்டப்படாத திறந்த கிணறுகளைக் கொண்ட பழைய நிலப்பகுதியின் மாதிரிப் பதிவு இது. நிலம் சுத்தம் செய்யும்போதும், மழைக்கால ஈரப்பதத்திலும், இரவு நேர நடமாட்டத்திலும் மறைந்திருக்கும் கிணற்று விளிம்புகள் கடும் விபத்து மற்றும் இடிந்து விழும் அபாயத்தை உருவாக்குகின்றன.",
      safetyChecklist: [
        "மறைந்திருக்கும் கிணறுகள் அல்லது புதையுண்ட கிணற்று வளையங்களைக் கண்டறிய, அப்பகுதியின் மூத்த நில உரிமையாளர்களுடன் சேர்ந்து இடத்தை ஆய்வு செய்யவும்.",
        "பயன்படுத்தப்படாத கிணறுகளை மெலிதான பலகைகளால் மூடுவதைத் தவிர்த்து, தடுப்பு வேலி அமைத்துப் பொறியியல் முறையில் மூடவும் அல்லது நிரப்பவும்.",
        "கனரகத் தோண்டும் இயந்திரங்களைக் கொண்டுவருவதற்கு முன், தளப் பாதுகாப்பு வரைபடங்களில் துல்லியமான GPS ஆயங்களைக் குறிக்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-006",
    title: "Sealed Heritage Village Step-Well Perimeter (DEMO)",
    city: "Madurai",
    district: "Madurai District",
    lat: 9.9252,
    lng: 78.1198,
    category: "Open Well",
    riskLevel: "low",
    riskScore: 2,
    historicYear: 1978,
    summary:
      "Illustrative historic community step-well documented as structurally braced, perimeter-walled, and fitted with a lockable protective grille. Retained on the memory map so future utility trenching or road widening does not disturb its subterranean masonry lining.",
    safetyChecklist: [
      "Keep structural setback clearance when digging water, sewer, or fiber trenches near the masonry ring.",
      "Inspect the safety grille and perimeter parapet periodically after heavy seasonal rainfall.",
      "Preserve heritage boundary markers so the covered shaft remains visible on neighborhood records."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 9,
    timeline: {
      1960: {
        waterbody: true,
        riskActive: false,
        note: "Shared masonry step-well functioned as an open neighborhood water source with steady upkeep.",
        noteTa: "கற்கட்டுமானம் கொண்ட சமூகப் படிக்கட்டுக் கிணறு தொடர் பராமரிப்புடன் ஊரின் குடிநீர் ஆதாரமாகச் செயல்பட்டது."
      },
      1990: {
        waterbody: true,
        riskActive: false,
        note: "After piped water arrived, community stewards walled the perimeter and installed a protective grille.",
        noteTa: "குழாய் நீர் வந்த பிறகு, ஊர் மக்களின் முயற்சியால் சுற்றுச்சுவரும் பாதுகாப்புக் கம்பிக் கவசமும் பொருத்தப்பட்டன."
      },
      2026: {
        waterbody: true,
        riskActive: false,
        note: "Professionally braced and clearly marked so utility trenching avoids disturbing the historic lining.",
        noteTa: "குழாய் பதிப்புப் பணிகள் பழைய கற்கட்டுமானத்தைப் பாதிக்காதவாறு பாதுகாக்கப்பட்டு தெளிவாகக் குறிக்கப்பட்டுள்ளது."
      }
    },
    ta: {
      title: "மூடப்பட்ட பாரம்பரியக் கிராமப் படிக்கட்டுக் கிணறு சுற்றளவு (மாதிரி)",
      city: "மதுரை",
      district: "மதுரை மாவட்டம்",
      summary:
        "கட்டமைப்பு ரீதியாகப் பலப்படுத்தப்பட்டு, சுற்றுச்சுவரும் பூட்டக்கூடிய பாதுகாப்புக் கம்பிக் கவசமும் பொருத்தப்பட்ட பழமையான சமூகப் படிக்கட்டுக் கிணற்றின் மாதிரிப் பதிவு இது. எதிர்காலத்தில் குழாய் பதித்தல் அல்லது சாலை விரிவாக்கப் பணிகள் அதன் நிலத்தடி கற்கட்டுமானத்தைப் பாதிக்காமல் இருக்க இது நினைவு வரைபடத்தில் தக்கவைக்கப்பட்டுள்ளது.",
      safetyChecklist: [
        "கிணற்றின் கற்கட்டுமான வளையத்திற்கு அருகில் குடிநீர், கழிவுநீர் அல்லது கண்ணாடி இழை (Fiber) குழாய்களுக்காகத் தோண்டும்போது போதிய பாதுகாப்பு இடைவெளியைப் பேணவும்.",
        "கனத்த பருவமழைக்குப் பிறகு பாதுகாப்புக் கம்பிக் கவசத்தையும் சுற்றுச்சுவரையும் அவ்வப்போது ஆய்வு செய்யவும்.",
        "மூடப்பட்ட கிணறு சுற்றுப்புறப் பதிவுகளில் தொடர்ந்து தெரியும்படி பாரம்பரிய எல்லைக் கற்களைப் பாதுகாக்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-007",
    title: "Ranipet Legacy Tannery Sludge Site (DEMO)",
    city: "Ranipet",
    district: "Ranipet District",
    lat: 12.9277,
    lng: 79.333,
    category: "Industrial Waste",
    riskLevel: "high",
    riskScore: 9,
    historicYear: 1996,
    summary:
      "Illustrative legacy industrial dump area representing decades of historical untreated effluent and heavy-metal sludge accumulation. Surface grass can mask subsurface soil staining and shallow groundwater plumes that remain unsafe for borewells or unassessed residential use.",
    safetyChecklist: [
      "Request certified soil and groundwater lab testing for heavy metals before any land purchase.",
      "Do not rely on shallow private borewells for drinking water or domestic gardening in the buffer zone.",
      "Verify statutory remediation clearance documents with state pollution-control records."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 53,
    timeline: {
      1960: {
        waterbody: false,
        riskActive: true,
        note: "Early small-scale tanning yards began discharging untreated effluent directly into unlined soil pits.",
        noteTa: "ஆரம்பகாலச் சிறிய தோல் பதனிடும் கூடங்கள் சுத்திகரிக்கப்படாத கழிவுநீரை மண் குழிகளில் நேரடியாக வெளியேற்றத் தொடங்கின."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Decades of sludge buildup visibly stained surrounding drains and deepened shallow groundwater contamination.",
        noteTa: "பல ஆண்டுகளாகக் குவிந்த கழிவுக் கசடுகள் அருகிலுள்ள வடிகால்களையும் ஆழமற்ற நிலத்தடி நீரையும் கடுமையாகப் பாதித்தன."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Wild grass now obscures legacy residue, so certified lab testing remains essential before any reuse.",
        noteTa: "பழைய கழிவுப் படிவுகளைப் புல்வெளி மறைத்துள்ளதால், எவ்விதப் பயன்பாட்டிற்கும் முன் ஆய்வகப் பரிசோதனை அவசியம்."
      }
    },
    ta: {
      title: "ராணிப்பேட்டை பழைய தோல் தொழிற்சாலை கழிவுக் குவிப்பு இடம் (மாதிரி)",
      city: "ராணிப்பேட்டை",
      district: "ராணிப்பேட்டை மாவட்டம்",
      summary:
        "பல தசாப்தங்களாகச் சுத்திகரிக்கப்படாத தொழிற்சாலைக் கழிவுநீரும் கன உலோகக் கசடுகளும் சேர்ந்த பழைய கழிவுப் பகுதியின் மாதிரிப் பதிவு இது. மேலே வளர்ந்துள்ள புல்வெளி, ஆழமற்ற நிலத்தடி நீரையும் மண்ணையும் பாதிக்கும் நச்சுக் கசிவுகளை மறைத்துவிடக்கூடும்; எனவே ஆய்வுக்கு முன் ஆழ்துளைக் கிணறு அல்லது குடியிருப்புப் பயன்பாட்டிற்கு இது பாதுகாப்பற்றது.",
      safetyChecklist: [
        "எந்தவொரு நிலக் கொள்முதலுக்கு முன்பும், கன உலோகங்களுக்கான சான்றளிக்கப்பட்ட மண் மற்றும் நிலத்தடி நீர் ஆய்வகப் பரிசோதனையைக் கோரவும்.",
        "இடையகப் பகுதியில் ஆழமற்ற தனியார் ஆழ்துளைக் கிணறுகளின் நீரைக் குடிநீருக்கோ வீட்டுத் தோட்டத்திற்கோ பயன்படுத்த வேண்டாம்.",
        "மாநில மாசுக் கட்டுப்பாட்டுப் பதிவுகளில் சட்டப்பூர்வ நிலச்சீர்திருத்த அனுமதி ஆவணங்களைச் சரிபார்க்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-008",
    title: "Cuddalore Industrial Runoff Buffer (DEMO)",
    city: "Cuddalore",
    district: "Cuddalore District",
    lat: 11.7126,
    lng: 79.7662,
    category: "Industrial Waste",
    riskLevel: "medium",
    riskScore: 7,
    historicYear: 2011,
    summary:
      "Illustrative down-gradient drainage channel situated beside older chemical manufacturing corridors. Heavy monsoon runoff has historically carried residual ash and industrial sediments into nearby low depressions, requiring periodic water-quality tracking before habitation.",
    safetyChecklist: [
      "Test local groundwater turbidity, salinity, and chemical parameters across both dry and wet seasons.",
      "Ensure dedicated piped drinking-water supply and sealed underground storage tanks for nearby homes.",
      "Avoid siting schools, clinics, or food-processing sheds directly along unlined outfall drains."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 31,
    timeline: {
      1960: {
        waterbody: false,
        riskActive: false,
        note: "Coastal scrub and rain-fed plots sat largely undeveloped prior to heavy industrial corridor expansion.",
        noteTa: "தொழில்துறை விரிவாக்கத்திற்கு முன், கடலோரப் புதர்களும் மானாவாரி நிலங்களும் மட்டுமே இப்பகுதியில் இருந்தன."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Chemical manufacturing growth introduced unlined outfall drains carrying seasonal ash and runoff.",
        noteTa: "ரசாயனத் தொழிற்சாலை வளர்ச்சியால் சாம்பல் மற்றும் கழிவுநீர் ஓடும் திறந்த வடிகால்கள் உருவாகின."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Buffer requires ongoing wet- and dry-season water monitoring alongside dedicated piped drinking water.",
        noteTa: "தனிப்பட்ட குழாய் குடிநீருடன் மழை மற்றும் வறண்ட காலங்களில் தொடர் நீர்த்தரக் கண்காணிப்பு இங்குத் தேவைப்படுகிறது."
      }
    },
    ta: {
      title: "கடலூர் தொழில்துறை கழிவுநீர் ஓட்ட இடையகப் பகுதி (மாதிரி)",
      city: "கடலூர்",
      district: "கடலூர் மாவட்டம்",
      summary:
        "பழைய ரசாயனத் தொழிற்சாலைத் தொகுதிகளுக்கு அருகிலுள்ள தாழ்வான வடிகால் கால்வாயின் மாதிரிப் பதிவு இது. கனமழை வெள்ளம் வரலாற்று ரீதியாக எஞ்சிய சாம்பல் மற்றும் தொழிற்சாலைப் படிவுகளை அருகிலுள்ள பள்ளங்களில் கொண்டு சேர்த்துள்ளதால், குடியிருப்பதற்கு முன் தொடர் நீர்த்தரக் கண்காணிப்பு அவசியமாகிறது.",
      safetyChecklist: [
        "வறண்ட மற்றும் மழைக்காலங்கள் இரண்டிலும் உள்ளூர் நிலத்தடி நீரின் கலங்கல் தன்மை, உப்புத்தன்மை மற்றும் ரசாயன அளவுகளைப் பரிசோதிக்கவும்.",
        "அருகிலுள்ள வீடுகளுக்குத் தனிப்பட்ட குழாய் குடிநீர் விநியோகத்தையும் மூடிய நிலத்தடி நீர்த்தொட்டிகளையும் உறுதி செய்யவும்.",
        "சுவர் கட்டப்படாத கழிவுநீர் வடிகால்களின் அருகே பள்ளிகள், மருத்துவமனைகள் அல்லது உணவு பதப்படுத்தும் கூடங்களை அமைப்பதைத் தவிர்க்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-009",
    title: "Coonoor Steep Cut-Slope Terrace (DEMO)",
    city: "The Nilgiris",
    district: "Nilgiris District",
    lat: 11.353,
    lng: 76.7959,
    category: "Landslide",
    riskLevel: "high",
    riskScore: 8,
    historicYear: 2009,
    summary:
      "Illustrative hillside road-cut terrace carved into deeply weathered red-clay strata along an old debris-flow path. Prolonged monsoon downpours saturate tension cracks upslope, increasing the risk of retaining-wall buckling and sudden soil slips toward lower bends.",
    safetyChecklist: [
      "Consult a slope-stability engineer and check weep-hole drainage on any existing retaining walls.",
      "Never block natural mountain spring lines or gully channels when leveling hillside building pads.",
      "Watch for early warning signs—tilted trees, muddy seepage, or fresh hairline cracks—during monsoon alerts."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 42,
    timeline: {
      1960: {
        waterbody: false,
        riskActive: true,
        note: "Early ghat road cuts disturbed steep red-clay strata, though dense tea-garden cover slowed runoff.",
        noteTa: "ஆரம்பகால மலைப் பாதை வெட்டுக்கள் செம்மண் சரிவைப் பாதித்தாலும், அடர்ந்த தேயிலைப் போர்வை மழைநீர் ஓட்டத்தைக் குறைத்தது."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Additional hillside pads and retaining walls placed heavier loads above natural mountain gully lines.",
        noteTa: "கூடுதல் கட்டிடத் தளங்களும் தடுப்புச் சுவர்களும் இயற்கையான மலை ஓடைகளின் மேல் அதிகச் சுமையை ஏற்படுத்தின."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Intense monsoon clouds heighten saturation risk along older road cuts, demanding active weep-hole drainage.",
        noteTa: "தீவிரப் பருவமழை பழைய வெட்டுச் சரிவுகளில் ஈரப்பதத்தை அதிகரிப்பதால், சீரான நீர் வெளியேற்றத் துளைகள் அவசியம்."
      }
    },
    ta: {
      title: "குன்னூர் செங்குத்து வெட்டுச் சரிவு மொட்டை மாடிப் பகுதி (மாதிரி)",
      city: "நீலகிரி",
      district: "நீலகிரி மாவட்டம்",
      summary:
        "பழைய மண்-கல் சரிவுப் பாதையில், ஆழமாகச் சிதைந்த செம்மண் அடுக்குகளில் செதுக்கப்பட்ட மலைச் சாலை ஓரச் சரிவுப் பகுதியின் மாதிரிப் பதிவு இது. தொடர்ச்சியான பருவமழை, மேல் சரிவிலுள்ள விரிசல்களில் நீரைத் தேக்கி, தடுப்புச் சுவர்கள் வலுவிழந்து கீழ் வளைவுகளை நோக்கித் திடீர் மண் சரிவு ஏற்படும் அபாயத்தை அதிகரிக்கிறது.",
      safetyChecklist: [
        "சரிவு நிலைத்தன்மைப் பொறியாளரைக் கலந்தாலோசித்து, தற்போதைய தடுப்புச் சுவர்களின் நீர் வெளியேற்றத் துளைகளைச் (Weep holes) சரிபார்க்கவும்.",
        "மலைப்பகுதியில் கட்டுமானத் தளம் அமைக்கும்போது இயற்கையான நீரூற்றுகள் அல்லது ஓடைப் பாதைகளை ஒருபோதும் அடைக்க வேண்டாம்.",
        "மழை எச்சரிக்கைகளின்போது சாய்ந்த மரங்கள், சேற்றுக் கசிவு அல்லது புதிய மெல்லிய விரிசல்கள் போன்ற ஆரம்ப அறிகுறிகளைக் கண்காணிக்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  },
  {
    id: "NM-010",
    title: "Kodaikanal Ghat Drainage Escarpment (DEMO)",
    city: "Dindigul",
    district: "Dindigul District",
    lat: 10.2381,
    lng: 77.4892,
    category: "Landslide",
    riskLevel: "medium",
    riskScore: 5,
    historicYear: 2018,
    summary:
      "Illustrative fractured-rock hairpin bend where seasonal rainwater funnels down steep catchment chutes onto road margins. Although reinforced gabion stretches reduce routine erosion, intense cloudbursts can dislodge loose boulders and wash gravel across approach paths.",
    safetyChecklist: [
      "Set structures well back from upslope boulder chutes and confirm rock-catchment protection exists.",
      "Maintain lined uphill contour drains to divert cloudburst runoff away from foundation toes.",
      "Check district hill-area land-use advisories and avoid night travel during red rainfall warnings."
    ],
    verificationStatus: "Demo Archive",
    demoReports: 19,
    timeline: {
      1960: {
        waterbody: false,
        riskActive: false,
        note: "Forested rock catchments buffered rain runoff above narrow seasonal ghat footpaths with sparse traffic.",
        noteTa: "காடுகள் நிறைந்த பாறை நீர்ப்பிடிப்புப் பகுதிகள் குறுகிய மலைப் பாதைகளுக்கு மேலே மழைநீரைத் தடுத்துப் பாதுகாத்தன."
      },
      1990: {
        waterbody: false,
        riskActive: true,
        note: "Widened hairpin curves exposed fractured rock faces to heavier monsoon splash and minor gravel slips.",
        noteTa: "விரிவுபடுத்தப்பட்ட கொண்டைஊசி வளைவுகளில் பிளவுபட்ட பாறைகள் மழை அரிப்பிற்கும் சிறிய கல் சரிவுகளுக்கும் ஆளாகின."
      },
      2026: {
        waterbody: false,
        riskActive: true,
        note: "Gabion walls curb routine erosion, yet extreme cloudbursts still pose boulder-fall risks on steep bends.",
        noteTa: "கம்பி-கல் தடுப்புகள் வழக்கமான அரிப்பைக் குறைத்தாலும், தீவிர மேகவெடிப்பின்போது பாறை விழும் அபாயம் தொடர்கிறது."
      }
    },
    ta: {
      title: "கொடைக்கானல் மலைப்பாதை வடிகால் சாய்வுப் பகுதி (மாதிரி)",
      city: "திண்டுக்கல்",
      district: "திண்டுக்கல் மாவட்டம்",
      summary:
        "பருவகால மழைநீர் செங்குத்தான ஓடைகள் வழியாகச் சாலை ஓரங்களில் பாய்ந்தோடும் பிளவுபட்ட பாறைகள் கொண்ட கொண்டைஊசி வளைவின் மாதிரிப் பதிவு இது. வலுவூட்டப்பட்ட கம்பி-கல் தடுப்புகள் (Gabion walls) வழக்கமான அரிப்பைக் குறைத்தாலும், தீவிர மேகவெடிப்புகள் தளர்வான பாறைகளையும் சரளைக் கற்களையும் பாதைகளில் உருட்டிவிடக்கூடும்.",
      safetyChecklist: [
        "மேல் சரிவிலிருந்து பாறைகள் உருண்டு வரும் பாதைகளிலிருந்து கட்டிடங்களைப் பின்னோக்கி அமைத்து, பாறைத் தடுப்புப் பாதுகாப்பு உள்ளதை உறுதி செய்யவும்.",
        "திடீர் மேகவெடிப்பு நீரை அடித்தளப் பகுதியிலிருந்து திருப்பிவிட, மேல் சரிவில் சுவர் கட்டப்பட்ட சமோன்னத வடிகால்களைப் பராமரிக்கவும்.",
        "மாவட்ட மலைப்பகுதி நிலப்பயன்பாட்டு அறிவுரைகளைச் சரிபார்த்து, சிவப்பு மழை எச்சரிக்கை நேரங்களில் இரவுப் பயணத்தைத் தவிர்க்கவும்."
      ],
      verificationStatus: "மாதிரி காப்பகம்"
    }
  }
];
