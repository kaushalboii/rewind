<div align="center">
  <img src="public/favicon/apple-touch-icon.png" alt="M Kaushal Maran REWIND Icon" width="82" height="82" />

  <h1>M Kaushal Maran — REWIND Edition</h1>

  <p>
    <strong>Interactive Spatial Archive, Leaflet WebGL Cloud Map &amp; 360° Portfolio Experience</strong><br />
    <em>Mobile App &amp; Creative Developer · Founder &amp; Lead Engineer at <a href="https://wildarion-technologies.github.io/wildarion/">Wildarion Technologies</a></em>
  </p>

  <p>
    <a href="https://kaushalboii.github.io/rewind/">
      <img src="https://img.shields.io/badge/Live%20Site-kaushalboii.github.io%2Frewind-ffd125?style=for-the-badge&logo=githubpages&logoColor=202020" alt="REWIND Live Site" />
    </a>
    <a href="https://github.com/kaushalboii/rewind">
      <img src="https://img.shields.io/badge/Repository-kaushalboii%2Frewind-202020?style=for-the-badge&logo=github" alt="GitHub Repo" />
    </a>
  </p>
</div>

---

## Preview

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Glitch Intro &amp; Rewind Sequence</strong><br />
      <img src="docs/readme/rewind-intro.png" alt="REWIND Intro Screen" />
    </td>
    <td width="50%" align="center">
      <strong>Leaflet WebGL Cloud Map &amp; Polaroids</strong><br />
      <img src="docs/readme/rewind-map.png" alt="Interactive Chennai-Vellore Polaroid Map" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Curated Tracks Drawer</strong><br />
      <img src="docs/readme/rewind-tracks.png" alt="Select Your Track View" />
    </td>
    <td width="50%" align="center">
      <strong>Stop Detail, Torn Paper &amp; 360° Sphere</strong><br />
      <img src="docs/readme/rewind-stop.png" alt="CleanYourMac Keyboard Stop Detail" />
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <strong>A–Z Open Archive Book (Atropos 3D Tilt)</strong><br />
      <img src="docs/readme/rewind-book.png" width="60%" alt="Alphabetical Locations Archive Book" />
    </td>
  </tr>
</table>

---

## Key Features & Architecture

- **3-Stage Glitch Intro & Spotlight Tutorial (`IntroSequence.vue`, `TutorialOverlay.vue`)**:
  - Looping 1920×1080 film-glitch video (`bg-glitch.mp4`), Lottie vector overlays (`TraitPinceau`, `Fleches`, `Chiffre_1/2/3`), torn-paper welcome notice modal, rewind intro video with skip control & progress bar, and a 3-step clip-path guided tutorial.
- **Interactive Leaflet + WebGL FBM Cloud Map (`InteractiveMap.vue`)**:
  - Custom `L.tileLayer.gl` GLSL fragment shader blending archival paper grain, etched map contrast, and drifting 2D FBM procedural clouds over the **Chennai & Vellore** engineering corridor.
  - Polaroid markers with Dymo label chips, `L.markerClusterGroup` stacked Polaroids + `ClusterModal.vue`, offscreen `L.edgeMarker` viewport indicators, and directional trail routes.
- **Frame-by-Frame Ripped-Paper Route Transitions (`RouterTransition.vue`)**:
  - Preloaded AVIF torn-paper sequences (`poi` 14 frames, `list` 13 frames, `nav` 10 frames) synchronized with Vue Router navigation and hero thumbnail load state.
- **360° Three.js Panorama & Per-Stop Audio (`ThreePanorama.vue`, `AudioController.vue`)**:
  - Interactive equirectangular 360° Three.js sphere with `OrbitControls`, nadir tripod mask, waveform scrubber with WebAudio synthesis, GSAP ScrollTrigger yellow highlight sweeps, `RelatedPoi.vue` next-stop routing, and `GiftModal.vue` track completion fanfare (`ambiance.mp3` & `gift.mp3`).
- **4 Curated Tracks & 18 Stops (`src/data/rewindData.js`)**:
  - **Apple & macOS**: `CleanYourMac Keyboard`, `ZenLife`, `Viana 360`, `Viana Buy & Health`
  - **Android & Law**: `Constitution of India`, `BNS, BNSS & BSA 2023`, `CPC 1908, POSH & Police Act`, `Multi-City Ads`
  - **WebGL & Spatial**: `MyDiary`, `CodeShift`, `Vinyl Galaxy WebGL2`, `India News Radar`, `Kaushal's Deck Editions`
  - **Origin Story**: `Lakshmi Garden`, `SIMATS Engineering`, `Redback IT Solutions`, `EC-Council CND`, `Wildarion Technologies`

---

## Getting Started

```bash
git clone https://github.com/kaushalboii/rewind.git
cd rewind
npm install
npm run dev
npm run build
```

---

## License

Released under the **MIT License** — see [`LICENSE`](LICENSE).
