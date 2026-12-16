<div align="center">
  <img src="public/favicon/apple-touch-icon.png" alt="REWIND Double-Chevron Emblem" width="82" height="82" />

  <h1>REWIND — M Kaushal Maran</h1>

  <p>
    <strong>Interactive South India Spatial Archive, Live 3D Web Showcase &amp; GitHub Releases Tracker</strong><br />
    <em>Mobile App &amp; Creative Developer · Founder &amp; Lead Engineer at <a href="https://wildariontechnologies.win/">Wildarion Technologies</a></em>
  </p>

  <p>
    <a href="https://kaushalboii.github.io/rewind/">
      <img src="https://img.shields.io/badge/Live%20Site-kaushalboii.github.io%2Frewind-dfd2bc?style=for-the-badge&logo=githubpages&logoColor=1e242c" alt="REWIND Live Site" />
    </a>
    <a href="https://github.com/kaushalboii/rewind/releases">
      <img src="https://img.shields.io/badge/GitHub%20Releases-Detailed%20Changelog-2c3a4b?style=for-the-badge&logo=github" alt="REWIND Releases" />
    </a>
    <a href="https://kaushalboii.github.io/rewind/#/live-3d">
      <img src="https://img.shields.io/badge/3D%20Live%20Lab-%23%2Flive--3d-1e242c?style=for-the-badge" alt="3D Live Web Lab" />
    </a>
  </p>
</div>

---

## Visual Preview (Moonlight Slate & Champagne-Mist Edition)

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Glitch Intro &amp; Rewind Sequence</strong><br />
      <img src="docs/readme/rewind-intro.png" alt="REWIND Intro Screen" />
    </td>
    <td width="50%" align="center">
      <strong>Chennai · Vellore · Bengaluru Map</strong><br />
      <img src="docs/readme/rewind-map.png" alt="Clean India Corridor Map" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Wildarion Technologies &amp; Partner Tracks</strong><br />
      <img src="docs/readme/rewind-tracks.png" alt="Select Your Track View" />
    </td>
    <td width="50%" align="center">
      <strong>Interactive 3D Live Running Web Viewport</strong><br />
      <img src="docs/readme/rewind-live3d.png" alt="3D Live Web Showcase" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Project Stop 3D Viewport &amp; Changelogs</strong><br />
      <img src="docs/readme/rewind-stop.png" alt="MyDiary 3D Stop View" />
    </td>
    <td width="50%" align="center">
      <strong>About Kaushal · Portrait &amp; Resume</strong><br />
      <img src="docs/readme/rewind-about.png" alt="About Kaushal View" />
    </td>
  </tr>
</table>

---

## India Corridor & Client Attributions

Every project mapped across **Chennai**, **Vellore**, and **Bengaluru** includes explicit client attribution, origin city, live links, and release logs:

| Organisation / Patron | Region | Featured Builds & Platforms | Official Link |
| :--- | :--- | :--- | :--- |
| **Vianasoft Technologies** | Chennai, Tamil Nadu | *Viana 360* (App Store), *Viana Buy* (iOS & Flutter), *Viana Health*, *VStay & VStudy* | [vianasoft.com](https://www.vianasoft.com/) |
| **SIMATS School of Engineering** | Thandalam, Chennai | *SIMATS App Engineering* (B.Tech IT · SwiftUI & Kotlin), *CoreCare-PDD*, *RecovFit*, *RetinaAI* | [simatsengineering.com](https://simatsengineering.com/) |
| **Redback IT Solutions Pvt Ltd** | Sathuvachari, Vellore | *Redback APK/IPA Production Releases* & multi-city regional classifieds + *ClearVote* | [redback.in](https://redback.in/) |
| **Wildarion Technologies** | Vellore & Bengaluru | *Wildarion HQ* (`v2.0.1`), *CEPTRON AI*, *FONSI OS*, *ZONR / PlatzZonr* (Google Play), *FamSafe SOS*, *Dhanya Medical*, *Pandiyas Heritage*, *MaxSpeed Lift*, *QYNTEX Waters*, *Voluntess* | [wildariontechnologies.win](https://wildariontechnologies.win/) |
| **Self-Initiated / Open Source** | Chennai · Vellore · Bengaluru | *CleanYourMac Keyboard* (20★ · `v1.0.6`), *ZenLife* (App Store), *Indian Law Suite* (9 Google Play Apps), *MyDiary* (`v72`), *Imprints* (`v1.0.22`), *CodeShift & EDITH*, *3D Spatial Lab* (`v4.6.0`), *India News Radar*, *KM-61* | [github.com/kaushalboii](https://github.com/kaushalboii) |

---

## Key Capabilities & Architecture

- **Clean Leaflet + WebGL FBM Parchment Map (`InteractiveMap.vue`)**: Custom GLSL shader etched across ArcGIS tiles spanning **Chennai – Vellore – Bengaluru**, viewport-wide hover focus filter, `MarkerCluster` grouping with [ClusterModal.vue](src/components/ClusterModal.vue), `EdgeMarker` offscreen indicators, and Polaroid markers.
- **Interactive 3D Live Running Web Stage (`LiveWeb3DStage.vue`, `/#/live-3d`)**: Orbit/tilt live websites in real-time inside a CSS-3D perspective bezel (`Desktop 16:9` & `Mobile 9:16`, `Auto 3D Orbit`, `Flat 0° Interact`) on both `/live-3d` and every project detail page alongside the Three.js **360° Panorama Sphere** (`ThreePanorama.vue`).
- **Live GitHub Repo, Commit & Release Tracker (`GitReleasesView.vue`, `/#/releases`)**:
  - Streams live repositories, **published versioned releases (`v1.0.22`, `v72`, `v4.6.0`, etc.)**, and **REWIND commit history** directly from GitHub REST API merged with CI-refreshed [live-github.json](public/live-github.json).
  - Auto-discovers newly created GitHub repositories onto the India map with inferred city, client, and purpose.
- **3-Stage Kinetic Intro & Frame-by-Frame Transitions (`IntroSequence.vue`, `RouterTransition.vue`)**: Film-glitch backdrop video, Lottie strokes, kinetic MP4 montage (`video-intro-s.mp4`), 37 ripped-paper AVIF transition frames (`poi`, `list`, `nav`), A–Z open archive book (`LocationsBookView.vue` with Atropos 3D tilt), and WebAudio/Howler soundscapes.

---

## Releases & Commit History

Every tagged milestone is published on [GitHub Releases](https://github.com/kaushalboii/rewind/releases):

| Release | Key Highlights |
| :--- | :--- |
| **v1.5.0** | Clean uncluttered map UI (removed bottom HUD pill strip), circular double-chevron Rewind emblem (`◀◀`) favicon suite, complete `REWIND` commit history tracker tab & detailed release pipeline, and refreshed `README.md`. |
| **v1.4.0** | Aligned `TrailsView` left preview thumbnails (`-idx`), fixed right-panel card heights & overflow clipping, and renamed the Wildarion track properly to **Wildarion Technologies**. |
| **v1.3.0** | Replaced off-center black `.customOverlay` box with clean viewport-wide `#map.map--marker-hover` focus filter and readable hover subtitle pills. |
| **v1.2.0** | Minimal Moonlight Slate & Champagne-Mist theme overhaul, portrait framing on `#/about`, interactive 3D Live Running Web stage (`LiveWeb3DStage.vue` & `/#/live-3d`), and kinetic twilight intro video. |
| **v1.1.0** | India Corridor expansion (**Chennai · Vellore · Bengaluru**), full client attributions (*Vianasoft*, *SIMATS*, *Redback*, *Wildarion*, *Self-Initiated*), and live GitHub repo & release radar. |
| **v1.0.0** | Initial **REWIND** spatial archive launch with WebGL FBM map, 3-step intro & tutorial, 360° panoramas, A–Z Atropos book, and SHA-256 GitHub Pages CI/CD. |

---

## Development & Deployment

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Refresh live GitHub repos, releases & commits feed (optional)
node scripts/refresh-github-live.mjs

# Build production bundle
npm run build
```

Automated deployment runs via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push to `main` (plus scheduled 6-hour live GitHub feed syncs) and deploys to **https://kaushalboii.github.io/rewind/**.

---

<p align="center">
  <strong>M Kaushal Maran · Chennai · Vellore · Bengaluru, Tamil Nadu &amp; Karnataka, India</strong><br />
  <a href="mailto:kaushalmaranm@gmail.com">kaushalmaranm@gmail.com</a> · <a href="https://wildariontechnologies.win/">Wildarion Technologies</a> · <a href="./public/Kaushal-Maran-M-CV.pdf">Resume (PDF)</a>
</p>
