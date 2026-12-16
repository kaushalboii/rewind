// Fetches public repos & releases for kaushalboii during CI deploy (using GITHUB_TOKEN)
// so GitHub Pages always ships an up-to-date ./live-github.json fallback alongside client-side live sync.
import fs from 'node:fs';
import path from 'node:path';

const USER = 'kaushalboii';
const TOKEN = process.env.GITHUB_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function run() {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=created&direction=desc&per_page=100`, {
      headers,
    });
    if (!res.ok) {
      console.log(`Skipping live-github.json refresh (HTTP ${res.status})`);
      return;
    }
    const rawRepos = await res.json();
    const repos = rawRepos.map((r) => ({
      name: r.name,
      description: r.description || '',
      url: r.html_url,
      homepageUrl: r.homepage || '',
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
      stars: r.stargazers_count || 0,
      language: r.language || 'Code',
      isFork: !!r.fork,
      topics: r.topics || [],
    }));

    // Query releases for top active repos + any new repos
    const candidates = repos.filter((r) => !r.isFork).slice(0, 22);
    const releases = [];
    for (const r of candidates) {
      const rr = await fetch(`https://api.github.com/repos/${USER}/${r.name}/releases?per_page=8`, { headers });
      if (!rr.ok) continue;
      const arr = await rr.json();
      if (!Array.isArray(arr)) continue;
      for (const x of arr) {
        releases.push({
          repo: r.name,
          tagName: x.tag_name,
          name: x.name || x.tag_name,
          publishedAt: x.published_at || x.created_at,
          url: x.html_url,
          notes: (x.body || '').trim().slice(0, 360),
          isPrivateRepo: false,
        });
      }
    }

    const outPath = path.join(process.cwd(), 'public', 'live-github.json');
    fs.writeFileSync(
      outPath,
      JSON.stringify({ refreshedAt: new Date().toISOString(), repos, releases }, null, 2)
    );
    console.log(`Updated ${outPath}: ${repos.length} repos, ${releases.length} releases`);
  } catch (err) {
    console.log('Could not refresh live-github.json:', err.message);
  }
}

run();
