const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const site = path.join(dist, 'site');
const staging = fs.mkdtempSync(path.join(dist, '.assemble-site-'));
const next = path.join(staging, 'site');
const previous = path.join(staging, 'previous');

function copy(source, destination) {
  const from = path.join(root, source);
  const to = path.join(next, destination);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, {
    recursive: true,
    filter(file) {
      if (fs.lstatSync(file).isSymbolicLink()) throw new Error('Unexpected linked public input: ' + file);
      return path.basename(file) !== 'AGENTS.md';
    },
  });
}

try {
  copy('dist/web', '.');
  for (const name of ['index.html', 'about.css', 'about.js']) copy('about/' + name, 'about/' + name);
  copy('about/assets/app-icon-1.4.3.png', 'about/assets/app-icon-1.4.3.png');
  for (const locale of ['en', 'ja', 'zh-CN']) {
    if (locale !== 'en') copy('about/index.html', 'about/' + locale + '.html');
    const journal = 'about/assets/journal-1.4.4-' + locale + '.jpg';
    const home = 'docs/images/web-home-2026-11-26-' + locale + '.jpg';
    copy(journal, journal);
    copy(home, home);
  }
  for (const file of ['film.mp4', 'poster.png']) {
    const asset = 'media/published/web-en/' + file;
    copy(asset, asset);
  }
  const commit = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
  fs.writeFileSync(path.join(next, 'release.json'), JSON.stringify({ version: require('../package.json').version, commit }));
  fs.writeFileSync(path.join(next, '.nojekyll'), '');
  if (fs.existsSync(site)) fs.renameSync(site, previous);
  try {
    fs.renameSync(next, site);
  } catch (error) {
    if (fs.existsSync(previous) && !fs.existsSync(site)) fs.renameSync(previous, site);
    throw error;
  }
} finally {
  // If restoring the previous site failed, leave its backup available.
  if (fs.existsSync(site) || !fs.existsSync(previous)) fs.rmSync(staging, { recursive: true, force: true });
}
console.log('Assembled dist/site: app, introduction page and approved walkthrough');
