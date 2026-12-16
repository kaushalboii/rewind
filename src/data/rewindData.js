export const MAP_OPTIONS = {
  default_view: {
    latitude: 12.995,
    longitude: 79.82,
  },
  default_zoom: 11,
  min_zoom: 9,
  max_zoom: 16,
  bounds: [
    {
      southwest: { latitude: 12.62, longitude: 78.88 },
      northeast: { latitude: 13.34, longitude: 80.52 },
    },
  ],
  meta_title: 'REWIND | M Kaushal Maran — Mobile App & Creative Developer',
  meta_description:
    'Interactive spatial portfolio mapping the shipped iOS, Android, macOS, and WebGL products of M Kaushal Maran across Chennai & Vellore.',
  three_tripod_mask: {
    url: './assets/images/tripod-placeholder.svg',
  },
  favorite_poi: {
    uid: 'clean-your-mac',
  },
  localisation_feature: true,
};

export const POINTS_OF_INTEREST = [
  {
    uid: 'clean-your-mac',
    location_key: 1,
    page_title: 'CleanYourMac Keyboard',
    title: 'CleanYourMac Keyboard',
    sub_title: '19★ GitHub / macOS Swift',
    postal_address: 'Wildarion Lab · Guindy, Chennai',
    coordinates: { latitude: 13.0067, longitude: 80.2206 },
    thumbnail: { url: './apps/cleanmac-keyboard-app.jpg' },
    large_thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/cleanmac-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/CleanYourMacKeyboard/',
    repoUrl: 'https://github.com/kaushalboii/CleanYourMacKeyboard',
    sounds: [
      {
        small_label: 'Listen to the engineering story of CleanYourMac',
        freq: [220, 277.18, 329.63, 440],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'macOS Universal Binary / Swift & AppKit',
        image: { url: './apps/cleanmac-keyboard-app.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'When an interface sits in the menu bar for ten seconds a week, instant state clarity builds immediate user trust.',
        large_text: [
          {
            type: 'paragraph',
            html: 'CleanYourMac Keyboard is a native macOS Swift menu-bar utility that <strong>locks keyboard and Touch Bar inputs with zero-latency CGEventTap interception</strong> while wiping down your Mac.',
          },
          {
            type: 'paragraph',
            html: 'On Apple Silicon MacBooks, pressing any key wakes the machine immediately. Wiping switches or the Touch Bar launches Spotlight or alters open buffers. Built with <strong>CoreGraphics CGEventTap session hooks and an AppKit NSStatusItem HUD</strong>, the app drops keyDown, keyUp, and flagsChanged events deterministically with a fail-safe auto-unlock timer.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'cym-carousel',
        slice_type: 'carousel',
        primary: { small_label: 'Product Showcase & Web Release' },
        items: [
          { image: { url: './apps/cleanmac-keyboard-app.jpg' }, caption: 'Menu-bar lock HUD and fail-safe countdown ring' },
          { image: { url: './apps/cleanmac-web-hero.jpg' }, caption: 'CleanYourMac Keyboard interactive macOS web showcase' },
        ],
      },
      {
        id: 'cym-details',
        slice_type: 'text_image',
        primary: {
          small_label: '19★ Open Source · Swift / AppKit',
          image: { url: './apps/cleanmac-web-hero.jpg', dimensions: { width: 1280, height: 720 } },
          quote: '',
          large_text: [
            {
              type: 'paragraph',
              html: '<strong>Stack:</strong> Swift · AppKit · CoreGraphics · CGEventTap · NSStatusItem · macOS Universal Binary. View live showcase at <a href="https://kaushalboii.github.io/CleanYourMacKeyboard/" target="_blank" rel="noopener">kaushalboii.github.io/CleanYourMacKeyboard</a> or inspect the <a href="https://github.com/kaushalboii/CleanYourMacKeyboard" target="_blank" rel="noopener">GitHub repository</a>.',
            },
          ],
        },
      },
    ],
  },
  {
    uid: 'zenlife',
    location_key: 2,
    page_title: 'ZenLife: Sound & Relief',
    title: 'ZenLife',
    sub_title: 'Apple App Store / 432 Hz DSP',
    postal_address: 'Adyar Studio · Chennai',
    coordinates: { latitude: 13.0012, longitude: 80.2565 },
    thumbnail: { url: './apps/zenlife-screen-1.jpg' },
    large_thumbnail: { url: './apps/zenlife-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/zenlife-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/zenlife-stress-sound-relief/id6753105286',
    repoUrl: 'https://github.com/kaushalboii/Zenlife-Stress-relief-app-using-sound-and-music',
    sounds: [
      {
        small_label: 'Listen to the 432 Hz synthesis overview',
        freq: [216, 288, 432, 528],
        duration: 32,
      },
    ],
    text_image: [
      {
        small_label: 'Published Apr 2025 / Apple App Store',
        image: { url: './apps/zenlife-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: 'Audio interfaces demand invisible engineering: users only notice smoothness, never the buffer math underneath.',
        large_text: [
          {
            type: 'paragraph',
            html: 'ZenLife delivers <strong>real-time 432 Hz Solfeggio acoustic synthesis and offline CoreData emotional reflection</strong> live on the Apple App Store.',
          },
          {
            type: 'paragraph',
            html: 'Relaxation audio loses calm the moment an MP3 seam loops noticeably. Built natively with <strong>SwiftUI, CoreAudio / AVAudioEngine mixer nodes, and CoreData persistence</strong>, harmonic layers crossfade smoothly on-device with zero network latency and calm, low-glare bedtime controls.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'zl-carousel',
        slice_type: 'carousel',
        primary: { small_label: 'iOS App Screens & Sound Engine' },
        items: [
          { image: { url: './apps/zenlife-showcase.jpg' }, caption: 'ZenLife App Store overview & mood selection' },
          { image: { url: './apps/zenlife-screen-1.jpg' }, caption: 'On-device AVAudioEngine DSP mixer & timer' },
        ],
      },
      {
        id: 'zl-links',
        slice_type: 'text_image',
        primary: {
          small_label: 'Swift · SwiftUI · AVAudioEngine · CoreData',
          image: { url: './apps/zenlife-showcase.jpg', dimensions: { width: 1200, height: 800 } },
          quote: '',
          large_text: [
            {
              type: 'paragraph',
              html: 'Download live on the <a href="https://apps.apple.com/in/app/zenlife-stress-sound-relief/id6753105286" target="_blank" rel="noopener">Apple App Store</a> or browse the <a href="https://github.com/kaushalboii/Zenlife-Stress-relief-app-using-sound-and-music" target="_blank" rel="noopener">ZenLife GitHub repo</a>.',
            },
          ],
        },
      },
    ],
  },
  {
    uid: 'viana-360',
    location_key: 3,
    page_title: 'Viana 360 Telemetry',
    title: 'Viana 360',
    sub_title: 'null',
    postal_address: 'OMR Tech Corridor · Sholinganallur, Chennai',
    coordinates: { latitude: 12.901, longitude: 80.2279 },
    thumbnail: { url: './apps/viana360-screen-1.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/viana360-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/viana-360/id6760163659',
    sounds: [
      {
        small_label: 'Listen to the Viana 360 Combine pipeline notes',
        freq: [196, 246.94, 293.66, 392],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: 'Enterprise IoT / Swift Combine & WebSockets',
        image: { url: './apps/viana360-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Viana 360 streams <strong>real-time facility telemetry, live machine diagnostics, and anomaly alerts</strong> on iOS.',
          },
          {
            type: 'paragraph',
            html: 'Engineered with <strong>backpressure-throttled Swift Combine WebSocket pipelines</strong> to guarantee 60fps scroll and chart responsiveness even under bursty sensor payloads and flaky mobile links. Live on the <a href="https://apps.apple.com/in/app/viana-360/id6760163659" target="_blank" rel="noopener">Apple App Store</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'viana-buy-health',
    location_key: 4,
    page_title: 'Viana Buy & Viana Health',
    title: 'Viana Buy & Health',
    sub_title: 'null',
    postal_address: 'Velachery · Chennai',
    coordinates: { latitude: 12.9815, longitude: 80.218 },
    thumbnail: { url: './apps/vianabuy-screen-2.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/vianabuy-360.jpg' } }],
    externalUrl: 'https://apps.apple.com/in/app/viana-buy/id6772468488',
    repoUrl: 'https://github.com/kaushalboii/Vbuy_frontend',
    sounds: [
      {
        small_label: 'Listen to the Viana suite architecture story',
        freq: [261.63, 329.63, 392, 493.88],
        duration: 29,
      },
    ],
    text_image: [
      {
        small_label: 'Commerce & EHR / SwiftUI, Flutter & PHP/MySQL',
        image: { url: './apps/vianabuy-screen-2.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Viana Buy and Viana Health power <strong>high-speed campus commerce, live order workflows, EHR records, and doctor scheduling</strong> across iOS and Android.',
          },
          {
            type: 'paragraph',
            html: 'Built with optimistic local cart state, <strong>SwiftUI, Flutter/Dart modules, and resilient PHP &amp; MySQL REST reconciliation</strong>. Explore <a href="https://apps.apple.com/in/app/viana-buy/id6772468488" target="_blank" rel="noopener">Viana Buy on App Store</a> or the <a href="https://github.com/kaushalboii/Vbuy_frontend" target="_blank" rel="noopener">Flutter frontend repo</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'constitution-of-india',
    location_key: 5,
    page_title: 'Constitution of India (REF)',
    title: 'Constitution of India',
    sub_title: 'Google Play / 10ms FTS5',
    postal_address: 'Anna Nagar · Chennai',
    coordinates: { latitude: 13.085, longitude: 80.2101 },
    thumbnail: { url: './apps/constitution-screen-1.jpg' },
    large_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/constitution-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/details?id=com.kaushal.constitutionindia&hl=en',
    sounds: [
      {
        small_label: 'Listen to the SQLite FTS5 indexing story',
        freq: [174.61, 220, 261.63, 349.23],
        duration: 30,
      },
    ],
    text_image: [
      {
        small_label: 'Google Play Console / Kotlin & Jetpack Compose',
        image: { url: './apps/constitution-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: 'Advocates and civil-service aspirants needed instantaneous statutory lookup even in offline courtrooms.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Complete offline Android reference covering <strong>395+ Articles, Schedules, and 106+ Amendments across 11 Indian languages</strong>.',
          },
          {
            type: 'paragraph',
            html: 'Engineered natively in <strong>Kotlin with Jetpack Compose, Material 3 reading modes, Room DB, and prefix-indexed SQLite FTS5 virtual tables</strong> delivering sub-10ms full-text search with zero internet requirement. Live on <a href="https://play.google.com/store/apps/details?id=com.kaushal.constitutionindia&hl=en" target="_blank" rel="noopener">Google Play</a>.',
          },
        ],
      },
    ],
    slices: [
      {
        id: 'const-carousel',
        slice_type: 'carousel',
        primary: { small_label: 'Indian Law Reference Suite Screens' },
        items: [
          { image: { url: './apps/constitution-screen-1.jpg' }, caption: 'Constitution of India offline FTS5 search' },
          { image: { url: './apps/lawsuite-showcase.jpg' }, caption: '9 published statutory apps across 11 languages' },
        ],
      },
    ],
  },
  {
    uid: 'bns-bnss-bsa-suite',
    location_key: 6,
    page_title: 'BNS, BNSS & BSA 2023 Suite',
    title: 'BNS & BNSS 2023',
    sub_title: 'null',
    postal_address: 'T. Nagar · Chennai',
    coordinates: { latitude: 13.0418, longitude: 80.2341 },
    thumbnail: { url: './apps/bns-screen-1.jpg' },
    large_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/bns-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/details?id=com.bns.pocketreference&hl=en',
    sounds: [
      {
        small_label: 'Listen to the IPC-to-BNS cross-reference story',
        freq: [196, 233.08, 293.66, 392],
        duration: 27,
      },
    ],
    text_image: [
      {
        small_label: '3 Live Criminal Law Apps / Google Play',
        image: { url: './apps/bns-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Instant pocket reference for India’s 2023 criminal code reforms (<strong>BNS, BNSS, and BSA</strong>) featuring normalized <strong>bidirectional IPC-to-BNS and CrPC-to-BNSS mapping tables</strong>.',
          },
          {
            type: 'paragraph',
            html: 'Built with Kotlin, Room DB, offline bookmarks, and Material 3 typography. Available on Google Play: <a href="https://play.google.com/store/apps/details?id=com.bns.pocketreference&hl=en" target="_blank" rel="noopener">BNS Pocket Reference</a> &amp; <a href="https://play.google.com/store/apps/details?id=com.bnss.pocketreference&hl=en" target="_blank" rel="noopener">BNSS Pocket Reference</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'cpc-posh-police-act',
    location_key: 7,
    page_title: 'CPC 1908, POSH & Police Act',
    title: 'CPC & POSH Suite',
    sub_title: 'null',
    postal_address: 'Ambattur · Chennai',
    coordinates: { latitude: 13.1143, longitude: 80.1548 },
    thumbnail: { url: './apps/cpc-screen-1.jpg' },
    large_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/cpc-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/dev?id=6402688056588359844',
    sounds: [
      {
        small_label: 'Listen to the multi-language Android suite notes',
        freq: [164.81, 220, 246.94, 329.63],
        duration: 25,
      },
    ],
    text_image: [
      {
        small_label: '9 Apps Live / Verified Google Play Developer',
        image: { url: './apps/cpc-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Dedicated statutory apps for <strong>Code of Civil Procedure (CPC 1908), POSH Act, and Police Act</strong> featuring chapter-indexed navigation, local study notes, and 11-language support.',
          },
          {
            type: 'paragraph',
            html: 'Browse all 9 published Android releases on <a href="https://play.google.com/store/apps/dev?id=6402688056588359844" target="_blank" rel="noopener">Kaushal’s Google Play Console</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'multi-city-ads',
    location_key: 8,
    page_title: 'Multi-City Ads Platforms',
    title: 'Multi-City Ads',
    sub_title: 'null',
    postal_address: 'Katpadi · Vellore',
    coordinates: { latitude: 12.9698, longitude: 79.1452 },
    thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    large_thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/velloreads-360.jpg' } }],
    externalUrl: 'https://play.google.com/store/apps/dev?id=6402688056588359844',
    sounds: [
      {
        small_label: 'Listen to the regional ads platform story',
        freq: [207.65, 261.63, 311.13, 415.3],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Nov 2025 / Vellore & Regional Business Listings',
        image: { url: './apps/velloreads-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Cross-platform <strong>Kotlin &amp; Swift regional business directory and classifieds apps</strong> engineered for local city discovery, fast category filtering, and merchant contact routing.',
          },
          {
            type: 'paragraph',
            html: 'Built with clean offline caching, REST API sync, and verified APK/IPA store packaging.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'mydiary',
    location_key: 9,
    page_title: 'MyDiary 3D Vault',
    title: 'MyDiary',
    sub_title: 'Three.js / AES-256 Vault',
    postal_address: 'Porur · Chennai',
    coordinates: { latitude: 13.0382, longitude: 80.1565 },
    thumbnail: { url: './apps/mydiary-preview.png' },
    large_thumbnail: { url: './apps/mydiary-preview.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/mydiary-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/MyDiary/',
    repoUrl: 'https://github.com/kaushalboii/MyDiary',
    sounds: [
      {
        small_label: 'Listen to the MyDiary Three.js & WebCrypto notes',
        freq: [220, 261.63, 329.63, 392],
        duration: 31,
      },
    ],
    text_image: [
      {
        small_label: 'Next.js 16 · React 19 · Three.js · WebCrypto',
        image: { url: './apps/mydiary-preview.png', dimensions: { width: 1400, height: 900 } },
        quote: 'Tactile spatial metaphors invite reflection when paired with calm, readable editorial sheets and zero-knowledge privacy.',
        large_text: [
          {
            type: 'paragraph',
            html: 'MyDiary unites the physical warmth of bound volumes resting on a <strong>procedural Three.js walnut bookshelf</strong> with <strong>client-side WebCrypto PBKDF2 + AES-256-GCM encryption</strong> and offline IndexedDB sync.',
          },
          {
            type: 'paragraph',
            html: 'Features 60fps FlipBook page-turn physics, portable encrypted vault backups, and zero server plaintext exposure. Launch <a href="https://kaushalboii.github.io/MyDiary/" target="_blank" rel="noopener">MyDiary Live</a> or inspect <a href="https://github.com/kaushalboii/MyDiary" target="_blank" rel="noopener">GitHub</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'codeshift',
    location_key: 10,
    page_title: 'CodeShift Encrypted IDE',
    title: 'CodeShift',
    sub_title: 'null',
    postal_address: 'Chromepet · Chennai',
    coordinates: { latitude: 12.9516, longitude: 80.1462 },
    thumbnail: { url: './apps/codeshift-preview.svg' },
    large_thumbnail: { url: './apps/codeshift-preview.svg' },
    hero_360: [{ image: { url: './assets/images/panoramas/deck-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/codeshift/',
    repoUrl: 'https://github.com/kaushalboii/codeshift',
    sounds: [
      {
        small_label: 'Listen to the zero-knowledge Monaco IDE breakdown',
        freq: [246.94, 311.13, 369.99, 493.88],
        duration: 26,
      },
    ],
    text_image: [
      {
        small_label: '7★ GitHub / Monaco + AES-GCM + Firebase',
        image: { url: './apps/codeshift-preview.svg', dimensions: { width: 1200, height: 750 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'CodeShift opens a full <strong>VS Code Monaco editor with live peer cursors and browser-side 256-bit AES-GCM encryption</strong> in a single link — zero login walls.',
          },
          {
            type: 'paragraph',
            html: 'Decryption keys stay strictly inside the URL hash fragment while LZW-compressed diffs stream over Firebase Realtime Database channels. Launch <a href="https://kaushalboii.github.io/codeshift/" target="_blank" rel="noopener">CodeShift Live</a> or view <a href="https://github.com/kaushalboii/codeshift" target="_blank" rel="noopener">GitHub</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'nothing-to-listen-to',
    location_key: 11,
    page_title: 'Nothing To Listen To',
    title: 'Vinyl Galaxy WebGL2',
    sub_title: 'null',
    postal_address: 'Marina Beach · Chennai',
    coordinates: { latitude: 13.05, longitude: 80.2824 },
    thumbnail: { url: './apps/comicgan-screen-1.jpg' },
    large_thumbnail: { url: './apps/comicgan-screen-1.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/ntlt-360.jpg' } }],
    externalUrl: 'https://github.com/kaushalboii',
    sounds: [
      {
        small_label: 'Listen to the 10k-track WebGL2 galaxy notes',
        freq: [185, 233.08, 277.18, 369.99],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: '2026 / WebGL2 Instanced Audio Discovery',
        image: { url: './apps/comicgan-screen-1.jpg', dimensions: { width: 1200, height: 800 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'An interactive <strong>10,000-track WebGL2 vinyl galaxy</strong> enabling fluid spatial exploration, instant track previewing, and GPU-instanced record clusters.',
          },
          {
            type: 'paragraph',
            html: 'Built to turn music discovery into an uninterrupted tactile canvas with zero DOM lag.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'india-news-radar',
    location_key: 12,
    page_title: 'India News Radar',
    title: 'India News Radar',
    sub_title: '7★ GitHub / Custom SVG Map',
    postal_address: 'Sriperumbudur · Tamil Nadu',
    coordinates: { latitude: 12.9675, longitude: 79.9419 },
    thumbnail: { url: './apps/radar-preview.jpg' },
    large_thumbnail: { url: './apps/radar-preview.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/radar-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/Live-news-updated-India/',
    repoUrl: 'https://github.com/kaushalboii/Live-news-updated-India',
    sounds: [
      {
        small_label: 'Listen to the geospatial telemetry pipeline notes',
        freq: [220, 293.66, 329.63, 440],
        duration: 25,
      },
    ],
    text_image: [
      {
        small_label: '2026 / Geospatial Clustering & Vector SVG',
        image: { url: './apps/radar-preview.jpg', dimensions: { width: 1200, height: 800 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'India News Radar turns scattered regional headlines into a <strong>live interactive vector map across 28+ states and union territories</strong> with category filters and instant cluster inspection.',
          },
          {
            type: 'paragraph',
            html: 'Engineered with a self-contained India SVG projection and zero external map-tile latency. Open <a href="https://kaushalboii.github.io/Live-news-updated-India/" target="_blank" rel="noopener">India News Radar Live</a> or inspect <a href="https://github.com/kaushalboii/Live-news-updated-India" target="_blank" rel="noopener">GitHub</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'kaushals-deck',
    location_key: 13,
    page_title: "Kaushal's Deck Editions",
    title: 'Deck Editions',
    sub_title: 'KM-61 / Studio / Voyage / Orbit',
    postal_address: 'Kanchipuram · Tamil Nadu',
    coordinates: { latitude: 12.8342, longitude: 79.7036 },
    thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    large_thumbnail: { url: './apps/cleanmac-web-hero.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/deck-360.jpg' } }],
    externalUrl: 'https://kaushalboii.github.io/kaushals-deck/',
    repoUrl: 'https://github.com/kaushalboii/kaushals-deck',
    sounds: [
      {
        small_label: 'Listen to the multi-edition portfolio series story',
        freq: [261.63, 311.13, 392, 523.25],
        duration: 28,
      },
    ],
    text_image: [
      {
        small_label: 'Interactive 3D & Editorial Portfolio Series',
        image: { url: './apps/cleanmac-web-hero.jpg', dimensions: { width: 1280, height: 720 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'A multi-branch creative engineering showcase spanning <strong>KM-61 (3D Mechanical Keyboard), Studio (3D Ring &amp; GitHub Sync), Voyage (Watercolor Scrapbook), Orbit (44k-Point WebGL Particle Morph), and this Rewind Atlas</strong>.',
          },
          {
            type: 'paragraph',
            html: 'Explore the other live editions: <a href="https://kaushalboii.github.io/kaushals-deck/" target="_blank" rel="noopener">KM-61</a> · <a href="https://kaushalboii.github.io/kaushals-deck/studio/" target="_blank" rel="noopener">Studio</a> · <a href="https://kaushalboii.github.io/kaushals-deck/voyage/" target="_blank" rel="noopener">Voyage</a> · <a href="https://kaushalboii.github.io/kaushals-deck/orbit/" target="_blank" rel="noopener">Orbit</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'lakshmi-garden-vellore',
    location_key: 14,
    page_title: 'Lakshmi Garden Hr. Sec. School',
    title: 'Lakshmi Garden',
    sub_title: 'null',
    postal_address: 'Vellore · 2021–2022',
    coordinates: { latitude: 12.9275, longitude: 79.1368 },
    thumbnail: { url: './assets/images/kaushal-portrait.png' },
    large_thumbnail: { url: './assets/images/kaushal-portrait.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/portrait-360.jpg' } }],
    sounds: [
      {
        small_label: 'Listen to the early Vellore foundations story',
        freq: [196, 246.94, 293.66, 392],
        duration: 22,
      },
    ],
    text_image: [
      {
        small_label: 'Higher Secondary · Vellore, Tamil Nadu',
        image: { url: './assets/images/kaushal-portrait.png', dimensions: { width: 1200, height: 800 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Completed Higher Secondary education at <strong>Lakshmi Garden Matriculation Higher Secondary School, Vellore (2021–2022)</strong> before heading east to pursue B.Tech Information Technology.',
          },
          {
            type: 'paragraph',
            html: 'Fluent in <strong>English &amp; Tamil</strong>, bridging early systems curiosity with hands-on software craftsmanship.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'simats-engineering',
    location_key: 15,
    page_title: 'SIMATS Engineering College',
    title: 'SIMATS Engineering',
    sub_title: 'B.Tech IT · App Dev',
    postal_address: 'Thandalam · Chennai (2022–2026)',
    coordinates: { latitude: 13.0258, longitude: 80.0165 },
    thumbnail: { url: './apps/viana-showcase.jpg' },
    large_thumbnail: { url: './apps/viana-showcase.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/viana360-360.jpg' } }],
    externalUrl: 'https://simatsengineering.com/',
    sounds: [
      {
        small_label: 'Listen to the SIMATS B.Tech & App Developer story',
        freq: [220, 277.18, 329.63, 440],
        duration: 30,
      },
    ],
    text_image: [
      {
        small_label: 'Feb 2026 – Present / App Developer & B.Tech IT (CGPA 8.0)',
        image: { url: './apps/viana-showcase.jpg', dimensions: { width: 1200, height: 800 } },
        quote: 'Turning campus engineering problems into shipped App Store & Play Store products.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Graduating with a <strong>B.Tech in Information Technology (CGPA 8.0 · 2022–2026)</strong> at Saveetha Institute of Medical &amp; Technical Sciences (SIMATS), while serving as <strong>App Developer (Feb 2026 – Present)</strong> building native iOS (SwiftUI) and Android (Kotlin/Compose) applications.',
          },
          {
            type: 'paragraph',
            html: 'Visit <a href="https://simatsengineering.com/" target="_blank" rel="noopener">SIMATS Engineering</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'redback-it-solutions',
    location_key: 16,
    page_title: 'Redback IT Solutions Pvt Ltd',
    title: 'Redback IT Solutions',
    sub_title: 'null',
    postal_address: 'Vellore · Nov–Dec 2025',
    coordinates: { latitude: 12.9165, longitude: 79.1325 },
    thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    large_thumbnail: { url: './apps/velloreads-screen-1.jpg' },
    hero_360: [{ image: { url: './assets/images/panoramas/velloreads-360.jpg' } }],
    externalUrl: 'https://redback.in/',
    sounds: [
      {
        small_label: 'Listen to the Redback internship story',
        freq: [196, 261.63, 329.63, 392],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: 'Mobile App Development Intern · APK & IPA',
        image: { url: './apps/velloreads-screen-1.jpg', dimensions: { width: 800, height: 1400 } },
        quote: '',
        large_text: [
          {
            type: 'paragraph',
            html: 'Completed Mobile Application Development Internship at <strong>Redback IT Solutions Pvt Ltd, Vellore (Nov – Dec 2025)</strong>, shipping production Android &amp; iOS builds (APK/IPA) and multi-city listing integrations.',
          },
          {
            type: 'paragraph',
            html: 'Learn more at <a href="https://redback.in/" target="_blank" rel="noopener">redback.in</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'ec-council-cnd',
    location_key: 17,
    page_title: 'EC-Council CND Certification',
    title: 'EC-Council CND',
    sub_title: 'null',
    postal_address: 'Ranipet · Network Security',
    coordinates: { latitude: 12.9272, longitude: 79.333 },
    thumbnail: { url: './apps/codeshift-preview.svg' },
    large_thumbnail: { url: './apps/mydiary-preview.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/mydiary-360.jpg' } }],
    externalUrl: 'https://drive.google.com/file/d/13Pfe9t_zY0Z0F98wzjEhJ68t_QCSPl3k/view?usp=sharing',
    sounds: [
      {
        small_label: 'Listen to the security & CND architecture notes',
        freq: [146.83, 220, 261.63, 329.63],
        duration: 25,
      },
    ],
    text_image: [
      {
        small_label: 'Certified Network Defender (CND)',
        image: { url: './apps/mydiary-preview.png', dimensions: { width: 1280, height: 800 } },
        quote: 'Security-first architecture: zero-knowledge encryption, JWT auth, and OWASP mobile hardening.',
        large_text: [
          {
            type: 'paragraph',
            html: '<strong>EC-Council Certified Network Defender (CND)</strong> trained in IDS/IPS, perimeter threat defense, OWASP Mobile Security, JWT hardening, and client-side AES-256-GCM cryptography.',
          },
          {
            type: 'paragraph',
            html: 'Inspect the verified <a href="https://drive.google.com/file/d/13Pfe9t_zY0Z0F98wzjEhJ68t_QCSPl3k/view?usp=sharing" target="_blank" rel="noopener">EC-Council CND Certificate</a>.',
          },
        ],
      },
    ],
    slices: [],
  },
  {
    uid: 'wildarion-technologies',
    location_key: 18,
    page_title: 'Wildarion Technologies',
    title: 'Wildarion Tech',
    sub_title: 'Founder / Lead Engineer',
    postal_address: 'Chennai · 2025–2026',
    coordinates: { latitude: 13.0604, longitude: 80.2496 },
    thumbnail: { url: './assets/images/kaushal-portrait.png' },
    large_thumbnail: { url: './assets/images/kaushal-portrait.png' },
    hero_360: [{ image: { url: './assets/images/panoramas/portrait-360.jpg' } }],
    externalUrl: 'https://wildarion-technologies.github.io/wildarion/',
    sounds: [
      {
        small_label: 'Listen to the Wildarion Technologies vision',
        freq: [220, 277.18, 329.63, 440],
        duration: 30,
      },
    ],
    text_image: [
      {
        small_label: 'Founder & Lead Engineer · Wildarion Technologies',
        image: { url: './assets/images/kaushal-portrait.png', dimensions: { width: 1200, height: 800 } },
        quote: 'I don’t just execute what’s handed to me — I bring creative instinct into engineering wherever motion and craft elevate the product.',
        large_text: [
          {
            type: 'paragraph',
            html: 'Founder &amp; Lead Engineer at <strong>Wildarion Technologies</strong> — shipping native iOS, Android, macOS, and spatial WebGL software including CleanYourMac Keyboard, MyDiary, ZenLife, Viana 360, and Viana Buy.',
          },
          {
            type: 'paragraph',
            html: 'Explore <a href="https://wildarion-technologies.github.io/wildarion/" target="_blank" rel="noopener">Wildarion Technologies</a> or download the full <a href="./Kaushal-Maran-M-CV.pdf" target="_blank" rel="noopener">Kaushal Maran M CV (PDF)</a>.',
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
    meta_title: 'Tracks | REWIND — M Kaushal Maran',
    meta_description: 'Choose a curated engineering track across Kaushal Maran’s mobile, macOS, WebGL, and career milestones.',
    slices: [
      {
        variation: 'default',
        primary: {
          trail_name: 'Apple & macOS',
          trail_url: 'apple-macos',
          trail_duration: '4 stops · Native Swift',
          trail_description:
            'Zero-latency macOS AppKit utilities, 432 Hz CoreAudio synthesis, and real-time SwiftUI enterprise apps shipped on the Apple App Store.',
          trail_thumbnail: { url: './apps/cleanmac-keyboard-app.jpg' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'clean-your-mac' } },
          { trail_points: { uid: 'zenlife' } },
          { trail_points: { uid: 'viana-360' } },
          { trail_points: { uid: 'viana-buy-health' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'Android & Law',
          trail_url: 'android-law',
          trail_duration: '4 stops · Google Play',
          trail_description:
            'Nine published Google Play apps powered by Kotlin, Jetpack Compose, sub-10ms offline SQLite FTS5 indexing, and 11-language support.',
          trail_thumbnail: { url: './apps/lawsuite-showcase.jpg' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'constitution-of-india' } },
          { trail_points: { uid: 'bns-bnss-bsa-suite' } },
          { trail_points: { uid: 'cpc-posh-police-act' } },
          { trail_points: { uid: 'multi-city-ads' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'WebGL & Spatial',
          trail_url: 'webgl-spatial',
          trail_duration: '5 stops · 3D & Crypto',
          trail_description:
            'Three.js walnut bookshelves, zero-login encrypted Monaco editors, 10k-track WebGL2 vinyl galaxies, and custom geospatial SVG maps.',
          trail_thumbnail: { url: './apps/mydiary-preview.png' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'mydiary' } },
          { trail_points: { uid: 'codeshift' } },
          { trail_points: { uid: 'nothing-to-listen-to' } },
          { trail_points: { uid: 'india-news-radar' } },
          { trail_points: { uid: 'kaushals-deck' } },
        ],
      },
      {
        variation: 'default',
        primary: {
          trail_name: 'Origin Story',
          trail_url: 'origin-story',
          trail_duration: '5 stops · 2021–2026',
          trail_description:
            'From Vellore classrooms and Redback IT Solutions to B.Tech IT at SIMATS, EC-Council CND security, and founding Wildarion Technologies.',
          trail_thumbnail: { url: './assets/images/kaushal-portrait.png' },
          is_published: true,
        },
        items: [
          { trail_points: { uid: 'lakshmi-garden-vellore' } },
          { trail_points: { uid: 'simats-engineering' } },
          { trail_points: { uid: 'redback-it-solutions' } },
          { trail_points: { uid: 'ec-council-cnd' } },
          { trail_points: { uid: 'wildarion-technologies' } },
        ],
      },
    ],
  },
};

export const ABOUT_DATA = {
  title: 'About Kaushal',
  meta_title: 'About | REWIND — M Kaushal Maran',
  meta_description:
    'Mobile App & Creative Developer graduating in B.Tech IT (CGPA 8.0) with 10+ shipped apps across Apple App Store and Google Play Store.',
  sections: [
    {
      title: 'Executive Summary',
      paragraphs: [
        'Mobile Application Developer graduating in Information Technology (B.Tech IT, CGPA 8.0 · 2022–2026) at SIMATS Engineering College with 10+ published apps across the Apple App Store and Google Play Store.',
        'Deeply hands-on with native iOS (Swift, SwiftUI, Combine, AVAudioEngine, CoreData), native macOS (AppKit, CGEventTap), and native Android (Kotlin, Jetpack Compose, Room DB, SQLite FTS5), backed by PHP & MySQL REST APIs.',
        'EC-Council Certified Network Defender (CND) writing clean, AES-256 encrypted, and offline-first production code; available immediately for full-time engineering roles.',
      ],
    },
    {
      title: 'Experience & Milestones',
      paragraphs: [
        '<strong>SIMATS (Saveetha Institute) · Feb 2026 – Present:</strong> App Developer shipping native iOS (SwiftUI) and Android (Kotlin/Compose) apps.',
        '<strong>Wildarion Technologies · 2025 – 2026:</strong> Founder & Lead Engineer behind CleanYourMac Keyboard, MyDiary, ZenLife, Viana 360, Viana Buy, and Viana Health.',
        '<strong>Redback IT Solutions Pvt Ltd · Nov – Dec 2025:</strong> Mobile App Development Intern in Vellore delivering verified Android & iOS (APK/IPA) releases and multi-city listing apps.',
      ],
    },
    {
      title: 'Core Technical Toolkit',
      paragraphs: [
        '<strong>Mobile & Systems:</strong> Swift, SwiftUI, Combine, AppKit, CGEventTap, Kotlin, Jetpack Compose, Room DB, SQLite FTS5, CoreData, Flutter, Dart.',
        '<strong>Web, 3D & Backend:</strong> React 19, Next.js 16, Vue 3, Three.js, WebGL2, GSAP, Leaflet, TypeScript, PHP, MySQL, FastAPI, Firebase Realtime DB, PostgreSQL, Redis, Docker.',
        '<strong>Security & Design:</strong> EC-Council CND, MVVM, Clean Architecture, Offline-First, JWT Auth, WebCrypto AES-256-GCM, OWASP Mobile Security, Figma, Blender.',
      ],
    },
    {
      title: 'Education & Languages',
      paragraphs: [
        'B.Tech Information Technology — SIMATS Engineering College, Chennai (2022–2026) · CGPA: 8.0.',
        'Higher Secondary — Lakshmi Garden Matric Hr. Sec. School, Vellore (2021–2022).',
        'Languages: English (Fluent), Tamil.',
      ],
    },
  ],
};

export const CREDITS_DATA = {
  title: 'Credits & CV',
  meta_title: 'Credits & CV | REWIND — M Kaushal Maran',
  meta_description: 'Contact details, CV download, live store links, and technology credits for REWIND.',
  sections: [
    {
      title: 'Direct Contact & Resume',
      paragraphs: [
        'Email: <a href="mailto:kaushalmaranm@gmail.com">kaushalmaranm@gmail.com</a> · Phone: <a href="tel:+918610851456">+91-8610851456</a>',
        'Download full resume: <a href="./Kaushal-Maran-M-CV.pdf" target="_blank" rel="noopener">Kaushal Maran M CV (PDF)</a>',
        'Location: Chennai &amp; Vellore, Tamil Nadu, India.',
      ],
    },
    {
      title: 'Stores & Platforms',
      paragraphs: [
        '<a href="https://github.com/kaushalboii" target="_blank" rel="noopener">GitHub (@kaushalboii)</a> · <a href="https://www.linkedin.com/in/kaushal-maran-m-9572622b1/" target="_blank" rel="noopener">LinkedIn</a>',
        '<a href="https://apps.apple.com/in/app/zenlife-stress-sound-relief/id6753105286" target="_blank" rel="noopener">Apple App Store</a> · <a href="https://play.google.com/store/apps/dev?id=6402688056588359844" target="_blank" rel="noopener">Google Play Console</a>',
        '<a href="https://wildarion-technologies.github.io/wildarion/" target="_blank" rel="noopener">Wildarion Technologies</a> · <a href="https://drive.google.com/file/d/13Pfe9t_zY0Z0F98wzjEhJ68t_QCSPl3k/view?usp=sharing" target="_blank" rel="noopener">EC-Council CND Certificate</a>',
      ],
    },
    {
      title: 'Interactive Architecture',
      paragraphs: [
        'Rebuilt faithfully with Vue 3, Pinia, Vue Router, GSAP ScrollTrigger &amp; ScrollTo, Lenis smooth scrolling, Leaflet + WebGL FBM cloud shader, MarkerCluster, EdgeMarker, Three.js 360° equirectangular panorama sphere, Lottie vector overlays, Atropos 3D book tilt, and Howler / WebAudio soundscapes.',
      ],
    },
  ],
};

export const LEGALS_DATA = {
  title: 'Legal & Privacy',
  meta_title: 'Legal & Privacy | REWIND — M Kaushal Maran',
  meta_description: 'MIT License, privacy note, and geolocation disclosure for REWIND.',
  sections: [
    {
      title: 'License & Attribution',
      paragraphs: [
        'Portfolio codebase released under the <strong>MIT License</strong> — M Kaushal Maran © 2026 · Wildarion Technologies.',
      ],
    },
    {
      title: 'Privacy & Geolocation',
      paragraphs: [
        'Optional browser geolocation is processed exclusively client-side to compute map distances to portfolio stops. No location coordinates or analytics trackers are transmitted or stored remotely.',
      ],
    },
  ],
};
