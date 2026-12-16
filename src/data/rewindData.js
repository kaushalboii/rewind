import { PATRON_ORGANISATIONS } from './githubSnapshot';

export const MAP_OPTIONS = {
  default_view: {
    latitude: 12.97,
    longitude: 79.05,
  },
  default_zoom: 9,
  min_zoom: 7,
  max_zoom: 16,
  bounds: [
    {
      southwest: { latitude: 11.75, longitude: 76.75 },
      northeast: { latitude: 14.15, longitude: 81.15 },
    },
  ],
  meta_title: 'REWIND | M Kaushal Maran — Chennai · Vellore · Bengaluru',
  meta_description:
    'Interactive spatial archive across Chennai, Vellore & Bengaluru mapping client apps (Vianasoft, SIMATS, Redback, Wildarion) and live GitHub releases of M Kaushal Maran.',
  three_tripod_mask: {
    url: './assets/images/tripod-placeholder.svg',
  },
  favorite_poi: {
    uid: 'viana-360',
  },
  localisation_feature: true,
};

export const POINTS_OF_INTEREST = [
  // ── 1. VIANASOFT TECHNOLOGIES & SIMATS (CHENNAI, TAMIL NADU) ─────────────────
  {
    uid: 'viana-360',
    location_key: 1,
    page_title: 'Viana 360',
    title: 'Viana 360',
    sub_title: 'Vianasoft Tech · App Store',
    postal_address: 'Vianasoft Technologies · Chennai, TN',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0475, longitude: 80.2337 },
    thumbnail: { url: './apps/viana360-screen-1.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/viana360-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/viana-360/id6760163659',
    repoUrl: 'https://www.vianasoft.com/',
    repoName: 'Viana360',
    client: PATRON_ORGANISATIONS.vianasoft,
    purpose: 'Unified enterprise & SIMATS 360 campus management, attendance, leave, claims, and real-time telemetry on iOS.',
    sounds: [
      {
        small_label: 'Listen to the Viana 360 architecture story',
        freq: [246.94, 311.13, 369.99, 493.88],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Built for Vianasoft Technologies · Chennai',
        image: { url: './apps/viana360-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: 'Enterprise software only earns adoption when attendance, claims, and live alerts respond instantaneously on mobile.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Built for <strong>Vianasoft Technologies (<a href="https://www.vianasoft.com/" target="_blank" rel="noopener">vianasoft.com</a>)</strong> in Chennai, <strong>Viana 360</strong> powers unified enterprise and institutional workflows across iOS and the SIMATS ecosystem.',
          },
          {
            type: 'paragraph',
            html: 'Engineered with <strong>Swift, SwiftUI, and Combine WebSocket pipelines</strong> to keep attendance syncing, leave approvals, claims, and bursty real-time notifications smooth at 60 FPS even across variable campus and cellular networks.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'v360-carousel',
        slice_type: 'carousel',
        primary: { small_label: 'Vianasoft iOS Ecosystem' },
        items: [
          { image: { url: './apps/viana360-screen-1.jpg' }, caption: 'Viana 360 mobile dashboard & real-time status cards' },
          { image: { url: './apps/viana-showcase.jpg' }, caption: 'Vianasoft Technologies Chennai flagship suite overview' },
        ],
      },
    ],
  },
  {
    uid: 'viana-buy',
    location_key: 2,
    page_title: 'Viana Buy',
    title: 'Viana Buy',
    sub_title: 'Vianasoft Tech · iOS & Flutter',
    postal_address: 'Vianasoft Technologies · T. Nagar, Chennai',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0352, longitude: 80.2337 },
    thumbnail: { url: './apps/vianabuy-screen-2.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/vianabuy-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/viana-buy/id6772468488',
    repoUrl: 'https://vbuy.saveetha.com/',
    repoName: 'Vbuy_frontend',
    client: PATRON_ORGANISATIONS.vianasoft,
    purpose: 'Campus & enterprise commerce app with fast checkout, optimistic cart reconciliation, and order tracking.',
    sounds: [
      {
        small_label: 'Listen to the Viana Buy commerce overview',
        freq: [261.63, 329.63, 392.0, 523.25],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Built for Vianasoft Technologies · Chennai',
        image: { url: './apps/vianabuy-screen-2.jpg', dimensions: { width: 800, height: 1400 } },
        quote: 'Commerce flows must reconcile carts deterministically without blocking everyday campus buyers.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Engineered for <strong>Vianasoft Technologies (<a href="https://www.vianasoft.com/" target="_blank" rel="noopener">vianasoft.com</a>)</strong> in Chennai, <strong>Viana Buy</strong> delivers high-speed catalog browsing, order management, and live checkout for enterprise &amp; Saveetha campus stores.',
          },
          {
            type: 'paragraph',
            html: 'Spans native <strong>iOS (Swift / SwiftUI)</strong>, <strong>Flutter &amp; Dart (Vbuy_frontend)</strong>, and backend APIs (<strong>Java / REST</strong>), shipped live to the Apple App Store and <code>vbuy.saveetha.com</code>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'viana-health',
    location_key: 3,
    page_title: 'Viana Health',
    title: 'Viana Health',
    sub_title: 'Vianasoft Tech · Clinical Mobile',
    postal_address: 'Vianasoft Technologies · Nungambakkam, Chennai',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0604, longitude: 80.2426 },
    thumbnail: { url: './apps/viana-showcase.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/vianabuy-360.jpg' } }],
    externalUrl: 'https://www.vianasoft.com/',
    repoUrl: 'https://github.com/kaushalboii',
    repoName: 'Vhealth_ios',
    client: PATRON_ORGANISATIONS.vianasoft,
    purpose: 'Cross-platform healthcare scheduling, patient diagnostics, and hospital workflow suite across iOS & Android.',
    sounds: [
      {
        small_label: 'Listen to the Viana Health multi-platform story',
        freq: [293.66, 369.99, 440.0, 587.33],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Built for Vianasoft Technologies · Chennai',
        image: { url: './apps/viana-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Healthcare interfaces demand clarity first — zero ambiguity between patient records, slots, and lab results.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Delivered for <strong>Vianasoft Technologies (<a href="https://www.vianasoft.com/" target="_blank" rel="noopener">vianasoft.com</a>)</strong> across native <strong>Swift (Vhealth_ios)</strong> and <strong>Kotlin (Vhealth_android)</strong>.',
          },
          {
            type: 'paragraph',
            html: 'Unified appointment scheduling, patient history lookup, and diagnostic report viewing with offline-resilient REST caching and strict role separation.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'vstay-vstudy',
    location_key: 4,
    page_title: 'Viana Stay & VStudy',
    title: 'Viana Stay & VStudy',
    sub_title: 'Vianasoft Tech · Hostel & Study',
    postal_address: 'Vianasoft · Thandalam / Poonamallee, Chennai',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0402, longitude: 80.0885 },
    thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/viana360-360.jpg' } }],
    externalUrl: 'https://vstay.saveetha.com/',
    repoUrl: 'https://www.vianasoft.com/',
    repoName: 'Vhostel',
    client: PATRON_ORGANISATIONS.vianasoft,
    purpose: 'Campus hostel accommodation (Viana Stay / VHostel Flutter) & Study admissions portals (VStudy iOS/Android).',
    sounds: [
      {
        small_label: 'Listen to the VStay & VStudy overview',
        freq: [220, 277.18, 329.63, 440],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Built for Vianasoft Technologies · Chennai',
        image: { url: './apps/viana-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'One cohesive mobile fabric connecting hostel life, dining, leave approvals, and academic study portals.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Engineered for <strong>Vianasoft Technologies</strong> to serve large Tamil Nadu university residential campuses via <code>vstay.saveetha.com</code> alongside native <strong>VStudy iOS (Swift)</strong> and <strong>VStudy Android (Kotlin)</strong> clients.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'simats-engineering',
    location_key: 5,
    page_title: 'SIMATS Engineering',
    title: 'SIMATS Engineering',
    sub_title: 'App Developer · B.Tech IT',
    postal_address: 'Saveetha Nagar, Thandalam, Chennai',
    city: 'Thandalam, Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0258, longitude: 80.0165 },
    thumbnail: { url: './apps/zenlife-showcase.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/portrait-360.jpg' } }],
    externalUrl: 'https://simatsengineering.com/',
    repoUrl: 'https://github.com/kaushalboii',
    client: PATRON_ORGANISATIONS.simats,
    purpose: 'B.Tech IT (CGPA 8.0 · 2022–2026) and App Developer building institutional iOS (SwiftUI) and Android (Kotlin/Compose) platforms.',
    sounds: [
      {
        small_label: 'Listen to the SIMATS Engineering milestone',
        freq: [261.63, 329.63, 392.0, 493.88],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Built at SIMATS School of Engineering · Chennai',
        image: { url: './apps/viana-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Academic rigor paired with shipping real iOS and Android production builds inside the university ecosystem.',
        large_text: [
          {
            type: 'paragraph',
            html: 'At <strong>SIMATS School of Engineering (<a href="https://simatsengineering.com/" target="_blank" rel="noopener">simatsengineering.com</a>)</strong> in Thandalam, Chennai (NAAC A++ · NIRF Ranked), M Kaushal Maran pursued <strong>B.Tech Information Technology (2022–2026 · CGPA 8.0)</strong> while serving as App Developer (Feb 2026 – Present).',
          },
          {
            type: 'paragraph',
            html: 'Architected native SwiftUI and Kotlin Jetpack Compose mobile apps backed by RESTful services, alongside clinical and computer-vision research prototypes.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'corecare-recovfit',
    location_key: 6,
    page_title: 'CoreCare · RecovFit · RetinaAI',
    title: 'CoreCare · RecovFit · RetinaAI',
    sub_title: 'SIMATS Clinical Mobile Suite',
    postal_address: 'SIMATS Medical & Tech Campus · Thandalam, Chennai',
    city: 'Thandalam, Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0289, longitude: 80.0252 },
    thumbnail: { url: './apps/comicgan-screen-1.jpg' },
    large_thumbnail: { url: './apps/comicgan-screen-1.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/zenlife-360.jpg' } }],
    externalUrl: 'https://github.com/kaushalboii/RecovFit',
    repoUrl: 'https://github.com/kaushalboii/CoreCare-PDD',
    repoName: 'RecovFit',
    client: PATRON_ORGANISATIONS.simats,
    purpose: 'Clinical rehabilitation & ophthalmic screening suite spanning SwiftUI (CoreCare-PDD, RecovFit) and Kotlin + Python (RetinaAI).',
    sounds: [
      {
        small_label: 'Listen to the SIMATS clinical suite story',
        freq: [220, 261.63, 329.63, 392.0],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: 'SIMATS Research & Clinical Apps · Swift / Kotlin / Python',
        image: { url: './apps/comicgan-screen-1.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Bridging AI diagnostics and clinical rehab with frictionless bedside iOS & Android interfaces.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Developed under the <strong>SIMATS Engineering &amp; Medical Research</strong> corridor: <strong>CoreCare-PDD</strong> (Swift iOS), <strong>RecovFit</strong> (Swift physiotherapy tracking), and <strong>RetinaAI</strong> (Kotlin Android client, Web portal, and Python screening backend).',
          },
        ],
      },
    ],
    slices: [],
  },

  // ── 2. REDBACK IT SOLUTIONS & ANDROID PLAY SUITE (VELLORE & CHENNAI) ─────────
  {
    uid: 'redback-it-solutions',
    location_key: 7,
    page_title: 'Redback IT Solutions',
    title: 'Redback IT Solutions',
    sub_title: 'Internship · APK / IPA Releases',
    postal_address: 'Sathuvachari Phase III, Vellore, TN',
    city: 'Vellore, Tamil Nadu',
    coordinates: { latitude: 12.9202, longitude: 79.1525 },
    thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    large_thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/velloreads-360.jpg' } }],
    externalUrl: 'https://redback.in/',
    repoUrl: 'https://github.com/kaushalboii/ClearVote',
    repoName: 'ClearVote',
    client: PATRON_ORGANISATIONS.redback,
    purpose: 'Mobile App Development Internship (Nov–Dec 2025) delivering multi-city classifieds apps and signed Android APK / iOS IPA builds.',
    sounds: [
      {
        small_label: 'Listen to the Redback Vellore internship story',
        freq: [246.94, 293.66, 369.99, 440.0],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Built for Redback IT Solutions Pvt Ltd · Vellore',
        image: { url: './apps/velloreads-screen-1.jpg', dimensions: { width: 1000, height: 800 } },
        quote: 'Shipping client APK and IPA release builds under production deadlines builds lasting release discipline.',
        large_text: [
          {
            type: 'paragraph',
            html: 'During Nov–Dec 2025 at <strong>Redback IT Solutions Pvt Ltd (<a href="https://redback.in/" target="_blank" rel="noopener">redback.in</a>)</strong> in Sathuvachari, Vellore, Kaushal engineered multi-city regional classifieds &amp; commercial mobile applications across Tamil Nadu.',
          },
          {
            type: 'paragraph',
            html: 'Delivered complete signed <strong>Android APK &amp; iOS IPA</strong> builds backed by <strong>PHP / MySQL REST APIs</strong>, category filtering across Vellore, Chennai, Salem, Coimbatore &amp; Madurai, and EC-Council CND security practices.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'indian-law-suite',
    location_key: 8,
    page_title: 'Indian Law Suite (9 Apps)',
    title: 'Indian Law Suite',
    sub_title: 'Google Play · 11 Languages',
    postal_address: 'High Court Corridor · Parrys, Chennai',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0891, longitude: 80.2858 },
    thumbnail: { url: './apps/constitution-screen-1.jpg' },
    large_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/constitution-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/dev?id=6402688056588359844',
    repoUrl: 'https://play.google.com/store/apps/details?id=com.kaushal.constitutionindia&hl=en',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Self-initiated Google Play suite of 9 offline Android apps covering the Constitution of India, BNS, BNSS, BSA 2023, CPC 1908, POSH & Police Act.',
    sounds: [
      {
        small_label: 'Listen to the offline SQLite FTS5 legal engine overview',
        freq: [196.0, 246.94, 293.66, 392.0],
        duration: 30,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · Google Play Console · Kotlin + SQLite FTS5',
        image: { url: './apps/lawsuite-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Advocates in offline courtrooms need statutory lookup in 10 milliseconds — never a loading spinner.',
        large_text: [
          {
            type: 'paragraph',
            html: 'A flagship self-published suite of <strong>9 Android apps on Google Play</strong> covering the <strong>Constitution of India (395+ Articles, 106+ Amendments)</strong>, <strong>BNS / BNSS / BSA 2023</strong> with bidirectional IPC/CrPC cross-references, <strong>CPC 1908</strong>, <strong>POSH Act</strong>, and <strong>Police Act</strong> across 11 Indian languages.',
          },
          {
            type: 'paragraph',
            html: 'Engineered natively in <strong>Kotlin, Jetpack Compose, Material 3, Room DB, and prefix-indexed SQLite FTS5 virtual tables</strong>.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'law-carousel',
        slice_type: 'carousel',
        primary: { small_label: '9 Live Apps on Google Play Console' },
        items: [
          { image: { url: './apps/constitution-screen-1.jpg' }, caption: 'Constitution of India — 11 languages & 10ms FTS5 search' },
          { image: { url: './apps/bns-screen-1.jpg' }, caption: 'BNS, BNSS & BSA 2023 bidirectional IPC/CrPC mapper' },
          { image: { url: './apps/cpc-screen-1.jpg' }, caption: 'Code of Civil Procedure (CPC 1908) & POSH offline reference' },
        ],
      },
    ],
  },

  // ── 3. WILDARION TECHNOLOGIES & CLIENT VENTURES (VELLORE & BENGALURU) ────────
  {
    uid: 'wildarion-technologies',
    location_key: 9,
    page_title: 'Wildarion Technologies',
    title: 'Wildarion Technologies',
    sub_title: 'Founder Venture · v2.0.1',
    postal_address: 'Wildarion HQ · Vellore, Tamil Nadu',
    city: 'Vellore, Tamil Nadu',
    coordinates: { latitude: 12.9165, longitude: 79.1325 },
    thumbnail: { url: './assets/images/kaushal-portrait.png' },
    large_thumbnail: { url: './assets/images/kaushal-portrait.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/portrait-360.jpg' } }],
    externalUrl: 'https://wildariontechnologies.win/',
    repoUrl: 'https://github.com/Wildarion-Technologies',
    repoName: 'wildarion',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Software, AI, computer vision & mobile venture founded by M Kaushal Maran in Tamil Nadu, shipping client platforms and owned apps.',
    sounds: [
      {
        small_label: 'Listen to the Wildarion Technologies founder story',
        freq: [220, 277.18, 329.63, 440],
        duration: 30,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Founded Company · Releases v0.1.0 – v2.0.1',
        image: { url: './assets/images/kaushal-portrait.png', dimensions: { width: 1200, height: 800 } },
        quote: 'I do not just execute specs — I push motion, architecture, and craft until the product feels unmistakably alive.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Founded by <strong>M Kaushal Maran</strong> in Vellore, <strong>Wildarion Technologies (<a href="https://wildariontechnologies.win/" target="_blank" rel="noopener">wildariontechnologies.win</a>)</strong> builds flagship AI systems, Google Play &amp; App Store products, 3D WebGL showcases, and enterprise platforms alongside the <strong>Wildarion Internship Portal</strong>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'ceptron',
    location_key: 10,
    page_title: 'CEPTRON AI',
    title: 'CEPTRON',
    sub_title: 'Wildarion · AI Vision · v1.0.0',
    postal_address: 'Katpadi Innovation Hub · Vellore, TN',
    city: 'Vellore, Tamil Nadu',
    coordinates: { latitude: 12.9692, longitude: 79.1559 },
    thumbnail: { url: './apps/ceptron.png' },
    large_thumbnail: { url: './apps/ceptron.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/radar-360.jpg' } }],
    externalUrl: 'https://ceptronteam.netlify.app/',
    repoUrl: 'https://github.com/kaushalboii/proctora',
    repoName: 'proctora',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Real-time AI exam surveillance & automated attendance monitoring 250+ camera streams on a single GPU in under 8 seconds.',
    sounds: [
      {
        small_label: 'Listen to the CEPTRON AI vision overview',
        freq: [220, 293.66, 369.99, 440],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: 'Wildarion Technologies Flagship · PyTorch / OpenCV / FastAPI',
        image: { url: './apps/ceptron.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Computer vision becomes transformative when 250 classroom cameras run reliably on practical school hardware.',
        large_text: [
          {
            type: 'paragraph',
            html: '<strong>CEPTRON</strong> &amp; companion suite <strong>Proctora (v1.0.0)</strong> deliver AI exam surveillance and automated campus attendance for Indian institutions — detecting malpractice in real time and alerting faculty &amp; parents in under 8 seconds.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'fonsi-os',
    location_key: 11,
    page_title: 'FONSI OS',
    title: 'FONSI OS',
    sub_title: 'Wildarion · Proactive AI OS',
    postal_address: 'MG Road Studio · Bengaluru, Karnataka',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9756, longitude: 77.6066 },
    thumbnail: { url: './apps/fonsi.png' },
    large_thumbnail: { url: './apps/fonsi.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/codeshift-360.jpg' } }],
    externalUrl: 'https://fonsiteam.netlify.app/',
    repoUrl: 'https://wildariontechnologies.win/',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Proactive life operating system across 12+ Indian languages designed to run smoothly offline and on 2G connectivity.',
    sounds: [
      {
        small_label: 'Listen to the FONSI OS briefing',
        freq: [246.94, 329.63, 392.0, 493.88],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Wildarion Technologies · Offline-First Indian Languages AI',
        image: { url: './apps/fonsi.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Proactive software built for India works just as gracefully on 2G rural links as on gigabit fiber.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Built under <strong>Wildarion Technologies</strong> in the Bengaluru–Tamil Nadu corridor, <strong>FONSI OS</strong> anticipates daily risks, automates reminders across <strong>12+ Indian languages</strong>, and syncs deterministically offline.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'zonr-platzzonr',
    location_key: 12,
    page_title: 'ZONR · PlatzZonr',
    title: 'ZONR · PlatzZonr',
    sub_title: 'Google Play + EV Console',
    postal_address: 'Indiranagar 100ft Rd · Bengaluru',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9784, longitude: 77.6408 },
    thumbnail: { url: './apps/zonr.png' },
    large_thumbnail: { url: './apps/zonr.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/cpc-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace',
    repoUrl: 'https://github.com/kaushalboii/Zonr',
    repoName: 'Zonr',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Smart parking & EV charging ecosystem spanning the ZONR web admin console and live PlatzZonr Android app on Google Play.',
    sounds: [
      {
        small_label: 'Listen to the ZONR & PlatzZonr overview',
        freq: [261.63, 311.13, 392.0, 523.25],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Wildarion Technologies · Android + React Admin Console',
        image: { url: './apps/zonr.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Urban parking and EV discovery in Bengaluru demand live bay telemetry without UI friction.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Combines the published <strong>PlatzZonr</strong> Android application on Google Play (<code>com.parkspace.parkspace</code>) with the <strong>ZONR</strong> live parking &amp; EV bay management portal.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'famsafe',
    location_key: 13,
    page_title: 'FamSafe SOS',
    title: 'FamSafe',
    sub_title: 'SafetyTech · famsafe.in',
    postal_address: 'Koramangala 4th Block · Bengaluru',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9352, longitude: 77.6245 },
    thumbnail: { url: './apps/famsafe.jpg' },
    large_thumbnail: { url: './apps/famsafe.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/radar-360.jpg' } }],
    externalUrl: 'https://www.famsafe.in/',
    repoUrl: 'https://wildariontechnologies.win/',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Real-time family GPS sharing, geofence circles, and instant emergency SOS platform for Indian families.',
    sounds: [
      {
        small_label: 'Listen to the FamSafe SafetyTech overview',
        freq: [293.66, 349.23, 440.0, 587.33],
        duration: 22,
      },
    ],
    text_image: [
      {
        small_label: 'Wildarion Technologies · Realtime GPS / Mobile / SOS',
        image: { url: './apps/famsafe.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Safety software succeeds when SOS alerts reach family groups reliably on the very first tap.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Live at <a href="https://www.famsafe.in/" target="_blank" rel="noopener">famsafe.in</a> — built with real-time GPS websockets, family group circles, low-battery emergency beacons, and Node.js alert dispatch.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'vellore-client-launches',
    location_key: 14,
    page_title: 'Dhanya · Pandiyas · MaxSpeed',
    title: 'Tamil Nadu Client Launches',
    sub_title: '7 Live Client Platforms',
    postal_address: 'Velapadi & Katpadi · Vellore, TN',
    city: 'Vellore, Tamil Nadu',
    coordinates: { latitude: 12.9052, longitude: 79.1318 },
    thumbnail: { url: './apps/pandiyas-heritage.jpg' },
    large_thumbnail: { url: './apps/dhanya-medical.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/velloreads-360.jpg' } }],
    externalUrl: 'https://wildariontechnologies.win/',
    repoUrl: 'https://github.com/kaushalboii/cruseqr',
    repoName: 'cruseqr',
    client: PATRON_ORGANISATIONS.wildarion,
    purpose: 'Custom client websites, admin portals & 3D menus shipped across Tamil Nadu for healthcare, hospitality, manufacturing, and NGOs.',
    sounds: [
      {
        small_label: 'Listen to the Tamil Nadu client showcase',
        freq: [220, 277.18, 329.63, 440],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Client Work via Wildarion · Vellore & Chennai',
        image: { url: './apps/dhanya-medical.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Local Tamil Nadu businesses deserve flagship 3D design and enterprise admin clarity just as much as global brands.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Designed and shipped production platforms for Tamil Nadu businesses: <strong>Dhanya Medical Centre &amp; RBAC Admin Portal</strong> (Vellore), <strong>Pandiyas Heritage 3D Chettinad Menu</strong> (Vellore), <strong>MaxSpeed Lift</strong>, <strong>QYNTEX Waters</strong> (2,000+ branded bottles), <strong>Voluntess</strong>, <strong>FuelRush</strong>, and <strong>CruseQR</strong>.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'tn-client-carousel',
        slice_type: 'carousel',
        primary: { small_label: 'Regional Client Gallery' },
        items: [
          { image: { url: './apps/dhanya-medical.jpg' }, caption: 'Dhanya Medical Centre — Vellore booking & doctors portal' },
          { image: { url: './apps/dhanya-admin.png' }, caption: 'Dhanya Admin Portal — Role-based security & audit logs' },
          { image: { url: './apps/pandiyas-heritage.jpg' }, caption: 'Pandiyas Heritage — Three.js 3D Chettinad dining menu' },
          { image: { url: './apps/maxspeed-lift.png' }, caption: 'MaxSpeed Lift — Architectural elevator brand across TN' },
          { image: { url: './apps/qyntex-waters.png' }, caption: 'QYNTEX Waters — Custom bottled water commerce' },
          { image: { url: './apps/voluntess.png' }, caption: 'Voluntess — NGO & student volunteering network' },
        ],
      },
    ],
  },

  // ── 4. SELF-INITIATED PRODUCTS, OPEN SOURCE & RELEASES ───────────────────────
  {
    uid: 'clean-your-mac',
    location_key: 15,
    page_title: 'CleanYourMac Keyboard',
    title: 'CleanYourMac Keyboard',
    sub_title: '20★ GitHub · v1.0.6 Release',
    postal_address: 'Guindy Tech Park · Chennai, TN',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0067, longitude: 80.2206 },
    thumbnail: { url: './apps/cleanmac-keyboard-app.jpg' },
    large_thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/cleanmac-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/CleanYourMacKeyboard/',
    repoUrl: 'https://github.com/kaushalboii/CleanYourMacKeyboard',
    repoName: 'CleanYourMacKeyboard',
    client: PATRON_ORGANISATIONS.self,
    purpose: '20★ open-source native macOS Universal Binary utility using CGEventTap to lock keyboard & Touch Bar inputs while cleaning.',
    sounds: [
      {
        small_label: 'Listen to the CleanYourMac engineering story',
        freq: [220, 277.18, 329.63, 440],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated Open Source · Releases v1.0.0 – v1.0.6',
        image: { url: './apps/cleanmac-keyboard-app.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Instant state clarity builds immediate trust when hardware input is intercepted at kernel boundary level.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Built independently in Chennai with <strong>20★ on GitHub</strong> and 6 Universal Binary releases (<code>v1.0.0</code> through <code>v1.0.6</code>). Uses <strong>Swift, AppKit, and CoreGraphics CGEventTap</strong> session hooks with a fail-safe auto-unlock timer.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'zenlife',
    location_key: 16,
    page_title: 'ZenLife: 432 Hz Relief',
    title: 'ZenLife',
    sub_title: 'Apple App Store · SwiftUI',
    postal_address: 'Adyar Coastal Studio · Chennai, TN',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0012, longitude: 80.2565 },
    thumbnail: { url: './apps/zenlife-screen-1.jpg' },
    large_thumbnail: { url: './apps/zenlife-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/zenlife-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/zenlife-stress-sound-relief/id6753105286',
    repoUrl: 'https://github.com/kaushalboii/Zenlife-Stress-relief-app-using-sound-and-music',
    repoName: 'Zenlife-Stress-relief-app-using-sound-and-music',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Self-published Apple App Store app synthesizing gapless 432 Hz Solfeggio soundscapes on-device via AVAudioEngine + CoreData.',
    sounds: [
      {
        small_label: 'Listen to the 432 Hz acoustic synthesis preview',
        freq: [216, 288, 432, 528],
        duration: 32,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · Published on Apple App Store',
        image: { url: './apps/zenlife-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Harmonic crossfades generated via AVAudioEngine DSP nodes stay seamless forever — zero loop seams.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Designed and published independently by M Kaushal Maran on the <strong>Apple App Store</strong> (<code>id6753105286</code>). Combines real-time <strong>432 Hz Solfeggio CoreAudio DSP synthesis</strong> with offline <strong>CoreData</strong> emotional mood reflection.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'mydiary',
    location_key: 17,
    page_title: 'MyDiary · 72 Releases',
    title: 'MyDiary',
    sub_title: '7★ GitHub · v72 Release',
    postal_address: 'Anna Nagar · Chennai, Tamil Nadu',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.085, longitude: 80.2101 },
    thumbnail: { url: './apps/mydiary-preview.png' },
    large_thumbnail: { url: './apps/mydiary-preview.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/mydiary-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/MyDiary/',
    repoUrl: 'https://github.com/kaushalboii/MyDiary',
    repoName: 'MyDiary',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Next.js 16 + Three.js 3D walnut bookshelf diary with client-side WebCrypto PBKDF2 + AES-256-GCM encryption across 72 releases.',
    sounds: [
      {
        small_label: 'Listen to the MyDiary encrypted vault story',
        freq: [261.63, 311.13, 392.0, 466.16],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · 7★ GitHub · Release v72',
        image: { url: './apps/mydiary-preview.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Tactile walnut bookshelves meet zero-knowledge AES-256-GCM browser cryptography.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Shipped continuously through <strong>72 GitHub releases</strong> (latest <code>v72</code>) — pairing Three.js book spines and FlipBook page physics with offline IndexedDB persistence.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'imprints',
    location_key: 18,
    page_title: 'Imprints · v1.0.22',
    title: 'Imprints',
    sub_title: 'WebGL Vault · 22 Releases',
    postal_address: 'HSR Layout · Bengaluru, Karnataka',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9121, longitude: 77.6446 },
    thumbnail: { url: './apps/imprints-preview.png' },
    large_thumbnail: { url: './apps/imprints-preview.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/mydiary-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/imprints/',
    repoUrl: 'https://github.com/kaushalboii/imprints',
    repoName: 'imprints',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Server-backed visual archive across 3 spatial modes (3D WebGL Flow, Filterable Editorial Grid, 3D Globe) with 22 releases.',
    sounds: [
      {
        small_label: 'Listen to the Imprints spatial vault story',
        freq: [246.94, 329.63, 392.0, 493.88],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · Releases v1.0.0 – v1.0.22',
        image: { url: './apps/imprints-preview.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Three spatial lenses — WebGL Flow, Editorial Grid, and 3D Globe — for password-gated visual memories.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Actively maintained with <strong>22 tagged releases</strong> up to <code>v1.0.22</code>. Combines public sample browsing with private password-gated server sync and 3D globe pin mapping.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'codeshift-edith',
    location_key: 19,
    page_title: 'CodeShift & EDITH',
    title: 'CodeShift & EDITH',
    sub_title: '7★ E2EE Monaco + Voice',
    postal_address: 'Whitefield Tech Corridor · Bengaluru',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9698, longitude: 77.7499 },
    thumbnail: { url: './apps/codeshift-preview.svg' },
    large_thumbnail: { url: './apps/codeshift-preview.svg' },
    hero_360: [{ image: { url: './assets/images/panoramas/codeshift-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/codeshift/',
    repoUrl: 'https://github.com/kaushalboii/codeshift',
    repoName: 'codeshift',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Zero-login AES-GCM encrypted Monaco collaborative coding rooms paired with EDITH Swift/Android/Web voice phone controller.',
    sounds: [
      {
        small_label: 'Listen to CodeShift & EDITH architecture',
        freq: [220, 293.66, 349.23, 440],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated Open Source · WebCrypto + Swift / Kotlin',
        image: { url: './apps/codeshift-preview.svg', dimensions: { width: 1200, height: 800 } },
        quote: 'Share a room hash, collaborate with live cursors, and never leak a single plaintext byte to the backend.',
        large_text: [
          {
            type: 'paragraph',
            html: '<strong>CodeShift</strong> (7★ GitHub) pairs VS Code Monaco + LZW diffs + URL-fragment AES-GCM encryption, alongside <strong>EDITH</strong> — a cross-platform voice controller for macOS/iOS/Android.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'ntlt-earthly',
    location_key: 20,
    page_title: 'Spatial 3D Lab · v4.6.0',
    title: 'Nothing to Listen To · Earthly',
    sub_title: 'v1.1.120 · v4.6.0 · v2.0.88',
    postal_address: 'Jayanagar · Bengaluru, Karnataka',
    city: 'Bengaluru, Karnataka',
    coordinates: { latitude: 12.9299, longitude: 77.5838 },
    thumbnail: { url: './apps/ntlt-preview.jpg' },
    large_thumbnail: { url: './apps/ntlt-preview.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/ntlt-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/Nothing-to-listen-to/',
    repoUrl: 'https://github.com/kaushalboii/earthly',
    repoName: 'earthly',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Interactive WebGL & game engineering lab: Nothing to Listen To (v1.1.120), Earthly (v4.6.0), Skyward Echo (v2.0.1) & Mini Battle (v2.0.88).',
    sounds: [
      {
        small_label: 'Listen to the Spatial 3D & Arcade synthesis',
        freq: [196.0, 261.63, 329.63, 392.0],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · High-Frequency GitHub Releases',
        image: { url: './apps/ntlt-preview.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Creative coding sharpens GPU instinct — shaders, spatial audio grids, and arcade timing transfer directly into flagship product UI.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Home to M Kaushal Maran’s highest-velocity WebGL &amp; canvas builds: <strong>Nothing to Listen To (7★ · v1.1.120)</strong>, <strong>Earthly Crimson Ridge (v4.6.0)</strong>, <strong>Mini Battle 3D City (v2.0.88)</strong>, and <strong>Skyward Echo (v2.0.1)</strong>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'india-news-radar',
    location_key: 21,
    page_title: 'India Radar & Color Studio',
    title: 'India News Radar & Wada Color',
    sub_title: '7★ GitHub · v1.6.4 Release',
    postal_address: 'Mylapore · Chennai, Tamil Nadu',
    city: 'Chennai, Tamil Nadu',
    coordinates: { latitude: 13.0339, longitude: 80.2676 },
    thumbnail: { url: './apps/radar-preview.jpg' },
    large_thumbnail: { url: './apps/color-combinations.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/radar-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/Live-news-updated-India/',
    repoUrl: 'https://github.com/kaushalboii/Live-news-updated-India',
    repoName: 'Live-news-updated-India',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Real-time India SVG geospatial news map across 28+ states paired with Wada Color Studio (v1.6.4 · 348 color harmonies).',
    sounds: [
      {
        small_label: 'Listen to the geospatial radar & color studio story',
        freq: [261.63, 329.63, 440.0, 523.25],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · Custom India Vector SVG + Color Science',
        image: { url: './apps/color-combinations.png', dimensions: { width: 1200, height: 800 } },
        quote: 'Built specifically for India — crisp vector geography across 28+ states without tile latency.',
        large_text: [
          {
            type: 'paragraph',
            html: '<strong>India News Radar</strong> (7★ GitHub) maps 780+ live regional stories across every Indian state &amp; UT, alongside <strong>Wada Color Studio (v1.6.4)</strong> offering 348 palette harmonies and contrast tooling.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'kaushals-deck',
    location_key: 22,
    page_title: 'KM-61 & REWIND Archive',
    title: 'KM-61 Deck & REWIND',
    sub_title: 'Three.js + Spatial Zine',
    postal_address: 'Gandhi Nagar · Vellore, Tamil Nadu',
    city: 'Vellore, Tamil Nadu',
    coordinates: { latitude: 12.9518, longitude: 79.1394 },
    thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    large_thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/deck-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/kaushals-deck/',
    repoUrl: 'https://github.com/kaushalboii/rewind',
    repoName: 'rewind',
    client: PATRON_ORGANISATIONS.self,
    purpose: 'Interactive Three.js 3D mechanical keyboard portfolio (KM-61) & this custom REWIND spatial GitHub portfolio.',
    sounds: [
      {
        small_label: 'Listen to the KM-61 & REWIND design philosophy',
        freq: [220, 293.66, 369.99, 523.25],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Self-Initiated · Vellore, Tamil Nadu',
        image: { url: './apps/cleanmac-web-hero.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Your portfolio shouldn’t just list links — it should behave like the software you build.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Pair of flagship spatial portfolios by M Kaushal Maran: the 3D WebGL mechanical keyboard playground (<a href="https://kaushalboii.github.io/kaushals-deck/" target="_blank" rel="noopener">KM-61</a>) and <strong>REWIND</strong> — tracking India corridor launches, client deliveries, and live GitHub repositories &amp; releases.',
          },
        ],
      },
    ],
    slices: [],
  },
];

export const TRAILS_PAGE = {
  data: {
    title: 'SELECT / YOUR TRACK',
    meta_title: 'Tracks | REWIND — Chennai · Vellore · Bengaluru',
    meta_description:
      'Choose a track across Chennai, Vellore, and Bengaluru — Vianasoft Technologies, SIMATS Engineering, Redback IT Solutions, Wildarion Technologies, and self-initiated releases.',
    slices: [
      {
        variation: 'default',
        primary: {
          trail_name: 'Vianasoft & SIMATS',
          trail_url: 'vianasoft-simats',
          trail_duration: 'Chennai, TN · Client & Campus',
          trail_description:
            'Enterprise iOS, Android & Flutter apps built for Vianasoft Technologies (vianasoft.com) alongside institutional & clinical apps at SIMATS Engineering (simatsengineering.com).',
          trail_thumbnail: { url: './apps/viana360-screen-1.jpg' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'viana-360' } },
          { trail_points: { uid: 'viana-buy' } },
          { trail_points: { uid: 'viana-health' } },
          { trail_points: { uid: 'vstay-vstudy' } },
          { trail_points: { uid: 'simats-engineering' } },
          { trail_points: { uid: 'corecare-recovfit' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'Wildarion Ventures',
          trail_url: 'wildarion-ventures',
          trail_duration: 'Vellore & Bengaluru · Founder',
          trail_description:
            'AI surveillance (CEPTRON), proactive Indian-language OS (FONSI), Google Play EV parking (PlatzZonr), FamSafe SOS, and 7 Tamil Nadu client launches.',
          trail_thumbnail: { url: './apps/ceptron.png' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'wildarion-technologies' } },
          { trail_points: { uid: 'ceptron' } },
          { trail_points: { uid: 'fonsi-os' } },
          { trail_points: { uid: 'zonr-platzzonr' } },
          { trail_points: { uid: 'famsafe' } },
          { trail_points: { uid: 'vellore-client-launches' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'Redback & Android',
          trail_url: 'redback-android',
          trail_duration: 'Vellore & Chennai · Play Store',
          trail_description:
            'Production APK/IPA client deliveries for Redback IT Solutions Pvt Ltd (redback.in) in Vellore plus 9 offline Indian Law Suite apps live on Google Play.',
          trail_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'redback-it-solutions' } },
          { trail_points: { uid: 'indian-law-suite' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'Self-Initiated & Releases',
          trail_url: 'self-open-source',
          trail_duration: 'Chennai · Bengaluru · 74+ Releases',
          trail_description:
            'Independent macOS utilities, Apple App Store sound DSP, encrypted Three.js vaults, WebGL worlds, and open-source tools synced live with GitHub Releases.',
          trail_thumbnail: { url: './apps/mydiary-preview.png' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'clean-your-mac' } },
          { trail_points: { uid: 'zenlife' } },
          { trail_points: { uid: 'mydiary' } },
          { trail_points: { uid: 'imprints' } },
          { trail_points: { uid: 'codeshift-edith' } },
          { trail_points: { uid: 'ntlt-earthly' } },
          { trail_points: { uid: 'india-news-radar' } },
          { trail_points: { uid: 'kaushals-deck' } },
        ],
      },
    ],
  },
};

export const ABOUT_DATA = {
  title: 'About Kaushal',
  meta_title: 'About | REWIND — M Kaushal Maran (Chennai · Vellore · Bengaluru)',
  meta_description:
    'Mobile App & Creative Developer from Tamil Nadu, India — B.Tech IT at SIMATS (CGPA 8.0), delivering apps for Vianasoft Technologies, Redback IT Solutions, and Wildarion Technologies.',
  sections: [
    {
      title: 'Executive Summary · India Corridor',
      paragraphs: [
        'Mobile Application &amp; Creative Developer based across <strong>Chennai, Vellore (Tamil Nadu) &amp; Bengaluru (Karnataka), India</strong> — graduating in B.Tech Information Technology (CGPA 8.0 · 2022–2026) at SIMATS School of Engineering.',
        'Shipped <strong>10+ public apps on the Apple App Store &amp; Google Play Store</strong> plus 69+ GitHub repositories spanning Swift, SwiftUI, AppKit, Kotlin, Jetpack Compose, Flutter, Three.js, WebGL, React, Next.js, Vue 3, PHP &amp; MySQL.',
      ],
    },
    {
      title: 'Who I Built For · Clients & Organisations',
      paragraphs: [
        '<strong>Vianasoft Technologies (<a href="https://www.vianasoft.com/" target="_blank" rel="noopener">vianasoft.com</a> · Chennai):</strong> Built enterprise &amp; campus iOS/Flutter/Android apps including <strong>Viana 360</strong>, <strong>Viana Buy</strong>, <strong>Viana Health</strong>, <strong>VStay (VHostel)</strong> &amp; <strong>VStudy</strong>.',
        '<strong>SIMATS School of Engineering (<a href="https://simatsengineering.com/" target="_blank" rel="noopener">simatsengineering.com</a> · Chennai):</strong> App Developer (Feb 2026 – Present) shipping native iOS &amp; Android systems alongside clinical research builds (<strong>CoreCare-PDD</strong>, <strong>RecovFit</strong>, <strong>RetinaAI</strong>).',
        '<strong>Redback IT Solutions Pvt Ltd (<a href="https://redback.in/" target="_blank" rel="noopener">redback.in</a> · Vellore):</strong> Mobile App Development Intern (Nov – Dec 2025) delivering signed Android APK &amp; iOS IPA client releases and multi-city classifieds apps.',
        '<strong>Wildarion Technologies (<a href="https://wildariontechnologies.win/" target="_blank" rel="noopener">wildariontechnologies.win</a> · Vellore &amp; Bengaluru):</strong> Self-founded product &amp; software lab behind <strong>CEPTRON</strong>, <strong>FONSI OS</strong>, <strong>ZONR / PlatzZonr</strong>, <strong>FamSafe</strong>, and Tamil Nadu client launches (<strong>Dhanya Medical</strong>, <strong>Pandiyas Heritage</strong>, <strong>MaxSpeed Lift</strong>, <strong>QYNTEX Waters</strong>).',
        '<strong>Self-Initiated Open Source &amp; Store Releases:</strong> Creator of <strong>CleanYourMac Keyboard</strong> (20★ · <code>v1.0.6</code>), <strong>ZenLife</strong> (App Store), <strong>Indian Law Suite</strong> (9 Google Play apps), <strong>MyDiary</strong> (<code>v72</code>), <strong>Imprints</strong> (<code>v1.0.22</code>), <strong>CodeShift</strong>, <strong>Nothing to Listen To</strong> (<code>v1.1.120</code>), and <strong>India News Radar</strong>.',
      ],
    },
    {
      title: 'Core Technical Toolkit',
      paragraphs: [
        '<strong>Mobile &amp; Systems:</strong> Swift, SwiftUI, Combine, AppKit, CGEventTap, Kotlin, Jetpack Compose, Room DB, SQLite FTS5, CoreData, Flutter, Dart.',
        '<strong>Web, 3D &amp; Backend:</strong> React 19, Next.js 16, Vue 3, Three.js, WebGL2, GSAP, Leaflet, TypeScript, PHP, MySQL, FastAPI, Firebase Realtime DB, PostgreSQL, Redis, Docker.',
        '<strong>Security &amp; Architecture:</strong> EC-Council Certified Network Defender (CND), MVVM, Clean Architecture, Offline-First, WebCrypto AES-256-GCM, OWASP Mobile Security.',
      ],
    },
  ],
};

export const CREDITS_DATA = {
  title: 'Credits & CV',
  meta_title: 'Credits & CV | REWIND — M Kaushal Maran',
  meta_description: 'Direct contact, resume download, client links, and interactive architecture credits.',
  sections: [
    {
      title: 'Direct Contact & Resume',
      paragraphs: [
        'Email: <a href="mailto:kaushalmaranm@gmail.com">kaushalmaranm@gmail.com</a> · Phone: <a href="tel:+918610851456">+91-8610851456</a>',
        'Download Resume: <a href="./Kaushal-Maran-M-CV.pdf" target="_blank" rel="noopener">Kaushal Maran M CV (PDF)</a>',
        'Region: Chennai &amp; Vellore (Tamil Nadu) · Bengaluru (Karnataka), India.',
      ],
    },
    {
      title: 'Stores, Partners & Profiles',
      paragraphs: [
        '<a href="https://github.com/kaushalboii" target="_blank" rel="noopener">GitHub (@kaushalboii)</a> · <a href="https://www.linkedin.com/in/kaushal-maran-m-9572622b1/" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://wildariontechnologies.win/" target="_blank" rel="noopener">Wildarion Technologies</a>',
        '<a href="https://www.vianasoft.com/" target="_blank" rel="noopener">Vianasoft Technologies</a> · <a href="https://simatsengineering.com/" target="_blank" rel="noopener">SIMATS Engineering</a> · <a href="https://redback.in/" target="_blank" rel="noopener">Redback IT Solutions</a>',
        '<a href="https://apps.apple.com/in/app/zenlife-stress-sound-relief/id6753105286" target="_blank" rel="noopener">Apple App Store</a> · <a href="https://play.google.com/store/apps/dev?id=6402688056588359844" target="_blank" rel="noopener">Google Play Console</a>',
      ],
    },
    {
      title: 'Live GitHub & Spatial Architecture',
      paragraphs: [
        'Built with Vue 3, Pinia, Vue Router, GSAP ScrollTrigger &amp; ScrollTo, Lenis smooth scroll, Leaflet + WebGL FBM cloud shader, MarkerCluster, EdgeMarker, Three.js 360° panorama sphere, Lottie vector overlays, Atropos 3D book tilt, Howler/WebAudio soundscapes, and real-time GitHub REST API sync.',
      ],
    },
  ],
};

export const LEGALS_DATA = {
  title: 'Legal & Privacy',
  meta_title: 'Legal & Privacy | REWIND — M Kaushal Maran',
  meta_description: 'MIT License, privacy notice, and client attribution notice for REWIND.',
  sections: [
    {
      title: 'License & Ownership',
      paragraphs: [
        'REWIND portfolio codebase released under the <strong>MIT License</strong> — M Kaushal Maran © 2026 · Chennai, Vellore &amp; Bengaluru, India.',
        'All client project names &amp; websites (Vianasoft Technologies, SIMATS Engineering, Redback IT Solutions) belong to their respective owners and are showcased strictly for authentic engineering attribution.',
      ],
    },
    {
      title: 'Privacy & Live GitHub Requests',
      paragraphs: [
        'Optional browser geolocation computes client-side corridor distances without remote tracking. Live GitHub tracking reads strictly public repository and release metadata from <code>api.github.com/users/kaushalboii</code>.',
      ],
    },
  ],
};
