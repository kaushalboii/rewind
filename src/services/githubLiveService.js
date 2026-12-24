import {
  GITHUB_USER,
  PATRON_ORGANISATIONS,
  RELEASE_SNAPSHOT,
  REPO_SNAPSHOT,
  REWIND_COMMITS_SNAPSHOT,
  SNAPSHOT_TIMESTAMP,
} from '../data/githubSnapshot';

const CACHE_KEY = 'rewind_live_github_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;

export const CLIENT_POI_MAP = {
  vianasoft: ['viana-360', 'viana-buy', 'viana-health', 'vstay-vstudy'],
  simats: ['simats-engineering', 'corecare-recovfit'],
  redback: ['redback-it-solutions'],
  wildarion: [
    'wildarion-technologies',
    'ceptron',
    'fonsi-os',
    'zonr-platzzonr',
    'famsafe',
    'vellore-client-launches',
  ],
  self: [
    'clean-your-mac',
    'zenlife',
    'indian-law-suite',
    'mydiary',
    'imprints',
    'codeshift-edith',
    'ntlt-earthly',
    'india-news-radar',
    'kaushals-deck',
  ],
};

// Maps GitHub repository names -> curated POI slug + patron + origin city
export const REPO_ATTRIBUTION = {
  CleanYourMacKeyboard: {
    poiUid: 'clean-your-mac',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: 'macOS keyboard & Touch Bar lock utility while cleaning your Mac',
  },
  'Zenlife-Stress-relief-app-using-sound-and-music': {
    poiUid: 'zenlife',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Apple App Store 432 Hz Solfeggio relief & mood reflection app',
  },
  'zenlife-backend': {
    poiUid: 'zenlife',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Adaptive sound therapy backend for ZenLife iOS',
  },
  MyDiary: {
    poiUid: 'mydiary',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: '3D Three.js bookshelf journal with client-side AES-256-GCM encryption',
  },
  imprints: {
    poiUid: 'imprints',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: '3D WebGL Flow, Editorial Grid & 3D Globe private visual vault',
  },
  codeshift: {
    poiUid: 'codeshift-edith',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: 'Zero-login encrypted VS Code Monaco rooms with live peer cursors',
  },
  edith: {
    poiUid: 'codeshift-edith',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: 'Personal voice phone controller spanning iOS, Android & Web',
  },
  'Nothing-to-listen-to': {
    poiUid: 'ntlt-earthly',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: '3D spherical spatial canvas for interactive album & track discovery',
  },
  earthly: {
    poiUid: 'ntlt-earthly',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: 'Atmospheric crimson-ridge WebGL interactive experience',
  },
  'skyward-echo': {
    poiUid: 'ntlt-earthly',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: 'Atmospheric astral ascent arcade game built without heavy runtime bloat',
  },
  'mini-battle': {
    poiUid: 'ntlt-earthly',
    patronKey: 'self',
    city: 'Bengaluru, Karnataka',
    purpose: 'Interactive 3D City Arcade Hub powered by PixiJS / TypeScript',
  },
  'Live-news-updated-India': {
    poiUid: 'india-news-radar',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Real-time geotagged India news intelligence map across 28+ states',
  },
  'color-combinations': {
    poiUid: 'india-news-radar',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: '348 curated Wada color combinations studio with 3D room & palette export',
  },
  'kaushals-deck': {
    poiUid: 'kaushals-deck',
    patronKey: 'self',
    city: 'Vellore, Tamil Nadu',
    purpose: 'KM-61 interactive 3D custom mechanical keyboard portfolio',
  },
  rewind: {
    poiUid: 'kaushals-deck',
    patronKey: 'self',
    city: 'Chennai · Vellore · Bengaluru',
    purpose: 'Interactive spatial portfolio, live GitHub radar & 360° archive',
  },
  Viana360: {
    poiUid: 'viana-360',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Enterprise 360° telemetry, attendance & alerts app for Vianasoft Technologies',
  },
  'viana360-iOS': {
    poiUid: 'viana-360',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Native Swift / SwiftUI iOS client for Viana 360 enterprise workflows',
  },
  Vbuy_frontend: {
    poiUid: 'viana-buy',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Viana Buy mobile commerce frontend built for Vianasoft Technologies',
  },
  Vbuy_backend: {
    poiUid: 'viana-buy',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Java order & catalog services for Viana Buy',
  },
  Vhealth_ios: {
    poiUid: 'viana-health',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Clinical healthcare iOS application for Vianasoft Technologies',
  },
  Vhealth_android: {
    poiUid: 'viana-health',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Clinical healthcare Kotlin Android companion for Vianasoft Technologies',
  },
  Vhostel: {
    poiUid: 'vstay-vstudy',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Viana Stay (VHostel) campus residency Flutter app for Vianasoft',
  },
  VStudy_ios: {
    poiUid: 'vstay-vstudy',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Viana Study admissions & academic portal on iOS for Vianasoft',
  },
  VStudy_android: {
    poiUid: 'vstay-vstudy',
    patronKey: 'vianasoft',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Viana Study admissions & academic portal on Android for Vianasoft',
  },
  'CoreCare-PDD': {
    poiUid: 'corecare-recovfit',
    patronKey: 'simats',
    city: 'Thandalam, Chennai',
    purpose: 'Clinical patient recovery & screening iOS build at SIMATS',
  },
  RecovFit: {
    poiUid: 'corecare-recovfit',
    patronKey: 'simats',
    city: 'Thandalam, Chennai',
    purpose: 'Rehabilitation & physiotherapy iOS tracker developed at SIMATS',
  },
  'retinaai-frontend': {
    poiUid: 'corecare-recovfit',
    patronKey: 'simats',
    city: 'Thandalam, Chennai',
    purpose: 'RetinaAI clinical ophthalmic screening Android client & Python API',
  },
  wildarion: {
    poiUid: 'wildarion-technologies',
    patronKey: 'wildarion',
    city: 'Vellore · Chennai, Tamil Nadu',
    purpose: 'Flagship agency platform for Wildarion Technologies (AI, Vision & Apps)',
  },
  'wildarion-internship-portal': {
    poiUid: 'wildarion-technologies',
    patronKey: 'wildarion',
    city: 'Vellore, Tamil Nadu',
    purpose: 'Developer onboarding & internship portal for Wildarion Technologies',
  },
  Zonr: {
    poiUid: 'zonr-platzzonr',
    patronKey: 'wildarion',
    city: 'Bengaluru, Karnataka',
    purpose: 'Smart parking & EV ecosystem paired with PlatzZonr on Google Play',
  },
  proctora: {
    poiUid: 'ceptron',
    patronKey: 'wildarion',
    city: 'Vellore, Tamil Nadu',
    purpose: 'AI exam proctoring & surveillance suite companion module',
  },
  'what-can-we-create-next': {
    poiUid: 'wildarion-technologies',
    patronKey: 'self',
    city: 'Chennai, Tamil Nadu',
    purpose: 'Interactive WebGL open-source project blueprint & ideation studio',
  },
  cruseqr: {
    poiUid: 'vellore-client-launches',
    patronKey: 'wildarion',
    city: 'Vellore, Tamil Nadu',
    purpose: 'CruseQR dynamic QR SaaS creation & analytics platform',
  },
  ClearVote: {
    poiUid: 'redback-it-solutions',
    patronKey: 'redback',
    city: 'Vellore, Tamil Nadu',
    purpose: 'Transparent civic & campus e-voting web platform',
  },
};

const CITY_ANCHORS = {
  chennai: { city: 'Chennai, Tamil Nadu', lat: 13.062, lng: 80.235 },
  vellore: { city: 'Vellore, Tamil Nadu', lat: 12.921, lng: 79.138 },
  bengaluru: { city: 'Bengaluru, Karnataka', lat: 12.971, lng: 77.604 },
};

const COURSE_REPO_NAMES = new Set([
  'string',
  'Csa-0274-c-programming',
  'computer-networks',
  'desktop-tutorial',
  'FOC.Programs',
  'software-engineering',
  'SE-lab',
  'data-structure',
  'cryptography-programs',
  'computer-architecture',
  'operating-system',
  'Mobile-computing-',
  'mobile-computing',
  'Mc-project',
  'python-programs',
  'COMPUTER-VISION',
  'r-program',
  'R-programming',
  'CSA0963-java',
  'Compiler-design-',
  'cloud-computing-',
  'object-oriented-c-programs',
  'machine-learning',
  'Web-Technology',
  'Resume',
  'kaushalboii1',
  'kaushalboii',
]);

export function inferAttribution(repo) {
  const name = repo.name || '';
  const desc = (repo.description || '').toLowerCase();
  const key = REPO_ATTRIBUTION[name];
  if (key) {
    return {
      ...key,
      patron: PATRON_ORGANISATIONS[key.patronKey] || PATRON_ORGANISATIONS.self,
    };
  }

  let patronKey = 'self';
  let anchor = CITY_ANCHORS.chennai;
  if (/viana|vbuy|vstay|vhostel|vstudy|vhealth/.test(name.toLowerCase()) || desc.includes('viana')) {
    patronKey = 'vianasoft';
    anchor = CITY_ANCHORS.chennai;
  } else if (/simats|saveetha|retina|corecare|recov/.test(name.toLowerCase()) || desc.includes('simats')) {
    patronKey = 'simats';
    anchor = CITY_ANCHORS.chennai;
  } else if (/redback|vellore|clearvote/.test(name.toLowerCase()) || desc.includes('redback') || desc.includes('vellore')) {
    patronKey = 'redback';
    anchor = CITY_ANCHORS.vellore;
  } else if (/wildarion|ceptron|fonsi|zonr|famsafe|dhanya|pandiya|maxspeed|qyntex/.test(name.toLowerCase()) || desc.includes('wildarion')) {
    patronKey = 'wildarion';
    anchor = desc.includes('bengaluru') || desc.includes('bangalore') ? CITY_ANCHORS.bengaluru : CITY_ANCHORS.vellore;
  } else {
    // Rotate live newly discovered repos cleanly across Bengaluru, Vellore, and Chennai
    const hash = Array.from(name).reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const anchors = [CITY_ANCHORS.chennai, CITY_ANCHORS.bengaluru, CITY_ANCHORS.vellore];
    anchor = anchors[hash % anchors.length];
  }

  const purpose =
    repo.description && repo.description.trim().length > 2
      ? repo.description.trim()
      : `${repo.language || 'Software'} project built in ${anchor.city} by M Kaushal Maran`;

  return {
    poiUid: null,
    patronKey,
    patron: PATRON_ORGANISATIONS[patronKey],
    city: anchor.city,
    anchor,
    purpose,
  };
}

export function isCourseworkRepo(name) {
  return COURSE_REPO_NAMES.has(name);
}

export function formatRepoTitle(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function isOwnedByProfile(url = '', owner = '') {
  if (owner && String(owner).toLowerCase() === GITHUB_USER.toLowerCase()) return true;
  if (!url) return false;
  return new RegExp(`^https://github\\.com/${GITHUB_USER}/`, 'i').test(url);
}

export function buildLiveNewPoi(repo, existingCount) {
  const attr = inferAttribution(repo);
  const hash = Array.from(repo.name).reduce((s, ch) => s + ch.charCodeAt(0), 0);
  const dLat = ((hash % 17) - 8) * 0.014;
  const dLng = (((hash * 7) % 17) - 8) * 0.016;
  const lat = (attr.anchor?.lat || 12.9716) + dLat;
  const lng = (attr.anchor?.lng || 77.5946) + dLng;
  const uid = `gh-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const createdStr = (repo.createdAt || '').slice(0, 10) || 'Recent';
  const coverUrl = repo.coverImage || repo.readmeImages?.[0]?.url || '';
  const summaryText = repo.readmeSummary || attr.purpose;

  return {
    uid,
    location_key: existingCount + 1,
    page_title: formatRepoTitle(repo.name),
    title: formatRepoTitle(repo.name),
    sub_title: `LIVE REPO · ${repo.language || 'Code'}`,
    postal_address: `${attr.patron.shortName} · ${attr.city}`,
    coordinates: { latitude: lat, longitude: lng },
    thumbnail: { url: coverUrl || './apps/radar-preview.jpg' },
    large_thumbnail: { url: coverUrl || './apps/codeshift-preview.svg' },
    hero_360: [{ image: { url: './assets/images/panoramas/radar-360.jpg' } }],
    externalUrl: repo.homepageUrl || repo.url,
    repoUrl: repo.url,
    readmeUrl: repo.readmeUrl || `${repo.url}#readme`,
    repoName: repo.name,
    isLiveNew: true,
    client: attr.patron,
    city: attr.city,
    purpose: summaryText,
    readmeSummary: repo.readmeSummary || '',
    readmeImages: Array.isArray(repo.readmeImages) ? repo.readmeImages : [],
    coverImage: coverUrl,
    createdAt: repo.createdAt,
    pushedAt: repo.pushedAt,
    stars: repo.stars || 0,
    language: repo.language || 'Code',
    sounds: [
      {
        small_label: `Listen to live repository brief for ${repo.name}`,
        freq: [261.63, 329.63, 392.0, 523.25],
        duration: 24,
      },
    ],
    text_image: [
      {
        small_label: `Auto-Discovered Live from GitHub · ${createdStr}`,
        image: { url: coverUrl || './apps/codeshift-preview.svg', dimensions: { width: 1200, height: 800 } },
        quote: `Created for ${attr.patron.name} in ${attr.city}.`,
        large_text: [
          {
            type: 'paragraph',
            html: `<strong>README Summary:</strong> ${summaryText}`,
          },
          {
            type: 'paragraph',
            html: `<strong>Built For:</strong> <a href="${attr.patron.url}" target="_blank" rel="noopener">${attr.patron.name}</a> (${attr.city}) · <strong>Language:</strong> ${repo.language || 'Multiple'} · <strong>Created:</strong> ${createdStr}.`,
          },
        ],
      },
    ],
    slices: [],
  };
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

export async function syncLiveGitHub({ force = false, basePoiCount = 22 } = {}) {
  if (!force) {
    const cached = readCache();
    if (cached) return cached;
  }

  let liveRepos = null;
  let liveEvents = [];
  let liveRewindCommits = null;
  let fetchedReleaseRepos = {};
  let mode = 'snapshot';
  let errorNote = '';

  // Try deploy-time refreshed bundle first (authenticated GitHub Action snapshot)
  let buildFeed = null;
  try {
    const bfRes = await fetch('./live-github.json');
    if (bfRes.ok) buildFeed = await bfRes.json();
  } catch {}

  try {
    const [reposRes, eventsRes, commitsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=created&direction=desc&per_page=100`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=40`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch(`https://api.github.com/repos/${GITHUB_USER}/rewind/commits?per_page=40`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
    ]);

    if (commitsRes.ok) {
      const cArr = await commitsRes.json();
      if (Array.isArray(cArr)) {
        liveRewindCommits = cArr.map((c) => ({
          sha: c.sha,
          shortSha: c.sha.slice(0, 7),
          date: c.commit?.author?.date || '',
          message: (c.commit?.message || '').split('\n')[0],
          url: c.html_url,
        }));
      }
    }

    if (reposRes.ok) {
      const jsonRepos = await reposRes.json();
      if (Array.isArray(jsonRepos)) {
        mode = 'live';
        liveRepos = jsonRepos
          .filter((r) => isOwnedByProfile(r.html_url, r.owner?.login) && !r.fork && !r.private)
          .map((r) => ({
            name: r.name,
            owner: GITHUB_USER,
            description: r.description || '',
            url: r.html_url,
            homepageUrl: r.homepage || '',
            defaultBranch: r.default_branch || 'main',
            createdAt: r.created_at,
            updatedAt: r.updated_at,
            pushedAt: r.pushed_at,
            stars: r.stargazers_count || 0,
            language: r.language || 'Code',
            isFork: false,
            topics: r.topics || [],
          }));
      }
    } else {
      errorNote = buildFeed
        ? 'Showing latest deployed GitHub sync (public browser quota paused)'
        : 'Showing verified snapshot (GitHub browser quota temporarily paused)';
    }

    if (eventsRes.ok) {
      const evJson = await eventsRes.json();
      if (Array.isArray(evJson)) liveEvents = evJson;
    }

    // Fetch per-repo live releases only on explicit user force-sync to preserve unauthenticated quota
    if (mode === 'live' && force) {
      const releaseTargets = [
        'imprints',
        'MyDiary',
        'CleanYourMacKeyboard',
        'earthly',
        'skyward-echo',
        'color-combinations',
        'Nothing-to-listen-to',
        'mini-battle',
        'proctora',
        'rewind',
      ];
      const newestThree = (liveRepos || [])
        .slice(0, 3)
        .map((r) => r.name)
        .filter((n) => !releaseTargets.includes(n));

      const targets = [...releaseTargets, ...newestThree].slice(0, 12);
      const relResults = await Promise.allSettled(
        targets.map(async (repo) => {
          const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo}/releases?per_page=8`, {
            headers: { Accept: 'application/vnd.github+json' },
          });
          if (!res.ok) return { repo, rels: null };
          const arr = await res.json();
          if (!Array.isArray(arr)) return { repo, rels: null };
          return {
            repo,
            rels: arr.map((x) => ({
              repo,
              tagName: x.tag_name,
              name: x.name || x.tag_name,
              publishedAt: x.published_at || x.created_at,
              url: x.html_url,
              notes: (x.body || '').trim().slice(0, 360),
              isPrivateRepo: false,
            })),
          };
        })
      );

      for (const item of relResults) {
        if (item.status === 'fulfilled' && item.value.rels) {
          fetchedReleaseRepos[item.value.repo] = item.value.rels;
        }
      }
    }
  } catch (err) {
    errorNote = 'Offline or rate-limited — showing curated snapshot';
  }

  // Merge repos strictly owned by GITHUB_USER (priority: live API > deploy buildFeed > owned REPO_SNAPSHOT)
  const ownedSnapshot = REPO_SNAPSHOT.filter((s) => isOwnedByProfile(s.url, s.owner) && !s.isFork);
  const snapshotByName = new Map(ownedSnapshot.map((r) => [r.name, r]));
  const mergedMap = new Map();

  for (const s of ownedSnapshot) {
    mergedMap.set(s.name, { ...s, owner: GITHUB_USER, releases: s.releases || [] });
  }
  if (Array.isArray(buildFeed?.repos)) {
    for (const bf of buildFeed.repos) {
      if (!isOwnedByProfile(bf.url, bf.owner) || bf.isFork) continue;
      const prev = mergedMap.get(bf.name);
      const isDiscoveredLive = !snapshotByName.has(bf.name);
      mergedMap.set(bf.name, {
        ...(prev || {}),
        ...bf,
        owner: GITHUB_USER,
        readmeImages: Array.isArray(bf.readmeImages) ? bf.readmeImages : prev?.readmeImages || [],
        coverImage: bf.coverImage || prev?.coverImage || '',
        readmeSummary: bf.readmeSummary || prev?.readmeSummary || '',
        readmeUrl: bf.readmeUrl || prev?.readmeUrl || `${bf.url}#readme`,
        isDiscoveredLive,
      });
    }
  }
  if (liveRepos) {
    for (const lr of liveRepos) {
      if (!isOwnedByProfile(lr.url, lr.owner) || lr.isFork) continue;
      const prev = mergedMap.get(lr.name);
      const isDiscoveredLive = !snapshotByName.has(lr.name);
      mergedMap.set(lr.name, {
        ...(prev || {}),
        ...lr,
        owner: GITHUB_USER,
        // Preserve CI-extracted README metadata and profile-only images
        readmeImages: prev?.readmeImages || [],
        coverImage: prev?.coverImage || '',
        readmeSummary: prev?.readmeSummary || '',
        readmeUrl: prev?.readmeUrl || `${lr.url}#readme`,
        releases: fetchedReleaseRepos[lr.name] || prev?.releases || [],
        isDiscoveredLive,
      });
    }
  }

  // Merge releases strictly from GITHUB_USER repos
  const relKey = (x) => `${x.repo}::${x.tagName}`;
  const releaseMap = new Map();
  for (const rel of RELEASE_SNAPSHOT) {
    if (!isOwnedByProfile(rel.url, rel.owner)) continue;
    releaseMap.set(relKey(rel), rel);
  }
  if (Array.isArray(buildFeed?.releases)) {
    for (const rel of buildFeed.releases) {
      if (!isOwnedByProfile(rel.url, rel.owner)) continue;
      releaseMap.set(relKey(rel), rel);
    }
  }
  for (const relList of Object.values(fetchedReleaseRepos)) {
    for (const rel of relList) {
      if (!isOwnedByProfile(rel.url, rel.owner)) continue;
      releaseMap.set(relKey(rel), rel);
    }
  }

  // Extract live releases & recent events from /events/public
  for (const ev of liveEvents) {
    const repoShort = (ev.repo?.name || '').replace(`${GITHUB_USER}/`, '');
    if (ev.type === 'ReleaseEvent' && ev.payload?.release) {
      const r = ev.payload.release;
      const item = {
        repo: repoShort,
        tagName: r.tag_name,
        name: r.name || r.tag_name,
        publishedAt: r.published_at || ev.created_at,
        url: r.html_url,
        notes: (r.body || '').trim().slice(0, 360),
        isPrivateRepo: false,
      };
      releaseMap.set(relKey(item), item);
    }
  }

  const repos = Array.from(mergedMap.values())
    .map((r) => {
      const attr = inferAttribution(r);
      return {
        ...r,
        poiUid: attr.poiUid,
        patron: attr.patron,
        city: attr.city,
        purpose: r.readmeSummary || attr.purpose,
        isCoursework: typeof r.isCoursework === 'boolean' ? r.isCoursework : isCourseworkRepo(r.name),
      };
    })
    .sort((a, b) => new Date(b.pushedAt || b.createdAt) - new Date(a.pushedAt || a.createdAt));

  const releases = Array.from(releaseMap.values())
    .map((rel) => {
      const repoInfo = repos.find((x) => x.name === rel.repo);
      const attr = inferAttribution({ name: rel.repo, description: '' });
      return {
        ...rel,
        poiUid: repoInfo?.poiUid || attr.poiUid,
        patron: repoInfo?.patron || attr.patron,
        city: repoInfo?.city || attr.city,
      };
    })
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  // Auto-generate virtual POIs for newly discovered public repos that are NOT coursework and NOT yet mapped
  let nextIdx = basePoiCount;
  const autoPois = [];
  for (const r of repos) {
    if (r.isDiscoveredLive && !r.isCoursework && !REPO_ATTRIBUTION[r.name] && !r.isFork) {
      nextIdx += 1;
      autoPois.push(buildLiveNewPoi(r, nextIdx));
    }
  }

  const recentEvents = liveEvents.slice(0, 15).map((ev) => {
    const repoName = (ev.repo?.name || '').replace(`${GITHUB_USER}/`, '');
    const attr = inferAttribution({ name: repoName });
    return {
      id: ev.id,
      type: ev.type,
      repo: repoName,
      createdAt: ev.created_at,
      city: attr.city,
      patron: attr.patron,
      summary:
        ev.type === 'CreateEvent'
          ? `Created ${ev.payload?.ref_type || 'repo'}${ev.payload?.ref ? ` (${ev.payload.ref})` : ''}`
          : ev.type === 'ReleaseEvent'
            ? `Released ${ev.payload?.release?.tag_name || ''}`
            : ev.type === 'PushEvent'
              ? ev.payload?.commits?.[0]?.message?.split('\n')[0] || `Pushed ${ev.payload?.size || 1} commit(s)`
              : ev.type.replace('Event', ''),
    };
  });

  const rewindCommits =
    liveRewindCommits ||
    (Array.isArray(buildFeed?.rewindCommits) && buildFeed.rewindCommits.length
      ? buildFeed.rewindCommits
      : REWIND_COMMITS_SNAPSHOT || []);

  const payload = {
    mode,
    syncedAt: mode === 'live' ? new Date().toISOString() : SNAPSHOT_TIMESTAMP,
    errorNote,
    repos,
    releases,
    autoPois,
    recentEvents,
    rewindCommits,
  };

  if (mode === 'live') writeCache(payload);
  return payload;
}

export async function fetchSingleRepoReleases(repoName) {
  if (!repoName) return RELEASE_SNAPSHOT.filter((r) => r.repo === repoName);
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repoName}/releases?per_page=10`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (res.ok) {
      const arr = await res.json();
      if (Array.isArray(arr) && arr.length) {
        return arr.map((x) => ({
          repo: repoName,
          tagName: x.tag_name,
          name: x.name || x.tag_name,
          publishedAt: x.published_at || x.created_at,
          url: x.html_url,
          notes: (x.body || '').trim().slice(0, 420),
        }));
      }
    }
  } catch {}
  return RELEASE_SNAPSHOT.filter((r) => r.repo === repoName);
}
