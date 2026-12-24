// Automatically syncs ONLY public repos owned by `kaushalboii`, extracts README summaries
// and README images strictly hosted on `kaushalboii`'s GitHub profile/repos, writes
// `public/live-github.json` for the live site, and updates `README.md` between markers.
import fs from 'node:fs';
import path from 'node:path';

const USER = 'kaushalboii';
const USER_LOWER = USER.toLowerCase();
const TOKEN = process.env.GITHUB_TOKEN || '';
const MAX_IMAGES_PER_REPO = 8;
const CONCURRENCY = 6;
const README_START = '<!-- AUTO-PROJECTS:START -->';
const README_END = '<!-- AUTO-PROJECTS:END -->';

const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'rewind-github-sync',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

// College coursework / lab repos & profile README repo excluded from showcase auto-sync
// (still stored in live-github.json with `isCoursework: true` for the optional UI toggle).
const EXCLUDED_REPO_NAMES = new Set([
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

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|svg|avif)$/i;
const RASTER_EXT_RE = /\.(png|jpe?g|webp|gif|avif)$/i;
const SKIP_URL_RE =
  /(shields\.io|badgen\.net|badge\.fury\.io|travis-ci|codecov\.io|github-readme-stats|streak-stats|komarev\.com|hits\.seeyoufarm|skillicons\.dev|flagcdn\.com|avatars\.githubusercontent\.com|favicon|apple-touch-icon|16x16|32x32|badge|visitor|counter|trophy)/i;
const SKIP_ALT_RE = /\b(badge|shield|license|ci status|build status|workflow|stars|forks|downloads)\b/i;

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncateWords(str = '', maxLen = 150) {
  const clean = String(str).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > maxLen * 0.55 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-–—\s]+$/, '');
  return `${trimmed}…`;
}

function escapeMd(str = '') {
  return String(str).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function stripFencedCodeAndComments(md = '') {
  return md
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '');
}

/**
 * Resolves a raw README image src and ONLY accepts URLs belonging to `kaushalboii`
 * (relative repo paths, raw.githubusercontent.com/kaushalboii/..., github.com/kaushalboii/...,
 * or kaushalboii.github.io/...). Rejects all external hosts, badges, and other users' repos.
 */
function normalizeProfileImageUrl(rawSrc, { repoName, defaultBranch, readmePath }) {
  if (!rawSrc) return null;
  let src = decodeHtmlEntities(String(rawSrc).trim());
  // Remove enclosing angle brackets or optional markdown title quotes
  if (src.startsWith('<') && src.endsWith('>')) {
    src = src.slice(1, -1).trim();
  }
  src = src.split('#')[0].trim();
  if (!src || /^(data:|javascript:|mailto:)/i.test(src)) return null;

  const readmeDir = path.posix.dirname(readmePath || 'README.md');
  const dirPrefix = readmeDir === '.' || readmeDir === '/' ? '' : `${readmeDir.replace(/^\/+|\/+$/g, '')}/`;
  const repoRawRoot = `https://raw.githubusercontent.com/${USER}/${repoName}/${encodeURIComponent(defaultBranch)}/`;
  const readmeRawBase = `${repoRawRoot}${dirPrefix}`;

  let resolvedUrl;
  try {
    if (/^https?:\/\//i.test(src)) {
      resolvedUrl = new URL(src);
    } else if (src.startsWith('//')) {
      resolvedUrl = new URL(`https:${src}`);
    } else if (src.startsWith('/')) {
      resolvedUrl = new URL(src.slice(1), repoRawRoot);
    } else {
      resolvedUrl = new URL(src, readmeRawBase);
    }
  } catch {
    return null;
  }

  if (resolvedUrl.protocol !== 'https:' && resolvedUrl.protocol !== 'http:') return null;
  resolvedUrl.protocol = 'https:';

  let host = resolvedUrl.hostname.toLowerCase();
  let pathname = resolvedUrl.pathname;

  // Normalize github.com/kaushalboii/<repo>/(blob|raw)/<ref>/<path> -> raw.githubusercontent.com
  if (host === 'github.com') {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length < 4 || parts[0].toLowerCase() !== USER_LOWER) {
      return null;
    }
    const mode = parts[2].toLowerCase();
    if (mode === 'blob' || mode === 'raw') {
      const targetRepo = parts[1];
      let rest = parts.slice(3);
      if (rest[0] === 'refs' && (rest[1] === 'heads' || rest[1] === 'tags') && rest.length >= 4) {
        rest = rest.slice(2);
      }
      const normalizedPath = `/${USER}/${targetRepo}/${rest.join('/')}`;
      resolvedUrl = new URL(`https://raw.githubusercontent.com${normalizedPath}`);
      host = resolvedUrl.hostname.toLowerCase();
      pathname = resolvedUrl.pathname;
    } else {
      return null;
    }
  }

  // Strict profile-only allowlist
  const isRawOwned = host === 'raw.githubusercontent.com' && pathname.toLowerCase().startsWith(`/${USER_LOWER}/`);
  const isPagesOwned = host === `${USER_LOWER}.github.io`;
  if (!isRawOwned && !isPagesOwned) {
    return null;
  }

  // Must look like an image file
  if (!IMAGE_EXT_RE.test(pathname)) return null;

  const fullUrl = isRawOwned
    ? `https://raw.githubusercontent.com${pathname}`
    : `${resolvedUrl.origin}${pathname}`;

  if (SKIP_URL_RE.test(fullUrl)) return null;

  return fullUrl;
}

function extractReadmeImages(markdown, meta) {
  const cleaned = stripFencedCodeAndComments(markdown);
  const candidates = [];

  // 1) Markdown images: ![alt](url "optional title")
  const mdImgRe = /!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
  for (const match of cleaned.matchAll(mdImgRe)) {
    candidates.push({
      alt: (match[1] || '').trim(),
      rawSrc: match[2],
    });
  }

  // 2) HTML images: <img ... src="..." ...>
  const htmlImgRe = /<img\b[^>]*>/gi;
  for (const tagMatch of cleaned.matchAll(htmlImgRe)) {
    const tag = tagMatch[0];
    const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (!srcMatch) continue;
    const rawSrc = srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '';
    const altMatch = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    candidates.push({
      alt: (altMatch?.[1] ?? altMatch?.[2] ?? '').trim(),
      rawSrc,
    });
  }

  const seen = new Set();
  const images = [];
  for (const c of candidates) {
    const url = normalizeProfileImageUrl(c.rawSrc, meta);
    if (!url || seen.has(url)) continue;
    const isSvg = /\.svg$/i.test(url);
    if (isSvg && SKIP_ALT_RE.test(c.alt)) continue;
    seen.add(url);
    images.push({
      url,
      alt: c.alt || `${meta.repoName} preview`,
      type: RASTER_EXT_RE.test(url) ? 'raster' : 'svg',
    });
  }

  return images;
}

function scoreImage(img, index) {
  let score = 0;
  const lower = `${img.url} ${img.alt}`.toLowerCase();
  if (img.type === 'raster') score += 100;
  if (/(preview|screenshot|showcase|hero|banner|cover|demo|overview|screen|app|map|home)/i.test(lower)) score += 30;
  if (/(icon|logo|emblem|avatar|button)/i.test(lower)) score -= 40;
  // Slightly prefer earlier README images
  score -= index;
  return score;
}

async function verifyImageExists(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, {
      method: 'HEAD',
      headers: { 'User-Agent': 'rewind-github-sync' },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) return true;
    // Some hosts disallow HEAD; fall back to a tiny range GET
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: 'GET',
        headers: { Range: 'bytes=0-15', 'User-Agent': 'rewind-github-sync' },
      });
      return getRes.ok || getRes.status === 206;
    }
    return false;
  } catch {
    return false;
  }
}

function extractReadmeSummary(markdown = '', fallback = '') {
  const cleaned = stripFencedCodeAndComments(markdown)
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<img\b[^>]*>/gi, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, '$1')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(p|div|h[1-6]|tr|td|th|table|tbody|thead|li|ul|ol|blockquote|strong|em|b|i|code|span|center|sup|sub|small|hr)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');

  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.replace(/^[#>*\-\s]+/, '').replace(/[`*_~]/g, '').replace(/\s+/g, ' ').trim())
    .filter((l) => {
      if (l.length < 36) return false;
      if (/^\|/.test(l) || /^-{3,}$/.test(l)) return false;
      if (/^https?:\/\//i.test(l)) return false;
      if (/^(website|live site|demo|download|license|install|table of contents)\s*:/i.test(l)) return false;
      return /[a-zA-Z]{4,}/.test(l);
    });

  let summary = lines[0] || fallback || '';
  summary = truncateWords(decodeHtmlEntities(summary), 210);
  return summary;
}

async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < items.length) {
      const i = nextIdx++;
      results[i] = await fn(items[i], i);
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function fetchAllOwnedPublicRepos() {
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`,
      { headers }
    );
    if (!res.ok) {
      throw new Error(`GitHub repos API returned HTTP ${res.status}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || !batch.length) break;
    for (const r of batch) {
      if (r.owner?.login?.toLowerCase() !== USER_LOWER) continue;
      if (r.private || r.fork) continue;
      all.push(r);
    }
    if (batch.length < 100) break;
  }
  return all;
}

async function enrichRepo(rawRepo) {
  const repoName = rawRepo.name;
  const defaultBranch = rawRepo.default_branch || 'main';
  const isCoursework = EXCLUDED_REPO_NAMES.has(repoName);

  const [readmeRes, releasesRes] = await Promise.allSettled([
    fetch(`https://api.github.com/repos/${USER}/${repoName}/readme`, { headers }),
    fetch(`https://api.github.com/repos/${USER}/${repoName}/releases?per_page=30`, { headers }),
  ]);

  let readmeUrl = `${rawRepo.html_url}#readme`;
  let readmeSummary = (rawRepo.description || '').trim();
  let readmeImages = [];
  let coverImage = '';

  if (readmeRes.status === 'fulfilled' && readmeRes.value.ok) {
    const readmeJson = await readmeRes.value.json();
    if (readmeJson?.html_url) readmeUrl = readmeJson.html_url;
    if (readmeJson?.content && readmeJson?.encoding === 'base64') {
      const markdown = Buffer.from(readmeJson.content, 'base64').toString('utf8');
      readmeSummary = extractReadmeSummary(markdown, rawRepo.description || '');
      const candidates = extractReadmeImages(markdown, {
        repoName,
        defaultBranch,
        readmePath: readmeJson.path || 'README.md',
      });

      // Verify candidate images exist (up to 10 checked, keep top MAX_IMAGES_PER_REPO valid)
      const checkList = candidates.slice(0, 10);
      const checked = await mapWithConcurrency(checkList, 4, async (img) => {
        const ok = await verifyImageExists(img.url);
        return ok ? img : null;
      });
      const valid = checked.filter(Boolean);

      // Rank so best screenshot/preview becomes coverImage
      const ranked = valid
        .map((img, idx) => ({ img, score: scoreImage(img, idx) }))
        .sort((a, b) => b.score - a.score)
        .map((x) => x.img);

      readmeImages = ranked.slice(0, MAX_IMAGES_PER_REPO);
      coverImage = readmeImages[0]?.url || '';
    }
  }

  const releases = [];
  if (releasesRes.status === 'fulfilled' && releasesRes.value.ok) {
    const arr = await releasesRes.value.json();
    if (Array.isArray(arr)) {
      for (const x of arr) {
        releases.push({
          repo: repoName,
          owner: USER,
          tagName: x.tag_name,
          name: x.name || x.tag_name,
          publishedAt: x.published_at || x.created_at,
          url: x.html_url,
          notes: (x.body || '').trim().slice(0, 480),
          isPrivateRepo: false,
        });
      }
    }
  }

  const repo = {
    name: repoName,
    owner: USER,
    description: rawRepo.description || '',
    readmeSummary,
    url: rawRepo.html_url,
    readmeUrl,
    homepageUrl: rawRepo.homepage || '',
    defaultBranch,
    createdAt: rawRepo.created_at,
    updatedAt: rawRepo.updated_at,
    pushedAt: rawRepo.pushed_at,
    stars: rawRepo.stargazers_count || 0,
    language: rawRepo.language || 'Code',
    isFork: false,
    isCoursework,
    topics: Array.isArray(rawRepo.topics) ? rawRepo.topics : [],
    coverImage,
    readmeImages,
  };

  return { repo, releases };
}

function buildReadmeAutoSection(repos) {
  const showcase = repos
    .filter((r) => !r.isCoursework && !r.isFork && r.owner?.toLowerCase() === USER_LOWER)
    .sort((a, b) => {
      // Keep rewind itself pinned after other active repos so automated README commits
      // never hijack the #1 slot ahead of newly pushed projects.
      if (a.name === 'rewind' && b.name !== 'rewind') return 1;
      if (b.name === 'rewind' && a.name !== 'rewind') return -1;
      return new Date(b.pushedAt || b.createdAt) - new Date(a.pushedAt || a.createdAt);
    });

  const withImages = showcase.filter((r) => r.coverImage);
  const withoutImages = showcase.filter((r) => !r.coverImage);

  const lines = [
    README_START,
    `_Auto-synced exclusively from public [\`${USER}\`](https://github.com/${USER}) repositories and their \`README.md\` files (${showcase.length} projects · ${withImages.length} with profile-hosted preview images)._`,
    '',
  ];

  if (withImages.length) {
    lines.push('<table>');
    for (let i = 0; i < withImages.length; i += 2) {
      lines.push('  <tr>');
      for (let j = 0; j < 2; j++) {
        const r = withImages[i + j];
        if (!r) {
          lines.push('    <td width="50%"></td>');
          continue;
        }
        const desc = escapeHtml(truncateWords(r.readmeSummary || r.description || '', 150));
        const liveLink = r.homepageUrl ? ` · <a href="${escapeHtml(r.homepageUrl)}">Live ↗</a>` : '';
        const stars = r.stars > 0 ? ` · ★ ${r.stars}` : '';
        lines.push(
          `    <td width="50%" valign="top">`,
          `      <a href="${escapeHtml(r.url)}"><img src="${escapeHtml(r.coverImage)}" alt="${escapeHtml(r.name)}" width="100%" /></a><br />`,
          `      <strong><a href="${escapeHtml(r.url)}">${escapeHtml(r.name)}</a></strong> <sub><code>${escapeHtml(r.language)}</code>${stars}${liveLink}</sub><br />`,
          `      <sub>${desc}</sub>`,
          `    </td>`
        );
      }
      lines.push('  </tr>');
    }
    lines.push('</table>', '');
  }

  if (withoutImages.length) {
    lines.push('<details>', `<summary>More public <code>${USER}</code> projects (${withoutImages.length})</summary>`, '');
    lines.push('| Project | Language | Summary | Links |');
    lines.push('| :--- | :--- | :--- | :--- |');
    for (const r of withoutImages) {
      const desc = escapeMd(truncateWords(r.readmeSummary || r.description || '—', 120));
      const links = r.homepageUrl ? `[Repo](${r.url}) · [Live](${r.homepageUrl})` : `[Repo](${r.url})`;
      lines.push(`| **${escapeMd(r.name)}** | \`${escapeMd(r.language)}\` | ${desc} | ${links} |`);
    }
    lines.push('', '</details>', '');
  }

  lines.push(README_END);
  return lines.join('\n');
}

function updateReadmeFile(repos) {
  const readmePath = path.join(process.cwd(), 'README.md');
  if (!fs.existsSync(readmePath)) return false;
  const content = fs.readFileSync(readmePath, 'utf8');
  const startIdx = content.indexOf(README_START);
  const endIdx = content.indexOf(README_END);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    console.log('README markers not found — skipping README.md auto-update');
    return false;
  }
  const replacement = buildReadmeAutoSection(repos);
  const updated =
    content.slice(0, startIdx) + replacement + content.slice(endIdx + README_END.length);
  if (updated === content) {
    console.log('README.md auto-projects section already up to date.');
    return false;
  }
  fs.writeFileSync(readmePath, updated, 'utf8');
  console.log('Updated README.md auto-projects section.');
  return true;
}

async function run() {
  const started = Date.now();
  try {
    const [rawRepos, commitsRes] = await Promise.all([
      fetchAllOwnedPublicRepos(),
      fetch(`https://api.github.com/repos/${USER}/rewind/commits?per_page=50`, { headers }),
    ]);

    let rewindCommits = [];
    if (commitsRes.ok) {
      const rawCommits = await commitsRes.json();
      if (Array.isArray(rawCommits)) {
        rewindCommits = rawCommits.map((c) => ({
          sha: c.sha,
          shortSha: c.sha.slice(0, 7),
          date: c.commit?.author?.date || '',
          message: (c.commit?.message || '').split('\n')[0],
          url: c.html_url,
        }));
      }
    }

    const enriched = await mapWithConcurrency(rawRepos, CONCURRENCY, enrichRepo);
    const repos = enriched.map((x) => x.repo);
    const releases = enriched
      .flatMap((x) => x.releases)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    const outDir = path.join(process.cwd(), 'public');
    fs.mkdirSync(outDir, { recursive: true });
    const outPath = path.join(outDir, 'live-github.json');
    fs.writeFileSync(
      outPath,
      JSON.stringify(
        {
          refreshedAt: new Date().toISOString(),
          owner: USER,
          repos,
          releases,
          rewindCommits,
        },
        null,
        2
      )
    );

    updateReadmeFile(repos);

    const imgCount = repos.filter((r) => !r.isCoursework && r.coverImage).length;
    const totalImages = repos.reduce((sum, r) => sum + r.readmeImages.length, 0);
    const secs = ((Date.now() - started) / 1000).toFixed(1);
    console.log(
      `Synced ${repos.length} public ${USER} repos (${imgCount} showcase repos with cover images, ${totalImages} verified profile-only images), ${releases.length} releases, ${rewindCommits.length} commits in ${secs}s -> ${outPath}`
    );
  } catch (err) {
    console.error('Could not refresh live-github.json:', err.message);
    process.exitCode = process.env.CI ? 1 : 0;
  }
}

run();
