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
  const images = ['activity.webp', 'app-icon-1.4.3.png', 'book-calendar.webp', 'book-home.webp',
    'mobile-demo.gif', 'mobile-demo.mp4', 'mobile-poster.jpg', 'nowwhat-demo-1.4.1.mp4',
    'nowwhat-demo-1.4.mp4', 'windows-demo.gif', 'windows-demo.mp4', 'windows-poster.jpg'];
  for (const locale of ['en', 'ja', 'zh-CN']) {
    images.push('journal-1.4.4-' + locale + '.jpg');
    for (const screen of ['conditions', 'recovery', 'start', 'today']) images.push(screen + '-' + locale + '.png');
    const home = 'docs/images/web-home-2026-11-26-' + locale + '.jpg';
    copy(home, home);
  }
  for (const image of images) copy('about/assets/' + image, 'about/assets/' + image);
  const films = [
    ['web-en', 'desktop-demo-2026-11'],
    ['android-build-10', 'android-demo-1.4.3-build10'],
  ];
  for (const [variant, legacy] of films) {
    const directory = 'media/published/' + variant;
    for (const [file, extension] of [['film.mp4', 'mp4'], ['poster.png', 'png']]) {
      copy(directory + '/' + file, directory + '/' + file);
      copy(directory + '/' + file, 'about/assets/' + legacy + '.' + extension);
    }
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
console.log('Assembled dist/site: app, introduction page and approved films');
