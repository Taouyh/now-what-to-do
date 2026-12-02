const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist/web');
const version = require('../package.json').version;
const source = fs.readFileSync(path.join(root, 'apps/web/index.html'), 'utf8');
const html = source.replace('<script type="module" src="/src/main.ts"></script>', `<!-- native-bridge --><script src="app.js?v=${version}"></script>`);
fs.writeFileSync(path.join(output, 'index.html'), html);
fs.cpSync(path.join(root, 'apps/web/public/assets'), path.join(output, 'assets'), {
  recursive: true,
  filter(file) {
    const stat = fs.lstatSync(file);
    if (stat.isSymbolicLink()) throw new Error('Unexpected linked Web asset: ' + file);
    return stat.isDirectory() || ['LICENSE', 'PROVENANCE.md'].includes(path.basename(file)) ||
      /\.(?:css|png|svg|webp|woff2)$/i.test(file);
  },
});
// Keep original design PNGs in source, but ship only their compact WebP derivatives.
for (const name of ['paper-left','paper-right','bookmark','scroll-paper','environment','task-paper']) {
  fs.rmSync(path.join(output, 'assets', `${name}.png`), { force: true });
}
fs.rmSync(path.join(output, 'app.js.map'), { force: true });
fs.mkdirSync(path.join(output, 'packaging'), { recursive: true });
fs.copyFileSync(path.join(root, 'packaging/icons/icon.png'), path.join(output, 'packaging/icon.png'));
const manifest = [];
function visit(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, item.name);
    if (item.isDirectory()) visit(full);
    else manifest.push({ path: path.relative(output, full).replaceAll('\\', '/'), bytes: fs.statSync(full).size });
  }
}
visit(output);
fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Assembled ${manifest.length} files in dist/web`);
